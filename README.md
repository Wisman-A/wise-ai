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
