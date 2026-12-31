# Graph Report - va-client-portal  (2026-12-31)

## Corpus Check
- 589 files · ~334,942 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 27 file(s) not represented in the graph (top: .ttf 18, (none) 5, .css 1)

## Summary
- 3339 nodes · 8894 edges · 193 communities (151 shown, 42 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 50 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3cb1471a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- seo-ship.js
- InstantSiteFlow.jsx
- 002_crm_premium_features.sql
- leads/[id]/page.js
- businesses/[id]/page.js
- vault/[id]/page.js
- app/layout.js
- crm.js
- free-trial/page.jsx
- devops-approvals.js
- 20260201_seo_tables.sql
- lighthouse-audit/route.js
- logActivity
- pocket.js
- systemforge.js
- seo-plan-runs.js
- proposals.js
- ProposalEditor.jsx
- search-console.js
- with
- seo-reports.js
- sanity-boilerplate/lib/sanity.js
- admin/layout.js
- sanity
- claude-chat.js
- package.json
- 20260201_systemforge_tables.sql
- jobber.js
- framer-motion
- finance.js
- 001_crm_schema.sql
- tasks.js
- requireAdmin
- instant-site.js
- mode
- businesses.js
- @supabase/supabase-js
- lib/sanity.js
- affordable-small-business-website-design/page.jsx
- portal.js
- generateBreadcrumbSchema
- app/blog/[slug]/page.jsx
- dependencies
- Card
- works/page.jsx
- local/route.js
- next
- construction-website-design/page.jsx
- createOrUpdateLead
- ga4.js
- square-auth.js
- Card
- PortalFiles.jsx
- sanity-boilerplate/Components/Blog/BlogPostContent.jsx
- compilerOptions
- google-auth.js
- react
- project-tasks.js
- time-tracking.js
- lucide-react
- app/blog/category/[slug]/page.jsx
- 20260223_finance_tables.sql
- seo-email.js
- urlForImage
- portal-route.js
- devops-schema.sql
- useRecaptcha
- facebook.js
- lucide-react
- SEOPlanView.jsx
- github-import.js
- Components/Blog/BlogPostContent.jsx
- env
- projects/page.js
- tasks/page.js
- HealthAPITemplate
- 20260201_all_tables.sql
- stripe-crm.js
- CSVImportModal.jsx
- clients/page.js
- seo-tiers.js
- crm-schema.sql
- cx
- leads/new/page.js
- projects/[id]/page.js
- system-forge/page.js
- publish-blog-drafts.mjs
- resend-stats.js
- crm/page.js
- plan
- sanity-boilerplate/lib/image.js
- seo-plan-input.js
- SettingsModal.jsx
- seo-plans.js
- tools.js
- sanity-boilerplate/schemas/index.js
- 012_claude_chat.sql
- admin-auth.js
- claude-chat-validate.js
- inputs
- inputs
- system-forge/layout.js
- execute
- 20261020_comment_automations.sql
- supabase_schema.sql
- google-calendar.js
- with
- AdminAuthProvider.jsx
- steps
- instant-site/start/route.js
- ClaudeChat.jsx
- steps
- audit/layout.js
- data-deletion/layout.js
- privacy-policy/layout.js
- [token]/layout.js
- terms-of-service/layout.js
- works/layout.js
- compilerOptions
- 20261021_trial_signups.sql
- next.config.mjs
- workflows/seo-ship-task.yml
- hubspot.js
- proposals/[id]/page.js
- github/seo-ship-task.yml
- pocket/page.js
- HomeClient.jsx
- steps
- env
- postcss.config.mjs
- vercel.json
- env
- env
- must
- with
- with
- branch
- 20261115_push_subscriptions.sql
- task_id
- branch
- task_id
- task_title
- task_title
- seo.js
- eugene-website-hosting/layout.js
- scripts
- 003_project_tasks_time.sql
- portalApi
- TimeTracker.jsx
- devDependencies
- 004_crm_tasks.sql
- TestimonialsCarousel.jsx
- deleteFile
- comment-automations.js
- works/page.jsx
- heroicons@^2.2.0
- client-portal.test.mjs
- 014_client_portal.sql
- app/page.js
- create/route.js
- crm_leads
- subtasks/route.js
- mcp/route.js
- TaskList.jsx
- google-sa-auth.js
- sanity-boilerplate/Components/Blog/BlogCTA.jsx
- pocket_recordings
- tasks/[id]/page.js
- health/route.js
- api-health.js
- portal/layout.js
- error/page.jsx
- success/page.jsx
- @react-email/render@^1.4.0
- @octokit/rest
- papaparse
- @tiptap/react
- styled-components@^6.1.19
- @tiptap/extension-table-row@^3.19.0

## God Nodes (most connected - your core abstractions)
1. `next` - 268 edges
2. `react` - 156 edges
3. `cx()` - 130 edges
4. `lucide-react` - 96 edges
5. `Button()` - 79 edges
6. `requireAdmin()` - 71 edges
7. `useToast()` - 60 edges
8. `Card()` - 59 edges
9. `Badge()` - 52 edges
10. `EmptyState()` - 46 edges

## Surprising Connections (you probably didn't know these)
- `handleBookingSubmit()` --calls--> `trackEvent()`  [EXTRACTED]
  app/contact/page.jsx → lib/analytics.js
- `handleSubmit()` --calls--> `trackEvent()`  [EXTRACTED]
  Components/Booking/SetupCallBooking.jsx → lib/analytics.js
- `handler` --calls--> `registerTools()`  [EXTRACTED]
  app/api/mcp/route.js → lib/mcp/tools.js
- `GET()` --calls--> `requireAdmin()`  [EXTRACTED]
  app/api/devops/sites/[id]/history/route.js → lib/admin-api-auth.js
- `SEOSitesHome()` --indirect_call--> `isRunInFlight()`  [INFERRED]
  app/admin/seo/page.js → Components/Admin/SEO/planRuns.js

## Import Cycles
- 2-file cycle: `Components/Accessibility/A11yProvider.jsx -> Components/Accessibility/AccessibilityWidget.jsx -> Components/Accessibility/A11yProvider.jsx`

## Communities (193 total, 42 thin omitted)

### Community 0 - "seo-ship.js"
Cohesion: 0.18
Nodes (15): POST(), POST(), buildLeadNotification(), sendN8nNotification(), APP_URL, applyShipCallback(), buildPrompt(), dispatchShipTask() (+7 more)

### Community 1 - "InstantSiteFlow.jsx"
Cohesion: 0.11
Nodes (45): BUILD_STEPS, BuildingStep(), poll(), BusinessCard(), BusinessStep(), submit(), collectMeta(), ContactStep() (+37 more)

### Community 2 - "002_crm_premium_features.sql"
Cohesion: 0.14
Nodes (26): crm_active_proposals, crm_lead_financials, crm_project_summary, crm_projects, crm_proposals, crm_stripe_customers, crm_stripe_invoices, generate_proposal_number() (+18 more)

### Community 3 - "leads/[id]/page.js"
Cohesion: 0.07
Nodes (56): ACTIVITY_TYPES, ActivityTypeIcon(), ArrowLeftIcon(), ClientDetailPage(), EmailIcon(), formatHostingDate(), FormIcon(), MeetingIcon() (+48 more)

### Community 4 - "businesses/[id]/page.js"
Cohesion: 0.18
Nodes (15): AlertIcon(), ArrowLeftIcon(), BusinessDetailPage(), DevOpsStatusBadge(), XIcon(), ProjectCard(), STATUS_CONFIG, ProjectForm() (+7 more)

### Community 5 - "vault/[id]/page.js"
Cohesion: 0.07
Nodes (29): ArrowLeftIcon(), CloudIcon(), FolderIcon(), GitHubIcon(), ImportPage(), AddFileModal(), ArrowLeftIcon(), ModuleDetailPage() (+21 more)

### Community 6 - "app/layout.js"
Cohesion: 0.07
Nodes (38): dmSansBold, dmSansReg, instSans, metadata, RootLayout(), DEFAULT_SETTINGS, FONT_SCALES, isProfileActive() (+30 more)

### Community 7 - "crm.js"
Cohesion: 0.21
Nodes (9): PATCH(), updateLeadStage(), buildNewLeadEmbed(), buildStageChangeEmbed(), sendDiscordNotification(), sendSimpleNotification(), SOURCE_LABELS, STAGE_COLORS (+1 more)

### Community 8 - "free-trial/page.jsx"
Cohesion: 0.15
Nodes (27): FAQS, FreeTrialPage(), metadata, SpotsBanner(), FAQS, GetYourSitePage(), metadata, defaultFaqs (+19 more)

### Community 9 - "devops-approvals.js"
Cohesion: 0.11
Nodes (41): GET(), POST(), POST(), GET(), POST(), countOpenPrThreads(), findOpenPrThreadByUrl(), getPrThread() (+33 more)

### Community 10 - "20260201_seo_tables.sql"
Cohesion: 0.07
Nodes (35): idx_seo_sites_business_id, idx_seo_plan_tasks_plan_id, idx_seo_plan_tasks_status, idx_seo_plans_month, idx_seo_plans_site_id, idx_seo_plans_status, seo_plan_tasks, seo_plans (+27 more)

### Community 11 - "lighthouse-audit/route.js"
Cohesion: 0.31
Nodes (8): checkRateLimit(), getRateLimitKey(), POST(), rateLimitMap, resend, saveAuditToDatabase(), sendAuditNotificationEmail(), supabase

### Community 12 - "logActivity"
Cohesion: 0.11
Nodes (25): GET(), POST(), POST(), POST(), GET(), POST(), DELETE(), GET() (+17 more)

### Community 13 - "pocket.js"
Cohesion: 0.12
Nodes (29): DELETE(), PATCH(), GET(), POST(), POST(), GET(), assignRecordingToLead(), attachRecordingToLead() (+21 more)

### Community 14 - "systemforge.js"
Cohesion: 0.14
Nodes (31): DELETE(), GET(), PATCH(), GET(), POST(), DELETE(), GET(), PATCH() (+23 more)

### Community 15 - "seo-plan-runs.js"
Cohesion: 0.16
Nodes (21): POST(), GET(), POST(), GET(), maxDuration, GET(), POST(), applyPlanRunCallback() (+13 more)

### Community 16 - "proposals.js"
Cohesion: 0.10
Nodes (26): GET(), GET(), POST(), DELETE(), GET(), PATCH(), POST(), POST() (+18 more)

### Community 17 - "ProposalEditor.jsx"
Cohesion: 0.19
Nodes (18): ArrowLeftIcon(), NewProposalPage(), TrashIcon(), BoldIcon(), BulletListIcon(), CodeIcon(), Divider(), HRIcon() (+10 more)

### Community 18 - "search-console.js"
Cohesion: 0.14
Nodes (33): GET(), maxDuration, GET(), DELETE(), GET(), PATCH(), POST(), POST() (+25 more)

### Community 19 - "with"
Cohesion: 0.04
Nodes (45): CALLBACK_URL, EXECUTION_FILE, HAS_TOKEN, REPO, RUN_ID, RUN_URL, RUNNER_SECRET, run_ids (+37 more)

### Community 20 - "seo-reports.js"
Cohesion: 0.13
Nodes (29): GET(), DELETE(), GET(), POST(), POST(), DELETE(), GET(), POST() (+21 more)

### Community 21 - "sanity-boilerplate/lib/sanity.js"
Cohesion: 0.09
Nodes (10): getAllPosts(), getClient(), getPostBySlug(), getPostsByCategory(), getPostsBySeries(), getPostsByTag(), client, previewClient (+2 more)

### Community 22 - "admin/layout.js"
Cohesion: 0.14
Nodes (11): AdminLayout(), metadata, viewport, AdminBottomNav(), NAV, SPRING, AdminScrollRestore(), isReloadOrHistoryLoad() (+3 more)

### Community 23 - "sanity"
Cohesion: 0.09
Nodes (7): sanity@^5.1.0, @sanity/code-input@^7.0.2, @sanity/vision@^5.1.0, sanity, @sanity/code-input, @sanity/vision, schemaTypes

### Community 24 - "claude-chat.js"
Cohesion: 0.13
Nodes (42): POST(), POST(), POST(), GET(), PATCH(), GET(), POST(), addMessage() (+34 more)

### Community 25 - "package.json"
Cohesion: 0.06
Nodes (31): client-zip@^2.6.0, gsap@^3.13.0, @gsap/react@^2.1.2, headlessui@^0.0.0, next-sanity@^12.0.5, @portabletext/react@^6.0.0, react-markdown@^10.1.0, remark-gfm@^4.0.1 (+23 more)

### Community 26 - "20260201_systemforge_tables.sql"
Cohesion: 0.15
Nodes (25): idx_industry_presets_industry, idx_project_modules_module, idx_project_modules_project, idx_projects_created, idx_projects_status, idx_projects_user_id, idx_vault_files_module_id, idx_vault_files_path (+17 more)

### Community 27 - "jobber.js"
Cohesion: 0.23
Nodes (17): GET(), redirectTo(), stateMatches(), createJobberClient(), createJobberProperty(), createJobberRequest(), digitsOf(), exchangeCodeForTokens() (+9 more)

### Community 28 - "framer-motion"
Cohesion: 0.18
Nodes (19): EugeneWebDesignPage(), EugeneWebsiteHostingPage(), businessTypes, EugeneContactSection(), Field(), EugeneFAQ(), EugeneHero(), EugeneTestimonials() (+11 more)

### Community 29 - "finance.js"
Cohesion: 0.11
Nodes (25): GET(), POST(), validateExpenseRow(), validateIncomeRow(), GET(), getQuarterForDate(), GET(), GET() (+17 more)

### Community 30 - "001_crm_schema.sql"
Cohesion: 0.15
Nodes (25): create_initial_stage_history(), create_lead_initial_stage, crm_activities, crm_leads, crm_pipeline_summary, crm_recent_leads, crm_stage_history, idx_activities_created (+17 more)

### Community 31 - "tasks.js"
Cohesion: 0.13
Nodes (18): DELETE(), GET(), PATCH(), GET(), POST(), completeTask(), createLeadContactTask(), createStageFollowUpTask() (+10 more)

### Community 32 - "requireAdmin"
Cohesion: 0.06
Nodes (53): dynamic, GET(), noStore, GET(), POST(), GET(), POST(), GET() (+45 more)

### Community 33 - "instant-site.js"
Cohesion: 0.22
Nodes (18): GET(), alertInstantSiteFailed(), alertInstantSiteLead(), alertInstantSiteManual(), alertInstantSiteReady(), alertInstantSiteUnlocked(), INVISIBLE, kindLabel() (+10 more)

### Community 34 - "mode"
Cohesion: 0.14
Nodes (14): mode, run_id, thread_id, description, options, required, type, on (+6 more)

### Community 35 - "businesses.js"
Cohesion: 0.18
Nodes (20): DELETE(), GET(), POST(), DELETE(), GET(), PATCH(), GET(), POST() (+12 more)

### Community 36 - "@supabase/supabase-js"
Cohesion: 0.24
Nodes (17): DELETE(), PATCH(), GET(), getSupabase(), POST(), addKeyword(), countKeywords(), dateString() (+9 more)

### Community 37 - "lib/sanity.js"
Cohesion: 0.17
Nodes (13): GET(), sitemap(), getAllCategories(), getAllPosts(), getAllSeries(), getAllTags(), getClient(), getFeaturedPosts() (+5 more)

### Community 38 - "affordable-small-business-website-design/page.jsx"
Cohesion: 0.19
Nodes (12): breadcrumbSchema, faqSchema, metadata, NinetyNineDollarWebsitesPage(), productSchema, schemas, CtaButton(), FinalCTA() (+4 more)

### Community 39 - "portal.js"
Cohesion: 0.12
Nodes (24): POST, POST, POST, GET(), POST(), ago(), ahead(), baseUrl() (+16 more)

### Community 40 - "generateBreadcrumbSchema"
Cohesion: 0.28
Nodes (11): generateMetadata(), generateStaticParams(), revalidate, TagPage(), getAllTagSlugs(), getPostsByTag(), getTagBySlug(), generateMetadata() (+3 more)

### Community 41 - "app/blog/[slug]/page.jsx"
Cohesion: 0.21
Nodes (18): BlogPostPage(), generateMetadata(), generateStaticParams(), revalidate, BlogCTA(), CTA_VARIANTS, BlogHero(), BlogPostContent() (+10 more)

### Community 42 - "dependencies"
Cohesion: 0.06
Nodes (34): dependencies, date-fns@^4.1.0, framer-motion@^12.23.12, google-auth-library@^11.4.1, lucide-react@^0.542.0, mcp-handler@^2.6.0, @modelcontextprotocol/server@^2.6.0, next@^16.0.0 (+26 more)

### Community 43 - "Card"
Cohesion: 0.08
Nodes (60): dateOf(), ExpensesPage(), dateOf(), IncomeDetailPage(), methodLabel(), dateOf(), IncomePage(), methodLabel() (+52 more)

### Community 44 - "works/page.jsx"
Cohesion: 0.18
Nodes (8): AuditPage(), tips, services, ServicesPage(), stats, ServicePage(), SplitText(), servicesData

### Community 45 - "local/route.js"
Cohesion: 0.13
Nodes (15): ALLOWED_DIRECTORIES, ALLOWED_EXTENSIONS, detectLanguage(), getFilesRecursively(), IGNORED_PATTERNS, isAllowedExtension(), isPathAllowed(), POST() (+7 more)

### Community 46 - "next"
Cohesion: 0.07
Nodes (10): PATCH(), GET(), GET(), getPipelineStats(), SCORE_WEIGHTS, SOURCES, STAGES, toggleActivityPin() (+2 more)

### Community 47 - "construction-website-design/page.jsx"
Cohesion: 0.14
Nodes (20): ConstructionWebsiteDesignPage(), metadata, EcommerceWebDesignAgencyPage(), metadata, LawFirmWebDesignPage(), metadata, metadata, ResponsiveWebDesignServicesPage() (+12 more)

### Community 48 - "createOrUpdateLead"
Cohesion: 0.17
Nodes (17): POST(), POST(), POST(), POST(), resend, sendAdminNotification(), sendUserAuditEmail(), POST() (+9 more)

### Community 49 - "ga4.js"
Cohesion: 0.30
Nodes (12): GET(), emptyTotals(), ga4Request(), getGa4MonthlyData(), getGa4PlanData(), listGa4Properties(), listKeyEventNames(), percentChange() (+4 more)

### Community 50 - "square-auth.js"
Cohesion: 0.21
Nodes (16): GET(), POST(), dynamic, GET(), POST(), runtime, callSquareAPI(), getClientLocationId() (+8 more)

### Community 51 - "Card"
Cohesion: 0.12
Nodes (53): SEOSitesHome(), SiteRow(), SEOReportsPage(), LEGACY_TABS, PlanCard(), SiteOverviewPage(), TopTable(), MonthlyExpenseSummary() (+45 more)

### Community 52 - "PortalFiles.jsx"
Cohesion: 0.17
Nodes (19): BusinessFiles(), invite(), run(), day(), downloadZip(), DeleteButton(), FileIcon(), FileRow() (+11 more)

### Community 53 - "sanity-boilerplate/Components/Blog/BlogPostContent.jsx"
Cohesion: 0.17
Nodes (8): components, Callout(), CALLOUT_STYLES, CodeBlock(), EmbeddedCTA(), ImageGallery(), Quote(), VideoEmbed()

### Community 54 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 55 - "google-auth.js"
Cohesion: 0.17
Nodes (18): GET(), POST(), GET(), GET(), GET(), ANALYTICS_SCOPE, exchangeCodeForTokens(), generateOAuthUrl() (+10 more)

### Community 56 - "react"
Cohesion: 0.10
Nodes (12): CRMLayout(), NAV_ITEMS, DevOpsLayout(), FinanceLayout(), NAV_ITEMS, DesktopUserMenu(), NavBadge(), SectionShell() (+4 more)

### Community 57 - "project-tasks.js"
Cohesion: 0.19
Nodes (11): GET(), PATCH(), POST(), DELETE(), PATCH(), completeTask(), createTask(), deleteTask() (+3 more)

### Community 58 - "time-tracking.js"
Cohesion: 0.20
Nodes (11): GET(), POST(), DELETE(), PATCH(), createTimeEntry(), deleteTimeEntry(), getProjectTimeEntries(), getProjectTimeSummary() (+3 more)

### Community 59 - "lucide-react"
Cohesion: 0.12
Nodes (52): ApprovalCard(), Approvals(), ApprovalsPage(), ChecksBadge(), FileDiff(), MergeableBadge(), PreviewBadge(), ReviewDrawer() (+44 more)

### Community 60 - "app/blog/category/[slug]/page.jsx"
Cohesion: 0.18
Nodes (18): CategoryPage(), generateMetadata(), generateStaticParams(), revalidate, BlogPage(), metadata, PillBadge(), revalidate (+10 more)

### Community 61 - "20260223_finance_tables.sql"
Cohesion: 0.18
Nodes (16): idx_finance_income_client_id, finance_expenses, finance_income, finance_quarterly_payments, finance_settings, idx_finance_expenses_category, idx_finance_expenses_created, idx_finance_expenses_date (+8 more)

### Community 62 - "seo-email.js"
Cohesion: 0.27
Nodes (12): breakdownHeaderHtml(), breakdownRowHtml(), escapeHtml(), formatChangeInline(), formatChangeText(), formatDateRange(), formatKeywordRow(), generateReportHtml() (+4 more)

### Community 63 - "urlForImage"
Cohesion: 0.20
Nodes (15): generateMetadata(), generateStaticParams(), revalidate, SeriesPage(), getAllSeriesSlugs(), getSeriesBySlug(), BlogHero(), BlogPostCard() (+7 more)

### Community 64 - "portal-route.js"
Cohesion: 0.18
Nodes (20): DELETE, PATCH, POST, POST(), POST(), POST, POST, endSession() (+12 more)

### Community 65 - "devops-schema.sql"
Cohesion: 0.22
Nodes (15): devops_alerts, devops_health_checks, devops_incidents, devops_sites, idx_devops_sites_crm_lead_id, idx_health_checks_checked_at, idx_health_checks_site_checked, idx_health_checks_site_id (+7 more)

### Community 66 - "useRecaptcha"
Cohesion: 0.09
Nodes (34): ContactPage(), handleBookingSubmit(), handleFormSubmit(), COVERS, metadata, SetupCallPage(), CalendarPicker(), DAYS (+26 more)

### Community 67 - "facebook.js"
Cohesion: 0.28
Nodes (12): GET(), GET(), exchangeCodeForTokens(), getFacebookAccount(), getFacebookPages(), getInstagramMedia(), getLongLivedToken(), getPagePosts() (+4 more)

### Community 68 - "lucide-react"
Cohesion: 0.09
Nodes (39): NewSitePage(), create(), FIELDS, FinanceSettingsPage(), SiteSettingsPage(), EMPTY_SITE, SiteForm(), Toggle() (+31 more)

### Community 69 - "SEOPlanView.jsx"
Cohesion: 0.09
Nodes (24): SiteKeywordsPage(), SitePlanPage(), SiteReportsPage(), capitalize(), DetailSection(), EFFORT, manualReason(), PlanSidePanel() (+16 more)

### Community 70 - "github-import.js"
Cohesion: 0.29
Nodes (13): POST(), ALLOWED_EXTENSIONS, analyzeRepository(), createOctokit(), detectLanguageFromPath(), fetchFileContent(), fetchMultipleFiles(), fetchRepoTree() (+5 more)

### Community 71 - "Components/Blog/BlogPostContent.jsx"
Cohesion: 0.18
Nodes (8): components, Callout(), CALLOUT_STYLES, CodeBlock(), EmbeddedCTA(), ImageGallery(), Quote(), VideoEmbed()

### Community 72 - "env"
Cohesion: 0.17
Nodes (12): BASE, BRANCH, CALLBACK_URL, EXECUTION_FILE, EXISTING_PR, GH_TOKEN, NEEDS_MIGRATION, PR_URL (+4 more)

### Community 73 - "projects/page.js"
Cohesion: 0.43
Nodes (6): KanbanIcon(), ListIcon(), ProjectKanbanCard(), ProjectsKanbanPage(), STATUS_CONFIG, STATUS_ORDER

### Community 74 - "tasks/page.js"
Cohesion: 0.19
Nodes (7): BuildingIcon(), CheckIcon(), PlusIcon(), PRIORITY_COLORS, TASK_TYPES, TasksPage(), TrashIcon()

### Community 75 - "HealthAPITemplate"
Cohesion: 0.23
Nodes (9): CheckIcon(), ChevronIcon(), CopyIcon(), generateAPIKey(), HealthAPITemplate(), handleGenerateKey(), HealthAPITemplateCompact(), InfoIcon() (+1 more)

### Community 76 - "20260201_all_tables.sql"
Cohesion: 0.26
Nodes (13): crm_activities, crm_leads, crm_stage_history, google_oauth, idx_crm_activities_created_at, idx_crm_activities_lead_id, idx_crm_leads_created_at, idx_crm_leads_email (+5 more)

### Community 77 - "stripe-crm.js"
Cohesion: 0.24
Nodes (18): GET(), GET(), POST(), getStripe(), POST(), createStripeInvoice(), findStripeCustomerByEmail(), formatCurrency() (+10 more)

### Community 78 - "CSVImportModal.jsx"
Cohesion: 0.16
Nodes (25): AlertIcon(), CheckIcon(), CSVImportModal(), ImportResult(), Step1Upload(), Step2Mapping(), Step3Preview(), UploadIcon() (+17 more)

### Community 79 - "clients/page.js"
Cohesion: 0.23
Nodes (13): BuildingIcon(), BusinessesPage(), ChartIcon(), PlusIcon(), SearchIcon(), UsersIcon(), ClientIcon(), ClientsPage() (+5 more)

### Community 80 - "seo-tiers.js"
Cohesion: 0.17
Nodes (13): PLAN_CATEGORIES, PLAN_EFFORTS, PLAN_PRIORITIES, toTaskRows(), validatePlan(), getPlanTaskCap(), KEYWORD_LIMITS, PLAN_TASK_LIMITS (+5 more)

### Community 81 - "crm-schema.sql"
Cohesion: 0.29
Nodes (12): crm_activities, crm_leads, crm_leads_updated_at, crm_stage_history, idx_crm_activities_lead_id, idx_crm_leads_created_at, idx_crm_leads_email, idx_crm_leads_source (+4 more)

### Community 82 - "cx"
Cohesion: 0.12
Nodes (46): AccountSheet(), BackgroundRuns(), Logo(), MenuLink(), MobileHeader(), NavItem(), RunsSheet(), SEOLayout() (+38 more)

### Community 83 - "leads/new/page.js"
Cohesion: 0.50
Nodes (4): ArrowLeftIcon(), NewLeadPage(), STAGES, TIMELINES

### Community 84 - "projects/[id]/page.js"
Cohesion: 0.23
Nodes (13): ArrowLeftIcon(), ProjectDetailPage(), STATUS_CONFIG, STATUS_OPTIONS, StatusBadge(), CheckIcon(), MilestoneTimeline(), EditIcon() (+5 more)

### Community 85 - "system-forge/page.js"
Cohesion: 0.35
Nodes (10): BoxIcon(), CodeIcon(), ComponentIcon(), CubeIcon(), ImportIcon(), PlusIcon(), RocketIcon(), SystemForgeOverview() (+2 more)

### Community 86 - "publish-blog-drafts.mjs"
Cohesion: 0.11
Nodes (21): BLACK, LOGO, main(), png(), root, CAT, __dirname, downloadImage() (+13 more)

### Community 87 - "resend-stats.js"
Cohesion: 0.29
Nodes (11): addDays(), bareAddress(), dayOf(), DELIVERED_EVENTS, domainFromSiteUrl(), FAILED_EVENTS, getEmailCountsForSite(), getSupabase() (+3 more)

### Community 88 - "crm/page.js"
Cohesion: 0.29
Nodes (7): CRMDashboardPage(), QuickStatCard(), ProjectWidgets(), RiskBadge(), PRIORITY_COLORS, TASK_TYPE_ICONS, TasksWidget()

### Community 89 - "plan"
Cohesion: 0.18
Nodes (10): concurrency, cancel-in-progress, group, jobs, plan, name, permissions, if (+2 more)

### Community 90 - "sanity-boilerplate/lib/image.js"
Cohesion: 0.20
Nodes (7): @sanity/client@^7.13.2, @sanity/image-url@^2.0.2, @sanity/client, @sanity/image-url, client, previewClient, builder

### Community 91 - "seo-plan-input.js"
Cohesion: 0.14
Nodes (25): RFC-1918, getSearchAnalytics(), inspectUrl(), searchConsoleRequest(), attr(), checkPage(), decode(), fetchWithTimeout() (+17 more)

### Community 92 - "SettingsModal.jsx"
Cohesion: 0.27
Nodes (12): authHeaders(), isStandalone(), NotificationToggle(), urlBase64ToUint8Array(), CheckIcon(), CloseIcon(), GoogleIcon(), SettingsModal() (+4 more)

### Community 93 - "seo-plans.js"
Cohesion: 0.30
Nodes (11): POST(), GET(), PATCH(), approveDraftPlan(), archivePlan(), discardDraftPlan(), getActivePlan(), getPlans() (+3 more)

### Community 94 - "tools.js"
Cohesion: 0.24
Nodes (19): normalizePropertyId(), flattenReport(), googleRequest(), gscInspectUrl(), gscListSitemaps(), gscSearchAnalytics(), listGa4Properties(), listGscSites() (+11 more)

### Community 96 - "012_claude_chat.sql"
Cohesion: 0.44
Nodes (8): claude_messages, claude_messages_thread_idx, claude_runs, claude_runs_one_in_flight, claude_runs_thread_idx, claude_threads, claude_threads_list_idx, claude_threads_pr_url_idx

### Community 97 - "admin-auth.js"
Cohesion: 0.34
Nodes (10): AdminLoginPage(), getAssuranceLevel(), getAuthClient(), getMFAStatus(), getSession(), getUser(), onAuthStateChange(), requiresMFAVerification() (+2 more)

### Community 98 - "claude-chat-validate.js"
Cohesion: 0.39
Nodes (6): [replyFile], checkStrings(), isStr(), PLAN_SIZES, REPLY_KINDS, validateReply()

### Community 99 - "inputs"
Cohesion: 0.20
Nodes (10): default, description, required, base, prompt, on, workflow_dispatch, description (+2 more)

### Community 100 - "inputs"
Cohesion: 0.20
Nodes (10): default, description, required, base, prompt, on, workflow_dispatch, description (+2 more)

### Community 101 - "system-forge/layout.js"
Cohesion: 0.29
Nodes (12): ArrowLeftIcon(), ChevronIcon(), DashboardIcon(), ForgeIcon(), HomeIcon(), ImportIcon(), LogoutIcon(), MenuIcon() (+4 more)

### Community 102 - "execute"
Cohesion: 0.25
Nodes (8): if, permissions, runs-on, timeout-minutes, execute, contents, pull-requests, permissions

### Community 103 - "20261020_comment_automations.sql"
Cohesion: 0.60
Nodes (5): idx_social_comment_events_created, idx_social_comment_events_rule, idx_social_comment_rules_active, social_comment_events, social_comment_rules

### Community 104 - "supabase_schema.sql"
Cohesion: 0.47
Nodes (4): idx_website_audits_avg_score, idx_website_audits_created_at, idx_website_audits_url, va_website_audits

### Community 105 - "google-calendar.js"
Cohesion: 0.35
Nodes (9): GET(), GET(), calendarFetch(), createBookingEvent(), formatSlotLabel(), getAccessToken(), getAvailableSlots(), getRawEvents() (+1 more)

### Community 106 - "with"
Cohesion: 0.25
Nodes (8): with, claude_args, claude_code_oauth_token, fetch-depth, github_token, persist-credentials, prompt, ref

### Community 107 - "AdminAuthProvider.jsx"
Cohesion: 0.33
Nodes (10): AdminAuthContext, AdminAuthProvider(), decodeJwt(), loadSession(), mfaStatusOf(), needsMfa(), PUBLIC_ROUTES, readStoredSession() (+2 more)

### Community 108 - "steps"
Cohesion: 0.20
Nodes (10): EXECUTION_FILE, GH_TOKEN, PR_URL, steps, env, id, if, name (+2 more)

### Community 109 - "instant-site/start/route.js"
Cohesion: 0.23
Nodes (12): POST(), POST(), POST(), GET(), POST(), clientIp(), SMS_CONSENT_TEXT, waas() (+4 more)

### Community 110 - "ClaudeChat.jsx"
Cohesion: 0.13
Nodes (33): ClaudeChatsPage(), start(), SUGGESTIONS, ClaudeThreadPage(), act(), send(), ThreadHeader(), patch() (+25 more)

### Community 111 - "steps"
Cohesion: 0.20
Nodes (10): EXECUTION_FILE, GH_TOKEN, PR_URL, steps, env, id, if, name (+2 more)

### Community 126 - "workflows/seo-ship-task.yml"
Cohesion: 0.22
Nodes (8): concurrency, cancel-in-progress, group, jobs, name, permissions, contents, pull-requests

### Community 127 - "hubspot.js"
Cohesion: 0.49
Nodes (9): syncToHubSpot(), createDeal(), createOrUpdateCompany(), createOrUpdateContact(), createTask(), findCompanyByName(), findContactByEmail(), handleContactFormSubmission() (+1 more)

### Community 128 - "proposals/[id]/page.js"
Cohesion: 0.43
Nodes (6): ArrowLeftIcon(), LinkIcon(), ProposalDetailPage(), SendIcon(), ProposalStatusBadge(), STATUS_CONFIG

### Community 129 - "github/seo-ship-task.yml"
Cohesion: 0.22
Nodes (8): concurrency, cancel-in-progress, group, jobs, name, permissions, contents, pull-requests

### Community 130 - "pocket/page.js"
Cohesion: 0.14
Nodes (15): authFetch(), formatDate(), formatDuration(), PocketInboxPage(), STATUS_TABS, CheckIcon(), ChevronIcon(), CRMLeadSelector() (+7 more)

### Community 131 - "HomeClient.jsx"
Cohesion: 0.14
Nodes (15): AboutPage(), fadeUp(), scaleIn, slideFrom(), CTA(), categoryIcons, HomeClient(), PillBadge() (+7 more)

### Community 132 - "steps"
Cohesion: 0.48
Nodes (7): steps, steps, id, if, name, run, uses

### Community 133 - "env"
Cohesion: 0.18
Nodes (11): BASE, BRANCH, CALLBACK_SECRET, CALLBACK_URL, RUN_URL, TASK_ID, TASK_TITLE, ship (+3 more)

### Community 141 - "env"
Cohesion: 0.18
Nodes (11): BASE, BRANCH, CALLBACK_SECRET, CALLBACK_URL, RUN_URL, TASK_ID, TASK_TITLE, ship (+3 more)

### Community 142 - "env"
Cohesion: 0.47
Nodes (6): CHAT_TMP, RUN_ID, RUN_URL, THREAD_ID, env, env

### Community 143 - "must"
Cohesion: 0.20
Nodes (15): GET, forClient(), GET, DELETE, POST, POST, addNote(), deleteNote() (+7 more)

### Community 144 - "with"
Cohesion: 0.29
Nodes (7): with, claude_args, claude_code_oauth_token, fetch-depth, github_token, prompt, ref

### Community 145 - "with"
Cohesion: 0.29
Nodes (7): with, claude_args, claude_code_oauth_token, fetch-depth, github_token, prompt, ref

### Community 146 - "branch"
Cohesion: 0.67
Nodes (3): description, required, branch

### Community 148 - "task_id"
Cohesion: 0.67
Nodes (3): task_id, description, required

### Community 149 - "branch"
Cohesion: 0.67
Nodes (3): description, required, branch

### Community 150 - "task_id"
Cohesion: 0.67
Nodes (3): task_id, description, required

### Community 152 - "task_title"
Cohesion: 0.67
Nodes (3): task_title, description, required

### Community 153 - "task_title"
Cohesion: 0.67
Nodes (3): task_title, description, required

### Community 154 - "seo.js"
Cohesion: 0.12
Nodes (7): metadata, metadata, metadata, metadata, eugenePageContent, DEFAULT_OG_IMAGE, SYSTEMS_PAGE_META

### Community 156 - "scripts"
Cohesion: 0.50
Nodes (4): scripts, build, dev, start

### Community 157 - "003_project_tasks_time.sql"
Cohesion: 0.20
Nodes (17): crm_overdue_items, crm_project_task_summary, crm_project_tasks, crm_project_time_summary, crm_projects_at_risk, crm_time_entries, crm_upcoming_deadlines, idx_project_tasks_due (+9 more)

### Community 158 - "portalApi"
Cohesion: 0.25
Nodes (11): PortalEnterPage(), PortalPage(), portalApi(), PortalCard(), primaryButton, PortalEnter(), enter(), signOut() (+3 more)

### Community 160 - "TimeTracker.jsx"
Cohesion: 0.52
Nodes (4): TimeEntryForm(), TimeEntryItem(), TimeEntryList(), TimeTracker()

### Community 161 - "devDependencies"
Cohesion: 0.29
Nodes (7): devDependencies, tailwindcss@^4, @tailwindcss/postcss@^4, typescript@5.9.3, tailwindcss, @tailwindcss/postcss, typescript

### Community 162 - "004_crm_tasks.sql"
Cohesion: 0.23
Nodes (16): crm_task_overview, crm_task_subtasks, crm_task_summary, crm_tasks, idx_crm_task_subtasks_task, idx_crm_tasks_assignee, idx_crm_tasks_business, idx_crm_tasks_due_date (+8 more)

### Community 163 - "TestimonialsCarousel.jsx"
Cohesion: 0.50
Nodes (4): doubled, StarRating(), testimonials, TestimonialsCarousel()

### Community 164 - "deleteFile"
Cohesion: 0.36
Nodes (6): DELETE, DELETE, PATCH, deleteFile(), editFile(), removeRows()

### Community 165 - "comment-automations.js"
Cohesion: 0.24
Nodes (15): POST(), escapeRegex(), extractComments(), findAccount(), findMatchingRule(), getSupabaseClient(), graphPost(), handleMetaWebhook() (+7 more)

### Community 166 - "works/page.jsx"
Cohesion: 0.18
Nodes (11): categoryIcons, fadeUp(), PillBadge(), ProjectCard(), staggerContainer, WorksPage(), PillBadge(), tabs (+3 more)

### Community 168 - "client-portal.test.mjs"
Cohesion: 0.18
Nodes (13): tus-js-client@^4.3.1, tus-js-client, anon, businesses, call(), db, makeClient(), makeLink() (+5 more)

### Community 169 - "014_client_portal.sql"
Cohesion: 0.27
Nodes (13): client_portal_files, client_portal_links, client_portal_members, client_portal_notes, client_portal_sessions, idx_client_portal_files_business, idx_client_portal_files_member, idx_client_portal_files_open (+5 more)

### Community 170 - "app/page.js"
Cohesion: 0.33
Nodes (7): HomePage(), metadata, HOME_TITLE_TEST, pickRandomVariant(), resolveVariant(), config, middleware()

### Community 171 - "create/route.js"
Cohesion: 0.26
Nodes (11): buildAdminEmail(), buildClientEmail(), buildEmailCard(), DOMAIN_STATUS, esc(), field(), POST(), resend (+3 more)

### Community 172 - "crm_leads"
Cohesion: 0.33
Nodes (8): crm_businesses, idx_crm_businesses_created_at, idx_crm_businesses_name, idx_crm_leads_business_id, idx_crm_leads_client_since, idx_crm_leads_is_client, update_crm_businesses_updated_at, update_updated_at_column()

### Community 173 - "subtasks/route.js"
Cohesion: 0.33
Nodes (8): DELETE(), GET(), PATCH(), POST(), createSubtask(), deleteSubtask(), getSubtasks(), toggleSubtask()

### Community 174 - "mcp/route.js"
Cohesion: 0.38
Nodes (5): authHandler, handler, maxDuration, matchesStaticToken(), verifyMcpToken()

### Community 175 - "TaskList.jsx"
Cohesion: 0.48
Nodes (4): TaskForm(), PRIORITY_COLORS, TaskItem(), TaskList()

### Community 176 - "google-sa-auth.js"
Cohesion: 0.53
Nodes (5): getAuthClient(), getConfig(), getServiceAccountToken(), GOOGLE_SA_SCOPES, isGoogleServiceAccountConfigured()

### Community 178 - "pocket_recordings"
Cohesion: 0.70
Nodes (4): idx_pocket_recordings_lead_id, idx_pocket_recordings_recorded_at, idx_pocket_recordings_status, pocket_recordings

## Knowledge Gaps
- **2 isolated node(s):** `RFC-5545`, `RFC-1918`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 700 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **42 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `seo-ship.js`, `leads/[id]/page.js`, `businesses/[id]/page.js`, `vault/[id]/page.js`, `app/layout.js`, `crm.js`, `free-trial/page.jsx`, `devops-approvals.js`, `lighthouse-audit/route.js`, `logActivity`, `pocket.js`, `systemforge.js`, `seo-plan-runs.js`, `proposals.js`, `ProposalEditor.jsx`, `search-console.js`, `seo-reports.js`, `admin/layout.js`, `claude-chat.js`, `package.json`, `jobber.js`, `framer-motion`, `finance.js`, `tasks.js`, `requireAdmin`, `instant-site.js`, `businesses.js`, `@supabase/supabase-js`, `affordable-small-business-website-design/page.jsx`, `portal.js`, `generateBreadcrumbSchema`, `app/blog/[slug]/page.jsx`, `dependencies`, `Card`, `works/page.jsx`, `local/route.js`, `construction-website-design/page.jsx`, `createOrUpdateLead`, `ga4.js`, `square-auth.js`, `Card`, `sanity-boilerplate/Components/Blog/BlogPostContent.jsx`, `google-auth.js`, `react`, `project-tasks.js`, `time-tracking.js`, `lucide-react`, `app/blog/category/[slug]/page.jsx`, `urlForImage`, `portal-route.js`, `useRecaptcha`, `facebook.js`, `lucide-react`, `github-import.js`, `Components/Blog/BlogPostContent.jsx`, `projects/page.js`, `tasks/page.js`, `stripe-crm.js`, `clients/page.js`, `cx`, `leads/new/page.js`, `projects/[id]/page.js`, `system-forge/page.js`, `crm/page.js`, `seo-plans.js`, `admin-auth.js`, `system-forge/layout.js`, `google-calendar.js`, `AdminAuthProvider.jsx`, `instant-site/start/route.js`, `ClaudeChat.jsx`, `proposals/[id]/page.js`, `pocket/page.js`, `HomeClient.jsx`, `must`, `portalApi`, `comment-automations.js`, `works/page.jsx`, `app/page.js`, `create/route.js`, `subtasks/route.js`, `tasks/[id]/page.js`, `health/route.js`, `api-health.js`, `error/page.jsx`, `success/page.jsx`, `revalidate/route.js`?**
  _High betweenness centrality (0.411) - this node is a cross-community bridge._
- **What connects `RFC-5545`, `RFC-1918` to the rest of the system?**
  _2 weakly-connected nodes found - possible missing edges._
- **Should `InstantSiteFlow.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11347517730496454 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `proposals/[id]/page.js`, `InstantSiteFlow.jsx`, `pocket/page.js`, `leads/[id]/page.js`, `businesses/[id]/page.js`, `vault/[id]/page.js`, `app/layout.js`, `HomeClient.jsx`, `free-trial/page.jsx`, `ProposalEditor.jsx`, `admin/layout.js`, `package.json`, `framer-motion`, `portalApi`, `TimeTracker.jsx`, `TestimonialsCarousel.jsx`, `works/page.jsx`, `app/blog/[slug]/page.jsx`, `dependencies`, `Card`, `works/page.jsx`, `TaskList.jsx`, `sanity-boilerplate/Components/Blog/BlogCTA.jsx`, `tasks/[id]/page.js`, `Card`, `PortalFiles.jsx`, `sanity-boilerplate/Components/Blog/BlogPostContent.jsx`, `error/page.jsx`, `success/page.jsx`, `lucide-react`, `useRecaptcha`, `lucide-react`, `SEOPlanView.jsx`, `Components/Blog/BlogPostContent.jsx`, `projects/page.js`, `tasks/page.js`, `HealthAPITemplate`, `CSVImportModal.jsx`, `clients/page.js`, `cx`, `leads/new/page.js`, `projects/[id]/page.js`, `system-forge/page.js`, `crm/page.js`, `SettingsModal.jsx`, `admin-auth.js`, `system-forge/layout.js`, `AdminAuthProvider.jsx`, `ClaudeChat.jsx`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `002_crm_premium_features.sql` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `InstantSiteFlow.jsx`, `HomeClient.jsx`, `app/layout.js`, `free-trial/page.jsx`, `package.json`, `framer-motion`, `TestimonialsCarousel.jsx`, `works/page.jsx`, `affordable-small-business-website-design/page.jsx`, `app/blog/[slug]/page.jsx`, `dependencies`, `Card`, `works/page.jsx`, `construction-website-design/page.jsx`, `sanity-boilerplate/Components/Blog/BlogCTA.jsx`, `Card`, `PortalFiles.jsx`, `sanity-boilerplate/Components/Blog/BlogPostContent.jsx`, `lucide-react`, `useRecaptcha`, `lucide-react`, `SEOPlanView.jsx`, `Components/Blog/BlogPostContent.jsx`, `cx`, `ClaudeChat.jsx`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `leads/[id]/page.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06923076923076923 - nodes in this community are weakly interconnected._