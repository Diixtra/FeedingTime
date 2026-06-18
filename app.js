"use strict";

const STORAGE_KEY = "feeding-time-state-v1";
const REMINDER_SEQUENCE = "feeding-time-next-feed";
const MS_PER_MINUTE = 60 * 1000;

const DEFAULT_STATE = {
  profile: {
    babyName: "Adaora Kazie",
    birthDate: "",
    feedIntervalMinutes: 180
  },
  settings: {
    remindersEnabled: true,
    ntfyEnabled: false,
    ntfyServer: "https://ntfy.sh",
    ntfyTopic: ""
  },
  logs: [],
  timers: {},
  // updatedAt covers the last-write-wins profile/settings pair during cloud sync.
  // Logs carry their own per-entry updatedAt; timers are intentionally never synced.
  meta: { updatedAt: 0 }
};

const TYPE_META = {
  breastfeed: { label: "Breastfeed", accent: "var(--feed)" },
  bottle: { label: "Bottle", accent: "var(--bottle)" },
  nappy: { label: "Nappy", accent: "var(--nappy)" },
  sleep: { label: "Sleep", accent: "var(--sleep)" },
  pump: { label: "Pump", accent: "var(--pump)" },
  medication: { label: "Medicine", accent: "var(--med)" }
};

let state = loadState();
let currentTab = "home";
let selectedDate = startOfDay(new Date());
let dialogType = null;
let deferredInstallPrompt = null;
let toastTimer = null;
let ntfyReconcileTimer = null;
let lastNtfySettings = null;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const elements = {
  todayLabel: $("#todayLabel"),
  babyHeading: $("#babyHeading"),
  nextFeedLabel: $("#nextFeedLabel"),
  lastFeedLabel: $("#lastFeedLabel"),
  feedRing: $("#feedRing"),
  countdownLabel: $("#countdownLabel"),
  breastTimerLabel: $("#breastTimerLabel"),
  feedsStat: $("#feedsStat"),
  bottleStat: $("#bottleStat"),
  sleepStat: $("#sleepStat"),
  nappyStat: $("#nappyStat"),
  todayTimeline: $("#todayTimeline"),
  fullTimeline: $("#fullTimeline"),
  timerStack: $("#timerStack"),
  selectedDateLabel: $("#selectedDateLabel"),
  statBreast: $("#statBreast"),
  statBottle: $("#statBottle"),
  statSleep: $("#statSleep"),
  statPump: $("#statPump"),
  statNappy: $("#statNappy"),
  statMed: $("#statMed"),
  patternMeta: $("#patternMeta"),
  barChart: $("#barChart"),
  profileForm: $("#profileForm"),
  babyName: $("#babyName"),
  birthDate: $("#birthDate"),
  feedInterval: $("#feedInterval"),
  remindersEnabled: $("#remindersEnabled"),
  ntfyEnabled: $("#ntfyEnabled"),
  ntfyServer: $("#ntfyServer"),
  ntfyTopic: $("#ntfyTopic"),
  entryDialog: $("#entryDialog"),
  entryForm: $("#entryForm"),
  dialogTitle: $("#dialogTitle"),
  dialogFields: $("#dialogFields"),
  toast: $("#toast"),
  installButton: $("#installButton"),
  importFile: $("#importFile")
};

init();

function init() {
  lastNtfySettings = ntfySnapshot();
  bindEvents();
  populateSettings();
  render();
  tick();
  setInterval(tick, 1000);
  registerServiceWorker();
}

