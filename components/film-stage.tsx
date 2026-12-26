'use client'

/*
 * LA SCÈNE DU FILM, en haut de l'accueil.
 *
 * Fichiers attendus dans public/film/, pour chaque langue (en, fr) :
 *   <langue>-16x9.jpg   .mp4            au-dessus de 700 px de large
 *   <langue>-4x5.jpg   .mp4            en dessous (H.264 : décodé par le matériel sur presque tous les téléphones)
 *   <langue>.vtt                       sous-titres, facultatif
 * Le .jpg est l'image 0 du film : affiché en premier (c'est lui qui compte pour la vitesse), la vidéo se pose
 * dessus sans saut ; sa version .avif, plus légère, est refaite à chaque construction (scripts/posters.mjs).
 * Un seul format, le MP4 (H.264) : il se lit dans tous les navigateurs.
 *
 * Quels fichiers existent est regardé à la construction du site (lib/film.ts). Tant qu'il n'y a pas de vidéo,
 * la scène montre l'affiche et aucune commande. Sans affiche non plus, la scène ne s'affiche pas.
 *
 * Réglages (image d'arrêt, place du bouton, transcription, date) : content/film.ts.
 *
 * Comportement : départ seul et sans le son quand la page est chargée et la scène visible, pause hors écran,
 * pas de boucle, arrêt sur l'image choisie où le vrai bouton se pose sur celui du film. Rien ne se charge ni ne
 * démarre seul si l'on a demandé moins de mouvement ou l'économie de données.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { film, type FilmFormat } from '@/content/film'
import type { Content } from '@/content/types'
import type { FilmFiles } from '@/lib/film'
import type { Locale } from '@/lib/site'

type State = 'idle' | 'playing' | 'paused' | 'ended'

const box = (locale: Locale, format: FilmFormat) => {
  const b = film.button[locale][format]
  const f = format === '4x5' ? 'tall' : 'wide'
  return {
    [`--${f}-left`]: `${b.left}%`,
    [`--${f}-top`]: `${b.top}%`,
    [`--${f}-width`]: `${b.width}%`,
    [`--${f}-height`]: `${b.height}%`,
  }
}

/** Sous cette largeur, la scène est en 4:5 : la même limite que dans app/styles. */
const SMALL = '(max-width: 699px)'

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

