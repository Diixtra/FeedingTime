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
- Installable PWA support when served over `localhost`, HTTP on a local network, or HTTPS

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

## ntfy Reminders

In `More`, enable feed reminders, enable ntfy, set the server, and add a private topic. Each logged feed schedules one next-feed reminder using the same ntfy sequence ID, so the next reminder is replaced when a newer feed is logged.

Use a hard-to-guess topic name because ntfy topics behave like shared secrets.

## Data

All normal app data is stored in this browser's `localStorage`. Use `History -> CSV` for spreadsheet export or `More -> Backup` for a JSON backup that can be imported later.
