# WISE AI — Data Security Notes (0.8.79)

Owner-facing record of where data lives, what reaches AI providers, and which
controls protect it. Update this file whenever storage, providers or secrets change.

## Principles

1. **Owner-only surfaces.** Every `/api/ai/*`, `/api/session/*` and `/api/connect/*`
   route requires an authenticated owner session. AI routes additionally require
   `Origin` match and the `X-Wise-Session: 1` header (CSRF defence).
2. **Least data to AI.** Only the current request, bounded chat history (16,000 chars),
   explicit attachments, explicit search excerpts and enabled Smart Memory recall are
   sent to model providers. OAuth tokens, private connector contents and API keys are
   never included.
3. **Secrets never in chat, client code or logs.** Provider secrets live only as
   Cloudflare Worker secrets. Error paths redact configured secret values before
   returning messages (`readAccountPlugin`). Inference failures log only error codes.
4. **Honest status.** The app never claims a capability or connection that is not
   configured; missing setup is named instead of denied.

## Data inventory

| Data | Where it lives | Protection |
|---|---|---|
| Chats & messages | Supabase (`wise_chats`, `wise_messages`) | Owner row policy (`wise_owner` check), session bearer tokens, API publishable key only |
| Sign-in session | HttpOnly cookie (`Secure; SameSite=Strict`) + Supabase auth | Login rate limit: 8 attempts / 5 min per IP |
| UI drafts, images, memory (device) | Browser localStorage / IndexedDB on the device | Device-local; cleared with site data; never auto-uploaded |
| OAuth / connector tokens (Drive, Gmail, Calendar, Dropbox, GitHub) | `WISE_CONNECTOR_KV` (owner Cloudflare KV) | KV scoped to the Worker account; tokens used server-side only; metadata-only reads, contents not sent to AI |
| Hosting sites | `WISE_HOSTING_KV` + public hosting origin | Published only after explicit owner checkbox; public by design |
| GitHub write token | Worker secret `WISE_GITHUB_WRITE_TOKEN` | Single repository; confirm dialog per push; content and path secret scans |
| Account-plugin keys (Supabase, Notion, Slack, Figma) | Worker secrets | Read commands only in owner session; Supabase writes require `service_role`; results never sent to AI |
| Model prompts | Not logged | Providers receive only the routed request payload |

## Browser & transport controls

- Static responses (`web/_headers`): CSP (`default-src 'self'`, no remote scripts),
  `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`,
  `X-Frame-Options: DENY` + `frame-ancestors 'none'`, `form-action 'self'`,
  `connect-src` limited to self + the Supabase origin.
- Generated website previews render in sandboxed iframes with their own strict CSP,
  `connect-src 'none'`, `no-referrer`.
- OAuth callback page uses a per-request CSP nonce.
- API JSON responses: `Cache-Control: no-store`, `X-Content-Type-Options: nosniff`.

## Abuse & cost limits (in-memory, per Worker isolate)

| Route | Limit |
|---|---|
| `/api/ai/plugin-public` | 30 requests / minute / user |
| `/api/ai/github-write` | 10 / minute / user |
| `/api/ai/developer` | 20 / minute / user |
| `/api/ai/project-builder` | 10 / minute / user |
| `/api/session/login` | 8 / 5 minutes / IP |

Limits reset if the isolate recycles; they are a burst guard, not a billing firewall.
Daily AI/image quotas remain the primary cost control.

## Push-to-GitHub guards

- Path must match a simple relative file path; credential-looking paths refused
  (`.env*`, `*.pem`, `*.key`, `id_rsa`, `.git/*`, `.ssh/*`, `credentials`, `.netrc`).
- Content refused when it resembles: private keys, `sk-…`, AWS `AKIA…`,
  GitHub `ghp_/gho_/ghs_…` and `github_pat_…`, Slack `xox…` tokens, 3-part JWTs.
- Per-push confirmation dialog shows repository and file path; one repository only.

## Secret inventory (Worker secrets — set with `wrangler secret put`, never in chat)

`OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `WISE_OPENAI_PAID_CONFIRMED`,
`WISE_ANTHROPIC_PAID_CONFIRMED`, `WISE_OPENAI_MODEL`, `WISE_ANTHROPIC_MODEL`,
`OPENROUTER_API_KEY`, `GEMINI_API_KEY`, `WISE_GEMINI_FREE_CONFIRMED`,
`WISE_GEMINI_MODEL`, `TAVILY_API_KEY`, `WISE_SEARCH_FREE_CONFIRMED`,
`WISE_YOUTUBE_API_KEY`, `WISE_CONNECTOR_FREE_CONFIRMED`,
Google/Dropbox/GitHub OAuth client id+secret pairs, `WISE_GITHUB_READ_TOKEN`,
`WISE_GITHUB_WRITE_TOKEN`, `WISE_GITHUB_REPOSITORY`, `WISE_GITHUB_WRITE_CONFIRMED`,
`WISE_SUPABASE_URL`, `WISE_SUPABASE_KEY`, `WISE_NOTION_TOKEN`, `WISE_NOTION_PARENT`,
`WISE_SLACK_BOT_TOKEN`, `WISE_FIGMA_TOKEN`, market keys under `WISE_MARKET_SETUP`
(`COINGECKO_API_KEY`, `COINMARKETCAP_API_KEY`, `FRED_API_KEY`, `TWELVEDATA_API_KEY`).

## Owner responsibilities

- Rotate tokens on suspicion; use least-privilege scopes (fine-grained GitHub tokens,
  read-only Supabase anon keys for reads, Slack bot scoped to needed channels).
- Keep `WISE_GITHUB_WRITE_CONFIRMED` and paid-engine flags set to `true` only while wanted.
- Treat RLS as the Supabase read boundary: the anon key is exposed to the Worker only,
  never shipped to browsers for these plugin calls.
- Never paste secrets into chat, prompts, issues or repository files.

## Known limitations

- Rate-limit state is in-memory per isolate (best effort) and not a substitute for
  provider-side quotas.
- KV connector tokens are stored as provided (not envelope-encrypted); KV is scoped
  to the Worker account.
- Chat data is not end-to-end encrypted; protection is transport + owner gating +
  database row policy.
- Link-only directory entries (Teams, Trello, Firebase, …) read nothing; that is a
  deliberate honest state, not an outage.


## Streaming, engine health and attachments (0.8.82)
- `/api/ai/chat` may stream SSE (`stream:true`). Events carry only reply deltas plus the final saved message; the same auth, origin and owner checks apply before any event is sent. A client abort cancels the connection and no partial message is stored.
- Engine attempt health (`eng:*` keys in WISE_CONNECTOR_KV) stores label, ok/error, timestamp, duration and counters — never prompts, tokens or secrets. Success writes are throttled to one per engine per 10 minutes; failures are always recorded with a 30-day TTL. Exposed only to the owner via `/api/ai/engine-health`.
- Attachments: one file per request, 6.2 MB cap on client and server, processed per request and not stored server-side; generated image cache is device-local and cleared on logout.

## Vercel deploys and hosting history (0.8.83)
- `/vercel deploy` sends only the website artifact HTML (UTF-8 → base64) to api.vercel.com with the owner token; no chat history, memory, prompts or secrets are included. Rate limited to 5 deploys and 10 list calls per owner per minute; errors are redacted.
- Hosting rollback/versions use owner-scoped KV only (`site:*` and `ver:*`, both metadata-checked to the owner); rollback requires explicit confirmation and never touches the chat artifact or private Worker secrets.