function bindEvents() {
  $$(".nav-item, [data-tab-target]").forEach((button) => {
    button.addEventListener("click", () => showTab(button.dataset.tabTarget));
  });

  $$("[data-open-form]").forEach((button) => {
    button.addEventListener("click", () => openEntryDialog(button.dataset.openForm));
  });

  $$("[data-action='start-breastfeed']").forEach((button) => {
    button.addEventListener("click", toggleBreastfeedTimer);
  });

  $$("[data-action='toggle-sleep']").forEach((button) => {
    button.addEventListener("click", () => toggleSimpleTimer("sleep"));
  });

  $$("[data-action='toggle-pump']").forEach((button) => {
    button.addEventListener("click", () => toggleSimpleTimer("pump"));
  });

  $("#stopAllTimers").addEventListener("click", stopAllTimers);
  $("#previousDay").addEventListener("click", () => shiftSelectedDate(-1));
  $("#nextDay").addEventListener("click", () => shiftSelectedDate(1));
  $("#exportCsv").addEventListener("click", exportCsv);
  $("#exportData").addEventListener("click", exportBackup);
  $("#importData").addEventListener("click", () => elements.importFile.click());
  $("#testNtfy").addEventListener("click", testNtfy);
  $("#cancelNtfy").addEventListener("click", () => cancelNtfyReminder());
  $("#clearData").addEventListener("click", clearLocalData);

  elements.importFile.addEventListener("change", importBackup);
  elements.profileForm.addEventListener("input", handleSettingsInput);
  elements.entryForm.addEventListener("submit", handleEntrySubmit);
  $("#saveEntry").addEventListener("click", handleEntrySubmit);
  $$("[data-close-dialog]").forEach((button) => {
    button.addEventListener("click", closeEntryDialog);
  });

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    elements.installButton.hidden = false;
  });

  elements.installButton.addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    elements.installButton.hidden = true;
  });
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) return structuredClone(DEFAULT_STATE);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...saved,
      profile: { ...DEFAULT_STATE.profile, ...(saved.profile || {}) },
      settings: { ...DEFAULT_STATE.settings, ...(saved.settings || {}) },
      logs: Array.isArray(saved.logs) ? saved.logs : [],
      timers: saved.timers || {},
      meta: { ...DEFAULT_STATE.meta, ...(saved.meta || {}) }
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  persistState();
  // Notify the cloud sync layer (sync.js) of a local edit so it can debounce a push.
  // Guarded so the app works unchanged when sync.js is absent or not connected.
  if (window.FeedingSync) window.FeedingSync.onLocalChange();
}

function persistState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// Bridge for the optional cloud sync layer. Kept tiny so sync.js never reaches
// into app internals directly.
window.FeedingApp = {
  getState: () => state,
  replaceState: (next) => { state = next; },
  persist: persistState,
  refresh: () => { populateSettings(); render(); }
};

function render() {
  renderHeader();
  renderCountdown();
  renderStats();
  renderTimers();
  renderTimeline();
  renderSettingsState();
}

function renderHeader() {
  const age = babyAgeText(state.profile.birthDate);
  elements.todayLabel.textContent = age ? `${formatLongDate(new Date())} - ${age}` : formatLongDate(new Date());
  elements.babyHeading.textContent = state.profile.babyName
    ? `${state.profile.babyName}'s day`
    : "Feeding Time";
}

function renderCountdown() {
  const lastFeed = getLastFeed();
  const interval = Number(state.profile.feedIntervalMinutes) || 180;

  if (!lastFeed) {
    elements.nextFeedLabel.textContent = "Set interval";
    elements.lastFeedLabel.textContent = "No feeds logged yet";
    elements.countdownLabel.textContent = "--";
    elements.feedRing.style.setProperty("--progress", 0);
    return;
  }

  const lastTime = new Date(lastFeed.startTime || lastFeed.createdAt);
  const dueTime = new Date(lastTime.getTime() + interval * MS_PER_MINUTE);
  const remainingMs = dueTime.getTime() - Date.now();
  const elapsed = Math.max(0, Date.now() - lastTime.getTime());
  const progress = Math.min(100, Math.round((elapsed / (interval * MS_PER_MINUTE)) * 100));

  elements.feedRing.style.setProperty("--progress", progress);
  elements.lastFeedLabel.textContent = `Last ${feedName(lastFeed)} at ${formatTime(lastTime)}`;

  if (remainingMs <= 0) {
    elements.nextFeedLabel.textContent = "Due now";
    elements.countdownLabel.textContent = "now";
    return;
  }

  elements.nextFeedLabel.textContent = formatDueTime(dueTime);
  elements.countdownLabel.textContent = compactDuration(Math.ceil(remainingMs / MS_PER_MINUTE));
}

