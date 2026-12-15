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

## Core 0.3: owner cloud preview
The dashboard is locked until email/password authentication succeeds AND the signed-in UUID exists in `public.wise_owner`. No self-registration UI, no secret/service key in the browser. Session access token stays in memory; reload or expiration requires sign-in. The cloud UI saves chats, projects, and manually entered memory; automatic recall and AI calls are disabled. Export is unencrypted JSON; local 0.2 data remains on the device and is not automatically uploaded. The latest 500 messages per chat and 1000 recent chats/projects are displayed; cloud export paginates. The owner must first be created in Supabase Auth and enrolled by a database administrator. Disable public signup in Auth settings before deployment. No live test completed until an owner exists.

## Cloudflare Workers deployment
Use the separate `wise-ai` Worker connected to this repository's main branch. Leave build command blank, use `npx wrangler deploy` and repository root as working directory. Wrangler serves `./web` static assets, including security headers. No ONYARO configuration is used.

## Core 0.4.2 — persistent owner session and automatic safe updates
Same-origin Worker session endpoints validate owner access and hold the rotating refresh token in a Secure, HttpOnly, SameSite=Strict cookie with a rolling 30-day lifetime. The frontend holds only the short-lived access token in memory. Auth requests use a browser lock where supported. Session restoration happens on launch, refresh before token expiry, and reconnection after network loss. Logout revokes the current Supabase session where possible. Valid sessions can still end due to revocation, cookie deletion or server session policies. Version polling every 60 seconds checks a noncached version manifest and reloads only when not busy, no draft/password is present and no sidebar is open; active chat selection is restored after the reload. First deployment of this version requires one sign-in and a navigation/reload from older clients. No database changes.

## Core 0.5.0
Qwen3 Workers AI endpoint, owner-checked, recent conversation context and stored assistant replies. Inference is disabled until runtime variable WISE_FREE_PLAN_CONFIRMED=true is explicitly set after verifying Workers Free and accepting cloud processing of conversation context. Do not enable on a paid account. Existing provider registry remains disabled. No schema changes. Deployment needs AI binding permission. Plain-text replies, no automatic inference retries.

## Core 0.5.1
Replace retired Qwen3-30B-A3B with Cloudflare-hosted Google Gemma 4 26B A4B, with thinking disabled for routine chat. Preserve the explicit free-plan guard and existing runtime settings. Inference errors are categorized without logging prompts or tokens. No database changes.

## Core 0.5.2
Concise language-aware responses, optional device TTS, keyboard-aware main navigation, basic safe Markdown, explicit FLUX.1 image generation via More > Images. Shared Workers AI quota; generated images are temporary unless saved. Not web image retrieval, uploaded image analysis, or live voice mode. No schema changes.

## Core 0.5.3
Response actions: copy, session-only feedback, device read-aloud, explicit native text sharing, private branch, and latest-reply retry (updates only after successful inference). Chat sharing is text, not a public hosted link. Header voice mode is turn-based browser speech recognition and synthesis, not realtime streaming. Original branch remains intact. No database changes.

## Core 0.5.4
More is a dedicated searchable card grid with existing tools and honest unavailable states. Dot is a separate private chat, identified by reserved title, using the existing Gemma engine and a planning prompt; it cannot run background tasks. The two chat views are retained in memory when switching. No schema changes. Voice remains device/browser dependent.

## Core 0.5.5
Context-sensitive conversational tone and emoji guidance for both Home and Dot, within the existing single inference request. No extra model calls or mood profiling/storage. Emotional cues are tentative; serious or professional discussions avoid decorative emoji. Explicit user preferences take precedence. Dot instructions are merged into a single system message for model compatibility. No database or UI changes.

## Core 0.5.6
Hands-free sequential voice call UI, automatic listening after playback, language selection, pause/end, 20-turn/10-minute per-call caps, stops on hidden tab. Browser speech recognition (permission required) and Cloudflare Aura-2 cloud speech for English/Spanish, with device speech fallback. Swahili output still requires a compatible device voice. Shared free AI quota and owner guard remain. No full-duplex speech or automatic interruption. No schema changes.

## Core 0.5.7
Swahili speech uses the server-side ELEVENLABS_API_KEY secret and eleven_v3, with the default George voice from the official API quickstart (optional ELEVENLABS_VOICE_ID override). The API receives only the text selected for playback, not microphone audio. No automatic ElevenLabs calls beyond requested playback or enabled voice mode. Keep the restricted key credit limit and free plan; generated audio is for personal/non-commercial use with ElevenLabs attribution. Existing Cloudflare English/Spanish speech and device fallback remain. Browser speech recognition still handles microphone input. Dot defaults to Swahili in call language selection. No schema changes. Live audio and account credits are not verified by code checks.

