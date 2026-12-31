import { cookies } from 'next/headers'
import { SESSION_COOKIE, getPortalSession } from '@/lib/portal'
import PortalLogin from '@/Components/Portal/PortalLogin'
import PortalFiles from '@/Components/Portal/PortalFiles'

export default async function PortalPage() {
  const session = await getPortalSession((await cookies()).get(SESSION_COOKIE)?.value)
  if (!session) return <PortalLogin />
  return <PortalFiles businessName={session.businessName} email={session.email} />
}
