'use client'

import { useEffect, useState } from 'react'
import { site } from '@/lib/site'

export function CopyEmail({ copy, copied }: { copy: string; copied: string }) {
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!done) return
    const timer = setTimeout(() => setDone(false), 2200)
    return () => clearTimeout(timer)
  }, [done])

  return (
    <button
      type="button"
      className="copy"
      aria-label={done ? copied : `${copy} ${site.email}`}
      onClick={() => navigator.clipboard.writeText(site.email).then(() => setDone(true), () => {})}
    >
      <span aria-live="polite">
        <span data-off={done || undefined} aria-hidden={done}>{copy}</span>
        <span data-off={!done || undefined} aria-hidden={!done}>{copied}</span>
      </span>
    </button>
  )
}
