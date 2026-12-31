export const metadata = {
  title: 'Client portal',
  description: 'Send files to Visionary Advance.',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
}

export default function PortalLayout({ children }) {
  return (
    <div className="min-h-dvh bg-zinc-50 text-zinc-900" style={{ fontFamily: 'InterDisplay, system-ui, sans-serif' }}>
      {children}
    </div>
  )
}
