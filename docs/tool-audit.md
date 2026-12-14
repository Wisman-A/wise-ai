# WISE AI tool audit — 0.8.74 (14 Dec 2026)

Offline audit of every tool surface: the More grid, the sidebar modules, the Connected Apps directory and every chat command. "Functional" means the code path exists and is reachable end to end; live provider calls still depend on the owner's keys, plan confirmations and Cloudflare deployment. No secret values are listed here.

## A. More grid — 16 tool cards

| Tool | Status | What works | What is honest about limits |
| --- | --- | --- | --- |
| WISE Agent | Functional | Composer agent mode, bounded plan + in-chat execution, /agent and /agent-web | No background tasks |
| Projects | Functional | Project folders, chat organization, rename/move/archive/export | Local + owner cloud only |
| Images | Functional | FLUX.1 studio, /image, visual review, image-to-image edit, download | No native layered editing |
| Videos | Functional | Frame generation via WISE Images → canvas ken-burns + crossfade → MediaRecorder WebM, preview and download | Browser must support MediaRecorder; silent video |
| Scheduled | Functional | Hourly/daily prompt jobs on the Worker cron (wrangler crons 17 * * * *), latest result kept in KV, create/list/delete in-app | One Worker isolate; results are plain text, no attachments |
| Developer Workspace | Functional | /api/ai/developer: review, explain, generate, edit bounded code (18k chars); Push to GitHub when the owner configures WISE_GITHUB_WRITE_TOKEN + WISE_GITHUB_REPOSITORY + WISE_GITHUB_WRITE_CONFIRMED=true (confirm-gated single-file commits) | Proposals only locally; push is hidden until configured |
| Project Builder | Functional | /api/ai/project-builder: multi-file starters, source view, ZIP export, safe preview | Backend execution not connected |
| WISE Hosting | Functional | Publish/list/unpublish via isolated wise-sites Worker; readiness diagnostics report exact missing settings | Needs WISE_HOSTING_ORIGIN, WISE_HOSTING_KV, free confirmation |
| Connected Apps | Functional | Directory of 50 entries, honest per-app status, public search, OAuth flows, health checks | See section C |
| Deep Research | Functional | /research two-pass bounded citations, evidence-only fallback | Up to search credits |
| Game Studio | Functional | Built-in Snake/Breakout/Memory play instantly; AI custom games via developer generator; sandboxed iframe (allow-scripts, CSP, no network); HTML download | Single-file HTML5 games only |
| Cyber Lab | Functional | Password strength scoring and code/config secret scan, 100% on-device (no network calls at all) | Static local checks, not a live penetration tester |
| WISE Connect | Functional | Token-gated webhook inbox: create endpoint, JSON/form/text posts, owner view of last 20, delete, 30-day TTL, 500 entries/hook, 120 req/h rate limit | Inbound only; no outbound automation |
| Social Manager | Functional | Draft planner: platform limits (X/Instagram/LinkedIn/Facebook), caption templates, localStorage, export .txt | No auto-posting — social APIs not connected, by design |
| WISE Academy | Functional | Six lessons with quizzes, best-score progress in localStorage, practice prompts that open in chat | Curated content, not a live tutor |
| Customize | Functional | Settings: themes, voice, routing, memory, policies | — |

History: 0.8.74 made the concept modules open honest showcases; 0.8.80 built all seven into working features (table above). All 16 cards are functional. Honest limits remain in the last column.

## B. Chat commands — all verified present in code

| Command | Route | Notes |
| --- | --- | --- |
| /gpt, /claude | Power engines | Free by default (GPT-OSS 120B / Qwen 3.8); paid upgrade behind keys + confirmation; automatic fast web data when the owner's web permission is on |
| /openrouter | External free | Key required; current question only |
| /search, /visual | Tavily 2.0 | Free-plan flag + key + consent |
| /research | Deep research | Bounded two-pass |
| /agent, /agent-web | WISE Agent | Bounded, in-chat |
| /website, /website-edit | Live artifacts | Workspace preview/code/edit/publish |
| /project | Project Builder | Full-stack starter with ZIP |
| /image | Image studio | FLUX.1 + visual review |
| /market <app> <pair> | 9 market apps | binance, kraken, coinbase, dexscreener, frankfurter, coingecko, coinmarketcap, fred, twelvedata |
| /plugin <app> <query> | Public plugins | wikipedia, openlibrary, pypi, gitlab, youtube, github (owner/repo) |
| /plugins | Status | Reports saved connector state |
| /remember, Kumbuka kwamba… | Smart Memory | Owner-controlled recall |
| /edit (attachment flow) | Attachment analysis | Vision/document/video sampling |

## C. Connected Apps directory — 50 entries

### C1. Public, no setup (10) — work immediately
GitHub (public repo browse + import), GitLab, Wikipedia, Open Library, PyPI, Binance, Kraken, Coinbase, DEX Screener, Frankfurter.

