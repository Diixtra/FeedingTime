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
