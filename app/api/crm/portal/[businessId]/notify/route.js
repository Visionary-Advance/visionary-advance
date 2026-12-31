// POST — a batch of files we shared is uploaded; email the client once.
import { notifySharedFiles } from '@/lib/portal'
import { adminPortalRoute } from '@/lib/portal-route'

export const POST = adminPortalRoute(({ businessId }) => notifySharedFiles(businessId))
