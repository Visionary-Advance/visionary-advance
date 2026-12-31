/** Centered card used by the sign-in screens. */
export default function PortalCard({ title, children }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-5 py-12">
      <p className="text-sm font-medium text-zinc-600">Visionary Advance</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">{title}</h1>
      <div className="mt-4">{children}</div>
    </main>
  )
}

export const primaryButton =
  'inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 text-base font-semibold text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:opacity-60 cursor-pointer disabled:cursor-default'
