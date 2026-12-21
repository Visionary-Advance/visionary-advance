// lib/mcp/google-data.js
// GA4 and Search Console calls for the MCP endpoint, as the mcp-analytics
// service account (lib/google-sa-auth.js). Read-only.

import { getServiceAccountToken } from '../google-sa-auth'
import { normalizePropertyId } from '../ga4'

const GA4_ADMIN_API = 'https://analyticsadmin.googleapis.com/v1beta'
const GA4_DATA_API = 'https://analyticsdata.googleapis.com/v1beta'
const GSC_API = 'https://searchconsole.googleapis.com/webmasters/v3'
const GSC_INSPECT_API = 'https://searchconsole.googleapis.com/v1/urlInspection/index:inspect'

async function googleRequest(url, { method = 'GET', body } = {}) {
  const token = await getServiceAccountToken()
  const response = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  })

  if (!response.ok) {
    const error = await response.json().catch(() => null)
    const message = error?.error?.message || response.statusText
    if (response.status === 403) {
      throw new Error(`${message} (add mcp-analytics@analytics-456605.iam.gserviceaccount.com to this property)`)
    }
    throw new Error(`Google API ${response.status}: ${message}`)
  }

  return response.json()
}

function requirePropertyId(value) {
  const id = normalizePropertyId(value)
  if (!id) throw new Error(`Invalid GA4 property ID: ${value}`)
  return id
}

// ---------- GA4 ----------

export async function listGa4Properties() {
  const properties = []
  let pageToken
  do {
    const params = new URLSearchParams({ pageSize: '200' })
    if (pageToken) params.set('pageToken', pageToken)
    const data = await googleRequest(`${GA4_ADMIN_API}/accountSummaries?${params}`)
    for (const account of data.accountSummaries || []) {
      for (const p of account.propertySummaries || []) {
        properties.push({
          propertyId: p.property.replace(/^properties\//, ''),
          name: p.displayName,
          account: account.displayName,
        })
      }
    }
    pageToken = data.nextPageToken
  } while (pageToken)
  return properties
}

/**
 * Flatten a GA4 runReport response into plain rows keyed by header name.
 */
function flattenReport(data) {
  const dims = (data.dimensionHeaders || []).map((h) => h.name)
  const mets = (data.metricHeaders || []).map((h) => h.name)
  const rows = (data.rows || []).map((row) => {
    const out = {}
    dims.forEach((d, i) => { out[d] = row.dimensionValues?.[i]?.value })
    mets.forEach((m, i) => {
      const v = row.metricValues?.[i]?.value
      out[m] = v !== undefined && v !== '' && !Number.isNaN(Number(v)) ? Number(v) : v
    })
    return out
  })
  return { rowCount: data.rowCount || 0, rows }
}

export async function runGa4Report({ propertyId, startDate, endDate, metrics, dimensions = [], dimensionFilter, orderBys, limit }) {
  const id = requirePropertyId(propertyId)
  const body = {
    dateRanges: [{ startDate, endDate }],
    metrics: metrics.map((name) => ({ name })),
    dimensions: dimensions.map((name) => ({ name })),
    limit: String(limit),
  }
  if (dimensionFilter) body.dimensionFilter = dimensionFilter
  if (orderBys) body.orderBys = orderBys
  const data = await googleRequest(`${GA4_DATA_API}/properties/${id}:runReport`, { method: 'POST', body })
  return flattenReport(data)
}

export async function runGa4RealtimeReport({ propertyId, metrics, dimensions = [], limit }) {
  const id = requirePropertyId(propertyId)
  const data = await googleRequest(`${GA4_DATA_API}/properties/${id}:runRealtimeReport`, {
    method: 'POST',
    body: {
      metrics: metrics.map((name) => ({ name })),
      dimensions: dimensions.map((name) => ({ name })),
      limit: String(limit),
    },
  })
  return flattenReport(data)
}

// ---------- Search Console ----------

export async function listGscSites() {
  const data = await googleRequest(`${GSC_API}/sites`)
  return (data.siteEntry || []).map((s) => ({ siteUrl: s.siteUrl, permissionLevel: s.permissionLevel }))
}

export async function gscSearchAnalytics({ siteUrl, startDate, endDate, dimensions = [], filters = [], type = 'web', rowLimit, startRow = 0 }) {
  const body = {
    startDate,
    endDate,
    dimensions,
    type,
    rowLimit,
    startRow,
    dataState: 'final',
  }
  if (filters.length) {
    body.dimensionFilterGroups = [{ groupType: 'and', filters }]
  }
  const data = await googleRequest(
    `${GSC_API}/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`,
    { method: 'POST', body }
  )
  return (data.rows || []).map((row) => {
    const out = {}
    dimensions.forEach((d, i) => { out[d] = row.keys?.[i] })
    out.clicks = row.clicks
    out.impressions = row.impressions
    out.ctr = Math.round(row.ctr * 10000) / 100 // percent, 2 decimals
    out.position = Math.round(row.position * 10) / 10
    return out
  })
}

export async function gscInspectUrl({ siteUrl, url }) {
  const data = await googleRequest(GSC_INSPECT_API, {
    method: 'POST',
    body: { inspectionUrl: url, siteUrl },
  })
  return data.inspectionResult
}

export async function gscListSitemaps({ siteUrl }) {
  const data = await googleRequest(`${GSC_API}/sites/${encodeURIComponent(siteUrl)}/sitemaps`)
  return data.sitemap || []
}