## Core 0.5.8
True-black OLED dark palette across Home, sidebar, Dot, More, composer and voice call. Light-mode palette, layouts, authentication, database and AI integrations unchanged. Browser/PWA theme color updated.

## Core 0.5.9
Startup displays the original WISE logo instead of a sign-in flash while the existing secure cookie is verified. Temporary connection errors stay on the startup screen with retry; confirmed missing/expired/revoked sessions or explicit sign-out show login. Owner checks and secure rolling cookie remain. Preserve a rotated refresh cookie on transient owner verification failure without granting workspace access. No password storage or new session duration. Automatic retry on startup and network recovery. No UI theme, AI or database changes.

## Core 0.6.0
Smart greetings for Africa/Dar_es_Salaam time, fixed Tanzania holidays and calculated Easter. Lunar holidays are not predicted until officially verified dates are added. No greeting API calls. Smart Memory settings allow owner to add/edit/delete and toggle recall. Existing RLS and tables; no schema changes. Opt-in recall uses relevant saved entries and limited recent cross-chat user text on explicit recall requests, within the existing inference. Not automatic extraction or full-history semantic search. Deleting a saved memory does not delete original conversations. Do not save credentials.

## Core 0.6.1
Custom vector WISE AI wordmark on splash, login, sidebar and header (original W symbol retained). Sora headings and Inter body via Google Fonts with local system fallbacks; fonts require network on first load, no AI credits. One emoji and an accessible time/holiday color per greeting; black OLED and light themes preserved. No data, memory, session or AI engine changes.

## Core 0.6.2
Approved distressed WISE AI lettering extracted from the accepted artwork as a small embedded monochrome alpha mask; no external font or video needed for the wordmark. The original W logo geometry is preserved and enlarged on the splash. Six bats fly together while the complete smaller title descends in one motion; the W draws more slowly. The animated first launch lasts 3.2 seconds minimum while secure session restoration proceeds concurrently. Reduced-motion and repeat-session static splash remain. No AI, database, authentication or chat behavior changed.

## Core 0.6.3
Symbol-only WISE startup and home header; original W drawing retained. Six bats swoop around the symbol, fade into darkness, then leave only the original W. The sidebar/login retain the approved horror wordmark. Existing 3.2-second first-launch timing, static repeat-session splash, reduced-motion handling, secure session restoration, and dark/light themes remain unchanged. No AI or database changes.

## Core 0.6.4
Explicit one-message web search via globe toggle or /search prefix. Requires TAVILY_API_KEY as a server secret and WISE_SEARCH_FREE_CONFIRMED=true only after confirming Tavily Researcher Free, no paid overage. One basic search per requested reply, no automatic search or paid fallback. Only query text is sent to Tavily; avoid private data. Up to five bounded HTTPS source snippets ground the existing model request; links are server-sourced and persisted in reply content. Search failures return explicit errors rather than fabricated current answers. No schema changes; normal chat and session behavior retained. Search and model credits are separate. No live search test until key is configured.

## Core 0.6.5
Search 2.0: one basic Tavily query, date-aware news topic and optional recency filter, six bounded excerpts, current local date in model context, complete-answer instructions and 2400-token non-voice search output budget. Query-pattern-based optional related images (up to three) are loaded directly from HTTPS publishers with no referrer; unavailable images disappear. Publishers may see visitor IP; image relevance and availability are not guaranteed. Compact expandable source list and inline citations, safe text-only comparison tables, copy/share omit internal metadata. Existing source records remain compatible. No extra provider, schema or authentication changes; longer answers consume more existing AI quota. No live search execution in this commit.

## Core 0.6.6
WISE Auto multi-model routing via the existing Cloudflare AI binding: Gemma 4 for routine/voice, Qwen 3.8 27B for web-grounded/long/short contextual follow-up and retry, GPT-OSS 120B for coding and mathematics. Rules are heuristic; no parallel ensemble or guaranteed accuracy. A failed or empty result permits one alternate attempt, except quota/billing/rate-limit errors. No new API keys, paid plan, gateway, or external providers. All inference shares the existing free allowance. UI status reports actual responding model. Search sources and voice/session behavior remain intact. Production availability still needs an authenticated inference test.