export function FilmStage({ words, files, captions, locale, book, transcript }: {
  words: Content['film']
  files: FilmFiles
  captions?: string
  locale: Locale
  book: { label: string; href: string }
  transcript: string[]
}) {
  const stage = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [state, setState] = useState<State>('idle')
  const [visible, setVisible] = useState(false)
  const [sound, setSound] = useState(false)
  const [time, setTime] = useState(0)
  // Mis en pause parce que la scène est sortie de l'écran, pas par le visiteur.
  const away = useRef(false)

  const wide = files['16x9']
  const tall = files['4x5']
  const playable = Boolean(wide.mp4 || tall.mp4)

  const load = useCallback(() => {
    const v = video.current
    if (!v) return
    const small = matchMedia(SMALL).matches
    const first = small ? tall : wide
    const pick = first.mp4 ? first : small ? wide : tall
    const src = pick.mp4
    if (!src || v.dataset.film === src) return
    v.dataset.film = src
    // Le bon format manque : l'autre s'affiche en entier, sur fond encre, plutôt que rogné.
    if (pick === first) delete v.dataset.other
    else v.dataset.other = 'true'
    v.preload = 'auto'
    v.src = src
  }, [tall, wide])

  // Téléphone tourné ou fenêtre redimensionnée : on change de format sans perdre sa place, ni le son, ni la pause.
  useEffect(() => {
    const query = matchMedia(SMALL)
    const swap = () => {
      const v = video.current
      if (!v?.dataset.film) return
      const at = v.currentTime
      const running = !v.paused
      const before = v.dataset.film
      load()
      if (v.dataset.film === before) return
      v.addEventListener('loadedmetadata', () => {
        v.currentTime = at
      }, { once: true })
      if (running) void v.play().catch(() => {})
    }
    query.addEventListener('change', swap)
    return () => query.removeEventListener('change', swap)
  }, [load])

  const play = useCallback(
    async (options: { restart?: boolean; sound?: boolean } = {}) => {
      const v = video.current
      if (!v) return
      load()
      if (options.sound !== undefined) {
        v.muted = !options.sound
        setSound(options.sound)
      }
      if (options.restart) v.currentTime = 0
      try {
        await v.play()
      } catch {
        // Lecture refusée par le navigateur : l'affiche reste, avec son bouton.
        setState((s) => (s === 'playing' ? 'paused' : s))
      }
    },
    [load],
  )

  // Départ seul, après tout le reste de la page.
  useEffect(() => {
    if (!playable) return
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (matchMedia('(prefers-reduced-motion: reduce), (prefers-reduced-data: reduce)').matches || connection?.saveData) return

    let watcher: IntersectionObserver | undefined
    const start = () => {
      const v = video.current
      if (!stage.current || !v) return
      v.muted = true
      let begun = false
      watcher = new IntersectionObserver(
        ([entry]) => {
          if (!entry) return
          const seen = entry.intersectionRatio >= 0.35
          if (seen && !begun) {
            begun = true
            void play()
          } else if (seen && away.current) {
            away.current = false
            void play()
          } else if (!seen && !v.paused) {
            away.current = true
            v.pause()
          }
        },
        { threshold: [0, 0.35, 0.7] },
      )
      watcher.observe(stage.current)
    }
    const loaded = () => {
      if ((document as Document & { prerendering?: boolean }).prerendering)
        document.addEventListener('prerenderingchange', start, { once: true })
      else start()
    }
    if (document.readyState === 'complete') loaded()
    else addEventListener('load', loaded, { once: true })
    return () => {
      removeEventListener('load', loaded)
      document.removeEventListener('prerenderingchange', start)
      watcher?.disconnect()
    }
  }, [play, playable])

  // Tout est déjà écrit dans le film : pas de sous-titres par-dessus. Safari les allume seul quand le son est coupé.
  useEffect(() => {
    const tracks = video.current?.textTracks
    if (!tracks) return
    const quiet = () => {
      for (const track of Array.from(tracks)) if (track.mode === 'showing') track.mode = 'disabled'
    }
    quiet()
    tracks.addEventListener('change', quiet)
    tracks.addEventListener('addtrack', quiet)
    return () => {
      tracks.removeEventListener('change', quiet)
      tracks.removeEventListener('addtrack', quiet)
    }
  }, [])

  // Arrêt net sur l'image choisie.
  useEffect(() => {
    if (state !== 'playing') return
    let frame = 0
    const look = () => {
      const v = video.current
      if (v && v.currentTime >= film.stopAt) {
        v.pause()
        v.currentTime = film.stopAt
        setState('ended')
        return
      }
      frame = requestAnimationFrame(look)
    }
    frame = requestAnimationFrame(look)
    return () => cancelAnimationFrame(frame)
  }, [state])

  if (!wide.poster && !tall.poster && !playable) return null

  const seconds = Math.min(Math.round(film.stopAt), Math.floor(time))
  const done = Math.min(1, time / film.stopAt)

  return (
    <section className="film" aria-label={words.label} style={{ ...box(locale, '16x9'), ...box(locale, '4x5') } as CSSProperties}>
      <div className="stage" ref={stage} data-ended={state === 'ended' || undefined}>
        <div className="screen">
          <picture>
            {tall.avif && wide.avif && <source media="(max-width: 699px)" srcSet={tall.avif} type="image/avif" width={900} height={1125} />}
            {tall.poster && wide.poster && <source media="(max-width: 699px)" srcSet={tall.poster} width={900} height={1125} />}
            {wide.avif && <source srcSet={wide.avif} type="image/avif" />}
            <img src={wide.poster ?? tall.poster} alt={words.posterAlt} width={1600} height={900} fetchPriority="high" />
          </picture>
          {playable && (
            <video
              ref={video}
              data-visible={visible || undefined}
              muted
              playsInline
              preload="none"
              aria-label={words.label}
              onPlaying={() => {
                setVisible(true)
                setState('playing')
              }}
              onPause={() => setState((s) => (s === 'ended' ? s : 'paused'))}
              onEnded={(e) => {
                // Lu jusqu'au bout (arrêt manqué, onglet endormi) : on revient sur l'image choisie.
                e.currentTarget.currentTime = Math.min(film.stopAt, e.currentTarget.duration)
                setState('ended')
              }}
              onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            >
              {captions && <track kind="captions" src={captions} srcLang={locale} label={locale.toUpperCase()} />}
            </video>
          )}
          {state === 'ended' && <a className="last" href={book.href}>{book.label}</a>}
        </div>
      </div>

      {playable && (
        <div className="controls">
          {sound ? (
            <button type="button" onClick={() => {
              if (video.current) video.current.muted = true
              setSound(false)
            }}>{words.mute}</button>
          ) : (
            <button type="button" className="strong" onClick={() => void play({ restart: true, sound: true })}>{words.sound}</button>
          )}
          {state === 'playing' ? (
            <button type="button" onClick={() => video.current?.pause()}>{words.pause}</button>
          ) : state === 'ended' ? (
            <button type="button" onClick={() => void play({ restart: true })}>{words.replay}</button>
          ) : (
            <button type="button" onClick={() => void play()}>{state === 'paused' && time > 0 ? words.resume : words.play}</button>
          )}
          <span className="progress" aria-hidden="true">
            <svg viewBox="0 0 600 20" preserveAspectRatio="none">
              <path d="M0 10h600" />
              {done > 0 && <path className="done" d={`M0 10h${(done * 600).toFixed(1)}`} />}
            </svg>
            {clock(seconds)}
          </span>
          <details>
            <summary>{words.transcript}</summary>
            <div>
              {transcript.map((line) => <p key={line}>{line}</p>)}
            </div>
          </details>
          <noscript>
            <a href={wide.mp4 ?? tall.mp4}>{words.watch}</a>
          </noscript>
        </div>
      )}
    </section>
  )
}
