# WISE AI external OAuth registry — Dropbox

Existing Google and GitHub flows remain intact. New external providers use `EXTERNAL_CONNECTORS` and the existing owner-authenticated connector routes. Each provider still requires its own registered OAuth client and audited metadata adapter. Adding a directory entry alone cannot enable access.

## Dropbox registration (once)

1. Open https://www.dropbox.com/developers/apps and create a scoped-access app. Select **App folder** (not Full Dropbox) to keep access limited. Enable only `files.metadata.read`. Disable file content, write and account scopes.
2. Register redirect URI `https://wise-ai.wismanangelo.workers.dev/api/connect/dropbox/callback`.
3. In the WISE AI Worker configure `WISE_DROPBOX_CLIENT_ID` (app key) and secret `WISE_DROPBOX_CLIENT_SECRET` (app secret). Existing KV binding, encryption key and free-plan flag remain required. Never commit credentials or paste them into chat.
4. After deployment, open Plugins → Dropbox, approve the official Dropbox consent, then return. WISE checks metadata access before storing an encrypted refresh token and adding Dropbox to Installed. The file listing is metadata only, up to 30 root items, not file contents or a full Dropbox browser. App-folder restriction depends on the registered provider configuration, which must be checked by the owner before enabling.
5. Test deny, success, refresh, listing, disconnect, and provider revocation in a real browser. Disconnect attempts token revocation and removes local access. If revocation fails, remove the app in Dropbox connected-app settings. Do not promote the branch without checking live OAuth behavior.

Official docs: https://docs.dropboxapi.com/dropbox-api/docs/get-started/authorization and https://docs.dropboxapi.com/dropbox-api/api-reference/user-endpoints/files/list-folder .
