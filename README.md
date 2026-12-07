# WISE AI Core 0.2 — WISE STUDIO
First independent starter. Static web/PWA prototype; no external dependencies, no production credentials, no changes to ONYARO.

## Run
From this folder: `python -m http.server 8080 --directory web` then open `http://localhost:8080`. Or upload the web directory to a separate Cloudflare Pages project (static files, no build command). A secure origin is required for service-worker offline caching. The initial online visit is necessary. On a phone, browser support for installation varies.

## Working features
Chat-style navigation, local notes/history, independent project folders, search, light/dark themes, text attachments, JSON backup export/restore, and offline caching of application assets. The logo follows the WISE blueprint line mark. No AI model connected: messages are saved, not answered. Modules are labeled as planned and do not execute operations.

## Privacy
This version uses browser localStorage. No cloud storage, no login and no encryption yet. Backups are plaintext JSON. Do not store passwords, API keys, customer records or other confidential data. Clearing browser storage removes the workspace; export first.

## Next phase
Owner-only authentication and isolated backend, model integration with server-side secrets and explicit free-mode limits; add native Android APK build with signing key kept separately. No Android binary is included. Later modules: Developer Workspace, Deep Research, Creative Studio, Game Studio (many projects), Cyber Lab for authorized testing, WISE Connect (authorized VPN), Social Manager, WISE Academy offline tutor, privacy and encrypted backups.

## Core 0.2
The launch intro draws the original SVG mark with five sequential nodes and three continuous paths. It runs once per browser session, skips reduced-motion users and uses no video or sound. On mobile the sidebar blurs the full workspace, closes on outside taps or Escape and supports edge swipes. No data schema or authentication changes.