function renderStats() {
  const todayLogs = logsForDay(new Date());
  const selectedLogs = logsForDay(selectedDate);
  const todayTotals = calculateTotals(todayLogs);
  const selectedTotals = calculateTotals(selectedLogs);

  elements.feedsStat.textContent = String(todayTotals.feedCount);
  elements.bottleStat.textContent = `${todayTotals.bottleMl} ml`;
  elements.sleepStat.textContent = formatMinutes(todayTotals.sleepMinutes);
  elements.nappyStat.textContent = String(todayTotals.nappyCount);

  elements.selectedDateLabel.textContent = isToday(selectedDate) ? "Today" : formatLongDate(selectedDate);
  elements.statBreast.textContent = formatMinutes(selectedTotals.breastMinutes);
  elements.statBottle.textContent = `${selectedTotals.bottleMl} ml`;
  elements.statSleep.textContent = formatMinutes(selectedTotals.sleepMinutes);
  elements.statPump.textContent = `${selectedTotals.pumpMl} ml`;
  elements.statNappy.textContent = String(selectedTotals.nappyCount);
  elements.statMed.textContent = String(selectedTotals.medicationCount);

  renderBarChart(selectedLogs);
}

function renderTimers() {
  const timers = Object.entries(state.timers).filter(([, timer]) => timer && timer.startedAt);
  elements.breastTimerLabel.textContent = state.timers.breastfeed
    ? formatTimerDuration(state.timers.breastfeed.startedAt)
    : "Start timer";

  if (!timers.length) {
    elements.timerStack.innerHTML = '<div class="empty-state">No timers running</div>';
    return;
  }

  elements.timerStack.innerHTML = timers.map(([type, timer]) => {
    const meta = TYPE_META[type];
    return `
      <article class="timer-item" style="--accent: ${meta.accent}">
        <span class="timeline-dot"></span>
        <div>
          <h3>${escapeHtml(meta.label)}</h3>
          <p>Started ${formatTime(new Date(timer.startedAt))}</p>
        </div>
        <button class="secondary-button" data-stop-timer="${type}">${formatTimerDuration(timer.startedAt)}</button>
      </article>
    `;
  }).join("");

  $$("[data-stop-timer]", elements.timerStack).forEach((button) => {
    button.addEventListener("click", () => stopTimer(button.dataset.stopTimer));
  });
}

function renderTimeline() {
  const todayLogs = logsForDay(new Date()).sort(byNewest);
  const allLogs = activeLogs().sort(byNewest);

  elements.todayTimeline.innerHTML = todayLogs.length
    ? todayLogs.slice(0, 6).map(renderLogItem).join("")
    : '<div class="empty-state">No entries today</div>';

  elements.fullTimeline.innerHTML = allLogs.length
    ? allLogs.map(renderLogItem).join("")
    : '<div class="empty-state">No history yet</div>';

  $$(".delete-entry").forEach((button) => {
    button.addEventListener("click", () => deleteLog(button.dataset.deleteId));
  });
}

function renderLogItem(log) {
  const meta = TYPE_META[log.type] || TYPE_META.breastfeed;
  const time = new Date(log.startTime || log.createdAt);
  return `
    <article class="timeline-item" style="--accent: ${meta.accent}">
      <span class="timeline-dot"></span>
      <div>
        <h3>${escapeHtml(logTitle(log))}</h3>
        <p>${escapeHtml(logDetail(log))}</p>
      </div>
      <div>
        <span class="timeline-time">${formatTime(time)}</span>
        <button class="delete-entry" data-delete-id="${log.id}" aria-label="Delete ${escapeHtml(meta.label)}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h12m-9 0V5h6v2m-8 3 1 9h8l1-9" /></svg>
        </button>
      </div>
    </article>
  `;
}

function renderBarChart(logs) {
  const buckets = Array.from({ length: 8 }, (_, index) => ({
    label: `${String(index * 3).padStart(2, "0")}`,
    value: 0
  }));

  logs.forEach((log) => {
    const hour = new Date(log.startTime || log.createdAt).getHours();
    buckets[Math.floor(hour / 3)].value += 1;
  });

  const max = Math.max(1, ...buckets.map((bucket) => bucket.value));
  const total = buckets.reduce((sum, bucket) => sum + bucket.value, 0);
  elements.patternMeta.textContent = total ? `${total} entries` : "No entries";
  elements.barChart.innerHTML = buckets.map((bucket) => {
    const height = bucket.value ? Math.max(10, Math.round((bucket.value / max) * 100)) : 4;
    return `
      <div class="bar">
        <span style="height: ${height}%"></span>
        <small>${bucket.label}</small>
      </div>
    `;
  }).join("");
}

