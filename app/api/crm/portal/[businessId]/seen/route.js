import { markSeen } from '@/lib/portal'
import { adminPortalRoute } from '@/lib/portal-route'

export const POST = adminPortalRoute(({ businessId }) => markSeen(businessId))
