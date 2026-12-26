'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Le calendrier Cal.com, dans la page. Il pèse lourd et vient d'un autre site :
 * il ne se charge que lorsque la section approche de l'écran. Sa place est réservée d'avance.
 *
 * Une page « embed » de Cal reste invisible tant que la page qui l'accueille ne lui a pas répondu.
 * Leur script le fait ; ces quelques lignes suffisent, sans rien charger de plus.
 */
export function Calendar({ src, title, loading }: { src: string; title: string; loading: string }) {
  const place = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const [near, setNear] = useState(false)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    if (!place.current || near) return
    const watcher = new IntersectionObserver(([entry]) => entry?.isIntersecting && setNear(true), {
      rootMargin: '900px 0px',
    })
    watcher.observe(place.current)
    return () => watcher.disconnect()
  }, [near])

  useEffect(() => {
    if (!near) return
    const { origin } = new URL(src)
    const answer = (event: MessageEvent) => {
      const cal = frame.current?.contentWindow
      if (!cal || event.source !== cal || event.origin !== origin) return
      if (event.data?.originator !== 'CAL' || event.data.type !== '__iframeReady') return
      const say = (method: string, arg?: unknown) => cal.postMessage({ originator: 'CAL', method, arg }, origin)
      say('ui', {
        theme: 'light',
        layout: 'month_view',
        // Cache la photo et le nom du compte d'équipe : le visiteur est chez Lucas.
        hideEventTypeDetails: true,
        cssVarsPerTheme: {
          light: {
            'cal-brand': '#0b1420',
            'cal-bg': '#c4d8e2',
            'cal-bg-muted': '#c4d8e2',
            'cal-bg-emphasis': '#a9c3d0',
            'cal-bg-subtle': '#b5ccd8',
            'cal-border': '#0b1420',
            'cal-border-subtle': '#5c7c8e',
            'cal-border-emphasis': '#0b1420',
            'cal-border-booker': '#c4d8e2',
            'cal-text': '#0b1420',
            'cal-text-emphasis': '#0b1420',
            'cal-text-subtle': '#36505f',
            'cal-text-muted': '#36505f',
          },
        },
      })
      say('parentKnowsIframeReady')
      setShown(true)
    }
    addEventListener('message', answer)
    return () => removeEventListener('message', answer)
  }, [near, src])

  return (
    <div className="frame" ref={place}>
      {!shown && <p aria-hidden="true">{loading}</p>}
      {near && <iframe ref={frame} src={src} title={title} />}
    </div>
  )
}
