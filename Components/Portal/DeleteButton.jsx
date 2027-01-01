'use client'

import { useState } from 'react'
import { Trash2 } from 'lucide-react'

export const ring = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700'

/** Delete with a second tap instead of a browser dialog. */
export default function DeleteButton({ label, onDelete }) {
  const [asking, setAsking] = useState(false)
  if (asking) {
    return (
      <span className="flex items-center gap-1 text-sm">
        <button type="button" autoFocus onClick={onDelete} className={`min-h-11 rounded px-2 font-semibold text-red-700 underline cursor-pointer ${ring}`}>Delete</button>
        <button type="button" onClick={() => setAsking(false)} className={`min-h-11 rounded px-2 underline cursor-pointer ${ring}`}>Keep</button>
      </span>
    )
  }
  return (
    <button type="button" onClick={() => setAsking(true)} aria-label={`Delete ${label}`} className={`grid h-11 w-11 place-items-center rounded text-zinc-600 hover:text-red-700 cursor-pointer ${ring}`}>
      <Trash2 className="h-4.5 w-4.5" aria-hidden />
    </button>
  )
}
