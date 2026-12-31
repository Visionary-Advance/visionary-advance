# Graph Report - va-client-portal  (2026-12-31)

## Corpus Check
- 592 files · ~336,147 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 27 file(s) not represented in the graph (top: .ttf 18, (none) 5, .css 1)

## Summary
- 3355 nodes · 8941 edges · 201 communities (153 shown, 48 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 50 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7414e00d`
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
- admin-auth.js
- seo-plans.js
- tools.js
- sanity-boilerplate/schemas/index.js
- 012_claude_chat.sql
- analytics.js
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
- [businessId]/route.js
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
- respond
- scripts
- 003_project_tasks_time.sql
- portalApi
- TimeTracker.jsx
- devDependencies
- 004_crm_tasks.sql
- generate-icons.mjs
- PortalError
- comment-automations.js
- works/page.jsx
- clients/page.js
- tus-js-client
- 014_client_portal.sql
- app/page.js
- create/route.js
- crm_leads
- sendPushToAll
- mcp/route.js
- sanity-boilerplate/Components/Blog/BlogPostCard.jsx
- google-sa-auth.js
- sanity-boilerplate/Components/Blog/BlogCTA.jsx
- pocket_recordings
- tasks/[id]/page.js
- health/route.js
- api-health.js
- portal/layout.js
- error/page.jsx
- success/page.jsx
- search/route.js
- PricingSection.jsx
- @octokit/rest
- 016_portal_login_codes.sql
- headlessui@^0.0.0
- styled-components@^6.1.19
- @tiptap/extension-table-row@^3.19.0
- mcp-handler
- @modelcontextprotocol/server@^2.6.0
- @portabletext/react
- react-dom
- @tiptap/extension-image
- @tiptap/extension-table@^3.19.0
- @tiptap/starter-kit
- @vercel/oidc

## God Nodes (most connected - your core abstractions)
1. `next` - 267 edges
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
- `SEOSitesHome()` --indirect_call--> `isRunInFlight()`  [INFERRED]
  app/admin/seo/page.js → Components/Admin/SEO/planRuns.js
- `save()` --calls--> `devopsApi()`  [EXTRACTED]
  app/admin/devops/sites/[id]/edit/page.js → Components/Admin/DevOps/api.js
- `handler` --calls--> `registerTools()`  [EXTRACTED]
  app/api/mcp/route.js → lib/mcp/tools.js
- `PortalEnterPage()` --calls--> `PortalEnter()`  [EXTRACTED]
  app/portal/enter/page.js → Components/Portal/PortalEnter.jsx
- `PortalPage()` --calls--> `PortalFiles()`  [EXTRACTED]
  app/portal/page.js → Components/Portal/PortalFiles.jsx

## Import Cycles
- 2-file cycle: `Components/Accessibility/A11yProvider.jsx -> Components/Accessibility/AccessibilityWidget.jsx -> Components/Accessibility/A11yProvider.jsx`

## Communities (201 total, 48 thin omitted)

### Community 0 - "seo-ship.js"
Cohesion: 0.20
Nodes (14): POST(), POST(), sendN8nNotification(), APP_URL, applyShipCallback(), buildPrompt(), dispatchShipTask(), getSupabase() (+6 more)

### Community 1 - "InstantSiteFlow.jsx"
Cohesion: 0.11
Nodes (47): handleBookingSubmit(), handleSubmit(), BUILD_STEPS, BuildingStep(), poll(), BusinessCard(), BusinessStep(), submit() (+39 more)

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
Nodes (37): dmSansBold, dmSansReg, instSans, metadata, RootLayout(), DEFAULT_SETTINGS, FONT_SCALES, isProfileActive() (+29 more)

### Community 7 - "crm.js"
Cohesion: 0.10
Nodes (23): PATCH(), POST(), POST(), DELETE(), GET(), PATCH(), PATCH(), calculateLeadScore() (+15 more)

### Community 8 - "free-trial/page.jsx"
Cohesion: 0.18
Nodes (23): FAQS, FreeTrialPage(), metadata, SpotsBanner(), FAQS, GetYourSitePage(), metadata, defaultFaqs (+15 more)

### Community 9 - "devops-approvals.js"
Cohesion: 0.12
Nodes (38): GET(), POST(), POST(), GET(), POST(), countOpenPrThreads(), findOpenPrThreadByUrl(), recordPrOutcome() (+30 more)

### Community 10 - "20260201_seo_tables.sql"
Cohesion: 0.07
Nodes (35): idx_seo_sites_business_id, idx_seo_plan_tasks_plan_id, idx_seo_plan_tasks_status, idx_seo_plans_month, idx_seo_plans_site_id, idx_seo_plans_status, seo_plan_tasks, seo_plans (+27 more)

### Community 11 - "lighthouse-audit/route.js"
Cohesion: 0.31
Nodes (8): checkRateLimit(), getRateLimitKey(), POST(), rateLimitMap, resend, saveAuditToDatabase(), sendAuditNotificationEmail(), supabase

### Community 12 - "logActivity"
Cohesion: 0.14
Nodes (18): GET(), POST(), GET(), POST(), PATCH(), DELETE(), GET(), PATCH() (+10 more)

### Community 13 - "pocket.js"
Cohesion: 0.13
Nodes (28): DELETE(), PATCH(), GET(), POST(), POST(), assignRecordingToLead(), attachRecordingToLead(), dismissRecording() (+20 more)

### Community 14 - "systemforge.js"
Cohesion: 0.14
Nodes (31): DELETE(), GET(), PATCH(), GET(), POST(), DELETE(), GET(), PATCH() (+23 more)

### Community 15 - "seo-plan-runs.js"
Cohesion: 0.19
Nodes (18): POST(), POST(), GET(), maxDuration, GET(), POST(), applyPlanRunCallback(), getLatestRuns() (+10 more)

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
Cohesion: 0.13
Nodes (14): AdminLayout(), metadata, viewport, AdminBottomNav(), NAV, SPRING, AdminScrollRestore(), isReloadOrHistoryLoad() (+6 more)

### Community 23 - "sanity"
Cohesion: 0.09
Nodes (7): sanity@^5.1.0, @sanity/code-input@^7.0.2, @sanity/vision@^5.1.0, sanity, @sanity/code-input, @sanity/vision, schemaTypes

### Community 24 - "claude-chat.js"
Cohesion: 0.12
Nodes (46): POST(), GET(), POST(), POST(), GET(), PATCH(), GET(), POST() (+38 more)

### Community 25 - "package.json"
Cohesion: 0.08
Nodes (25): gsap@^3.13.0, @gsap/react@^2.1.2, ogl@^1.0.11, react-markdown@^10.1.0, remark-gfm@^4.0.1, supabase@^2.48.3, @tiptap/extension-table-cell@^3.19.0, @tiptap/pm@^3.19.0 (+17 more)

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
Cohesion: 0.12
Nodes (22): GET(), GET(), getQuarterForDate(), GET(), GET(), GET(), PATCH(), GET() (+14 more)

### Community 30 - "001_crm_schema.sql"
Cohesion: 0.15
Nodes (25): create_initial_stage_history(), create_lead_initial_stage, crm_activities, crm_leads, crm_pipeline_summary, crm_recent_leads, crm_stage_history, idx_activities_created (+17 more)

### Community 31 - "tasks.js"
Cohesion: 0.10
Nodes (26): DELETE(), GET(), PATCH(), DELETE(), GET(), PATCH(), POST(), GET() (+18 more)

### Community 32 - "requireAdmin"
Cohesion: 0.06
Nodes (50): dynamic, GET(), noStore, GET(), POST(), GET(), POST(), GET() (+42 more)

### Community 33 - "instant-site.js"
Cohesion: 0.20
Nodes (19): POST(), GET(), GET(), alertInstantSiteFailed(), alertInstantSiteLead(), alertInstantSiteManual(), alertInstantSiteReady(), alertInstantSiteUnlocked() (+11 more)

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
Cohesion: 0.14
Nodes (17): BlogPage(), metadata, PillBadge(), revalidate, GET(), sitemap(), getAllCategories(), getAllPosts() (+9 more)

### Community 38 - "affordable-small-business-website-design/page.jsx"
Cohesion: 0.19
Nodes (12): breadcrumbSchema, faqSchema, metadata, NinetyNineDollarWebsitesPage(), productSchema, schemas, CtaButton(), FinalCTA() (+4 more)

### Community 39 - "portal.js"
Cohesion: 0.14
Nodes (25): POST, POST, GET(), POST(), DELETE, POST, POST, addNote() (+17 more)

### Community 40 - "generateBreadcrumbSchema"
Cohesion: 0.22
Nodes (14): generateMetadata(), generateStaticParams(), revalidate, TagPage(), BlogPostCard(), CategoryBadge(), getAllTagSlugs(), getPostsByTag() (+6 more)

### Community 41 - "app/blog/[slug]/page.jsx"
Cohesion: 0.21
Nodes (18): BlogPostPage(), generateMetadata(), generateStaticParams(), revalidate, BlogCTA(), CTA_VARIANTS, BlogHero(), BlogPostContent() (+10 more)

### Community 42 - "dependencies"
Cohesion: 0.07
Nodes (28): dependencies, client-zip@^2.6.0, date-fns@^4.1.0, framer-motion@^12.23.12, google-auth-library@^11.4.1, heroicons@^2.2.0, lucide-react@^0.542.0, next@^16.0.0 (+20 more)

### Community 43 - "Card"
Cohesion: 0.10
Nodes (56): dateOf(), ExpensesPage(), dateOf(), IncomeDetailPage(), methodLabel(), dateOf(), IncomePage(), methodLabel() (+48 more)

### Community 44 - "works/page.jsx"
Cohesion: 0.16
Nodes (12): services, ServicesPage(), stats, ServicePage(), categoryIcons, fadeUp(), PillBadge(), ProjectCard() (+4 more)

### Community 45 - "local/route.js"
Cohesion: 0.13
Nodes (15): ALLOWED_DIRECTORIES, ALLOWED_EXTENSIONS, detectLanguage(), getFilesRecursively(), IGNORED_PATTERNS, isAllowedExtension(), isPathAllowed(), POST() (+7 more)

### Community 46 - "next"
Cohesion: 0.07
Nodes (7): GET(), POST(), validateExpenseRow(), validateIncomeRow(), getPipelineStats(), supabaseCRM, next

### Community 47 - "construction-website-design/page.jsx"
Cohesion: 0.13
Nodes (21): ConstructionWebsiteDesignPage(), metadata, EcommerceWebDesignAgencyPage(), metadata, LawFirmWebDesignPage(), metadata, metadata, ResponsiveWebDesignServicesPage() (+13 more)

### Community 48 - "createOrUpdateLead"
Cohesion: 0.18
Nodes (15): POST(), POST(), POST(), resend, sendAdminNotification(), sendUserAuditEmail(), POST(), POST() (+7 more)

### Community 49 - "ga4.js"
Cohesion: 0.30
Nodes (12): GET(), emptyTotals(), ga4Request(), getGa4MonthlyData(), getGa4PlanData(), listGa4Properties(), listKeyEventNames(), percentChange() (+4 more)

### Community 50 - "square-auth.js"
Cohesion: 0.21
Nodes (16): GET(), POST(), dynamic, GET(), POST(), runtime, callSquareAPI(), getClientLocationId() (+8 more)

### Community 51 - "Card"
Cohesion: 0.12
Nodes (52): SEOSitesHome(), SiteRow(), SEOReportsPage(), LEGACY_TABS, PlanCard(), SiteOverviewPage(), TopTable(), fmtCompact() (+44 more)

### Community 52 - "PortalFiles.jsx"
Cohesion: 0.14
Nodes (24): BusinessFiles(), invite(), run(), day(), downloadZip(), DeleteButton(), FileIcon(), FileRow() (+16 more)

### Community 53 - "sanity-boilerplate/Components/Blog/BlogPostContent.jsx"
Cohesion: 0.14
Nodes (10): react-syntax-highlighter@^16.1.0, react-syntax-highlighter, components, Callout(), CALLOUT_STYLES, CodeBlock(), EmbeddedCTA(), ImageGallery() (+2 more)

### Community 54 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 55 - "google-auth.js"
Cohesion: 0.17
Nodes (18): GET(), POST(), GET(), GET(), GET(), ANALYTICS_SCOPE, exchangeCodeForTokens(), generateOAuthUrl() (+10 more)

### Community 56 - "react"
Cohesion: 0.13
Nodes (10): CRMLayout(), NAV_ITEMS, DevOpsLayout(), FinanceLayout(), NAV_ITEMS, DesktopUserMenu(), NavBadge(), SectionShell() (+2 more)

### Community 57 - "project-tasks.js"
Cohesion: 0.19
Nodes (11): GET(), PATCH(), POST(), DELETE(), PATCH(), completeTask(), createTask(), deleteTask() (+3 more)

### Community 58 - "time-tracking.js"
Cohesion: 0.20
Nodes (11): GET(), POST(), DELETE(), PATCH(), createTimeEntry(), deleteTimeEntry(), getProjectTimeEntries(), getProjectTimeSummary() (+3 more)

### Community 59 - "lucide-react"
Cohesion: 0.17
Nodes (33): Fact(), IncidentDetailPage(), IncidentsPage(), VIEWS, DevOpsOverviewPage(), NeedsAttention(), rank(), Fact() (+25 more)

### Community 60 - "app/blog/category/[slug]/page.jsx"
Cohesion: 0.28
Nodes (11): CategoryPage(), generateMetadata(), generateStaticParams(), revalidate, getAllCategorySlugs(), getCategoryBySlug(), getPostsByCategory(), CategoryPage() (+3 more)

### Community 61 - "20260223_finance_tables.sql"
Cohesion: 0.18
Nodes (16): idx_finance_income_client_id, finance_expenses, finance_income, finance_quarterly_payments, finance_settings, idx_finance_expenses_category, idx_finance_expenses_created, idx_finance_expenses_date (+8 more)

### Community 62 - "seo-email.js"
Cohesion: 0.27
Nodes (12): breakdownHeaderHtml(), breakdownRowHtml(), escapeHtml(), formatChangeInline(), formatChangeText(), formatDateRange(), formatKeywordRow(), generateReportHtml() (+4 more)

### Community 63 - "urlForImage"
Cohesion: 0.31
Nodes (12): generateMetadata(), generateStaticParams(), revalidate, SeriesPage(), generateBreadcrumbSchema(), getAllSeriesSlugs(), getSeriesBySlug(), generateMetadata() (+4 more)

### Community 64 - "portal-route.js"
Cohesion: 0.20
Nodes (15): PATCH, POST, PATCH, POST, POST, POST, editFile(), finishUpload() (+7 more)

### Community 65 - "devops-schema.sql"
Cohesion: 0.22
Nodes (15): devops_alerts, devops_health_checks, devops_incidents, devops_sites, idx_devops_sites_crm_lead_id, idx_health_checks_checked_at, idx_health_checks_site_checked, idx_health_checks_site_id (+7 more)

### Community 66 - "useRecaptcha"
Cohesion: 0.11
Nodes (25): AuditPage(), tips, ContactPage(), handleFormSubmit(), COVERS, metadata, SetupCallPage(), CalendarPicker() (+17 more)

### Community 67 - "facebook.js"
Cohesion: 0.28
Nodes (12): GET(), GET(), exchangeCodeForTokens(), getFacebookAccount(), getFacebookPages(), getInstagramMedia(), getLongLivedToken(), getPagePosts() (+4 more)

### Community 68 - "lucide-react"
Cohesion: 0.09
Nodes (46): EditSitePage(), save(), FIELDS, FinanceSettingsPage(), SiteSettingsPage(), EMPTY_SITE, SiteForm(), siteToForm() (+38 more)

### Community 69 - "SEOPlanView.jsx"
Cohesion: 0.07
Nodes (27): SiteKeywordsPage(), SitePlanPage(), SiteReportsPage(), CheckIcon(), ChevronIcon(), CRMLeadSelector(), fetchLeads(), XIcon() (+19 more)

### Community 70 - "github-import.js"
Cohesion: 0.29
Nodes (13): POST(), ALLOWED_EXTENSIONS, analyzeRepository(), createOctokit(), detectLanguageFromPath(), fetchFileContent(), fetchMultipleFiles(), fetchRepoTree() (+5 more)

### Community 71 - "Components/Blog/BlogPostContent.jsx"
Cohesion: 0.17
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
Cohesion: 0.23
Nodes (19): GET(), GET(), POST(), getStripe(), POST(), createStripeInvoice(), findStripeCustomerByEmail(), formatCurrency() (+11 more)

### Community 78 - "CSVImportModal.jsx"
Cohesion: 0.16
Nodes (25): AlertIcon(), CheckIcon(), CSVImportModal(), ImportResult(), Step1Upload(), Step2Mapping(), Step3Preview(), UploadIcon() (+17 more)

### Community 79 - "clients/page.js"
Cohesion: 0.36
Nodes (8): BuildingIcon(), BusinessesPage(), ChartIcon(), PlusIcon(), SearchIcon(), UsersIcon(), INDUSTRIES, IndustrySelect()

### Community 80 - "seo-tiers.js"
Cohesion: 0.17
Nodes (12): PLAN_CATEGORIES, PLAN_EFFORTS, PLAN_PRIORITIES, validatePlan(), getPlanTaskCap(), KEYWORD_LIMITS, PLAN_TASK_LIMITS, PLAN_TIERS (+4 more)

### Community 81 - "crm-schema.sql"
Cohesion: 0.29
Nodes (12): crm_activities, crm_leads, crm_leads_updated_at, crm_stage_history, idx_crm_activities_lead_id, idx_crm_leads_created_at, idx_crm_leads_email, idx_crm_leads_source (+4 more)

### Community 82 - "cx"
Cohesion: 0.11
Nodes (45): AccountSheet(), BackgroundRuns(), Logo(), MenuLink(), MobileHeader(), NavItem(), RunsSheet(), SEOLayout() (+37 more)

### Community 83 - "leads/new/page.js"
Cohesion: 0.50
Nodes (4): ArrowLeftIcon(), NewLeadPage(), STAGES, TIMELINES

### Community 84 - "projects/[id]/page.js"
Cohesion: 0.22
Nodes (11): ArrowLeftIcon(), ProjectDetailPage(), STATUS_CONFIG, STATUS_OPTIONS, StatusBadge(), CheckIcon(), MilestoneTimeline(), TaskForm() (+3 more)

### Community 85 - "system-forge/page.js"
Cohesion: 0.35
Nodes (10): BoxIcon(), CodeIcon(), ComponentIcon(), CubeIcon(), ImportIcon(), PlusIcon(), RocketIcon(), SystemForgeOverview() (+2 more)

### Community 86 - "publish-blog-drafts.mjs"
Cohesion: 0.17
Nodes (16): CAT, __dirname, downloadImage(), __filename, key(), main(), makeBlock(), mdToPortableText() (+8 more)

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

### Community 92 - "admin-auth.js"
Cohesion: 0.18
Nodes (22): AdminLoginPage(), authHeaders(), isStandalone(), NotificationToggle(), urlBase64ToUint8Array(), CheckIcon(), CloseIcon(), GoogleIcon() (+14 more)

### Community 93 - "seo-plans.js"
Cohesion: 0.25
Nodes (14): POST(), GET(), PATCH(), toTaskRows(), approveDraftPlan(), archivePlan(), discardDraftPlan(), getActivePlan() (+6 more)

### Community 94 - "tools.js"
Cohesion: 0.24
Nodes (19): normalizePropertyId(), flattenReport(), googleRequest(), gscInspectUrl(), gscListSitemaps(), gscSearchAnalytics(), listGa4Properties(), listGscSites() (+11 more)

### Community 96 - "012_claude_chat.sql"
Cohesion: 0.44
Nodes (8): claude_messages, claude_messages_thread_idx, claude_runs, claude_runs_one_in_flight, claude_runs_thread_idx, claude_threads, claude_threads_list_idx, claude_threads_pr_url_idx

### Community 97 - "analytics.js"
Cohesion: 0.24
Nodes (9): AuditResultPanel(), ScoreCircle(), DarkVeil, SystemsCTA(), WebsiteAudit(), getServiceTypeFromPath(), trackAuditEmailSubmit(), trackAuditSubmit() (+1 more)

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
Cohesion: 0.24
Nodes (13): POST(), POST(), POST(), clientIp(), SMS_CONSENT_TEXT, normPhone(), sendMetaEvent(), sha256() (+5 more)

### Community 110 - "ClaudeChat.jsx"
Cohesion: 0.09
Nodes (53): ApprovalCard(), Approvals(), ApprovalsPage(), ChecksBadge(), FileDiff(), MergeableBadge(), PreviewBadge(), ReviewDrawer() (+45 more)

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
Cohesion: 0.25
Nodes (12): ArrowLeftIcon(), LinkIcon(), ProposalDetailPage(), SendIcon(), EditIcon(), EyeIcon(), LinkIcon(), ProposalCard() (+4 more)

### Community 129 - "github/seo-ship-task.yml"
Cohesion: 0.22
Nodes (8): concurrency, cancel-in-progress, group, jobs, name, permissions, contents, pull-requests

### Community 130 - "pocket/page.js"
Cohesion: 0.43
Nodes (6): authFetch(), formatDate(), formatDuration(), PocketInboxPage(), STATUS_TABS, getCRMAuthClient()

### Community 131 - "HomeClient.jsx"
Cohesion: 0.13
Nodes (17): AboutPage(), fadeUp(), scaleIn, slideFrom(), A11yContext, CTA(), categoryIcons, HomeClient() (+9 more)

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

### Community 143 - "[businessId]/route.js"
Cohesion: 0.42
Nodes (7): GET, forClient(), GET, listFiles(), listMembers(), listNotes(), signPaths()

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
Cohesion: 0.10
Nodes (9): metadata, metadata, metadata, metadata, metadata, eugeneHostingContent, eugenePageContent, DEFAULT_OG_IMAGE (+1 more)

### Community 155 - "respond"
Cohesion: 0.35
Nodes (8): POST(), POST(), POST(), endSession(), redeemCode(), redeemLink(), respond(), sessionResponse()

### Community 156 - "scripts"
Cohesion: 0.50
Nodes (4): scripts, build, dev, start

### Community 157 - "003_project_tasks_time.sql"
Cohesion: 0.20
Nodes (17): crm_overdue_items, crm_project_task_summary, crm_project_tasks, crm_project_time_summary, crm_projects_at_risk, crm_time_entries, crm_upcoming_deadlines, idx_project_tasks_due (+9 more)

### Community 158 - "portalApi"
Cohesion: 0.20
Nodes (12): PortalEnterPage(), PortalPage(), portalApi(), PortalCard(), primaryButton, PortalEnter(), enter(), openBusiness() (+4 more)

### Community 160 - "TimeTracker.jsx"
Cohesion: 0.52
Nodes (4): TimeEntryForm(), TimeEntryItem(), TimeEntryList(), TimeTracker()

### Community 161 - "devDependencies"
Cohesion: 0.29
Nodes (7): devDependencies, tailwindcss@^4, @tailwindcss/postcss@^4, typescript@5.9.3, tailwindcss, @tailwindcss/postcss, typescript

### Community 162 - "004_crm_tasks.sql"
Cohesion: 0.23
Nodes (16): crm_task_overview, crm_task_subtasks, crm_task_summary, crm_tasks, idx_crm_task_subtasks_task, idx_crm_tasks_assignee, idx_crm_tasks_business, idx_crm_tasks_due_date (+8 more)

### Community 163 - "generate-icons.mjs"
Cohesion: 0.25
Nodes (5): BLACK, LOGO, main(), png(), root

### Community 164 - "PortalError"
Cohesion: 0.26
Nodes (12): DELETE, DELETE, POST, DELETE, cleanEmail(), deleteFile(), inviteMember(), isUuid() (+4 more)

### Community 165 - "comment-automations.js"
Cohesion: 0.11
Nodes (28): POST(), escapeRegex(), extractComments(), findAccount(), findMatchingRule(), getSupabaseClient(), graphPost(), handleMetaWebhook() (+20 more)

### Community 166 - "works/page.jsx"
Cohesion: 0.27
Nodes (5): PillBadge(), tabs, WorkDetailPage(), portfolioProjects, worksData

### Community 167 - "clients/page.js"
Cohesion: 0.46
Nodes (6): ClientIcon(), ClientsPage(), PlusIcon(), SearchIcon(), TrashIcon(), Fab()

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

### Community 173 - "sendPushToAll"
Cohesion: 0.43
Nodes (5): POST(), resend, POST(), ensureConfigured(), sendPushToAll()

### Community 174 - "mcp/route.js"
Cohesion: 0.38
Nodes (5): authHandler, handler, maxDuration, matchesStaticToken(), verifyMcpToken()

### Community 175 - "sanity-boilerplate/Components/Blog/BlogPostCard.jsx"
Cohesion: 0.46
Nodes (4): BlogHero(), BlogPostCard(), CategoryBadge(), RelatedPosts()

### Community 176 - "google-sa-auth.js"
Cohesion: 0.53
Nodes (5): getAuthClient(), getConfig(), getServiceAccountToken(), GOOGLE_SA_SCOPES, isGoogleServiceAccountConfigured()

### Community 178 - "pocket_recordings"
Cohesion: 0.70
Nodes (4): idx_pocket_recordings_lead_id, idx_pocket_recordings_recorded_at, idx_pocket_recordings_status, pocket_recordings

### Community 185 - "search/route.js"
Cohesion: 0.67
Nodes (3): POST(), photoUrl(), searchBusinesses()

## Knowledge Gaps
- **2 isolated node(s):** `RFC-5545`, `RFC-1918`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 701 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `seo-ship.js`, `leads/[id]/page.js`, `businesses/[id]/page.js`, `vault/[id]/page.js`, `app/layout.js`, `crm.js`, `free-trial/page.jsx`, `devops-approvals.js`, `lighthouse-audit/route.js`, `logActivity`, `pocket.js`, `systemforge.js`, `seo-plan-runs.js`, `proposals.js`, `ProposalEditor.jsx`, `search-console.js`, `seo-reports.js`, `admin/layout.js`, `claude-chat.js`, `package.json`, `jobber.js`, `framer-motion`, `finance.js`, `tasks.js`, `requireAdmin`, `instant-site.js`, `businesses.js`, `@supabase/supabase-js`, `affordable-small-business-website-design/page.jsx`, `portal.js`, `generateBreadcrumbSchema`, `app/blog/[slug]/page.jsx`, `dependencies`, `Card`, `works/page.jsx`, `local/route.js`, `construction-website-design/page.jsx`, `createOrUpdateLead`, `ga4.js`, `square-auth.js`, `Card`, `sanity-boilerplate/Components/Blog/BlogPostContent.jsx`, `google-auth.js`, `react`, `project-tasks.js`, `time-tracking.js`, `lucide-react`, `app/blog/category/[slug]/page.jsx`, `urlForImage`, `portal-route.js`, `useRecaptcha`, `facebook.js`, `lucide-react`, `github-import.js`, `Components/Blog/BlogPostContent.jsx`, `projects/page.js`, `tasks/page.js`, `stripe-crm.js`, `clients/page.js`, `cx`, `leads/new/page.js`, `projects/[id]/page.js`, `system-forge/page.js`, `crm/page.js`, `admin-auth.js`, `seo-plans.js`, `analytics.js`, `system-forge/layout.js`, `google-calendar.js`, `AdminAuthProvider.jsx`, `instant-site/start/route.js`, `ClaudeChat.jsx`, `proposals/[id]/page.js`, `pocket/page.js`, `HomeClient.jsx`, `respond`, `portalApi`, `comment-automations.js`, `works/page.jsx`, `clients/page.js`, `app/page.js`, `create/route.js`, `sendPushToAll`, `sanity-boilerplate/Components/Blog/BlogPostCard.jsx`, `tasks/[id]/page.js`, `health/route.js`, `api-health.js`, `error/page.jsx`, `success/page.jsx`, `search/route.js`, `PricingSection.jsx`?**
  _High betweenness centrality (0.466) - this node is a cross-community bridge._
- **What connects `RFC-5545`, `RFC-1918` to the rest of the system?**
  _2 weakly-connected nodes found - possible missing edges._
- **Should `InstantSiteFlow.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10612244897959183 - nodes in this community are weakly interconnected._
- **Why does `react` connect `lucide-react` to `proposals/[id]/page.js`, `InstantSiteFlow.jsx`, `pocket/page.js`, `leads/[id]/page.js`, `businesses/[id]/page.js`, `vault/[id]/page.js`, `app/layout.js`, `HomeClient.jsx`, `free-trial/page.jsx`, `ProposalEditor.jsx`, `admin/layout.js`, `package.json`, `framer-motion`, `portalApi`, `TimeTracker.jsx`, `works/page.jsx`, `clients/page.js`, `app/blog/[slug]/page.jsx`, `dependencies`, `Card`, `works/page.jsx`, `sanity-boilerplate/Components/Blog/BlogCTA.jsx`, `tasks/[id]/page.js`, `Card`, `PortalFiles.jsx`, `sanity-boilerplate/Components/Blog/BlogPostContent.jsx`, `error/page.jsx`, `react`, `success/page.jsx`, `PricingSection.jsx`, `lucide-react`, `useRecaptcha`, `SEOPlanView.jsx`, `Components/Blog/BlogPostContent.jsx`, `projects/page.js`, `tasks/page.js`, `HealthAPITemplate`, `CSVImportModal.jsx`, `clients/page.js`, `cx`, `leads/new/page.js`, `projects/[id]/page.js`, `system-forge/page.js`, `crm/page.js`, `admin-auth.js`, `analytics.js`, `system-forge/layout.js`, `AdminAuthProvider.jsx`, `ClaudeChat.jsx`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Should `002_crm_premium_features.sql` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `InstantSiteFlow.jsx`, `HomeClient.jsx`, `app/layout.js`, `free-trial/page.jsx`, `package.json`, `framer-motion`, `affordable-small-business-website-design/page.jsx`, `app/blog/[slug]/page.jsx`, `dependencies`, `Card`, `works/page.jsx`, `construction-website-design/page.jsx`, `sanity-boilerplate/Components/Blog/BlogCTA.jsx`, `Card`, `PortalFiles.jsx`, `sanity-boilerplate/Components/Blog/BlogPostContent.jsx`, `PricingSection.jsx`, `lucide-react`, `useRecaptcha`, `lucide-react`, `SEOPlanView.jsx`, `Components/Blog/BlogPostContent.jsx`, `cx`, `analytics.js`, `ClaudeChat.jsx`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `leads/[id]/page.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06923076923076923 - nodes in this community are weakly interconnected._