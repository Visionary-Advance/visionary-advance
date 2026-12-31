# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview
Visionary Advance is a Next.js 16.1.1 application providing premium web design and development services, with a specialized focus on construction company websites. The project features multiple landing pages, OAuth integrations (Square, Jobber), and automated website auditing capabilities.

## Development Commands
```bash
npm run dev    # Development server (http://localhost:3000)
npm run build  # Production build
npm run start  # Start production server
```

## Tech Stack
- **Framework**: Next.js 16.1.1 (App Router)
- **React**: 19.2.3
- **Styling**: Tailwind CSS v4 with PostCSS
- **Animations**: Framer Motion, GSAP
- **Backend**: Supabase (database), Resend (email)
- **Integrations**: Square API, Jobber API, HubSpot CRM
- **3D Graphics**: OGL (WebGL library)
- **CMS**: Sanity v5.1.0 with next-sanity v12.0.5

## Architecture

### Application Structure
The app follows Next.js App Router conventions:
- **app/** - Route handlers and pages using Next.js 15 App Router
- **Components/** - Shared React components (note: capital C)
- **lib/** - Utility functions and integration logic
- **public/** - Static assets

### Key Integration Patterns

#### OAuth Token Management
The codebase implements a sophisticated OAuth token management system for both Square and Jobber:

**Square (`lib/square-auth.js`)**:
- Automatic token refresh when expiring within 5 days
- `getValidSquareToken(clientId)` - Returns valid token, auto-refreshes if needed
- `callSquareAPI(clientId, endpoint, options)` - Makes authenticated calls with retry logic
- `refreshExpiringTokens()` - Batch refresh job (runs via cron at 2 AM daily)
- Tokens stored in `square_auth` table in Supabase
- Location data stored separately in `square_locations` table

**Jobber (`lib/jobber.js`)**:
- `getValidJobberToken(accountId)` - Auto-refreshing token getter
- Uses GraphQL API with `X-JOBBER-GRAPHQL-VERSION: 2025-01-20` header
- `jobberGraphQL(accountId, query, variables)` - Authenticated call; refreshes 5 min before expiry and retries once on a 401
- `findJobberClient()`, `createJobberClient()`, `createJobberProperty()`, `createJobberRequest()` for lead capture (`requestCreate` needs a `clientId`, so the client always comes first)
- Tokens stored in `jobber_accounts` table in the **main** Supabase instance. Jobber rotates refresh tokens and kills the old one immediately, so both tokens are saved on every refresh
- `/api/jobber/authorize` sets a `jobber_oauth_state` cookie; the callback rejects a mismatched `state`

**Client websites sending leads to their own Jobber** (UC Blinds, Three Peaks):
- The contractor connects once at `/connect-jobber` (OAuth here), which saves their row in `jobber_accounts`
- Each client site then reads that row directly with this project's Supabase URL + service role key and its own `JOBBER_ACCOUNT_ID`, and calls Jobber itself (`ucblinds/app/api/create-jobber-request/route.js`, `three-peaks/app/lib/jobber.ts`). Only sites we own and deploy may hold the service role key
- The client site refreshes that account's tokens itself. Jobber rotates refresh tokens and kills the old one immediately, so **nothing here should refresh a client site's account** — two refreshers would knock each other out
- The Jobber app ("Website Jobber Integration") is a Draft "Custom Integration": fine for up to 5 paying Jobber accounts without app review. Clients it creates get the app's name as their Lead Source

**HubSpot (`lib/hubspot.js`)**:
- Automatic CRM integration for contact form submissions
- `handleContactFormSubmission(formData)` - Main function that orchestrates all HubSpot operations
- Creates/updates Contacts with email, phone, name
- Creates/updates Companies based on company name
- Creates Deals automatically for each form submission
- Creates high-priority Tasks for follow-up
- Automatically associates all objects (Contact → Company → Deal → Task)
- Non-blocking integration (doesn't fail form submission if HubSpot is down)
- Handles duplicate detection by searching for existing contacts/companies first

#### Internal CRM System (`lib/crm.js`)
A unified CRM system with Supabase as the source of truth:
- `createOrUpdateLead(data)` - Main entry point for all lead sources, handles deduplication
- `updateLeadStage(leadId, stage)` - Pipeline stage transitions with activity logging
- `calculateLeadScore(data)` - Automatic lead scoring (0-100) based on needs, company, budget, timeline
- `logActivity(data)` - Activity/note logging for lead timeline
- `syncToHubSpot(lead)` - Background sync to HubSpot (non-blocking)

**Database Tables** (in main Supabase instance):
- `crm_leads` - Unified leads table with contact info, pipeline stage, scoring, UTM tracking
- `crm_activities` - Activity timeline (notes, stage changes, form submissions)
- `crm_stage_history` - Track time spent in each pipeline stage

**Pipeline Stages**: contact → plan_audit_meeting → discovery_call → proposal → offer → negotiating → won/lost

**Lead Sources**: website_audit, systems_form, contact_form, audit_email, manual

**Discord Notifications** (`lib/discord.js`):
- Sends webhook notifications for new leads and stage changes
- Requires `DISCORD_CRM_WEBHOOK_URL` environment variable

**Pocket / HeyPocket** (`lib/pocket.js`):
- Turns recordings from the Pocket AI voice device into CRM activity
- Base URL `https://public.heypocketai.com/api/v1`, auth `Authorization: Bearer pk_xxx`
- `POST /api/crm/pocket/webhook` receives `summary.completed` (and summary/action-item edit events)
- Signature: HMAC-SHA256 of `{timestamp}.{rawBody}` in `X-HeyPocket-Signature`, with `X-HeyPocket-Timestamp` (ms). The route must read `request.text()` — never `request.json()` — since the signature is over raw bytes. 5-minute replay window.
- **Lead matching is by Pocket tag**: tag the recording with the lead's email, `lead:<uuid>`, or `crm:<value>`
- Matched → logs a `call_summary` activity, creates `crm_tasks` from action items (`auto_task_source: 'pocket'`), pings n8n
- Unmatched → lands in `pocket_recordings` with `status='unmatched'`, reviewable at `/admin/crm/pocket`
- **Pocket has no `tags.updated` event**, so tagging a recording after its summary finished fires nothing. `/api/cron/pocket-sync` (every 15 min) re-checks tags on unmatched rows and pulls in recordings whose webhook never arrived; the inbox's "Re-check tags" button runs the same sweep on demand
- Idempotent: repeat events update the existing activity and never duplicate tasks
- Schema: `supabase/pocket-schema.sql`

**Comment-to-DM automations** (`lib/comment-automations.js`):
- When someone comments a keyword on a connected FB Page / Instagram post, sends them a private reply (DM) and optionally a public reply
- `GET/POST /api/meta/webhook` — GET answers Meta's verify handshake; POST checks `X-Hub-Signature-256` (HMAC of the raw body with `FACEBOOK_APP_SECRET`), so it reads `request.text()`
- Rules in `social_comment_rules`, log in `social_comment_events` (unique `comment_id` claimed before sending, so duplicate deliveries never double-DM)
- Meta allows one private reply per comment, within 7 days. Pages are subscribed to webhooks in the Facebook OAuth callback
- Comments from people without a role on the Meta app only arrive after App Review grants Advanced Access
- Schema: `supabase/migrations/20261020_comment_automations.sql`

**DevOps approvals** (`lib/devops-approvals.js`, `lib/github.js`, `/admin/devops/approvals`):
- PRs opened by SEO "Ship" (`ship_status = 'pr_open'`) wait here. Each load pulls the PR live (diff, checks, Vercel preview from GitHub deployments)
- Approve & merge squash-merges pinned to the reviewed head SHA, then sets the task `merged` + `completed`. Send back comments the note, closes the PR, sets `changes_requested` and keeps `review_note`; the next Ship passes the note to Claude
- PRs merged/closed on GitHub directly are recorded on the next list load and by `POST /api/github/webhook` (HMAC of the raw body, so it reads `request.text()`)
- Migration `migrations/011_seo_pr_approvals.sql` (applied 2026-11-16)

**Claude chat** (`lib/claude-chat.js`, `/admin/devops/claude`):
- Message Claude from the admin app (phone-first). Each message starts the `claude-chat-run` GitHub Action (`.github/workflows/claude-chat-run.yml`, Claude Pro OAuth token) in **plan** mode: Claude reads the repo read-only and replies with an answer, a question, or a plan (`work/reply.json`, schema in `lib/claude-chat-validate.js`)
- Approve a plan and an **execute** run makes the changes on a `claude/…` branch; the workflow commits, pushes and opens the PR. It then shows in DevOps → Approvals as `claude-<threadId>` next to SEO Ship PRs. Follow-up messages while the PR is open update the same branch. Send back from Approvals keeps the PR open and posts your note to the chat as the next message
- The workflow rejects changes to `.github/` or `.env*`, restores `.git/config` and hooks after Claude runs, and keeps no git credentials while Claude runs. Instructions Claude follows: `devops/github/claude-chat-plan.md` / `claude-chat-execute.md` (copied from main, read-only, so a PR branch can't change them)
- One run per chat at a time (unique index). The Action pulls `/api/devops/claude/runs/[id]/input` and posts `/api/devops/claude/runs/callback` (`SEO_SHIP_CALLBACK_SECRET` bearer). A cancelled run's input returns 409, so it stops before pushing. Runs silent for 75 min read as failed
- Replies trigger a push notification (`lib/push.js`) linking to the chat. The page polls every 4s while Claude works
- Works on this repo only for now (client repos would need a write-scoped token or a workflow in each client repo)
- Tables `claude_threads`, `claude_messages`, `claude_runs` in the **main** instance: `migrations/012_claude_chat.sql` (applied 2026-11-24)

**SEO plan generation** (`lib/seo-plan-runs.js`):
- Plans are written only by Claude Code (Gemini is removed). Reports reuse the approved plan's summary and tasks. Generate / Regenerate / "Generate all plans" in `/admin/seo` start the `seo-plan-run` GitHub Action (Claude Pro OAuth token, 2 sites at a time), so a run survives leaving the page
- Each run is a `seo_plan_runs` row (queued → running → completed/failed). The Action pulls its data from `/api/seo/plan-runs/[id]/input` and posts `plan.json` to `/api/seo/plan-runs/callback`; both use the `SEO_SHIP_CALLBACK_SECRET` bearer
- Results land as **draft** plans that need approval. Details: `seo/CLAUDE.md` (Phase 2c)

**MCP endpoint for AI clients** (`app/api/mcp/route.js`, `lib/mcp/`):
- `POST /api/mcp` serves MCP (mcp-handler 2.x, `@modelcontextprotocol/server` v2, zod 4). Tools in `lib/mcp/tools.js`: GA4 (properties, report, realtime), Search Console (sites, search analytics, URL inspection, sitemaps), CRM reads (search leads, get lead, list tasks), SEO reads (sites, plans). **Read-only for now**; write tools come next
- Auth (`lib/mcp/auth.js`): bearer `MCP_API_TOKEN` (constant-time; never matches when unset or < 32 chars) or a Supabase access token of an `ADMIN_EMAILS` user (`requireAdmin`). The latter is for the planned claude.ai OAuth connector
- Connect Claude Code: `claude mcp add --transport http visionary https://visionaryadvance.com/api/mcp --header "Authorization: Bearer <MCP_API_TOKEN>"`

**Google service account, no key, no login** (`lib/google-sa-auth.js`):
- GA4 / Search Console calls from `lib/mcp/google-data.js` run as `mcp-analytics@analytics-456605.iam.gserviceaccount.com` through Workload Identity Federation: the Vercel OIDC token is exchanged at Google STS, then impersonates the service account. Nothing expires and no Workspace reauth applies
- GCP (project `analytics-456605`, number 557805621987): pool `vercel`, provider `vercel`, issuer `https://oidc.vercel.com/visionary-advance`, accepting only project `visionary-advance` in **production and development** (previews excluded, so a PR branch cannot use it)
- Locally, `vercel env pull` writes `VERCEL_OIDC_TOKEN` (development, about 12 h)
- The service account sees only properties shared with it: add it as Viewer in GA4 and as a user in Search Console
- The older reports (`lib/ga4.js`, `lib/search-console.js`) still use the per-admin Google OAuth token in `google_oauth`

**Client portal** (`lib/portal.js`, `/portal`, Files section on `/admin/crm/businesses/[id]`):
- Clients send photos, logos, documents, notes and links; we can share files back. Everything belongs to a `crm_businesses` row
- Clients sign in with an emailed 6-digit code (15 min, 5 tries, 3 codes per 15 min and 20 per day per address); invite emails carry a one-time link instead. Both set a 30-day httpOnly `va_portal` cookie. Someone invited to several businesses switches between them with the picker. **Portal people are not Supabase Auth users**: WaaS shares this database and turns every auth user into a customer. Access comes only from `client_portal_members` (the Invite button), never from CRM contact emails
- Portal routes use `portalRoute()`, admin routes `adminPortalRoute()` (both in `lib/portal-route.js`). Take the business id from the session, never from the request
- Files sit in the private `client-files` bucket. The browser uploads straight to storage with a signed, resumable (TUS) upload; the row stays `pending` until `finishUpload()` finds the object. Links to view files last one hour
- **Google posts** (`client_portal_posts`): clients send a finished job, news or an offer with JPG/PNG photos and details; the photos are `client_portal_files` rows with `post_id`. We copy the text (`postText()`), download the photos, publish by hand on Google and click Mark as posted, which locks the post for the client. Nothing is sent to Google automatically (no Business Profile API access)
- 50 MB per file, the Supabase Free plan maximum. To raise it, change the Supabase storage setting, the bucket limit and `MAX_FILE_BYTES` in `lib/portal-shared.js`
- One push + n8n alert per batch clients send (`notifyNewItems()`), one email to everyone with access per batch we share (`notifySharedFiles()`). `/api/cron/client-portal` (every 15 min) covers tabs closed early and clears abandoned uploads
- A business with portal files can't be deleted until its files are
- Tests: `tests/client-portal.test.mjs` (run steps at the top; it uses the real database and cleans up). `PORTAL_MUTE_ALERTS=1` turns off push and Telegram locally
- Migration `migrations/014_client_portal.sql` (applied 2026-12-29), `migrations/016_portal_login_codes.sql` (applied 2026-12-31), `migrations/017_portal_google_posts.sql` (applied 2026-12-31). The older `portal_*` tables are empty and unrelated

**UTM Tracking** (`lib/utm.js`):
- Captures utm_source, utm_medium, utm_campaign, utm_term, utm_content
- Extracts from URL params, cookies, and request headers

#### Supabase Database Architecture
Uses THREE separate Supabase instances:
1. **Main instance** (`NEXT_PUBLIC_SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`)
   - Website audits (`va_website_audits`)
   - Square auth and locations

2. **Tokens instance** (`SUPABASE_TOKENS_URL` + `SUPABASE_TOKENS_SERVICE_KEY`)
   - Jobber accounts
   - Note: despite the name, `lib/jobber.js` and `lib/square-auth.js` both use the main instance

3. **CRM instance** (`NEXT_PUBLIC_CRM_DB_URL` + `NEXT_PUBLIC_CRM_DB_ANON`)
   - CRM leads (`crm_leads`)
   - CRM activities (`crm_activities`)
   - CRM stage history (`crm_stage_history`)
   - Admin authentication (Supabase Auth)
   - Note: `lib/supabase-crm.js` handles this instance

#### Layout System
The app uses a conditional layout system via `Components/ConditionalLayout.jsx`:
- Regular pages get `Header` + `Footer`
- Landing pages (e.g., `/construction-websites`) exclude them
- Detection based on `usePathname()` check
- Individual routes can also have their own `layout.js` (e.g., `app/construction-websites/layout.js`)

### API Routes

**Email Endpoints**:
- `/api/send` - Main contact form submissions (Resend + CRM integration)
- `/api/send-email` - Alternative email endpoint (Resend + CRM integration)
- `/api/send-audit-email` - Website audit report emails (creates CRM lead)

**CRM Endpoints** (`/api/crm/`):
- `GET/POST /api/crm/leads` - List leads (with filters/pagination) or create new lead
- `GET/PATCH/DELETE /api/crm/leads/[id]` - Get, update, or delete a specific lead
- `POST /api/crm/leads/[id]/activities` - Add note or activity to lead
- `PATCH /api/crm/leads/[id]/stage` - Transition lead to new pipeline stage
- `GET /api/crm/pipeline` - Get pipeline data for kanban view
- `GET /api/crm/stats` - Dashboard statistics and metrics

**OAuth Callbacks**:
- `/api/square/callback` - Square OAuth flow completion
- `/api/jobber/authorize` - Jobber auth initiation
- `/api/jobber/callback` - Jobber OAuth flow completion

**Utilities**:
- `/api/lighthouse-audit` - Google PageSpeed Insights integration with rate limiting
- `/api/cron/refresh-tokens` - Automated token refresh (runs daily at 2 AM via vercel.json)

### Website Audit Flow
1. User submits URL to `/api/lighthouse-audit`
2. Route validates URL, checks rate limits (200/hr per IP)
3. Calls Google PageSpeed API (uses `PAGESPEED_API_KEY` if available)
4. Saves results to `va_website_audits` table (non-blocking)
5. Sends admin notification email (non-blocking)
6. Returns scores and metrics to client

### Environment Variables Required

**Supabase** (two instances):
- `NEXT_PUBLIC_SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` (main)
- `SUPABASE_TOKENS_URL` + `SUPABASE_TOKENS_SERVICE_KEY` (tokens)

**Email**:
- `RESEND_API_KEY` (Resend service)

**Square Integration**:
- `SQUARE_APPLICATION_ID`
- `SQUARE_APPLICATION_SECRET`
- `SQUARE_ENVIRONMENT` (sandbox or production)

**Jobber Integration**:
- `JOBBER_CLIENT_ID`
- `JOBBER_CLIENT_SECRET`
- `JOBBER_REDIRECT_URI`

**HubSpot Integration**:
- `HUBSPOT_ACCESS_TOKEN` (Private App Access Token from HubSpot)

**CRM/Discord**:
- `DISCORD_CRM_WEBHOOK_URL` (Discord webhook for lead notifications)

**Pocket Integration**:
- `POCKET_API_KEY` (Pocket Public API key, `pk_...`)
- `POCKET_WEBHOOK_SECRET` (signing secret, shown once when creating the webhook in the Pocket app)

**Meta comment automations**:
- `FACEBOOK_APP_SECRET` (also verifies webhook signatures)
- `META_WEBHOOK_VERIFY_TOKEN` (any random string; enter the same value in the Meta App Dashboard webhook setup)

**CRM Database** (separate Supabase instance):
- `NEXT_PUBLIC_CRM_DB_URL` (CRM Supabase URL)
- `NEXT_PUBLIC_CRM_DB_ANON` (CRM Supabase anon key for client-side auth)
- `SUPABASE_CRM_SERVICE_KEY` (Optional: CRM service role key for server-side operations)
- `ADMIN_EMAILS` (Comma-separated list of allowed admin email addresses)

**reCAPTCHA v3** (spam protection):
- `NEXT_PUBLIC_RECAPTCHA_KEY` (Client-side site key)
- `RECAPTCHA_SECRET_KEY` (Server-side secret key)

**GitHub (DevOps approvals)**:
- `GITHUB_DEVOPS_TOKEN` (fine-grained PAT, Visionary-Advance org, all repos: Pull requests R/W, Contents R/W, Commit statuses R, Deployments R). Without it Approvals is review-only
- `GITHUB_WEBHOOK_SECRET` (org webhook → `/api/github/webhook`, Pull requests events). The route fails closed without it
- Claude chat starts its Action with `GITHUB_SEO_DISPATCH_TOKEN` (Actions: write), or `GITHUB_CLAUDE_DISPATCH_TOKEN` if set. Optional `CLAUDE_CHAT_WORKFLOW_REPO` / `CLAUDE_CHAT_WORKFLOW_REF` (default `Visionary-Advance/visionary-advance` / `main`)

**MCP endpoint / Google service account**:
- `MCP_API_TOKEN` (random, 32+ chars; bearer for `/api/mcp`, production only)
- `GCP_PROJECT_NUMBER` (557805621987) and `GCP_SERVICE_ACCOUNT_EMAIL` (production and development). Optional `GCP_WORKLOAD_IDENTITY_POOL_ID` / `GCP_WORKLOAD_IDENTITY_POOL_PROVIDER_ID` (default `vercel`)

**Optional**:
- `PAGESPEED_API_KEY` (Google PageSpeed API, falls back to anonymous if not set)

## Key Landing Pages

### Construction Websites (`/construction-websites`)
Primary lead generation page with:
- Hero, Problems, Solutions, Social Proof, CTA sections
- 6-field contact form integrated with `/api/send`
- Mobile-first responsive design
- Gradient backgrounds with grid patterns
- No default header/footer (custom layout)

### Target Keywords
construction website design, contractor website, construction company website, builder website design, construction web development, contractor lead generation

### CRM Dashboard (`/admin/crm`)
Internal lead management dashboard with:
- `/admin/crm/leads` - Leads list with filtering, search, and pagination
- `/admin/crm/leads/[id]` - Lead detail view with activity timeline and stage management
- `/admin/crm/pipeline` - Kanban-style pipeline view
- `/admin/crm/settings` - Account settings and MFA management
- Vercel/Notion-inspired dark theme (black/gray with teal accent)

### Admin Authentication (`/admin/login`)
The admin section is protected with Supabase Auth:
- Email/password authentication
- MFA support (TOTP via authenticator apps like Google Authenticator, Authy, 1Password)
- Session-based with automatic refresh
- Only emails in `ADMIN_EMAILS` env var can access
- No header/footer (completely separate from main site)

## Deployment

**Platform**: Vercel

**Cron Jobs** (vercel.json):
- Token refresh runs daily at 2:00 AM UTC
- Refreshes Square tokens expiring within 5 days

## Important Notes

1. **Component Directory**: Uses capital `Components/` not `components/`

2. **Next.js 16 Breaking Changes**:
   - `params` in page components and `generateMetadata` must be awaited (e.g., `const { slug } = await params`)
   - Supabase clients use lazy initialization to prevent build-time errors
   - All dynamic routes have been updated to handle async params

3. **Server-Side Keys**: Always use `SUPABASE_SERVICE_ROLE_KEY` in API routes (never anon key for privileged operations)

3b. **Admin API auth** (`lib/admin-api-auth.js`): `requireAdmin(request)` verifies the caller's Supabase access token and checks it against `ADMIN_EMAILS`, failing closed if that var is unset. `lib/admin-auth.js` is **client-side only** and cannot protect an API route. Admin sessions are stored in localStorage (`va-admin-auth`), not cookies, so the browser must send `Authorization: Bearer <access_token>` — see `authFetch` in `app/admin/crm/pocket/page.js`.
   - The `/api/crm/pocket/*`, `/api/devops/*` and push routes use this guard. ⚠️ The other `/api/crm/*` routes have **no server-side auth** and are publicly reachable.
   - DevOps pages call their APIs through `devopsApi` / `authFetch` in `Components/Admin/DevOps/api.js`.
   - `verifyCronRequest(request)` is the constant-time, fail-closed replacement for the inline `authHeader !== \`Bearer ${cronSecret}\`` check. The older cron routes still use the inline version, which authenticates a literal `Bearer undefined` when `CRON_SECRET` is unset.

4. **OAuth Token Pattern**: Both Square and Jobber use similar patterns:
   - Store tokens in Supabase with expiration
   - Auto-refresh when getting valid tokens
   - Handle 401s with automatic retry after refresh

5. **Rate Limiting**: Lighthouse audit endpoint implements in-memory rate limiting (200 req/hr per IP)

6. **Google Fonts**: Custom font configuration in root layout using DM Sans and Instrument Sans

7. **SEO Metadata**: Root layout includes comprehensive Open Graph, Twitter Cards, and robots directives

8. **Error Handling**: API routes should return descriptive JSON errors with appropriate status codes

9. **reCAPTCHA v3**: All public forms are protected with Google reCAPTCHA v3
   - Client-side: `useRecaptcha()` hook from `lib/useRecaptcha.js`
   - Server-side: `requireRecaptcha()` from `lib/recaptcha.js`
   - Score threshold: 0.5 (configurable in `lib/recaptcha.js`)
   - Gracefully skips verification if keys not configured (for development)

## Business Context
- **Primary Service**: Web design/development for construction companies
- **Lead Generation**: Free website audits as entry point
- **Integration Goal**: Seamless client onboarding through Square (payments) and Jobber (CRM)

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