function renderSettingsState() {
  const ntfyFieldsDisabled = !state.settings.ntfyEnabled;
  elements.ntfyServer.disabled = ntfyFieldsDisabled;
  elements.ntfyTopic.disabled = ntfyFieldsDisabled;
  $("#testNtfy").disabled = ntfyFieldsDisabled;
  $("#cancelNtfy").disabled = ntfyFieldsDisabled;
}

function populateSettings() {
  elements.babyName.value = state.profile.babyName || "";
  elements.birthDate.value = state.profile.birthDate || "";
  elements.feedInterval.value = state.profile.feedIntervalMinutes || 180;
  elements.remindersEnabled.checked = Boolean(state.settings.remindersEnabled);
  elements.ntfyEnabled.checked = Boolean(state.settings.ntfyEnabled);
  elements.ntfyServer.value = state.settings.ntfyServer || "https://ntfy.sh";
  elements.ntfyTopic.value = state.settings.ntfyTopic || "";
}

function handleSettingsInput() {
  state.profile.babyName = elements.babyName.value.trim() || "Baby";
  state.profile.birthDate = elements.birthDate.value;
  state.profile.feedIntervalMinutes = clamp(Number(elements.feedInterval.value) || 180, 30, 480);
  state.settings.remindersEnabled = elements.remindersEnabled.checked;
  state.settings.ntfyEnabled = elements.ntfyEnabled.checked;
  state.settings.ntfyServer = normalizeServer(elements.ntfyServer.value);
  state.settings.ntfyTopic = sanitizeTopic(elements.ntfyTopic.value);

  if (elements.ntfyTopic.value !== state.settings.ntfyTopic) {
    elements.ntfyTopic.value = state.settings.ntfyTopic;
  }

  state.meta.updatedAt = Date.now();
  saveState();
  render();
  scheduleNtfyReconcile();
}

function ntfySnapshot(settings = state.settings) {
  return {
    remindersEnabled: settings.remindersEnabled,
    ntfyEnabled: settings.ntfyEnabled,
    ntfyServer: settings.ntfyServer,
    ntfyTopic: settings.ntfyTopic
  };
}

// Settings fire on every keystroke; debounce the ntfy network reconciliation so we
// don't issue a cancel/schedule request per character typed into the topic field.
function scheduleNtfyReconcile() {
  clearTimeout(ntfyReconcileTimer);
  ntfyReconcileTimer = setTimeout(reconcileNtfy, 700);
}

async function reconcileNtfy() {
  const previous = lastNtfySettings || ntfySnapshot();
  const current = ntfySnapshot();
  lastNtfySettings = current;

  const wasActive = previous.remindersEnabled && previous.ntfyEnabled && previous.ntfyTopic;
  const isActive = current.remindersEnabled && current.ntfyEnabled && current.ntfyTopic;
  const changedTarget = previous.ntfyServer !== current.ntfyServer
    || previous.ntfyTopic !== current.ntfyTopic;

  if (wasActive && (!isActive || changedTarget)) {
    await cancelNtfyReminder({ silent: true, settings: previous });
  }

  if (isActive) scheduleFeedReminder();
}

function showTab(tab) {
  if (!tab) return;
  currentTab = tab;
  $$(".view").forEach((view) => view.classList.toggle("is-active", view.id === `view-${tab}`));
  $$(".nav-item").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.tabTarget === tab);
  });
}

function toggleBreastfeedTimer() {
  if (state.timers.breastfeed) {
    stopTimer("breastfeed");
  } else {
    startTimer("breastfeed");
  }
}

function toggleSimpleTimer(type) {
  if (state.timers[type]) {
    stopTimer(type);
  } else {
    startTimer(type);
  }
}

function startTimer(type) {
  state.timers[type] = { startedAt: new Date().toISOString() };
  saveState();
  render();
  toast(`${TYPE_META[type].label} timer started`);
}

function stopTimer(type) {
  const timer = state.timers[type];
  if (!timer) return;

  const startTime = new Date(timer.startedAt);
  const endTime = new Date();
  const durationMinutes = Math.max(1, Math.round((endTime - startTime) / MS_PER_MINUTE));
  delete state.timers[type];

  if (type === "pump") {
    openEntryDialog("pump", { startTime, endTime, durationMinutes });
    saveState();
    render();
    return;
  }

  addLog({
    type,
    startTime: startTime.toISOString(),
    endTime: endTime.toISOString(),
    durationMinutes
  });
  toast(`${TYPE_META[type].label} saved`);
}

