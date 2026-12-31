import { cookies } from 'next/headers'
import { SESSION_COOKIE, getPortalSession, listPortalBusinesses } from '@/lib/portal'
import PortalLogin from '@/Components/Portal/PortalLogin'
import PortalFiles from '@/Components/Portal/PortalFiles'

export default async function PortalPage() {
  const session = await getPortalSession((await cookies()).get(SESSION_COOKIE)?.value)
  if (!session) return <PortalLogin />
  const businesses = await listPortalBusinesses(session)
  return (
    <PortalFiles
      key={session.memberId} businessName={session.businessName} email={session.email}
      memberId={session.memberId} businesses={businesses}
    />
  )
}
