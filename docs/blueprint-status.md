# WISE AI — Blueprint Compliance Status

**Source:** `docs/WISE_AI_Master_Blueprint.pdf` (Blueprint v1.0, 15 Desemba 2026)
**Kisimbo cha ukaguzi:** Core 0.8.81 (`origin/main`)
**Labels:** kwa mujibu wa Blueprint §19 — COMPLETE / PARTIALLY WORKING / NOT CONNECTED / NOT IMPLEMENTED / NEEDS LIVE TEST

Hati hii ndiyo mwelekeo wa kazi zote zinazofuata. Kila release hukaguliwa dhidi yapa hapa.

---

## 1. Hali kwa sehemu za Blueprint

| § | Blueprint | Hali | Ushahidi / kosa |
|---|---|---|---|
| 2 | Architecture (Worker, web/, Supabase, KV, hosting worker tofauti) | **COMPLETE** | `worker.js`, `web/`, wise-sites tofauti; durable queue = KV cron jobs (0.8.80) |
| 3 | Chat core: history, memory, attachments, search, research, attribution, bounded context | **COMPLETE** | history bounded ≤16000, smart memory (list/edit/delete), research+citations, follow-ups |
| 3 | Streaming + stop generation | **COMPLETE (offline)** | 0.8.82: SSE `text/event-stream` kwenye `/api/ai/chat` (stream:true), `pumpAIStream` + think-filter, live message + Stop halisi (AbortController), fallback reset; **NEEDS LIVE TEST** kwa model halisi |
| 3 | History search (ndani ya chats) | **COMPLETE** | 0.8.82: sidebar search hupitia content ya wise_messages (ilike, user-scoped, debounced) pamoja na vichwa |
| 3 | Export PDF/DOCX/Markdown | **PARTIALLY WORKING** | 0.8.82: JSON + **Markdown** + **PDF** (print window) zipo; DOCX bado (T3 imekamilika kwa MD/PDF) |
| 3 | Share links (public/private + expiry) | **NOT IMPLEMENTED** | hakuna |
| 3 | Upload limits / retention / quotas | **PARTIALLY WORKING** | 0.8.82: client 6.2 MB guard + server 6.2 MB cap, attachment moja kwa wakati, per-request processing (hakuna server copy), image cache inaondolewa kwenye logout; storage quota bado |
| 4 | Auto routing, fallback chains, labels, free defaults, paid consent, timeouts | **COMPLETE** | chains {code,chat,fast}, qwen main, llama fallback, gemma greeting/voice, `WISE_*_PAID_CONFIRMED` gates, 60s timeout, single attempt |
| 4 | User model selector + comparison | **PARTIALLY WORKING** | 0.8.82: model preference (Auto/Qwen/GPT-OSS/Fast/Gemma) kwenye Settings + override ya main route; comparison mode bado |
| 4 | Provider health / circuit breakers | **PARTIALLY WORKING** | 0.8.82: per-engine attempt ledger KV (`eng:*`) + `/api/ai/engine-health` (owner); circuit breaker bado |
| 4 | Usage/token tracking + owner cost view | **PARTIALLY WORKING** | rate classes + quota mentions; hakuna per-user token ledger wala owner cost report |
| 5 | Bounded in-chat agent planning/execution + approval gates | **PARTIALLY WORKING** | plans/proposal flow; approval gates: hosting publish ✓, github push ✓, project apply ✓ |
| 5 | Durable task state | **PARTIALLY WORKING** | scheduled jobs KV (0.8.80); hakuna pause/resume/cancel UI |
| 6 | Developer: generate/edit, multi-file, ZIP, IDE+diff, confirm-gated GitHub push, secret masking | **COMPLETE** | Project Builder + GitHub write + `[redacted]` errors |
| 6 | Sandboxed terminal/build/test, branch/commit/PR workflows, build logs/rollback | **NOT IMPLEMENTED** | browser preview tu; GitHub push = commit moja (si PR automation) |
| 7 | Images, Videos, Live Artifacts, Game Studio | **COMPLETE** | 16/16 More tools functional (0.8.80) |
| 7 | Asset library, video timeline, versioning | **NOT IMPLEMENTED** | (si lazima sasa — blueprint: do not advertise) |
| 8 | GitHub (public browse + selected private push) | **COMPLETE** | confirm-gated single-file push |
| 8 | Google OAuth (Drive/Gmail/Calendar) + Dropbox — PKCE, revoke | **PARTIALLY WORKING** | code ipo (connector-start, PKCE, revoke); **NEEDS LIVE TEST** |
| 8 | Supabase, Notion, Slack, Figma, Firebase, Trello owner-key | **COMPLETE (offline)** | 11 owner-key plugins (0.8.78→0.8.81); **NEEDS LIVE TEST** kwa kila mmoja (secrets za owner) |
| 8 | YouTube/GitLab/Wikipedia/OpenLibrary/PyPI public | **COMPLETE** | public routes + quota |
| 8 | WhatsApp/Telegram, Canva/M365, Cloudflare scoped | **NOT CONNECTED** | C5 link-only |
| 8 | Vercel scoped deploy (T9) | **COMPLETE (offline)** | 0.8.83: `/vercel deploy` (chat artifact) + screen list; **NEEDS LIVE TEST** (WISE_VERCEL_TOKEN) |
| 9 | Hosting publish/unpublish, source review, separate origin/KV, quotas, confirm gate | **COMPLETE** | WISE Hosting; custom domain = owner DNS (dokumenti) |
| 9 | Hosting logs, version history, rollback | **PARTIALLY WORKING** | 0.8.83: version history (KV `ver:*`, last 3) + Rollback (swap, owner confirm); deployment logs bado |
| 10 | Scheduled jobs + webhook inbox (token, size, TTL, rate) | **COMPLETE** | 0.8.80: cron `17 * * * *`, hook413/429/403, KV, TTL 30d |
| 10 | Durable queue retries + dead-letter window (T15) | **PARTIALLY WORKING** | 0.8.83: scheduled jobs retry after 5 min ×3 attempts then cadence window; `attempts`/`retryAt` exposed in job list; workflow builder/outbound bado |
| 11 | Academy, Cyber Lab, Social Manager, Game Studio (msingi) | **COMPLETE** | 0.8.80 |
| 11 | Expansions (AI tutor, authorized pentest, official social APIs) | **NOT IMPLEMENTED** | si lazima — wasifu wa wazi |
| 12–13 | Multi-user roles, owner dashboard (users/usage/errors), registration/reset/Google sign-in, demo tenant, audit_logs/usage_records tables | **NOT IMPLEMENTED** | workspace ya owner mmoja kwa sasa (design); **inahitaji maamuzi ya owner** (§20 Phase 6) |
| 14 | Security: rate limits, CSP/headers, redaction, path guards, confirmation gates, docs | **COMPLETE** | 0.8.79 + data-security.md; **NEEDS LIVE TEST**: CSRF/origin, dependency scan, security review (Phase 7) |
| 15 | Dev/demo/prod separation | **PARTIALLY WORKING** | prod = main; hakuna demo tenant bado; GitHub repo visibility = maamuzi ya owner |
| 16 | Commercial (plans, billing, webhooks) | **DEFERRED** | maamuzi ya owner: bei/huduma za malipo hazijengwi; billing haitawashwa kabla ya Phase 6+ |
| 17 | Domains (wiseai.ai n.k.) | **OWNER ACTION** | hajanunuliwa; haina code |
| 18 | Release checklist: smoke, wrangler, PWA, offline, hosting separate | **COMPLETE (offline)** | smoke **103/103**; live/OAuth/provider tests = tofauti |
| 21 | Definition of Done v1.0 | **PARTIALLY WORKING** | policies ✓ (terms/privacy/acceptable-use), honest statuses ✓, secrets ✓; missing: backup restore demo, cross-user isolation live tests, monitoring/alerts, demo isolation, live integration tests |