### C2. Owner key required (11)
- YouTube — `WISE_YOUTUBE_API_KEY`
- Twelve Data (Gold) — `WISE_TWELVEDATA_API_KEY`
- Supabase — `WISE_SUPABASE_URL` + `WISE_SUPABASE_KEY` (0.8.78: tables, describe, select rows, service-role inserts via /plugin)
- Notion — `WISE_NOTION_TOKEN` (+ optional `WISE_NOTION_PARENT` for page creation; share pages with the integration)
- Slack — `WISE_SLACK_BOT_TOKEN` (channels list/history + post; invite the bot to channels)
- Figma — `WISE_FIGMA_TOKEN` (file structure summary at depth 3)
- Firebase — `WISE_FIREBASE_PROJECT` + `WISE_FIREBASE_SERVICE_ACCOUNT` (0.8.81: list collections, read documents, add documents via Firestore REST with service-account JWT signing)
- Trello — `WISE_TRELLO_KEY` + `WISE_TRELLO_TOKEN` (0.8.81: list boards, read cards by board, create cards)
- CoinGecko, CoinMarketCap — their demo/API keys
- FRED — `WISE_FRED_API_KEY`
All gated by `WISE_MARKET_KEYS_FREE_CONFIRMED=true` (market) or the connector free flag (YouTube). Status shows "Owner API key required · Read only".

### C3. OAuth read-only connectors (5) — need one-time owner setup
Google Drive, Gmail, Google Calendar (docs/connectors.md), Dropbox (docs/external-oauth-setup.md), GitHub private selected repo (docs/connectors.md). Until configured the detail status reads "Not connected · Owner OAuth setup required" (clarified in 0.8.74). Data is metadata-only; nothing is sent to AI.

### C4. Trading website-only (7) — honest research route
TradingView, GoCharting, MT5, Forex Factory, Investing.com, CME, Myfxbook: "Official website · Direct feed not connected". The "Research in chat" action drafts a consent-based public web research request — not a datafeed.

### C5. Link-only, not integrated (17) — honest state until built
Outlook, Canva, Cloudflare, Teams, OneDrive, Asana, Linear, Vercel, Netlify, Spotify, Instagram, Facebook, WhatsApp, Telegram, HeyGen, Adobe Express, Microsoft 365, Google Maps (and any other directory entry without a handler): "Website only · Integration not available". These open the official site only; no account data is read. They keep showing as unavailable until a dedicated, audited integration is built — this is by design, not a bug. (Supabase, Notion, Slack and Figma graduated in 0.8.78; Firebase and Trello in 0.8.81.)

## D. Coding / creative / hosting paths

- **Coding**: Developer Workspace (review/explain/generate/edit), Project Builder (multi-file + ZIP), GitHub public browse/import, full-stack `/project` cards with source + preview, `/gpt` and `/claude` power replies for explanation and refactoring help.
- **Creative**: Images studio with supervised creation and visual review, reference editing, local quota-free photo adjustments, visual choice references and public image examples.
- **Hosting**: Website Live Artifacts workspace (preview, code, edit, publish) → WISE Hosting publish with reviewed digest, readiness diagnostics listing exact missing settings, manage/unpublish in More > WISE Hosting.

## E. Recommended owner setup order (production)

1. Confirm free flags: `WISE_FREE_PLAN_CONFIRMED=true` (inference), `WISE_SEARCH_FREE_CONFIRMED=true` + `TAVILY_API_KEY` (search).
2. Hosting: dedicated KV + `WISE_HOSTING_KV`, `WISE_HOSTING_ORIGIN`, `WISE_HOSTING_FREE_CONFIRMED=true`, deploy `hosting-worker.js` (docs/hosting.md).
3. Optional market keys (docs/connectors.md) and `WISE_MARKET_KEYS_FREE_CONFIRMED=true`.
4. Optional OAuth connectors per docs/connectors.md (separate client IDs, encrypted KV, restricted scopes).
5. Optional paid power engines: `OPENAI_API_KEY` / `ANTHROPIC_API_KEY` + `WISE_*_PAID_CONFIRMED=true` (commands stay free without them).

## F. Capability notes (0.8.75)

- Ordinary chat main engine is Qwen 3.8; Gemma serves greetings and voice, GPT-OSS serves code and math.
- The shared system prompt lists authoritative APPLICATION CAPABILITIES so the model answers capability questions with real tools and missing-setup names instead of claiming a tool-less sandbox.
- Firebase and similar account-write services are intentionally absent: they require separately provisioned owner credentials and a defined use case; never paste service-account keys into chat.

## G. Verification performed

- `node tests/release-smoke.cjs` — 52 offline checks (syntax, routing, gates, version consistency, power engines, hosting readiness).
- Functional mock tests for power-engine request shapes, free-fallback labels and consent gating.
- Command coverage cross-checked against worker routes (section B) and directory handlers (section C).
- Live OAuth, provider, payment and deployment tests remain separate and require the owner's keys and devices.