function stopAllTimers() {
  const types = Object.keys(state.timers);
  if (!types.length) return;
  types.forEach((type) => stopTimer(type));
}

function openEntryDialog(type, timerData = {}) {
  dialogType = type;
  const now = new Date();
  const fieldDate = toDatetimeLocal(timerData.startTime || now);
  const duration = timerData.durationMinutes || "";

  elements.dialogTitle.textContent = dialogTitle(type);
  elements.dialogFields.innerHTML = fieldsForType(type, fieldDate, duration, timerData);
  elements.entryDialog.showModal();
}

function fieldsForType(type, fieldDate, duration, timerData) {
  const commonTime = `
    <label>
      <span>Time</span>
      <input name="startTime" type="datetime-local" value="${fieldDate}" required>
    </label>
  `;
  const notes = `
    <label>
      <span>Notes</span>
      <textarea name="notes" placeholder="Optional"></textarea>
    </label>
  `;

  if (type === "bottle") {
    return `
      ${commonTime}
      <label>
        <span>Amount</span>
        <div class="inline-input">
          <input name="amountMl" type="number" min="1" max="500" step="5" inputmode="numeric" required>
          <span>ml</span>
        </div>
      </label>
      ${notes}
    `;
  }

  if (type === "nappy") {
    return `
      ${commonTime}
      <label>
        <span>Type</span>
        <select name="nappyType">
          <option value="wet">Wet</option>
          <option value="dirty">Dirty</option>
          <option value="both">Wet and dirty</option>
        </select>
      </label>
      ${notes}
    `;
  }

  if (type === "pump") {
    return `
      ${commonTime}
      <label>
        <span>Duration</span>
        <div class="inline-input">
          <input name="durationMinutes" type="number" min="1" max="240" step="1" inputmode="numeric" value="${duration}" required>
          <span>min</span>
        </div>
      </label>
      <label>
        <span>Amount</span>
        <div class="inline-input">
          <input name="amountMl" type="number" min="0" max="1000" step="5" inputmode="numeric">
          <span>ml</span>
        </div>
      </label>
      ${timerData.endTime ? `<input name="endTime" type="hidden" value="${toDatetimeLocal(timerData.endTime)}">` : ""}
      ${notes}
    `;
  }

  if (type === "medication") {
    return `
      ${commonTime}
      <label>
        <span>Name</span>
        <input name="medicationName" type="text" autocomplete="off" required>
      </label>
      <label>
        <span>Dose</span>
        <input name="dose" type="text" autocomplete="off" placeholder="2.5 ml">
      </label>
      ${notes}
    `;
  }

  return `
    ${commonTime}
    <label>
      <span>Duration</span>
      <div class="inline-input">
        <input name="durationMinutes" type="number" min="1" max="180" step="1" inputmode="numeric" value="${duration || 15}" required>
        <span>min</span>
      </div>
    </label>
    ${notes}
  `;
}

function handleEntrySubmit(event) {
  event.preventDefault();
  if (!hasRequiredFields()) {
    toast("Finish the required fields");
    return;
  }

  const formData = new FormData(elements.entryForm);
  const savedType = dialogType;
  const startTime = fromDatetimeLocal(formData.get("startTime")).toISOString();
  const log = {
    type: savedType,
    startTime,
    notes: String(formData.get("notes") || "").trim()
  };

  if (savedType === "bottle") {
    log.amountMl = Number(formData.get("amountMl")) || 0;
  }

  if (savedType === "nappy") {
    log.nappyType = String(formData.get("nappyType") || "wet");
  }

  if (savedType === "pump") {
    log.durationMinutes = Number(formData.get("durationMinutes")) || 0;
    log.amountMl = Number(formData.get("amountMl")) || 0;
    const endTime = formData.get("endTime");
    if (endTime) log.endTime = fromDatetimeLocal(endTime).toISOString();
  }

  if (savedType === "medication") {
    log.medicationName = String(formData.get("medicationName") || "").trim();
    log.dose = String(formData.get("dose") || "").trim();
  }

  addLog(log);
  closeEntryDialog();
  toast(`${TYPE_META[savedType].label} saved`);
}

