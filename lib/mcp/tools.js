// lib/mcp/tools.js
// Tools served at /api/mcp. Phase 1 is read-only: GA4, Search Console, CRM
// and SEO reads. Write tools (CRM leads/notes/tasks, SEO plans/tasks) come next.

import { z } from 'zod'
import { supabaseCRM } from '../supabase-crm'
import { getTasks } from '../tasks'
import { getSites } from '../search-console'
import { getActivePlan, getPlans } from '../seo-plans'
import {
  listGa4Properties,
  runGa4Report,
  runGa4RealtimeReport,
  listGscSites,
  gscSearchAnalytics,
  gscInspectUrl,
  gscListSitemaps,
} from './google-data'

const READ_ONLY = { readOnlyHint: true, openWorldHint: false }
const MAX_TEXT = 60_000

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$|^(today|yesterday|\d+daysAgo)$/,
  'YYYY-MM-DD, or for GA4 also today / yesterday / NdaysAgo')
const gscDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'YYYY-MM-DD')

function json(value) {
  let text = JSON.stringify(value, null, 2)
  if (text.length > MAX_TEXT) {
    text = `${text.slice(0, MAX_TEXT)}\n… truncated (${text.length} chars). Narrow the query or lower the limit.`
  }
  return { content: [{ type: 'text', text }] }
}

function fail(error) {
  return { isError: true, content: [{ type: 'text', text: error?.message || String(error) }] }
}

// Wrap a handler so thrown errors come back as tool errors, not protocol errors.
function safe(handler) {
  return async (args, ctx) => {
    try {
      return json(await handler(args, ctx))
    } catch (error) {
      console.error('[mcp] tool failed:', error)
      return fail(error)
    }
  }
}

// PostgREST .or() filters are comma/paren separated; keep search text plain.
function cleanSearch(value) {
  return value.replace(/[,()*%\\]/g, ' ').trim()
}

