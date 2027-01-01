// PATCH { id, posted, url }: mark a Google post published or not. DELETE ?id=
import { deletePost, markPosted } from '@/lib/portal'
import { adminPortalRoute, readJson } from '@/lib/portal-route'

export const PATCH = adminPortalRoute(async ({ businessId, request }) => {
  const { id, posted, url } = await readJson(request)
  await markPosted(businessId, id, { posted, url })
})

export const DELETE = adminPortalRoute(({ businessId, request }) =>
  deletePost(businessId, request.nextUrl.searchParams.get('id'), { clientOnly: false })
)