function hasRequiredFields() {
  return Array.from(elements.entryForm.querySelectorAll("[required]")).every((field) => {
    if (field.type === "number") return String(field.value).trim() !== "" && Number(field.value) >= Number(field.min || 0);
    return String(field.value).trim() !== "";
  });
}

function closeEntryDialog() {
  elements.entryForm.reset();
  elements.entryDialog.close();
  dialogType = null;
}

function addLog(log) {
  const now = new Date().toISOString();
  const entry = {
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
    ...log
  };
  state.logs.push(entry);
  saveState();
  render();

  if (entry.type === "breastfeed" || entry.type === "bottle") {
    scheduleFeedReminder();
  }
}

function deleteLog(id) {
  const log = state.logs.find((entry) => entry.id === id && !entry.deleted);
  if (!log) return;
  if (!confirm(`Delete this ${TYPE_META[log.type].label.toLowerCase()} entry?`)) return;

  // Soft-delete: keep a tombstone so the deletion propagates during cloud sync
  // instead of the entry being resurrected by an older device coming back online.
  log.deleted = true;
  log.updatedAt = new Date().toISOString();
  saveState();
  render();
  if (log.type === "breastfeed" || log.type === "bottle") scheduleFeedReminder();
  toast("Entry deleted");
}

async function scheduleFeedReminder() {
  if (!state.settings.remindersEnabled || !state.settings.ntfyEnabled) {
    await cancelNtfyReminder({ silent: true });
    return;
  }
  if (!state.settings.ntfyTopic) return;

  const lastFeed = getLastFeed();
  if (!lastFeed) {
    await cancelNtfyReminder({ silent: true });
    return;
  }

  const interval = Number(state.profile.feedIntervalMinutes) || 180;
  const lastTime = new Date(lastFeed.startTime || lastFeed.createdAt);
  const dueTime = new Date(lastTime.getTime() + interval * MS_PER_MINUTE);
  const delayMinutes = Math.max(1, Math.ceil((dueTime.getTime() - Date.now()) / MS_PER_MINUTE));

  // Clear any reminder already pending on this sequence so a fresh feed replaces it
  // instead of leaving an earlier, now-stale reminder scheduled to fire.
  await cancelNtfyReminder({ silent: true });

  try {
    await publishNtfy({
      sequenceId: REMINDER_SEQUENCE,
      body: `${state.profile.babyName || "Baby"} may be ready for a feed. Last feed was ${feedName(lastFeed)} at ${formatTime(lastTime)}.`,
      headers: {
        Title: "Feeding reminder",
        Priority: "high",
        Tags: "baby_bottle",
        In: `${delayMinutes}m`
      }
    });
  } catch (error) {
    console.warn("Unable to schedule ntfy reminder", error);
  }
}

async function cancelNtfyReminder({ silent = false, settings = state.settings } = {}) {
  if (!settings.ntfyTopic) {
    if (!silent) toast("Add an ntfy topic first");
    return;
  }

  try {
    const response = await fetch(ntfyUrl(REMINDER_SEQUENCE, settings), { method: "DELETE" });
    if (!response.ok) throw new Error(`ntfy returned ${response.status}`);
    if (!silent) toast("ntfy reminder cancelled");
  } catch (error) {
    console.warn(error);
    if (!silent) toast("Could not cancel ntfy reminder");
  }
}

async function testNtfy() {
  if (!state.settings.ntfyTopic) {
    toast("Add an ntfy topic first");
    return;
  }

  try {
    await publishNtfy({
      body: "Feeding Time test notification",
      headers: {
        Title: "Feeding Time",
        Priority: "default",
        Tags: "baby_bottle"
      }
    });
    toast("Test sent");
  } catch (error) {
    console.warn(error);
    toast("Could not send test");
  }
}

async function publishNtfy({ body, headers, sequenceId = "" }) {
  const response = await fetch(ntfyUrl(sequenceId), {
    method: "POST",
    body,
    headers
  });
  if (!response.ok) throw new Error(`ntfy returned ${response.status}`);
  return response.json().catch(() => ({}));
}

function ntfyUrl(sequenceId = "", settings = state.settings) {
  const server = normalizeServer(settings.ntfyServer || "https://ntfy.sh");
  const topic = sanitizeTopic(settings.ntfyTopic);
  return `${server}/${encodeURIComponent(topic)}${sequenceId ? `/${encodeURIComponent(sequenceId)}` : ""}`;
}

