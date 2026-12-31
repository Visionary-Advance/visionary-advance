// POST — share a file with the client. PATCH { id } — that upload finished.
import { finishUpload, startUpload } from '@/lib/portal'
import { adminPortalRoute, readJson } from '@/lib/portal-route'

export const POST = adminPortalRoute(async ({ businessId, request }) =>
  startUpload(businessId, await readJson(request), { source: 'team', uploaderName: 'Visionary Advance' })
)

export const PATCH = adminPortalRoute(async ({ businessId, request }) =>
  finishUpload(businessId, (await readJson(request)).id)
)
