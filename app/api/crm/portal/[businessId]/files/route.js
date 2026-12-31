import { deleteFile } from '@/lib/portal'
import { adminPortalRoute } from '@/lib/portal-route'

export const DELETE = adminPortalRoute(({ businessId, request }) =>
  deleteFile(businessId, request.nextUrl.searchParams.get('id'), { clientOnly: false })
)