function exportCsv() {
  const rows = [
    [
      "id",
      "type",
      "start_time",
      "end_time",
      "duration_minutes",
      "amount_ml",
      "nappy_type",
      "medication_name",
      "dose",
      "notes",
      "created_at"
    ],
    ...activeLogs().sort(byOldest).map((log) => [
      log.id,
      log.type,
      log.startTime || "",
      log.endTime || "",
      log.durationMinutes || "",
      log.amountMl || "",
      log.nappyType || "",
      log.medicationName || "",
      log.dose || "",
      log.notes || "",
      log.createdAt || ""
    ])
  ];

  downloadFile(`feeding-time-${dateKey(new Date())}.csv`, rows.map(csvRow).join("\n"), "text/csv");
  toast("CSV exported");
}

function exportBackup() {
  downloadFile(`feeding-time-backup-${dateKey(new Date())}.json`, JSON.stringify(state, null, 2), "application/json");
  toast("Backup exported");
}

function importBackup(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(String(reader.result));
      if (!imported || !Array.isArray(imported.logs)) throw new Error("Invalid backup");
      state = {
        ...structuredClone(DEFAULT_STATE),
        ...imported,
        profile: { ...DEFAULT_STATE.profile, ...(imported.profile || {}) },
        settings: { ...DEFAULT_STATE.settings, ...(imported.settings || {}) },
        timers: imported.timers || {},
        // Stamp now so an imported backup wins the last-write-wins merge and is
        // pushed to the connected cloud account rather than being overwritten.
        meta: { updatedAt: Date.now() }
      };
      saveState();
      populateSettings();
      render();
      toast("Backup imported");
    } catch (error) {
      console.warn(error);
      toast("Could not import backup");
    } finally {
      event.target.value = "";
    }
  };
  reader.readAsText(file);
}

function clearLocalData() {
  if (!confirm("Clear baby profile, timers, and all local logs on this device?")) return;
  state = structuredClone(DEFAULT_STATE);
  saveState();
  populateSettings();
  render();
  toast("Local data cleared");
}

function tick() {
  renderCountdown();
  renderTimers();
}

function shiftSelectedDate(days) {
  selectedDate = addDays(selectedDate, days);
  renderStats();
}

// Logs minus tombstones. Every read path (timeline, stats, CSV, countdown) goes
// through here so soft-deleted entries stay hidden but remain available to sync.
function activeLogs() {
  return state.logs.filter((log) => !log.deleted);
}

function getLastFeed() {
  return activeLogs()
    .filter((log) => log.type === "breastfeed" || log.type === "bottle")
    .sort(byNewest)[0];
}

function logsForDay(date) {
  const key = dateKey(date);
  return activeLogs().filter((log) => dateKey(new Date(log.startTime || log.createdAt)) === key);
}

function calculateTotals(logs) {
  return logs.reduce((totals, log) => {
    if (log.type === "breastfeed") {
      totals.feedCount += 1;
      totals.breastMinutes += Number(log.durationMinutes) || 0;
    }
    if (log.type === "bottle") {
      totals.feedCount += 1;
      totals.bottleMl += Number(log.amountMl) || 0;
    }
    if (log.type === "sleep") totals.sleepMinutes += Number(log.durationMinutes) || 0;
    if (log.type === "nappy") totals.nappyCount += 1;
    if (log.type === "pump") totals.pumpMl += Number(log.amountMl) || 0;
    if (log.type === "medication") totals.medicationCount += 1;
    return totals;
  }, {
    feedCount: 0,
    breastMinutes: 0,
    bottleMl: 0,
    sleepMinutes: 0,
    nappyCount: 0,
    pumpMl: 0,
    medicationCount: 0
  });
}

function logTitle(log) {
  if (log.type === "bottle") return `Bottle ${log.amountMl || 0} ml`;
  if (log.type === "breastfeed") return `Breastfeed ${formatMinutes(log.durationMinutes || 0)}`;
  if (log.type === "nappy") return `Nappy ${nappyLabel(log.nappyType)}`;
  if (log.type === "sleep") return `Sleep ${formatMinutes(log.durationMinutes || 0)}`;
  if (log.type === "pump") return `Pumped ${log.amountMl || 0} ml`;
  if (log.type === "medication") return log.medicationName || "Medicine";
  return TYPE_META[log.type]?.label || "Entry";
}