---

## 2. Master Task List — kazi ZILIZOBAKI (kwa mpango wa §20)

Kila kazi = issue moja. Status = §19 labels. Acceptance criteria (AC) fupi.

### Phase 2 — Core AI reliability (ANZA HAPA)
| ID | Kazi | Sev | AC (test evidence) |
|---|---|---|---|
| T1 | ~~Token streaming (SSE) + stop halisi~~ **DONE 0.8.82** — `worker.js` aiRoute → `text/event-stream`; client reader; AbortController husimamisha katikati bila kupoteza history | HIGH | Maneno yanatoka taratibu; Stop → streaming inaacha; retry inafanya kazi; smoke + browser test |
| T2 | ~~History search~~ **DONE 0.8.82** — tafuta ndani ya chats (client index au Supabase `ilike`); rukia kwenye hit | MED | Query ya maneno → orodha ya chats + nafasi; kupata ujumbe |
| T3 | ~~Export: Markdown + PDF~~ **DONE 0.8.82** (DOCX = ziada) — `downloadJSON` pamoja na MD (bloat-free) na PDF (print stylesheet au minimal generator) | MED | Faili 3 aina zinatoka; MD ina historia safi |
| T4 | **Model selector + comparison** — selector **DONE 0.8.82**; comparison mode = bado — chagua engine kwa chat; mode ya kulinganisha majibu mawili (bila gharama kwa mtumiaji) | MED | Selector inaonekana; majibu 2 yanatoka; labels sahihi |
| T5 | **Provider health + usage ledger** — health **DONE 0.8.82**; usage/token ledger = bado — kila route ina `last_ok/last_err` (KV), owner dashboard ndogo ya idadi/latency (bila secrets/gharama) | MED | Health endpoint ya owner; ledger ya token/requests; smoke |
| T6 | ~~Attachment limits + retention enforcement~~ **DONE 0.8.82** (quota ya storage bado) — max size/count, umri wa faili, deletion policy halisi | MED | Faili kubwa inakataliwa; retention documented + implemented |