export function registerTools(server) {
  // ---------------- GA4 ----------------

  server.registerTool('ga4_list_properties', {
    title: 'List GA4 properties',
    description: 'GA4 properties the mcp-analytics service account can read, with their numeric IDs.',
    inputSchema: z.object({}),
    annotations: READ_ONLY,
  }, safe(() => listGa4Properties()))

  server.registerTool('ga4_run_report', {
    title: 'Run a GA4 report',
    description:
      'Run a GA4 Data API report. Metrics and dimensions use GA4 API names, e.g. metrics sessions, totalUsers, ' +
      'newUsers, engagementRate, keyEvents, screenPageViews; dimensions date, pagePath, sessionDefaultChannelGroup, ' +
      'sessionSource, sessionMedium, deviceCategory, city, eventName. dimensionFilter and orderBys take the raw ' +
      'GA4 API objects.',
    inputSchema: z.object({
      propertyId: z.string().describe('Numeric GA4 property ID (see ga4_list_properties or seo_list_sites)'),
      startDate: isoDate.default('28daysAgo'),
      endDate: isoDate.default('yesterday'),
      metrics: z.array(z.string()).min(1).max(10),
      dimensions: z.array(z.string()).max(9).default([]),
      dimensionFilter: z.record(z.string(), z.unknown()).optional().describe('GA4 FilterExpression object'),
      orderBys: z.array(z.record(z.string(), z.unknown())).optional().describe('GA4 OrderBy objects'),
      limit: z.number().int().min(1).max(1000).default(100),
    }),
    annotations: READ_ONLY,
  }, safe((args) => runGa4Report(args)))

  server.registerTool('ga4_run_realtime_report', {
    title: 'Run a GA4 realtime report',
    description: 'Activity in the last 30 minutes, e.g. metrics activeUsers; dimensions unifiedScreenName, country, deviceCategory.',
    inputSchema: z.object({
      propertyId: z.string(),
      metrics: z.array(z.string()).min(1).max(10).default(['activeUsers']),
      dimensions: z.array(z.string()).max(4).default([]),
      limit: z.number().int().min(1).max(1000).default(50),
    }),
    annotations: READ_ONLY,
  }, safe((args) => runGa4RealtimeReport(args)))

  // ---------------- Search Console ----------------

  server.registerTool('gsc_list_sites', {
    title: 'List Search Console properties',
    description: 'Search Console properties the service account can read. Use the siteUrl exactly as returned (sc-domain:example.com or https://example.com/).',
    inputSchema: z.object({}),
    annotations: READ_ONLY,
  }, safe(() => listGscSites()))

  server.registerTool('gsc_search_analytics', {
    title: 'Search Console performance',
    description:
      'Clicks, impressions, CTR (percent) and average position. Dimensions: query, page, date, country, device, ' +
      'searchAppearance. Final data usually ends 2-3 days ago.',
    inputSchema: z.object({
      siteUrl: z.string(),
      startDate: gscDate,
      endDate: gscDate,
      dimensions: z.array(z.enum(['query', 'page', 'date', 'country', 'device', 'searchAppearance'])).max(4).default(['query']),
      filters: z.array(z.object({
        dimension: z.enum(['query', 'page', 'country', 'device', 'searchAppearance']),
        operator: z.enum(['equals', 'notEquals', 'contains', 'notContains', 'includingRegex', 'excludingRegex']).default('contains'),
        expression: z.string(),
      })).max(5).default([]),
      type: z.enum(['web', 'image', 'video', 'news', 'discover', 'googleNews']).default('web'),
      rowLimit: z.number().int().min(1).max(5000).default(100),
      startRow: z.number().int().min(0).default(0),
    }),
    annotations: READ_ONLY,
  }, safe((args) => gscSearchAnalytics(args)))

  server.registerTool('gsc_inspect_url', {
    title: 'Inspect a URL in Search Console',
    description: 'Index status, coverage, canonical, last crawl and rich results for one URL of a property.',
    inputSchema: z.object({
      siteUrl: z.string(),
      url: z.string().url(),
    }),
    annotations: READ_ONLY,
  }, safe((args) => gscInspectUrl(args)))

  server.registerTool('gsc_list_sitemaps', {
    title: 'List sitemaps',
    description: 'Sitemaps submitted for a Search Console property, with errors and warnings.',
    inputSchema: z.object({ siteUrl: z.string() }),
    annotations: READ_ONLY,
  }, safe((args) => gscListSitemaps(args)))

  // ---------------- CRM ----------------

  server.registerTool('crm_search_leads', {
    title: 'Search CRM leads and clients',
    description: 'Find leads or clients by name, email, company or phone, optionally filtered by pipeline stage.',
    inputSchema: z.object({
      search: z.string().max(100).optional(),
      type: z.enum(['leads', 'clients', 'all']).default('all'),
      stage: z.array(z.enum(['contact', 'plan_audit_meeting', 'discovery_call', 'proposal', 'offer', 'negotiating', 'won', 'lost'])).optional(),
      includeArchived: z.boolean().default(false),
      limit: z.number().int().min(1).max(100).default(25),
    }),
    annotations: READ_ONLY,
  }, safe(async ({ search, type, stage, includeArchived, limit }) => {
    let query = supabaseCRM
      .from('crm_leads')
      .select('id, full_name, email, phone, company, stage, status, source, score, is_client, business_id, last_activity_at, created_at')
      .order('last_activity_at', { ascending: false, nullsFirst: false })
      .limit(limit)

    if (type === 'clients') query = query.eq('is_client', true)
    if (type === 'leads') query = query.or('is_client.is.null,is_client.eq.false')
    if (stage?.length) query = query.in('stage', stage)
    if (!includeArchived) query = query.neq('status', 'archived')

    const term = search ? cleanSearch(search) : ''
    if (term) {
      const p = `%${term}%`
      query = query.or(`email.ilike.${p},full_name.ilike.${p},company.ilike.${p},phone.ilike.${p}`)
    }

    const { data, error } = await query
    if (error) throw error
    return data
  }))

  server.registerTool('crm_get_lead', {
    title: 'Get a CRM lead',
    description: 'One lead or client with its recent activity timeline and open tasks.',
    inputSchema: z.object({
      leadId: z.string().uuid(),
      activityLimit: z.number().int().min(1).max(100).default(20),
    }),
    annotations: READ_ONLY,
  }, safe(async ({ leadId, activityLimit }) => {
    const [lead, activities, tasks] = await Promise.all([
      supabaseCRM.from('crm_leads').select('*').eq('id', leadId).maybeSingle(),
      supabaseCRM.from('crm_activities').select('*').eq('lead_id', leadId)
        .order('created_at', { ascending: false }).limit(activityLimit),
      getTasks({ lead_id: leadId, limit: 50 }),
    ])
    if (lead.error) throw lead.error
    if (!lead.data) throw new Error(`No lead with id ${leadId}`)
    if (activities.error) throw activities.error
    return { lead: lead.data, activities: activities.data, openTasks: tasks.tasks }
  }))

  server.registerTool('crm_list_tasks', {
    title: 'List CRM tasks',
    description: 'CRM tasks, open by default, soonest due first. Filter by lead, business, priority or due date range.',
    inputSchema: z.object({
      leadId: z.string().uuid().optional(),
      businessId: z.string().uuid().optional(),
      priority: z.array(z.enum(['low', 'medium', 'high', 'urgent'])).optional(),
      dueFrom: gscDate.optional(),
      dueTo: gscDate.optional(),
      includeCompleted: z.boolean().default(false),
      limit: z.number().int().min(1).max(200).default(50),
    }),
    annotations: READ_ONLY,
  }, safe(async (a) => {
    const { tasks, total } = await getTasks({
      lead_id: a.leadId,
      business_id: a.businessId,
      priority: a.priority,
      due_date_from: a.dueFrom,
      due_date_to: a.dueTo,
      include_completed: a.includeCompleted,
      limit: a.limit,
    })
    return { total, tasks }
  }))

  // ---------------- SEO ----------------

  server.registerTool('seo_list_sites', {
    title: 'List SEO client sites',
    description: 'Sites tracked in the SEO system, with their Search Console siteUrl, GA4 property ID and linked lead/business.',
    inputSchema: z.object({}),
    annotations: READ_ONLY,
  }, safe(async () => {
    const sites = await getSites()
    return sites.map((s) => ({
      id: s.id,
      displayName: s.display_name,
      siteUrl: s.site_url,
      ga4PropertyId: s.ga4_property_id,
      planTier: s.plan_tier,
      leadId: s.lead_id,
      businessId: s.business_id,
    }))
  }))

  server.registerTool('seo_get_plans', {
    title: 'Get SEO plans for a site',
    description: 'The active SEO plan with its tasks, or the recent plans (active, draft, archived) when activeOnly is false.',
    inputSchema: z.object({
      siteId: z.string().uuid().describe('Site id from seo_list_sites'),
      activeOnly: z.boolean().default(true),
      limit: z.number().int().min(1).max(20).default(5),
    }),
    annotations: READ_ONLY,
  }, safe(async ({ siteId, activeOnly, limit }) => {
    if (activeOnly) {
      return (await getActivePlan(siteId)) || { message: 'No active plan for this site' }
    }
    return getPlans(siteId, limit)
  }))
}
