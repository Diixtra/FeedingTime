# Feeding Time

A private, phone-first baby care tracker built as a static PWA. It stores data in the browser on the device and does not need an account or backend.

## Features

- Breastfeeding timer
- Bottle feeds in ml
- Nappies, sleep, pumping, and medicine logs
- One baby profile with birth date and feed interval
- Next-feed countdown and daily stats
- Full history timeline
- CSV export and JSON backup/import
- Optional cloud sync across devices via Google Drive or OneDrive
- Optional scheduled ntfy feed reminders
- Installable PWA — requires a secure context (HTTPS or `localhost`); the service worker and `crypto.randomUUID` do not work over plain HTTP

## Run Locally

```sh
python3 -m http.server 5173
```

Then open:

```text
http://localhost:5173
```

For phone testing on the same Wi-Fi, open the Mac's local network address with the same port, for example:

```text
http://192.168.1.23:5173
```

Note: over plain HTTP (a LAN IP) the basic UI loads, but the service worker, offline support, install, and entry logging (`crypto.randomUUID`) will not work — those need a secure context. Use `localhost` or the deployed HTTPS URL for full functionality.

## Deployment

Deployed to **https://baby.kazie.co.uk** via [`diixtra-forge`](https://github.com/Diixtra/diixtra-forge) as a Cloudflare Pages site, declared with the `XCloudflarePages` Crossplane claim (`infrastructure/base/crossplane-claims-feedingtime/`). Pushes to `main` trigger a production build automatically.

## ntfy Reminders

In `More`, enable feed reminders, enable ntfy, set the server, and add a private topic. Each logged feed schedules one next-feed reminder using the same ntfy sequence ID, so the next reminder is replaced when a newer feed is logged.

Use a hard-to-guess topic name because ntfy topics behave like shared secrets.

## Data

All normal app data is stored in this browser's `localStorage`. Use `History -> CSV` for spreadsheet export or `More -> Backup` for a JSON backup that can be imported later.

## Cloud Sync

The app stays local-first — it works fully offline and without an account. Optionally, in `More -> Cloud sync`, you can connect a Google Drive or OneDrive account so the same data follows you across devices (e.g. both parents' phones).

How it works:

- Data is stored as a single JSON file (`feeding-time.json`) in an **app-scoped folder** in your own cloud account. The app can only see that folder, not the rest of your drive.
- Sync runs on launch, when the app regains focus, when the network returns, and shortly after each edit. There is also a manual **Sync now** button.
- Merging is **record-level**: entries are merged by id, newest edit wins, and deletes are kept as tombstones so they propagate instead of reappearing from another device. Because the merge is order-independent, two devices always converge — there is no "last device clobbers everything" failure. Concurrent edits are fine; corrections and late logging are handled naturally.
- Credentials/tokens are stored only on the device (never inside the synced file). Timers are device-local and never synced.

### One-time setup

Cloud sync needs a public OAuth **client ID** for the provider, entered once per device under `More -> Cloud sync`. There is no client secret and no backend.

**Google Drive**

1. In the [Google Cloud Console](https://console.cloud.google.com/), create (or pick) a project and enable the **Google Drive API**.
2. Configure the OAuth consent screen (External; add yourself as a test user). The only scope needed is `.../auth/drive.appdata` (app data folder — no access to your other files).
3. Create an **OAuth client ID** of type **Web application**. Under *Authorized JavaScript origins* add the app origin (e.g. `https://baby.kazie.co.uk` and, for local testing, `http://localhost:5173`).
4. Copy the client ID (`...apps.googleusercontent.com`) into the app.

**OneDrive (personal Microsoft accounts)**

1. In the [Microsoft Entra admin center](https://entra.microsoft.com/) → *App registrations*, create a new registration. For *Supported account types* choose **Personal Microsoft accounts** (`Files.ReadWrite.AppFolder` is personal-account only).
2. Add a **Single-page application (SPA)** redirect URI matching the app exactly (e.g. `https://baby.kazie.co.uk/`, plus `http://localhost:5173/` for local testing). The SPA platform enables PKCE without a secret.
3. Under *API permissions*, add delegated Microsoft Graph permissions **`Files.ReadWrite.AppFolder`** and **`offline_access`**.
4. Copy the **Application (client) ID** into the app.