function logDetail(log) {
  const notes = log.notes ? ` - ${log.notes}` : "";
  if (log.type === "breastfeed" || log.type === "sleep") return `${timeRange(log)}${notes}`;
  if (log.type === "pump") return `${formatMinutes(log.durationMinutes || 0)}${notes}`;
  if (log.type === "medication") return `${log.dose || "Dose not set"}${notes}`;
  return notes ? notes.slice(3) : formatLongDate(new Date(log.startTime || log.createdAt));
}

function feedName(log) {
  if (log.type === "bottle") return `${log.amountMl || 0} ml bottle`;
  return "breastfeed";
}

function nappyLabel(value) {
  if (value === "both") return "wet and dirty";
  return value || "wet";
}

function timeRange(log) {
  const start = log.startTime ? formatTime(new Date(log.startTime)) : "";
  const end = log.endTime ? formatTime(new Date(log.endTime)) : "";
  if (start && end) return `${start}-${end}`;
  return start || "";
}

function byNewest(a, b) {
  return new Date(b.startTime || b.createdAt) - new Date(a.startTime || a.createdAt);
}

function byOldest(a, b) {
  return new Date(a.startTime || a.createdAt) - new Date(b.startTime || b.createdAt);
}

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return startOfDay(next);
}

function isToday(date) {
  return dateKey(date) === dateKey(new Date());
}

function formatTime(date) {
  return new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);
}

function formatLongDate(date) {
  return new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short"
  }).format(date);
}

function babyAgeText(birthDate) {
  if (!birthDate) return "";
  const born = startOfDay(new Date(birthDate));
  if (Number.isNaN(born.getTime())) return "";
  const days = Math.floor((startOfDay(new Date()).getTime() - born.getTime()) / (24 * 60 * 60 * 1000));
  if (days < 0) return "";
  if (days < 14) return `${days}d old`;
  const weeks = Math.floor(days / 7);
  const extraDays = days % 7;
  return extraDays ? `${weeks}w ${extraDays}d old` : `${weeks}w old`;
}

function formatDueTime(date) {
  if (isToday(date)) return `Due ${formatTime(date)}`;
  return `Due ${formatLongDate(date)} ${formatTime(date)}`;
}

function formatMinutes(minutes) {
  const total = Math.max(0, Math.round(Number(minutes) || 0));
  const hours = Math.floor(total / 60);
  const mins = total % 60;
  if (!hours) return `${mins}m`;
  if (!mins) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

function compactDuration(minutes) {
  const total = Math.max(0, Math.round(Number(minutes) || 0));
  if (total < 60) return `${total}m`;
  const hours = Math.floor(total / 60);
  const mins = total % 60;
  return mins ? `${hours}h ${mins}m` : `${hours}h`;
}

function formatTimerDuration(startedAt) {
  const minutes = Math.max(0, Math.floor((Date.now() - new Date(startedAt).getTime()) / MS_PER_MINUTE));
  const seconds = Math.max(0, Math.floor((Date.now() - new Date(startedAt).getTime()) / 1000) % 60);
  if (minutes >= 60) return compactDuration(minutes);
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function toDatetimeLocal(dateLike) {
  const date = new Date(dateLike);
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * MS_PER_MINUTE);
  return local.toISOString().slice(0, 16);
}

function fromDatetimeLocal(value) {
  return new Date(String(value));
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function normalizeServer(value) {
  const trimmed = String(value || "https://ntfy.sh").trim().replace(/\/+$/, "");
  if (!trimmed) return "https://ntfy.sh";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function sanitizeTopic(value) {
  return String(value || "").replace(/[^-_A-Za-z0-9]/g, "").slice(0, 64);
}

function dialogTitle(type) {
  if (type === "bottle") return "Bottle feed";
  if (type === "nappy") return "Nappy change";
  if (type === "pump") return "Pumping";
  if (type === "medication") return "Medicine";
  return TYPE_META[type]?.label || "Log entry";
}

function csvRow(values) {
  return values.map((value) => {
    const text = String(value ?? "");
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  }).join(",");
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function toast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => elements.toast.classList.remove("is-visible"), 2600);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch((error) => {
      console.warn("Service worker registration failed", error);
    });
  });
}
