# Graph Report - va-mcp-endpoint  (2026-12-21)

## Corpus Check
- 556 files · ~325,102 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 27 file(s) not represented in the graph (top: .ttf 18, (none) 5, .css 1)

## Summary
- 3173 nodes · 8396 edges · 176 communities (137 shown, 39 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 48 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0b2427ae`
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
- requireRecaptcha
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
- useAdminAuth
- generateBreadcrumbSchema
- app/blog/[slug]/page.jsx
- dependencies
- Card
- react
- local/route.js
- next
- construction-website-design/page.jsx
- create/route.js
- ga4.js
- square-auth.js
- Card
- seo/layout.js
- sanity-boilerplate/Components/Blog/BlogPostContent.jsx
- compilerOptions
- google-auth.js
- works/page.jsx
- project-tasks.js
- time-tracking.js
- cx
- app/blog/category/[slug]/page.jsx
- 20260223_finance_tables.sql
- seo-email.js
- urlForImage
- tools.js
- devops-schema.sql
- useRecaptcha
- facebook.js
- lucide-react
- Badge
- github-import.js
- Components/Blog/BlogPostContent.jsx
- env
- projects/page.js
- tasks/page.js
- HealthAPITemplate
- 20260201_all_tables.sql
- stripe-crm.js
- SectionShell.jsx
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
- contact/page.jsx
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
- LandingPageTemplate.jsx
- subtasks/route.js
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
- AdminBottomNav.jsx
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
- mcp/route.js
- TaskList.jsx
- TimeTracker.jsx
- devDependencies
- google-sa-auth.js
- TestimonialsCarousel.jsx
- gsap
- @gsap/react
- headlessui@^0.0.0
- heroicons@^2.2.0
- @modelcontextprotocol/server@^2.6.0
- next-sanity@^12.0.5
- @octokit/rest
- ogl
- @tiptap/extension-table-row@^3.19.0
- @tiptap/pm@^3.19.0
- @tiptap/starter-kit
- web-push

## God Nodes (most connected - your core abstractions)
1. `next` - 260 edges
2. `react` - 151 edges
3. `cx()` - 130 edges
4. `lucide-react` - 93 edges
5. `Button()` - 77 edges
6. `requireAdmin()` - 69 edges
7. `useToast()` - 60 edges
8. `Card()` - 59 edges
9. `Badge()` - 52 edges
10. `EmptyState()` - 46 edges

## Surprising Connections (you probably didn't know these)
- `SEOSitesHome()` --indirect_call--> `isRunInFlight()`  [INFERRED]
  app/admin/seo/page.js → Components/Admin/SEO/planRuns.js
- `ConstructionWebsiteDesignPage()` --calls--> `LandingPageTemplate()`  [EXTRACTED]
  app/construction-website-design/page.jsx → Components/Landing/LandingPageTemplate.jsx
- `EcommerceWebDesignAgencyPage()` --calls--> `LandingPageTemplate()`  [EXTRACTED]
  app/ecommerce-web-design-agency/page.jsx → Components/Landing/LandingPageTemplate.jsx
- `LawFirmWebDesignPage()` --calls--> `LandingPageTemplate()`  [EXTRACTED]
  app/law-firm-web-design/page.jsx → Components/Landing/LandingPageTemplate.jsx
- `ResponsiveWebDesignServicesPage()` --calls--> `LandingPageTemplate()`  [EXTRACTED]
  app/responsive-web-design-services/page.jsx → Components/Landing/LandingPageTemplate.jsx

## Import Cycles
- 2-file cycle: `Components/Accessibility/A11yProvider.jsx -> Components/Accessibility/AccessibilityWidget.jsx -> Components/Accessibility/A11yProvider.jsx`

## Communities (176 total, 39 thin omitted)

### Community 0 - "seo-ship.js"
Cohesion: 0.21
Nodes (13): POST(), POST(), APP_URL, applyShipCallback(), buildPrompt(), dispatchShipTask(), getSupabase(), IN_FLIGHT (+5 more)

### Community 1 - "InstantSiteFlow.jsx"
Cohesion: 0.11
Nodes (47): handleBookingSubmit(), handleSubmit(), BUILD_STEPS, BuildingStep(), poll(), BusinessCard(), BusinessStep(), submit() (+39 more)

### Community 2 - "002_crm_premium_features.sql"
Cohesion: 0.05
Nodes (71): crm_businesses, idx_crm_businesses_created_at, idx_crm_businesses_name, idx_crm_leads_business_id, idx_crm_leads_client_since, idx_crm_leads_is_client, update_crm_businesses_updated_at, update_updated_at_column() (+63 more)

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
Cohesion: 0.15
Nodes (17): PATCH(), PATCH(), calculateLeadScore(), createOrUpdateLead(), SCORE_WEIGHTS, syncToHubSpot(), toggleActivityPin(), updateLeadStage() (+9 more)

### Community 8 - "free-trial/page.jsx"
Cohesion: 0.15
Nodes (27): FAQS, FreeTrialPage(), metadata, SpotsBanner(), FAQS, GetYourSitePage(), metadata, defaultFaqs (+19 more)

### Community 9 - "devops-approvals.js"
Cohesion: 0.13
Nodes (37): GET(), POST(), POST(), POST(), countOpenPrThreads(), findOpenPrThreadByUrl(), recordPrOutcome(), sendBackToClaude() (+29 more)

### Community 10 - "20260201_seo_tables.sql"
Cohesion: 0.07
Nodes (35): idx_seo_sites_business_id, idx_seo_plan_tasks_plan_id, idx_seo_plan_tasks_status, idx_seo_plans_month, idx_seo_plans_site_id, idx_seo_plans_status, seo_plan_tasks, seo_plans (+27 more)

### Community 11 - "requireRecaptcha"
Cohesion: 0.13
Nodes (21): POST(), checkRateLimit(), getRateLimitKey(), POST(), rateLimitMap, resend, saveAuditToDatabase(), sendAuditNotificationEmail() (+13 more)

### Community 12 - "logActivity"
Cohesion: 0.14
Nodes (18): GET(), POST(), GET(), POST(), PATCH(), DELETE(), GET(), PATCH() (+10 more)

### Community 13 - "pocket.js"
Cohesion: 0.11
Nodes (29): DELETE(), PATCH(), GET(), POST(), POST(), sendN8nNotification(), assignRecordingToLead(), attachRecordingToLead() (+21 more)

### Community 14 - "systemforge.js"
Cohesion: 0.14
Nodes (31): DELETE(), GET(), PATCH(), GET(), POST(), DELETE(), GET(), PATCH() (+23 more)

### Community 15 - "seo-plan-runs.js"
Cohesion: 0.21
Nodes (17): POST(), GET(), maxDuration, GET(), POST(), applyPlanRunCallback(), getLatestRuns(), getRun() (+9 more)

### Community 16 - "proposals.js"
Cohesion: 0.09
Nodes (31): GET(), POST(), POST(), GET(), POST(), DELETE(), PATCH(), DELETE() (+23 more)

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
Cohesion: 0.25
Nodes (10): AdminLayout(), metadata, viewport, AdminBottomNav(), AdminScrollRestore(), isReloadOrHistoryLoad(), storageKey(), InstallPrompt() (+2 more)

### Community 23 - "sanity"
Cohesion: 0.09
Nodes (7): sanity@^5.1.0, @sanity/code-input@^7.0.2, @sanity/vision@^5.1.0, sanity, @sanity/code-input, @sanity/vision, schemaTypes

### Community 24 - "claude-chat.js"
Cohesion: 0.11
Nodes (47): POST(), POST(), GET(), POST(), POST(), GET(), PATCH(), GET() (+39 more)

### Community 25 - "package.json"
Cohesion: 0.08
Nodes (25): mcp-handler@^2.6.0, @portabletext/react@^6.0.0, react-dom@^19.2.3, @react-email/render@^1.4.0, react-syntax-highlighter@^16.1.0, styled-components@^6.1.19, @tiptap/extension-table@^3.19.0, @tiptap/extension-table-cell@^3.19.0 (+17 more)

### Community 26 - "20260201_systemforge_tables.sql"
Cohesion: 0.15
Nodes (25): idx_industry_presets_industry, idx_project_modules_module, idx_project_modules_project, idx_projects_created, idx_projects_status, idx_projects_user_id, idx_vault_files_module_id, idx_vault_files_path (+17 more)

### Community 27 - "jobber.js"
Cohesion: 0.23
Nodes (17): GET(), redirectTo(), stateMatches(), createJobberClient(), createJobberProperty(), createJobberRequest(), digitsOf(), exchangeCodeForTokens() (+9 more)

### Community 28 - "framer-motion"
Cohesion: 0.21
Nodes (15): EugeneWebDesignPage(), EugeneWebsiteHostingPage(), EugeneFAQ(), EugeneTestimonials(), FinalCTA(), LocalProof(), AnimatedNumber(), LocalTrustBand() (+7 more)

### Community 29 - "finance.js"
Cohesion: 0.07
Nodes (50): GET(), POST(), validateExpenseRow(), validateIncomeRow(), GET(), getQuarterForDate(), GET(), GET() (+42 more)

### Community 30 - "001_crm_schema.sql"
Cohesion: 0.15
Nodes (25): create_initial_stage_history(), create_lead_initial_stage, crm_activities, crm_leads, crm_pipeline_summary, crm_recent_leads, crm_stage_history, idx_activities_created (+17 more)

### Community 31 - "tasks.js"
Cohesion: 0.14
Nodes (17): DELETE(), GET(), PATCH(), GET(), POST(), completeTask(), createStageFollowUpTask(), createTask() (+9 more)

### Community 32 - "requireAdmin"
Cohesion: 0.06
Nodes (51): dynamic, GET(), noStore, GET(), POST(), GET(), POST(), GET() (+43 more)

### Community 33 - "instant-site.js"
Cohesion: 0.13
Nodes (31): POST(), POST(), POST(), POST(), GET(), GET(), POST(), alertInstantSiteFailed() (+23 more)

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
Cohesion: 0.13
Nodes (14): GET(), sitemap(), getAllCategories(), getAllPosts(), getAllSeries(), getAllTags(), getClient(), getFeaturedPosts() (+6 more)

### Community 38 - "affordable-small-business-website-design/page.jsx"
Cohesion: 0.19
Nodes (12): breadcrumbSchema, faqSchema, metadata, NinetyNineDollarWebsitesPage(), productSchema, schemas, CtaButton(), FinalCTA() (+4 more)

### Community 39 - "useAdminAuth"
Cohesion: 0.31
Nodes (5): CheckIcon(), ChevronIcon(), CRMLeadSelector(), fetchLeads(), XIcon()

### Community 40 - "generateBreadcrumbSchema"
Cohesion: 0.22
Nodes (14): generateMetadata(), generateStaticParams(), revalidate, TagPage(), BlogPostCard(), CategoryBadge(), getAllTagSlugs(), getPostsByTag() (+6 more)

### Community 41 - "app/blog/[slug]/page.jsx"
Cohesion: 0.21
Nodes (18): BlogPostPage(), generateMetadata(), generateStaticParams(), revalidate, BlogCTA(), CTA_VARIANTS, BlogHero(), BlogPostContent() (+10 more)

### Community 42 - "dependencies"
Cohesion: 0.07
Nodes (27): dependencies, date-fns@^4.1.0, framer-motion@^12.23.12, google-auth-library@^11.4.1, lucide-react@^0.542.0, next@^16.0.0, papaparse@^5.5.3, react@^19.2.3 (+19 more)

### Community 43 - "Card"
Cohesion: 0.10
Nodes (55): dateOf(), ExpensesPage(), dateOf(), IncomeDetailPage(), methodLabel(), dateOf(), IncomePage(), methodLabel() (+47 more)

### Community 44 - "react"
Cohesion: 0.06
Nodes (19): PRIORITY_COLORS, TASK_TYPE_LABELS, AuditPage(), tips, BlogPage(), metadata, PillBadge(), revalidate (+11 more)

### Community 45 - "local/route.js"
Cohesion: 0.13
Nodes (15): ALLOWED_DIRECTORIES, ALLOWED_EXTENSIONS, detectLanguage(), getFilesRecursively(), IGNORED_PATTERNS, isAllowedExtension(), isPathAllowed(), POST() (+7 more)

### Community 46 - "next"
Cohesion: 0.05
Nodes (9): GET(), GET(), serverStartTime, getLeadWithActivities(), getPipelineStats(), STAGES, supabaseCRM, next (+1 more)

### Community 47 - "construction-website-design/page.jsx"
Cohesion: 0.17
Nodes (12): ConstructionWebsiteDesignPage(), metadata, EcommerceWebDesignAgencyPage(), metadata, LawFirmWebDesignPage(), metadata, metadata, ResponsiveWebDesignServicesPage() (+4 more)

### Community 48 - "create/route.js"
Cohesion: 0.14
Nodes (18): buildAdminEmail(), buildClientEmail(), buildEmailCard(), DOMAIN_STATUS, esc(), field(), POST(), resend (+10 more)

### Community 49 - "ga4.js"
Cohesion: 0.30
Nodes (12): GET(), emptyTotals(), ga4Request(), getGa4MonthlyData(), getGa4PlanData(), listGa4Properties(), listKeyEventNames(), percentChange() (+4 more)

### Community 50 - "square-auth.js"
Cohesion: 0.21
Nodes (16): GET(), POST(), dynamic, GET(), POST(), runtime, callSquareAPI(), getClientLocationId() (+8 more)

### Community 51 - "Card"
Cohesion: 0.13
Nodes (50): SEOSitesHome(), SiteRow(), SEOReportsPage(), LEGACY_TABS, PlanCard(), SiteOverviewPage(), TopTable(), fmtCompact() (+42 more)

### Community 52 - "seo/layout.js"
Cohesion: 0.12
Nodes (37): AccountSheet(), BackgroundRuns(), Logo(), MenuLink(), MobileHeader(), NavItem(), RunsSheet(), SEOLayout() (+29 more)

### Community 53 - "sanity-boilerplate/Components/Blog/BlogPostContent.jsx"
Cohesion: 0.16
Nodes (8): components, Callout(), CALLOUT_STYLES, CodeBlock(), EmbeddedCTA(), ImageGallery(), Quote(), VideoEmbed()

### Community 54 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 55 - "google-auth.js"
Cohesion: 0.17
Nodes (18): GET(), POST(), GET(), GET(), GET(), ANALYTICS_SCOPE, exchangeCodeForTokens(), generateOAuthUrl() (+10 more)

### Community 56 - "works/page.jsx"
Cohesion: 0.18
Nodes (11): categoryIcons, fadeUp(), PillBadge(), ProjectCard(), staggerContainer, WorksPage(), PillBadge(), tabs (+3 more)

### Community 57 - "project-tasks.js"
Cohesion: 0.19
Nodes (11): GET(), PATCH(), POST(), DELETE(), PATCH(), completeTask(), createTask(), deleteTask() (+3 more)

### Community 58 - "time-tracking.js"
Cohesion: 0.20
Nodes (11): GET(), POST(), DELETE(), PATCH(), createTimeEntry(), deleteTimeEntry(), getProjectTimeEntries(), getProjectTimeSummary() (+3 more)

### Community 59 - "cx"
Cohesion: 0.14
Nodes (41): NeedsAttention(), Fact(), SiteDetailPage(), runCheck(), SitesPage(), siteStatus(), CheckHistoryTable(), responseColor() (+33 more)

### Community 60 - "app/blog/category/[slug]/page.jsx"
Cohesion: 0.29
Nodes (12): CategoryPage(), generateMetadata(), generateStaticParams(), revalidate, generateBreadcrumbSchema(), getAllCategorySlugs(), getCategoryBySlug(), getPostsByCategory() (+4 more)

### Community 61 - "20260223_finance_tables.sql"
Cohesion: 0.18
Nodes (16): idx_finance_income_client_id, finance_expenses, finance_income, finance_quarterly_payments, finance_settings, idx_finance_expenses_category, idx_finance_expenses_created, idx_finance_expenses_date (+8 more)

### Community 62 - "seo-email.js"
Cohesion: 0.27
Nodes (12): breakdownHeaderHtml(), breakdownRowHtml(), escapeHtml(), formatChangeInline(), formatChangeText(), formatDateRange(), formatKeywordRow(), generateReportHtml() (+4 more)

### Community 63 - "urlForImage"
Cohesion: 0.20
Nodes (15): generateMetadata(), generateStaticParams(), revalidate, SeriesPage(), getAllSeriesSlugs(), getSeriesBySlug(), BlogHero(), BlogPostCard() (+7 more)

### Community 64 - "tools.js"
Cohesion: 0.24
Nodes (19): normalizePropertyId(), flattenReport(), googleRequest(), gscInspectUrl(), gscListSitemaps(), gscSearchAnalytics(), listGa4Properties(), listGscSites() (+11 more)

### Community 65 - "devops-schema.sql"
Cohesion: 0.22
Nodes (15): devops_alerts, devops_health_checks, devops_incidents, devops_sites, idx_devops_sites_crm_lead_id, idx_health_checks_checked_at, idx_health_checks_site_checked, idx_health_checks_site_id (+7 more)

### Community 66 - "useRecaptcha"
Cohesion: 0.15
Nodes (23): ContactPage(), handleFormSubmit(), ContactForm(), projectTypes, timelines, AuditResultPanel(), ScoreCircle(), businessTypes (+15 more)

### Community 67 - "facebook.js"
Cohesion: 0.28
Nodes (12): GET(), GET(), exchangeCodeForTokens(), getFacebookAccount(), getFacebookPages(), getInstagramMedia(), getLongLivedToken(), getPagePosts() (+4 more)

### Community 68 - "lucide-react"
Cohesion: 0.11
Nodes (32): SiteSettingsPage(), ExpenseForm(), ExpenseFormModal(), today(), blank(), IncomeForm(), IncomeFormModal(), today() (+24 more)

### Community 69 - "Badge"
Cohesion: 0.08
Nodes (59): ApprovalCard(), Approvals(), ApprovalsPage(), ChecksBadge(), FileDiff(), MergeableBadge(), PreviewBadge(), ReviewDrawer() (+51 more)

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
Cohesion: 0.21
Nodes (20): GET(), GET(), POST(), getStripe(), POST(), createStripeInvoice(), findStripeCustomerByEmail(), formatCurrency() (+12 more)

### Community 78 - "SectionShell.jsx"
Cohesion: 0.31
Nodes (8): CRMLayout(), NAV_ITEMS, FinanceLayout(), NAV_ITEMS, DesktopUserMenu(), NavBadge(), SectionShell(), SheetLink()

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
Cohesion: 0.09
Nodes (37): RunLink(), RunProgressCard(), usePlanRunProgress(), accessToken(), authFetch(), isRunInFlight(), PlanRunsContext, RUN_IN_FLIGHT (+29 more)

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
Cohesion: 0.07
Nodes (36): POST(), escapeRegex(), extractComments(), findAccount(), findMatchingRule(), getSupabaseClient(), graphPost(), handleMetaWebhook() (+28 more)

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
Cohesion: 0.26
Nodes (13): POST(), GET(), PATCH(), approveDraftPlan(), archivePlan(), discardDraftPlan(), getActivePlan(), getPlans() (+5 more)

### Community 94 - "contact/page.jsx"
Cohesion: 0.18
Nodes (13): COVERS, metadata, SetupCallPage(), CalendarPicker(), DAYS, isSameDay(), MONTHS, TimeSlots() (+5 more)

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

### Community 109 - "LandingPageTemplate.jsx"
Cohesion: 0.32
Nodes (8): LandingHero(), buildSchemas(), FinalCTA(), IncludedSection(), LandingPageTemplate(), ProcessSection(), PainPoints(), WhyUs()

### Community 110 - "subtasks/route.js"
Cohesion: 0.33
Nodes (8): DELETE(), GET(), PATCH(), POST(), createSubtask(), deleteSubtask(), getSubtasks(), toggleSubtask()

### Community 111 - "steps"
Cohesion: 0.20
Nodes (10): EXECUTION_FILE, GH_TOKEN, PR_URL, steps, env, id, if, name (+2 more)

### Community 126 - "workflows/seo-ship-task.yml"
Cohesion: 0.22
Nodes (8): concurrency, cancel-in-progress, group, jobs, name, permissions, contents, pull-requests

### Community 127 - "hubspot.js"
Cohesion: 0.58
Nodes (8): createDeal(), createOrUpdateCompany(), createOrUpdateContact(), createTask(), findCompanyByName(), findContactByEmail(), handleContactFormSubmission(), hubspotRequest()

### Community 128 - "proposals/[id]/page.js"
Cohesion: 0.43
Nodes (6): ArrowLeftIcon(), LinkIcon(), ProposalDetailPage(), SendIcon(), ProposalStatusBadge(), STATUS_CONFIG

### Community 129 - "github/seo-ship-task.yml"
Cohesion: 0.22
Nodes (8): concurrency, cancel-in-progress, group, jobs, name, permissions, contents, pull-requests

### Community 130 - "pocket/page.js"
Cohesion: 0.43
Nodes (6): authFetch(), formatDate(), formatDuration(), PocketInboxPage(), STATUS_TABS, getCRMAuthClient()

### Community 131 - "HomeClient.jsx"
Cohesion: 0.10
Nodes (22): AboutPage(), fadeUp(), scaleIn, slideFrom(), HomePage(), metadata, CTA(), categoryIcons (+14 more)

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

### Community 157 - "mcp/route.js"
Cohesion: 0.38
Nodes (5): authHandler, handler, maxDuration, matchesStaticToken(), verifyMcpToken()

### Community 158 - "TaskList.jsx"
Cohesion: 0.48
Nodes (4): TaskForm(), PRIORITY_COLORS, TaskItem(), TaskList()

### Community 160 - "TimeTracker.jsx"
Cohesion: 0.52
Nodes (4): TimeEntryForm(), TimeEntryItem(), TimeEntryList(), TimeTracker()

### Community 161 - "devDependencies"
Cohesion: 0.29
Nodes (7): devDependencies, tailwindcss@^4, @tailwindcss/postcss@^4, typescript@5.9.3, tailwindcss, @tailwindcss/postcss, typescript

### Community 162 - "google-sa-auth.js"
Cohesion: 0.53
Nodes (5): getAuthClient(), getConfig(), getServiceAccountToken(), GOOGLE_SA_SCOPES, isGoogleServiceAccountConfigured()

### Community 163 - "TestimonialsCarousel.jsx"
Cohesion: 0.50
Nodes (4): doubled, StarRating(), testimonials, TestimonialsCarousel()

## Knowledge Gaps
- **2 isolated node(s):** `RFC-5545`, `RFC-1918`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 684 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **39 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `proposals/[id]/page.js`, `seo-ship.js`, `pocket/page.js`, `leads/[id]/page.js`, `HomeClient.jsx`, `businesses/[id]/page.js`, `vault/[id]/page.js`, `crm.js`, `free-trial/page.jsx`, `devops-approvals.js`, `app/layout.js`, `requireRecaptcha`, `logActivity`, `pocket.js`, `systemforge.js`, `seo-plan-runs.js`, `proposals.js`, `ProposalEditor.jsx`, `search-console.js`, `AdminBottomNav.jsx`, `seo-reports.js`, `admin/layout.js`, `claude-chat.js`, `package.json`, `jobber.js`, `framer-motion`, `finance.js`, `tasks.js`, `requireAdmin`, `instant-site.js`, `businesses.js`, `@supabase/supabase-js`, `affordable-small-business-website-design/page.jsx`, `generateBreadcrumbSchema`, `app/blog/[slug]/page.jsx`, `dependencies`, `Card`, `react`, `local/route.js`, `create/route.js`, `ga4.js`, `square-auth.js`, `Card`, `seo/layout.js`, `sanity-boilerplate/Components/Blog/BlogPostContent.jsx`, `google-auth.js`, `works/page.jsx`, `project-tasks.js`, `time-tracking.js`, `cx`, `app/blog/category/[slug]/page.jsx`, `urlForImage`, `useRecaptcha`, `facebook.js`, `lucide-react`, `Badge`, `github-import.js`, `Components/Blog/BlogPostContent.jsx`, `projects/page.js`, `tasks/page.js`, `stripe-crm.js`, `SectionShell.jsx`, `clients/page.js`, `leads/new/page.js`, `projects/[id]/page.js`, `system-forge/page.js`, `publish-blog-drafts.mjs`, `crm/page.js`, `seo-plans.js`, `admin-auth.js`, `system-forge/layout.js`, `google-calendar.js`, `AdminAuthProvider.jsx`, `LandingPageTemplate.jsx`, `subtasks/route.js`?**
  _High betweenness centrality (0.425) - this node is a cross-community bridge._
- **What connects `RFC-5545`, `RFC-1918` to the rest of the system?**
  _2 weakly-connected nodes found - possible missing edges._
- **Should `InstantSiteFlow.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10612244897959183 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `proposals/[id]/page.js`, `InstantSiteFlow.jsx`, `pocket/page.js`, `leads/[id]/page.js`, `businesses/[id]/page.js`, `vault/[id]/page.js`, `app/layout.js`, `HomeClient.jsx`, `free-trial/page.jsx`, `AdminBottomNav.jsx`, `ProposalEditor.jsx`, `admin/layout.js`, `package.json`, `framer-motion`, `finance.js`, `TaskList.jsx`, `TimeTracker.jsx`, `TestimonialsCarousel.jsx`, `useAdminAuth`, `app/blog/[slug]/page.jsx`, `dependencies`, `Card`, `Card`, `seo/layout.js`, `sanity-boilerplate/Components/Blog/BlogPostContent.jsx`, `works/page.jsx`, `cx`, `useRecaptcha`, `lucide-react`, `Badge`, `Components/Blog/BlogPostContent.jsx`, `projects/page.js`, `tasks/page.js`, `HealthAPITemplate`, `SectionShell.jsx`, `clients/page.js`, `cx`, `leads/new/page.js`, `projects/[id]/page.js`, `system-forge/page.js`, `crm/page.js`, `SettingsModal.jsx`, `contact/page.jsx`, `admin-auth.js`, `system-forge/layout.js`, `AdminAuthProvider.jsx`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `002_crm_premium_features.sql` be split into smaller, more focused modules?**
  _Cohesion score 0.0519311911716975 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `cx` to `InstantSiteFlow.jsx`, `HomeClient.jsx`, `app/layout.js`, `free-trial/page.jsx`, `package.json`, `framer-motion`, `TestimonialsCarousel.jsx`, `affordable-small-business-website-design/page.jsx`, `app/blog/[slug]/page.jsx`, `dependencies`, `Card`, `react`, `Card`, `seo/layout.js`, `sanity-boilerplate/Components/Blog/BlogPostContent.jsx`, `works/page.jsx`, `useRecaptcha`, `lucide-react`, `Badge`, `Components/Blog/BlogPostContent.jsx`, `SectionShell.jsx`, `cx`, `contact/page.jsx`, `LandingPageTemplate.jsx`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `leads/[id]/page.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06923076923076923 - nodes in this community are weakly interconnected._