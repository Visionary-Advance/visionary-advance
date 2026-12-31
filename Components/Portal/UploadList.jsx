'use client'

import { RotateCw, X } from 'lucide-react'
import { formatBytes } from '@/lib/portal-shared'

/** Progress rows. Colors inherit, so it works on the light portal and dark CRM. */
export default function UploadList({ uploads }) {
  if (!uploads.items.length) return null
  return (
    <ul className="mt-4 space-y-2" aria-label="Uploads in progress">
      {uploads.items.map((item) => {
        const stopped = item.state === 'failed' || item.state === 'rejected'
        const percent = Math.round(item.progress * 100)
        return (
          <li key={item.key} className="rounded-lg border border-current/15 px-3 py-2.5 text-sm">
            <div className="flex items-center gap-3">
              <span className="min-w-0 flex-1 truncate">{item.name}</span>
              <span className="shrink-0 tabular-nums opacity-70">
                {item.state === 'sending' ? `${percent}%` : item.state === 'waiting' ? 'Waiting' : formatBytes(item.size)}
              </span>
              {item.state === 'failed' && (
                <button type="button" onClick={() => uploads.retry(item)} className="inline-flex min-h-9 items-center gap-1 rounded px-2 font-medium underline cursor-pointer">
                  <RotateCw className="h-3.5 w-3.5" aria-hidden /> Try again
                </button>
              )}
              {stopped && (
                <button type="button" onClick={() => uploads.dismiss(item.key)} aria-label={`Dismiss ${item.name}`} className="grid h-9 w-9 place-items-center rounded cursor-pointer">
                  <X className="h-4 w-4" aria-hidden />
                </button>
              )}
            </div>
            {stopped ? (
              <p role="alert" className="mt-0.5">Not sent. {item.error}</p>
            ) : (
              <div role="progressbar" aria-label={item.name} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} className="mt-2 h-1.5 overflow-hidden rounded-full bg-current/10">
                <div className="h-full origin-left rounded-full bg-teal-600 transition-transform" style={{ transform: `scaleX(${item.progress})` }} />
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
