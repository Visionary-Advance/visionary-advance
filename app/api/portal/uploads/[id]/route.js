// POST — the browser finished sending this file.
import { finishUpload } from '@/lib/portal'
import { portalRoute } from '@/lib/portal-route'

export const POST = portalRoute(({ session, params }) => finishUpload(session.businessId, params.id))
