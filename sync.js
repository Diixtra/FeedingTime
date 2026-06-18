"use strict";

// Optional cloud sync layer for Feeding Time.
//
// Keeps the app local-first: everything works offline and without an account.
// When connected, the full state (profile, settings, logs incl. tombstones) is
// stored as a single JSON file in the user's own app-scoped cloud folder and
// merged on every sync. Timers are deliberately never synced (device-local).
//
// Two providers, each using its correct no-backend client-side auth:
//   - Google Drive : Google Identity Services token model (drive.appdata scope).
//   - OneDrive     : OAuth 2.0 Authorization Code + PKCE (Files.ReadWrite.AppFolder).
//
// All credentials live in a separate, device-local localStorage key and are
// never written into the synced document.

(function () {
  const SYNC_KEY = "feeding-time-sync-v1";
  const REMOTE_FILENAME = "feeding-time.json";
  const PUSH_DEBOUNCE_MS = 1500;

  let config = loadConfig();
  let busy = false;
  let pushTimer = null;

  // ---------------------------------------------------------------- config ---
  function defaultConfig() {
    return {
      provider: "none",
      connected: false,
      googleClientId: "",
      msClientId: "",
      // OneDrive tokens (device-local, never synced)
      msAccess: "",
      msRefresh: "",
      msExpiry: 0,
      // pending PKCE handshake across the OAuth redirect
      pkce: null,
      lastSyncedAt: 0
    };
  }

  function loadConfig() {
    try {
      return { ...defaultConfig(), ...(JSON.parse(localStorage.getItem(SYNC_KEY)) || {}) };
    } catch {
      return defaultConfig();
    }
  }

  function saveConfig() {
    localStorage.setItem(SYNC_KEY, JSON.stringify(config));
  }

  // -------------------------------------------------------------- helpers ----
  function redirectUri() {
    return location.origin + location.pathname;
  }

  function notify(message) {
    if (typeof window.toast === "function") window.toast(message);
  }

  function randomString(length) {
    const alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    const bytes = new Uint8Array(length);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
  }

  function base64url(buffer) {
    return btoa(String.fromCharCode(...new Uint8Array(buffer)))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");
  }

  async function pkceChallenge(verifier) {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
    return base64url(digest);
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[src="${src}"]`);
      if (existing) {
        if (existing.dataset.loaded) return resolve();
        existing.addEventListener("load", () => resolve());
        existing.addEventListener("error", () => reject(new Error(`Failed to load ${src}`)));
        return;
      }
      const el = document.createElement("script");
      el.src = src;
      el.async = true;
      el.addEventListener("load", () => { el.dataset.loaded = "1"; resolve(); });
      el.addEventListener("error", () => reject(new Error(`Failed to load ${src}`)));
      document.head.appendChild(el);
    });
  }

  // ---------------------------------------------------------- merge model ----
  function currentDoc() {
    const s = window.FeedingApp.getState();
    return {
      version: 1,
      profile: s.profile,
      settings: s.settings,
      logs: s.logs,
      meta: s.meta || { updatedAt: 0 }
    };
  }

  // Union of logs by id; on conflict the entry with the newest updatedAt wins.
  // Tombstones carry an updatedAt too, so a later delete beats an earlier edit
  // and a later edit beats an earlier delete. Commutative + idempotent, so two
  // devices always converge no matter the upload order.
  function mergeLogs(a, b) {
    const map = new Map();
    for (const log of a) map.set(log.id, log);
    for (const log of b) {
      const current = map.get(log.id);
      if (!current) {
        map.set(log.id, log);
        continue;
      }
      const t1 = new Date(current.updatedAt || current.createdAt).getTime();
      const t2 = new Date(log.updatedAt || log.createdAt).getTime();
      if (t2 > t1) map.set(log.id, log);
    }
    return Array.from(map.values());
  }

  function mergeDocs(local, remote) {
    const winner = (remote.meta?.updatedAt || 0) > (local.meta?.updatedAt || 0) ? remote : local;
    return {
      version: 1,
      profile: winner.profile,
      settings: winner.settings,
      meta: winner.meta || { updatedAt: 0 },
      logs: mergeLogs(local.logs || [], remote.logs || [])
    };
  }

  function applyDoc(doc) {
    const app = window.FeedingApp;
    const s = app.getState();
    app.replaceState({
      ...s,
      profile: doc.profile || s.profile,
      settings: doc.settings || s.settings,
      meta: doc.meta || s.meta,
      logs: doc.logs || s.logs
      // timers intentionally retained from local state
    });
    app.persist();
    app.refresh();
  }

  function docsEqual(a, b) {
    return JSON.stringify([a.profile, a.settings, a.logs, a.meta])
      === JSON.stringify([b.profile, b.settings, b.logs, b.meta]);
  }

  // ------------------------------------------------------- Google Drive ------
  const google = {
    id: "google",
    label: "Google Drive",
    tokenClient: null,
    accessToken: "",
    tokenExpiry: 0,
    fileId: null,

    async ensureLib() {
      if (window.google?.accounts?.oauth2) return;
      await loadScript("https://accounts.google.com/gsi/client");
    },

    initClient() {
      if (this.tokenClient) return;
      this.tokenClient = window.google.accounts.oauth2.initTokenClient({
        client_id: config.googleClientId,
        scope: "https://www.googleapis.com/auth/drive.appdata",
        callback: () => {}
      });
    },

    requestToken(prompt) {
      return new Promise((resolve, reject) => {
        this.tokenClient.callback = (response) => {
          if (response.error) {
            reject(new Error(response.error_description || response.error));
            return;
          }
          this.accessToken = response.access_token;
          this.tokenExpiry = Date.now() + ((response.expires_in || 3600) - 60) * 1000;
          resolve(this.accessToken);
        };
        try {
          this.tokenClient.requestAccessToken({ prompt });
        } catch (error) {
          reject(error);
        }
      });
    },

    async connect() {
      if (!config.googleClientId) throw new Error("Add your Google client ID first");
      await this.ensureLib();
      this.initClient();
      await this.requestToken("consent");
      config.provider = "google";
      config.connected = true;
      saveConfig();
    },

    async getToken() {
      if (this.accessToken && Date.now() < this.tokenExpiry) return this.accessToken;
      await this.ensureLib();
      this.initClient();
      return this.requestToken("");
    },

    async findFileId(token) {
      if (this.fileId) return this.fileId;
      const query = encodeURIComponent(`name='${REMOTE_FILENAME}'`);
      const url = `https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&q=${query}&fields=files(id)`;
      const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error(`Drive list failed (${res.status})`);
      const data = await res.json();
      this.fileId = data.files?.[0]?.id || null;
      return this.fileId;
    },

    async download() {
      const token = await this.getToken();
      const id = await this.findFileId(token);
      if (!id) return null;
      const res = await fetch(`https://www.googleapis.com/drive/v3/files/${id}?alt=media`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.status === 404) { this.fileId = null; return null; }
      if (!res.ok) throw new Error(`Drive download failed (${res.status})`);
      return res.json();
    },

    async upload(doc) {
      const token = await this.getToken();
      const id = await this.findFileId(token);
      const body = JSON.stringify(doc);
      if (id) {
        const res = await fetch(`https://www.googleapis.com/upload/drive/v3/files/${id}?uploadType=media`, {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
          body
        });
        if (!res.ok) throw new Error(`Drive update failed (${res.status})`);
        return;
      }
      const boundary = `ft${randomString(16)}`;
      const metadata = { name: REMOTE_FILENAME, parents: ["appDataFolder"] };
      const multipart =
        `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(metadata)}\r\n` +
        `--${boundary}\r\nContent-Type: application/json\r\n\r\n${body}\r\n--${boundary}--`;
      const res = await fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": `multipart/related; boundary=${boundary}` },
        body: multipart
      });
      if (!res.ok) throw new Error(`Drive create failed (${res.status})`);
      this.fileId = (await res.json()).id;
    },

    disconnect() {
      if (this.accessToken && window.google?.accounts?.oauth2) {
        try { window.google.accounts.oauth2.revoke(this.accessToken); } catch { /* best effort */ }
      }
      this.accessToken = "";
      this.tokenExpiry = 0;
      this.fileId = null;
    }
  };

  // ------------------------------------------------------------- OneDrive ----
  const onedrive = {
    id: "onedrive",
    label: "OneDrive",
    authority: "https://login.microsoftonline.com/consumers/oauth2/v2.0",
    scope: "Files.ReadWrite.AppFolder offline_access",
    base: `https://graph.microsoft.com/v1.0/me/drive/special/approot:/${REMOTE_FILENAME}:`,

    async connect() {
      if (!config.msClientId) throw new Error("Add your OneDrive client ID first");
      const verifier = randomString(64);
      const stateToken = randomString(24);
      config.pkce = { provider: "onedrive", verifier, state: stateToken };
      saveConfig();
      const params = new URLSearchParams({
        client_id: config.msClientId,
        response_type: "code",
        redirect_uri: redirectUri(),
        scope: this.scope,
        code_challenge: await pkceChallenge(verifier),
        code_challenge_method: "S256",
        state: stateToken
      });
      location.assign(`${this.authority}/authorize?${params.toString()}`);
    },

    async exchangeCode(code) {
      const body = new URLSearchParams({
        client_id: config.msClientId,
        grant_type: "authorization_code",
        code,
        redirect_uri: redirectUri(),
        code_verifier: config.pkce.verifier,
        scope: this.scope
      });
      const data = await this.tokenRequest(body);
      this.store(data);
      config.provider = "onedrive";
      config.connected = true;
      config.pkce = null;
      saveConfig();
    },

    async tokenRequest(body) {
      const res = await fetch(`${this.authority}/token`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body
      });
      if (!res.ok) throw new Error(`Microsoft token request failed (${res.status})`);
      return res.json();
    },

    store(data) {
      config.msAccess = data.access_token;
      config.msExpiry = Date.now() + ((data.expires_in || 3600) - 60) * 1000;
      if (data.refresh_token) config.msRefresh = data.refresh_token;
      saveConfig();
    },

    async getToken() {
      if (config.msAccess && Date.now() < config.msExpiry) return config.msAccess;
      if (!config.msRefresh) throw new Error("Not connected to OneDrive");
      const data = await this.tokenRequest(new URLSearchParams({
        client_id: config.msClientId,
        grant_type: "refresh_token",
        refresh_token: config.msRefresh,
        scope: this.scope
      }));
      this.store(data);
      return config.msAccess;
    },

    async download() {
      const token = await this.getToken();
      const res = await fetch(`${this.base}/content`, { headers: { Authorization: `Bearer ${token}` } });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`OneDrive download failed (${res.status})`);
      return res.json();
    },

    async upload(doc) {
      const token = await this.getToken();
      const res = await fetch(`${this.base}/content`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify(doc)
      });
      if (!res.ok) throw new Error(`OneDrive upload failed (${res.status})`);
    },

    disconnect() {
      config.msAccess = "";
      config.msRefresh = "";
      config.msExpiry = 0;
    }
  };

  const PROVIDERS = { google, onedrive };

  function activeProvider() {
    return PROVIDERS[config.provider] || null;
  }

  // ----------------------------------------------------------- sync engine ---
  async function syncNow({ silent = true } = {}) {
    const provider = activeProvider();
    if (!provider || !config.connected || busy) return;
    busy = true;
    renderStatus("Syncing…");
    try {
      const remote = await provider.download();
      const local = currentDoc();
      const merged = remote ? mergeDocs(local, remote) : local;
      if (!docsEqual(merged, local)) applyDoc(merged);
      if (!remote || !docsEqual(merged, remote)) await provider.upload(merged);
      config.lastSyncedAt = Date.now();
      saveConfig();
      renderStatus();
      if (!silent) notify("Synced");
    } catch (error) {
      console.warn("[sync]", error);
      renderStatus("Sync error");
      if (!silent) notify(error.message || "Sync failed");
    } finally {
      busy = false;
    }
  }

  function onLocalChange() {
    if (!config.connected) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => syncNow({ silent: true }), PUSH_DEBOUNCE_MS);
  }

  // --------------------------------------------------------------- redirect --
  async function handleRedirect() {
    const params = new URLSearchParams(location.search);
    const code = params.get("code");
    if (!code && !params.get("error")) return false;

    history.replaceState({}, "", redirectUri());

    if (params.get("error")) {
      notify(params.get("error_description") || "Connection cancelled");
      config.pkce = null;
      saveConfig();
      return false;
    }
    if (!config.pkce || config.pkce.state !== params.get("state")) return false;

    try {
      if (config.pkce.provider === "onedrive") await onedrive.exchangeCode(code);
      notify("Cloud sync connected");
      return true;
    } catch (error) {
      console.warn("[sync]", error);
      config.pkce = null;
      saveConfig();
      notify("Could not connect");
      return false;
    }
  }

  // --------------------------------------------------------------------- UI --
  const ui = {};

  function relativeTime(ts) {
    if (!ts) return "never";
    const mins = Math.round((Date.now() - ts) / 60000);
    if (mins < 1) return "just now";
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.round(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.round(hours / 24)}d ago`;
  }

  function renderStatus(override) {
    if (!ui.status) return;
    const provider = activeProvider();
    if (override) {
      ui.status.textContent = override;
    } else if (config.connected && provider) {
      ui.status.textContent = `${provider.label} · synced ${relativeTime(config.lastSyncedAt)}`;
    } else if (config.provider !== "none") {
      ui.status.textContent = `${PROVIDERS[config.provider]?.label || "Cloud"} · not connected`;
    } else {
      ui.status.textContent = "This device only";
    }

    const showGoogle = config.provider === "google";
    const showMs = config.provider === "onedrive";
    if (ui.googleRow) ui.googleRow.hidden = !showGoogle;
    if (ui.msRow) ui.msRow.hidden = !showMs;
    if (ui.connect) ui.connect.hidden = config.provider === "none" || config.connected;
    if (ui.disconnect) ui.disconnect.hidden = !config.connected;
    if (ui.now) ui.now.hidden = !config.connected;
  }

  function bindUi() {
    ui.provider = document.querySelector("#syncProvider");
    ui.googleRow = document.querySelector("#googleClientRow");
    ui.msRow = document.querySelector("#msClientRow");
    ui.googleId = document.querySelector("#googleClientId");
    ui.msId = document.querySelector("#msClientId");
    ui.connect = document.querySelector("#syncConnect");
    ui.disconnect = document.querySelector("#syncDisconnect");
    ui.now = document.querySelector("#syncNow");
    ui.status = document.querySelector("#syncStatus");
    if (!ui.provider) return;

    ui.provider.value = config.provider;
    if (ui.googleId) ui.googleId.value = config.googleClientId;
    if (ui.msId) ui.msId.value = config.msClientId;

    ui.provider.addEventListener("change", () => {
      config.provider = ui.provider.value;
      saveConfig();
      renderStatus();
    });
    ui.googleId?.addEventListener("input", () => {
      config.googleClientId = ui.googleId.value.trim();
      saveConfig();
    });
    ui.msId?.addEventListener("input", () => {
      config.msClientId = ui.msId.value.trim();
      saveConfig();
    });
    ui.connect?.addEventListener("click", async () => {
      try {
        await activeProvider()?.connect();
        renderStatus();
        syncNow({ silent: false });
      } catch (error) {
        notify(error.message || "Could not connect");
      }
    });
    ui.disconnect?.addEventListener("click", () => {
      activeProvider()?.disconnect();
      config.connected = false;
      saveConfig();
      renderStatus();
      notify("Cloud sync disconnected");
    });
    ui.now?.addEventListener("click", () => syncNow({ silent: false }));
  }

  // ------------------------------------------------------------------- init --
  async function init() {
    bindUi();
    renderStatus();
    const connectedNow = await handleRedirect();
    renderStatus();
    if (config.connected) syncNow({ silent: !connectedNow });

    window.addEventListener("online", () => syncNow({ silent: true }));
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") syncNow({ silent: true });
    });
  }

  window.FeedingSync = { onLocalChange, syncNow };
  init();
})();