## Core 0.6.7
Smart Tool Routing recognizes explicit public-image requests, web searches and selected fresh-news phrases without pressing the globe. Generic image follow-ups can use a bounded recent user-supplied topic (not an assistant's guessed country); the exact contextual query is shown for consent before transmission. No context is taken from other chats. Cancel leaves the draft intact. Image-generation/edit requests remain distinct. Image-only Tavily results are supported, missing or broken images are explicitly reported, and the model knows the app can render retrieved images. One basic search per approved request, existing free guard and model router retained. Routing is heuristic, not comprehensive; production testing required.

## Core 0.6.8
Image capability repair: exact common Swahili/English image capability questions receive an authoritative application-level answer without consuming model inference. All models receive accurate tool capability instructions. Clear image creation prompts (including /image) in the chat composer open the existing image studio with the prompt prefilled; generation still needs explicit confirmation, uses the existing FLUX.1 engine and shared daily quota, and produces a downloadable transient image in the studio. The original chat draft is retained and no image is automatically stored in chat history. Public web-image searches remain separate. No claims of image editing or uploaded-image analysis. No new secret, database or provider. Routing is heuristic; production device test remains required.

## Core 0.6.9
Read-only owner blueprint viewer in Settings. Content is fetched on demand from the separately RLS-protected wise_blueprints table; not bundled, not included in ordinary memory retrieval or standard export. Logout and close clear the DOM, stale async reads are discarded. Actual blueprint content is not committed. No public gateway changes.

## Core 0.7.0
Home retains the header W only. Cloud-backed pinned/archived chat and project fields, action dialog and long press, rename, move, export, duplicate chat, confirmed delete. Project delete preserves its chats via existing foreign key ON DELETE SET NULL; chat delete cascades its messages. Archive is organization, not encryption or locking. Model attribution persisted; existing Gemma/Qwen/GPT-OSS router tuned for short greetings vs complex work, routine greeting memory fetch skipped, reply generation starts concurrently with timestamp update, full list refresh removed from the send path. Generic 'picha ya mtu nataka' opens existing image studio rather than spending Tavily credits; studio supports another generation and download. No new provider keys or paid plan; no streaming, actual photo editing, secure chat lock or background tasks in this release. Production device test required.

## Core 0.7.1
Mobile glass sidebar: full-screen 30px backdrop blur, transparent sidebar with gradual edge tint, no edge shadow, border or footer divider. Controls remain sharp and tap-outside strip remains accessible. Both themes supported. No database, model, menu or authentication changes.

## Core 0.7.2
Reduced sidebar WISE AI wordmark width from 112px to 78px. Original W mark, glass fade, login and all other layouts unchanged.

## Core 0.7.3
Simplified voice screen: compact expandable privacy disclosure, short provider attribution and explicit microphone confirmation, retained language selector and original mascot. Shortened nonessential chat, memory, Dot and image-screen copy without hiding capability limits. No engine or data changes.

## Core 0.7.4
Neutral Swahili and English exact-match greetings are served directly by WISE Tools, without model inference. Shared model instructions prohibit unsolicited nicknames, late-night teasing and assumptions about personal routines. Longer messages still use normal context-aware routing. UI unchanged.

## Core 0.7.5
Restore natural model-generated greetings and context-appropriate humor in WISE AI per owner clarification. Image capability shortcuts and all existing model routes remain. Greetings again use the shared AI quota. No UI or database changes.

## Core 0.7.6
Strict user-scope instructions across chat engines. Attachment analysis through the plus button: JPG/PNG/WebP/BMP (12 MB, resized), exported design previews, MP4/WebM/MOV (40 MB, <=5 minutes, six timestamped visual samples, no audio), PDF/DOCX/XLSX/ODT/ODS (2 MB, Cloudflare Markdown conversion, <=24k extracted characters), text/code (100 KB/24k characters). Owner-authenticated analyze endpoint uses existing Gemma vision/text, one inference per file; no additional subscriptions or Tavily search. Original files are transient and not saved; only question, filename marker and analysis are stored. Reattach for further visual inspection; generic retry is disabled for attachment replies. No native PSD/AI/Figma project parsing, editing or full video/audio generation. Browser codec support and model runtime require real-device testing.

## Core 0.7.7
Capability-aware attachment routing: Qwen 3.8 for sampled video and complex design/OCR requests, Gemma 4 for routine images, GPT-OSS 20B for document/text analysis and GPT-OSS 120B for code/math. One selected model per request; at most one compatible fallback on failure, never on quota/rate/billing errors. The actual answering model is stored and displayed by the existing client. No UI, database, subscription or upload-limit changes. Model selection is rule-based; real inference/latency testing remains required. All Cloudflare inference shares one free quota.

## Core 0.7.8
Optional OpenRouter free integration: when an OpenRouter key is configured and the owner enables intelligent routing, explicit requests may use the free openrouter/free model with data collection denied. Automatic web search and ordinary chat remain on the existing Cloudflare engines, and an external failure falls back to the current engine. No paid provider, database or UI redesign.

## Core 0.7.9
Intelligent free routing: heuristic engine selection for each chat request across the existing free Cloudflare models, with OpenRouter only when explicitly allowed. Language tags, search, image and voice behavior are unchanged. No new key is required for local routing.

## Core 0.8.0
Smarter web search and direct links: official-website requests in Swahili and English are recognized, sources ranked with authority scoring, and answers list the top matching domains with a check-the-domain caution instead of guessed URLs. The existing Tavily free-plan gate and consent apply; no fabricated links.

## Core 0.8.1
Source-grounded news and web consent: news answers require actual source excerpts, publication dates are distinguished from event dates, and undated reports are not presented as today's news. Automatic searches still require the existing web consent dialog. No date verification is implied.

## Core 0.8.2
Remove browser popups: native confirm/prompt popups replaced by the in-app wiseAction confirmation dialog with optional details input (Continue/Save). Session clearing and logout close all dialogs as before.

## Core 0.8.3
Direct chat image generation: clear image requests in chat are prepared into an English FLUX.1 prompt (translating Swahili when needed while preserving subject, layout, colors and requested lettering) and generated directly in the conversation through the existing image engine and shared quota.

## Core 0.8.4
Studio subject guard and visible version: a requested studio resolves to a physical place rather than a portrait, objects and places are never converted into people, and prompt translation rejects subject mismatches explicitly. The release version is visible in the interface.

## Core 0.8.5
Fix chat image routing and progress: explicit /image commands always force generation, negative phrases such as "bila kutengeneza" or "how to create" are excluded from image intent, and image progress status is corrected.

## Core 0.8.6
GPT-OSS creation head: image prompt preparation runs through the GPT-OSS creation head, and short continuations such as "tengeneza sasa" or "create it now" continue the previous image request.

## Core 0.8.7
Supervised image creation and visual review: prepared prompts follow strict subject and lettering rules (vehicle branding, cargo, signage) and generated images pass a visual verification step; failed verification returns an explicit error instead of delivering a wrong image.

## Core 0.8.8
Gemini vision and resilient review: optional Gemini vision participates in image review when configured, and review parsing tolerates different response shapes. Existing verification and error handling remain.

## Core 0.8.9
Image viewer and original image editing: in-chat image viewer with an explicit Edit action; image-to-image edits preserve identity, pose, lettering and unrelated content, with bounded dimensions (256–1536, multiples of 16) and validated base64 input.

## Core 0.8.10
Fix attachment layout: composer attachment layout and menu presentation corrected; attachment limits and analysis behavior unchanged.

## Core 0.8.11
Improve reference image editing and review: edited results are compared against the original image and the requested edit by a vision review step, improving edit accuracy with bounded review.

## Core 0.8.12
Immediate edit submission and local text rendering: edits submit without extra delay, text-only requests carry an explicit preservation instruction, and local text rendering issues are fixed.

## Core 0.8.13
Stronger editing engine and bounded fallback: edit stages run under explicit per-stage timeouts with a single bounded fallback; quota and rate-limit errors are not retried.

## Core 0.8.14
Fix image chat saving: generated and edited images persist correctly into chat history after completion.

## Core 0.8.15
Direct attachment menu: attachment options open directly from the composer plus button without extra navigation.

## Core 0.8.16
Precision image edits: the selected region survives mobile resize and unsaved edits are guarded against accidental loss.

## Core 0.8.17
Fix cached image upload and edit retry: stale attachment reads are guarded, camera MIME names are supported, and edit retry behaves correctly.

## Core 0.8.18
Resilient Android image import: more tolerant image reading for Android browsers and camera file sources.

## Core 0.8.19
Quota-free photographic adjustments: explicit photographic adjustment requests are applied locally on the device without consuming AI quota and are labeled as local edits; additional edits in the same request are never discarded.

## Core 0.8.20
Multi-engine intelligence and optional Gemini review: settings expose OpenRouter intelligent routing and optional Gemini text and review as per-device preferences, showing which providers are configured. Local routing continues to work without external keys.

## Core 0.8.21
Bounded Deep Research: two-pass research with a deduplicated bounded source list and citation safeguards; research failures return evidence-only answers from supplied sources instead of invented findings.

## Core 0.8.22
Bounded autonomous agent: WISE Agent produces a plan, performs bounded local arithmetic and executes steps in chat, reporting the actual plan and completion. No background tasks or external actions.

## Core 0.8.23
Visible Agent composer mode: agent mode is clearly indicated in the composer so drafts are attributable.

## Core 0.8.24
Developer Workspace V1: authenticated developer endpoint for review, explain, generate and edit actions over bounded code (max 18,000 characters) in selected languages; returns proposals only, with no file system access.

## Core 0.8.25
Multi-file Project Builder: authenticated multi-file project proposals with validated relative paths and an allowlist of file extensions, bounded per request.

## Core 0.8.26
Chat-native Live Artifacts: replies can carry HTML artifacts that render in chat — static preview first, scripts only on explicit Run — with contextual revisions; website requests route through the existing website generation path.

## Core 0.8.27
Opt-in public website hosting: owner-only publish, list and unpublish through a separate public Worker and dedicated hosting KV, requiring free-plan confirmation, a valid HTTPS origin separate from the app, and a reviewed artifact digest before publication. Activation steps in docs/hosting.md; published pages carry a restrictive CSP. KV propagation and the site limit are best-effort.

## Core 0.8.28
Compact website citations: website answers render citations compactly instead of long inline link dumps.

## Core 0.8.29
Smart source icons: source favicons load only from valid public https hosts (no local, internal, .onion or non-public domains), with safe fallbacks and length limits.

## Core 0.8.30
Smart Memory and contextual language: explicit memory commands (Kumbuka kwamba…, /remember, memory status questions) take precedence over image, search and agent routing, with an enable confirmation that warns against saving secrets; system instructions add understanding of informal Kiswahili, slang, typos and mixed-language shorthand.

## Core 0.8.31
Interactive follow-up choices: when a real decision is needed the model ends replies with 2–5 short distinct options followed by "Chagua moja." or "Choose one.", rendered as clickable choices; replies beginning "Nimechagua:" or "I choose:" continue with the selection. Ordinary lists stay plain text.

## Core 0.8.32
Visual choice references: choice sets about visual topics offer an optional image-example action that states its exact search-credit cost before running; sensitive options never trigger it.

## Core 0.8.33
Direct visual explanations: bounded detection of visual curiosity questions (appearance, style, comparisons) routes to the existing public image search directly, with strict exclusions for private, sensitive, creative-generation and technical topics.

## Core 0.8.34
Public GitHub connected app: /plugin github owner/repo lists a public repository file tree through the public GitHub API with strict path validation and extension filters; no authentication and no private access.

## Core 0.8.35
Full-screen Plugins directory: searchable full-screen directory of app connectors grouped by category with honest status labels (public access, website only, setup required) and per-app detail views.

## Core 0.8.36
Trading analysis plugins: trading entries (Binance, DEX Screener, Frankfurter and directory references) use public read-only GET endpoints with SVG snapshot charts; no order, balance, transfer or login endpoints exist.

## Core 0.8.37
Read-only market chat and Google Drive OAuth: natural-language and /market chat routing for supported public market pairs (automatic crypto symbols restricted to supported quote pairs), plus the opt-in Google Drive metadata-only OAuth connector (PKCE, owner-bound encrypted state, callbacks through the private worker) documented in docs/connectors.md. No file contents are sent to AI.

## Core 0.8.38
Gmail and Calendar read-only connectors: separate dedicated OAuth clients per connector (duplicate client IDs rejected); Gmail uses the restricted metadata scope and shows up to eight inbox headers without bodies; Calendar shows up to 30 upcoming primary-calendar events in the next 30 days; explicit List requests only and no private data sent to AI. Setup in docs/connectors.md; Google testing-mode tokens can expire after seven days.

## Core 0.8.39
Show missing OAuth configuration: connector readiness reports the exact missing settings (official origin, free-plan flag, KV binding, client ID and secret, 64-hex encryption key, separate client per connector) without exposing secret values.

## Core 0.8.40
Improve OAuth exchange recovery: typed connector errors make token exchange failures safe and actionable, with corrected Drive listing behavior.

## Core 0.8.41
Public policies and OAuth feedback: public information and policy pages (about, privacy, terms) are linked from login, and OAuth errors show clearer feedback without parallel status refresh races.

## Core 0.8.42
Fix Workers OAuth fetch compatibility: OAuth exchanges use the secure fetch redirect mode required by Cloudflare Workers (fetch_redirect_error compatibility flag).

## Core 0.8.43
Premium Google Drive metadata browser: richer Drive-style workspace browsing for connected metadata only; no file contents, edits, uploads or deletions.

## Core 0.8.44
Connected Apps hub and selected GitHub repository: real server-backed plugin status, a Connected Apps hub, and private browsing of one selected repository via a fine-grained read-only token (names and folders only; token-bound marker in KV; no private source contents sent to AI), with setup steps in docs/connectors.md.

## Core 0.8.45
Scope glass icons to native WISE tools: plugin logos are restored to their original artwork while the glass icon treatment applies only to native WISE tool icons.

## Core 0.8.46
Water glass outline for original app logos: subtle water-glass frames around plugin logos without replacing original brand artwork.

## Core 0.8.47
Refined native navigation icons: unified WISE control and navigation icon set across the interface.

## Core 0.8.48
Subtle 3D interface motion: finite, compositor-friendly 3D card motion limited to visible cards and disabled for prefers-reduced-motion.

## Core 0.8.49
Light Mode brand frame and Settings polish: the original framed logo is restored in light mode and settings rows (routing, web permission, Gemini) get aligned icons and labels.

## Core 0.8.50
Unified plugin workspace layout: plugins share a Google Drive-style workspace layout; switching between public and private repository access clears the previous workspace first.

## Core 0.8.51
YouTube public video search: public video search through the YouTube Data API with a restricted server key (WISE_YOUTUBE_API_KEY), shown as public access when configured; owner setup required, search results only.

## Core 0.8.51.1
Full-stack project fix: generic web-app requests route to contextual chat instead of unrelated search results, and full-stack choices produce complete project artifacts rendered as cards with source files, ZIP download and safe preview.

## Core 0.8.51.2
Trading provider update: Binance USD symbol errors fixed with explicit USDT alternatives, independent Kraken same-pair candles as fallback, a verified-source adapter chain with same-pair fallback, accurate setup notes for every listed trading app, real line breaks and precise input errors in market snapshots, and a consent-based public research route for external trading platforms.

## Core 0.8.51.3
Gold analysis: gated XAUUSD intraday gold analysis with explicit source and ATR, documented UTC intraday output separate from exchange timezones, exposed in the trading directory and natural-language routing.

## Core 0.8.65
Unified release reconcile: the version history was reconciled to the unified release line, which is why the sequence moves from 0.8.51.3 to 0.8.65. This release lands the cinematic tool showcase system (16 tools with local interactive demonstrations and 48 scenes), the in-app website preview workspace, the external connector registry (Dropbox metadata OAuth setup in docs/external-oauth-setup.md), GitHub App OAuth setup (docs/github-app-setup.md), integration and plugin health checks, cinematic media documentation (docs/cinematic-media.md), and the offline release smoke suite (tests/release-smoke.cjs).

## Core 0.8.66
Unified release with browser-tested preview lifecycle: prevents parallel inline website scripts and stops hidden previews; adds reproducible offline Chromium tests for the website preview lifecycle (tests/preview-browser.py) and persists the offline regression smoke checks.

## Core 0.8.67
Autonomous cinematic action and workspace handoff: autonomous typed-cursor choreography replaces looping posters, compact cinematic camera layers add type styling and zoom handoff, and the connected-app network graph animates after typing completes.

## Core 0.8.68
Spatial CSS 3D cinematic engine: flat cinematic panels replaced by a persistent spatial camera rig — shared perspective camera, extruded device and independently positioned CSS 3D planes — with per-tool camera paths, depth-separated imagery, kinetic titles, synchronized progress transitions, compact mobile layouts, and a cut that connects to the existing tool interfaces.

## Core 0.8.69
Reliable tool handoff: prevents stalled cinematic handoffs and preserves research drafts across tool launches; permanent regression checks cover both.

## Core 0.8.70
Context and memory continuity: continuation stays anchored to the current chat, bounded history expands (recent messages in chronological order, history capped at 16,000 characters), artifact parsing is not repeated, and bare continuation requests skip unnecessary memory database reads; regression tests included.

## Core 0.8.71
Hosting readiness diagnostics: hosting activation reports the exact missing settings (public origin, free-plan confirmation, KV binding) without exposing secrets or bypassing permission checks, with actionable errors in the existing interface and fail-closed tests. Also configures the isolated WISE Hosting KV namespace and the deployable public wise-sites Worker (wrangler.hosting.jsonc) separate from connector storage.

## Core 0.8.72
Cinematic website workspace: cinematic website requests must ask for genuine CSS 3D camera scenes, and generated websites open in an isolated artifact workspace with preview, code, edit and publish actions; dedicated workspace styling and regression checks cover cinematic intent and sandbox handoff.

## Core 0.8.73
Power engines with a free default: explicit /gpt and /claude chat commands work immediately at zero cost. /gpt runs on GPT-OSS 120B and /claude runs on Qwen 3.8 through the existing Cloudflare free tier with the same bounded chat history as ordinary replies; the answering model is labeled honestly (GPT-OSS 120B · Free or Qwen 3.8 · Free). The owner may optionally upgrade the same commands to real paid engines — OpenAI GPT-6.3 Astra (default model ID gpt-6.3-astra) and Anthropic Claude Fable 5.2 (default claude-fable-5-2) — by storing OPENAI_API_KEY or ANTHROPIC_API_KEY as Worker secrets and confirming paid usage with WISE_OPENAI_PAID_CONFIRMED=true or WISE_ANTHROPIC_PAID_CONFIRMED=true after reviewing current per-token pricing; optional WISE_OPENAI_MODEL and WISE_ANTHROPIC_MODEL text variables override the default model IDs. Paid use additionally requires a per-device toggle or "Send this question once" in the Intelligent routing dialog; free use needs no extra consent. The current question plus this chat's bounded recent text (the existing 16,000-character history) is sent to the chosen engine; saved memory, attachments and search context are not included, and no automatic paid routing exists — every power request must be an explicit command. Paid requests make one attempt with explicit key, rate-limit, model and availability errors and no silent fallback between paid providers; quota errors return the existing AI daily-limit message. Provider model IDs and pricing change independently; verify them in the OpenAI and Anthropic dashboards before enabling. Cloudflare free-plan inference, search, voice, image, hosting and connector behavior is unchanged. No live paid inference test was run in this release.

## Core 0.8.74
Tool audit and honest navigation: every tool surface was audited offline and documented in docs/tool-audit.md — 16 More-grid cards (9 functional, 7 honest concept showcases), 15 chat commands, and all 50 Connected Apps entries (10 public without setup, 5 owner-key gated, 5 OAuth read-only, 7 trading website-research routes, 23 link-only by design). The sidebar now opens the same cinematic showcase for concept modules (Videos, Game Studio, Cyber Lab, WISE Connect, Social Manager, WISE Academy) instead of a bare "Not connected yet" toast, so the status label inside the showcase explains the limit. Unconfigured OAuth connectors show "Not connected · Owner OAuth setup required" instead of a bare "Not connected". Coding, creative and hosting paths (Developer Workspace, Project Builder, GitHub import, Images studio, Live Artifacts workspace, WISE Hosting readiness diagnostics) are verified reachable. No provider, schema, pricing or authentication changes; live provider tests remain separate.

## Core 0.8.75
Equipped-app instructions and real actions: the shared system prompt now states authoritative APPLICATION CAPABILITIES — the model must answer "what can you do" with the actual in-app tools and never describe WISE AI as a conversation sandbox with no tools, naming missing owner setup steps instead of denying capabilities. Ordinary chat routes to Qwen 3.8 as the main engine (Gemma remains for greetings and voice, GPT-OSS for code and math). Developer Workspace gains an owner-configured Push to GitHub action: WISE_GITHUB_WRITE_TOKEN (fine-grained Contents write on one repository), WISE_GITHUB_REPOSITORY and WISE_GITHUB_WRITE_CONFIRMED=true enable a confirm-gated single-file commit through the GitHub Contents API, with path validation, secret-content refusal and categorized token errors; hidden until configured. /gpt and /claude gain automatic bounded web data: when the owner's web permission is on, the search flag is sent and clearly fresh-data questions receive up to four fast Tavily excerpts (8-second cap) cited in the reply; free power replies trim history to 12 messages / 8,000 characters and cap output at 1,800 tokens for speed while paid replies keep full context. No schema, pricing or authentication changes; Firebase and other account write integrations are not added because they require separately provisioned owner credentials.

## Core 0.8.76
Engine roster expanded: Llama 3.3 70B (fp8-fast) and Qwen Coder 32B join the built-in Workers AI engines, with stronger fallback chains (GPT-OSS 120B → Qwen Coder → Llama 70B → Gemma for code; Qwen 3.8 → Llama 70B → Gemma for ordinary chat). OpenRouter free route now falls back from the openrouter/free router to Nemotron 3 Ultra 550B when a free model fails. Gemini free text defaults to Gemini 3.8 Flash with automatic fallback to 3.1 Flash-Lite, and the owner can pin any free-tier model via WISE_GEMINI_MODEL. Paid power model selection was already owner-configurable via WISE_OPENAI_MODEL and WISE_ANTHROPIC_MODEL (defaults gpt-6.3-astra and claude-fable-5-2) — now documented. No pricing, consent or schema changes.

## Core 0.8.77
Fast and connected, no pricing talk in the free path: internal Workers AI engines now answer first with full conversation context; OpenRouter and Gemini run only as rescue routes when every internal engine fails, so eligible questions no longer wait on external providers. External timeouts cut for snappier failure recovery (OpenRouter 25s to 15s, Gemini text 22/15s to 15/10s, main web search 15s to 10s, power auto-search 8s to 6s). Chat phrases such as "unganisha gmail" or "connect my account" open the Connected Apps screen immediately instead of waiting for a reply. Free users see no pricing or paid-engine UI anywhere; paid engines remain owner-configured opt-ins only.

## Core 0.8.78
Four directory plugins became real account integrations: Supabase (list tables, describe columns, select rows; inserts when the owner swaps in the service_role key), Notion (search shared pages, read page text, create pages with WISE_NOTION_PARENT), Slack (list channels, read history, post as the bot), and Figma (depth-3 file structure from a pasted file link). Each is gated by its own Worker secret (WISE_SUPABASE_URL/KEY, WISE_NOTION_TOKEN, WISE_SLACK_BOT_TOKEN, WISE_FIGMA_TOKEN); until configured the detail screen shows exact setup instructions instead of "Website only · Integration not available", and once configured the status reads "Connected · Owner key active". Commands run through /plugin in the owner session, results are never sent to AI, and credential-looking input is refused. Teams, Cloudflare and the remaining directory entries stay honestly link-only. Audit counts moved to 9 owner-key / 19 link-only.

## Core 0.8.79
Data-security pass with documentation: docs/data-security.md records the full data inventory (chats, device drafts, connector KV, hosting, secrets), what reaches AI providers and what never does, browser/transport controls, and owner responsibilities. Abuse guards added: per-user rate limits on plugin-public (30/min), github-write (10/min), developer (20/min) and project-builder (10/min), plus a login brute-force guard (8 attempts / 5 min per IP). GitHub push now refuses credential-looking paths (.env, key files, .git, credentials) and a wider secret content set (AWS AKIA, GitHub ghp_/github_pat_, Slack xox, three-part JWTs). Account-plugin error messages redact configured secret values before returning. Existing controls verified: CSP and security headers in web/_headers, HttpOnly Secure SameSite=Strict session cookie, Origin + X-Wise-Session checks on AI routes, no prompt logging, sandboxed preview iframes.

## Core 0.8.80
All seven concept modules became working tools, so the More grid is now 16/16 functional. WISE Videos generates image frames and records an animated WebM (pan, zoom, crossfade) on-device via MediaRecorder. Scheduled runs hourly/daily prompt jobs on a new Worker cron (wrangler crons "17 * * * *") with latest results kept in KV and create/list/delete in the app. Game Studio plays built-in Snake/Breakout/Memory instantly or generates custom HTML5 games with AI inside a sandboxed, network-less iframe. Cyber Lab scores passwords and scans code/config for secret patterns entirely on-device with zero network calls. WISE Connect is a token-gated webhook inbox for site forms (JSON/form/text, 50KB cap, 500 entries, 30-day TTL, 120 req/h). Social Manager plans drafts with platform limits, caption templates and local export (no auto-posting by design). WISE Academy ships six lessons with quizzes, local best-score progress and practice prompts that open in chat. New owner routes /api/ai/scheduled and /api/ai/connect-hooks are session-gated and rate-limited; capabilities text and the tool audit updated.

## Core 0.8.81
Two more directory plugins became real account integrations. Firebase: WISE_FIREBASE_PROJECT + WISE_FIREBASE_SERVICE_ACCOUNT enable Firestore over REST with service-account RS256 JWT signing (WebCrypto, token cached per isolate) — list top-level collections via listCollectionIds, read documents in a collection with decoded typed fields, get a single document, and add documents (JSON to Firestore typed fields). Trello: WISE_TRELLO_KEY + WISE_TRELLO_TOKEN list boards, read open cards grouped by list, and create cards on a named board/list. Both show exact setup instructions until configured and "Connected · Owner key active" after; credential-looking input stays refused and secret values are redacted from errors. Audit: 11 owner-key / 17 link-only. Chat export and full backup, and the Smart Memory list/edit/delete screen, were verified present — no duplication needed.

## Core 0.8.82
Blueprint Phase 2 delivery. T1 streaming chat: POST /api/ai/chat accepts stream:true and returns server-sent events — engines run with Workers AI stream:true, pumpAIStream decodes NDJSON/SSE chunks, filters thinking blocks from live text, and the client renders a live assistant message while it arrives; a failed engine emits reset before the fallback chain continues. Stop is real: tapping send during generation aborts the fetch (AbortController), drops the partial message and reports "Generation stopped". Non-stream requests keep the exact JSON path. T2 history search: the sidebar search now queries message content (Supabase ilike, debounced, user-scoped) in addition to chat titles. T3 export: chat/project Export menu gained Markdown (cleaned, sources stripped) and PDF (print-window with Save as PDF). T4 model preference: Settings button cycles Auto/Qwen/GPT-OSS/Fast/Gemma (localStorage), sent as preferred and honored by the main chat route only. T5 provider health: runRoutedAI records per-engine attempts to KV (success throttled 1 per engine per 10 min, failures always, 30-day TTL) with a new owner endpoint /api/ai/engine-health. T6 attachments: client rejects files over 6.2 MB before upload (server cap already enforced); single-attachment model and per-request processing documented as the retention policy. Version 0.8.82; smoke suite extended.

## Core 0.8.83
Blueprint Phase 3/4/5 continuation. T9 Vercel integration: WISE_VERCEL_TOKEN enables a chat command `/vercel deploy` that publishes the latest website artifact in the current chat to Vercel (chunked UTF-8 base64, unique slug names, only HTML is sent — no secrets or history), `/vercel list` shows recent deployments with a rate limit (5 deploys/10 lists per minute), and the plugin screen lists deployments with exact setup instructions until configured. T13 hosting history: each publish keeps the previous hosted copy in KV (`ver:<id>`, last 3, only when HTML changed); new owner actions `hosting-versions` and `hosting-rollback` restore the previous version (swap-style so rollback is reversible), the hosting dialog gained a Rollback button with confirmation, and unpublish clears history. T15 durable retries: scheduled jobs now record `attempts` and `retryAt` — failed runs retry after 5 minutes up to 3 attempts, then wait out the normal cadence window; success clears the counters; the job list exposes both fields. Version 0.8.83.