### Phase 3 — Integrations (live)
| ID | Kazi | Sev | AC |
|---|---|---|---|
| T7 | **Live-test Firebase + Trello** (owner aweke secrets; jaribu calls halisi) | HIGH |1 request halisi kila moja; hesabu/makundi halisi yanaonekana; NEEDS LIVE TEST → COMPLETE |
| T8 | **Live-test Google/Dropbox OAuth** (consent, read, revoke) | HIGH | OAuth kamili + revoke inafanya kazi; tokens hazionyeshwi |
| T9 | ~~Vercel scoped integration~~ **DONE 0.8.83** (live test = owner weke WISE_VERCEL_TOKEN)
| T10 | **Telegram bot feasibility** (official API + consent) | LOW | Utafiti + uamuzi; kama haifai, document |

### Phase 4 — Developer na Studio
| ID | Kazi | Sev | AC |
|---|---|---|---|
| T11 | Sandboxed build/test execution (browser Worker-side isolated runner kwa JS/HTML tu) | MED | Inaendesha test ndani ya sandbox; hakuna fs/network access |
| T12 | Full-stack project execution (backend+schema+auth proposal) | MED | Proposal ina frontend/backend/schema; inahitaji review kabla ya kuapply |
| T13 | ~~Hosting version history + rollback~~ **DONE 0.8.83** (deployment logs = bado)
| T14 | Asset library + video timeline | LOW | Assets zinahifadhiwa; timeline editing basics |

### Phase 5 — Automation na agents
| ID | Kazi | Sev | AC |
|---|---|---|---|
| T15 | ~~Durable queue retries~~ **DONE 0.8.83** (dead-letter log = cadence window + lastError)
| T16 | Workflow builder (trigger → condition → action) + outbound webhooks | MED | Mfano wa workflow unafanya kazi; outbound POST kwa URL ya owner |
| T17 | Approval + audit trail kwa agent actions (record bila secrets) | MED | Kila action muhimu ina audit row; approval gate inaonekana |

### Phase 6 — Platform operations (inahitaji maamuzi ya owner)
| ID | Kazi | Sev | AC |
|---|---|---|---|
| T18 | Registration + roles (owner/admin/user) + owner dashboard (users, requests, errors) | HIGH | RLS + role checks; dashboard inaonyesha usage; cross-user isolation test |
| T19 | Demo tenant isolated + reset | MED | Hakuna njia kwenda production data; quota ya demo |
| T20 | Backup restore drill (Supabase export → restore) | HIGH | Restore imeonyeshwa mara moja; muda wa restore umerekodiwa |

### Phase 7 — Security na launch
| ID | Kazi | Sev | AC |
|---|---|---|---|
| T21 | Independent security review + cross-user isolation live tests | HIGH | Ripoti; hakuna cross-user access; CSRF/origin tests |
| T22 | Monitoring, rate-limit alerts, incident contact | MED | Alerts zinawaka; contact page |
| T23 | Domain, SSL, status page (owner action + code kidogo) | MED | HTTPS inafanya kazi; status endpoint |
| T24 | Public registration launch gate (baada ya T18–T20) | MED | DoD §21 imepimwa kila kipengele |

### Maamuzi ya owner (si kazi za code bila uamuzi)
- §16 Commercial/billing — **imeahirishwa** kwa sababu ya msingi ya owner (hakuna maswala ya bei).
- §17 Domain purchase.
- GitHub repo visibility (public vs private).
- Demo vs production separation scope.

---

## 3. Kanuni za kufuata kwa kila release (§22)
1. Anza na kazi moja kutoka orodha hapo juu; acceptance criteria zisomeke kabla ya code.
2. Mabadiliko kwenye branch; smoke **103+** + functional tests zipite kabla ya PR; deploy = merge PR arena→main.
3. Hali za ukaguzi zisibadilishe bila ushahidi (LABELS: COMPLETE ≠ live-tested).
4. Hakuna siri kwenye chat/repo/logs; errors = `[redacted]`.
5. Boresha hati hii (`docs/blueprint-status.md`) baada ya kila release: toa Complete, ongeza ushahidi.
