import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Disc3,
  ListMusic,
  Pause,
  Play,
  SkipBack,
  SkipForward,
} from 'lucide-react'
import { game } from './game'
import { asset, categories, tracks, type Category, type Track } from './content'

function clock(seconds: number) {
  return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0')
}

const waveformCache = new Map<string, number[]>()

function useWaveform(audio: HTMLAudioElement | null) {
  const [peaks, setPeaks] = useState<number[]>([])
  const barCount = 108

  useEffect(() => {
    if (!audio) return

    const url = audio.src
    const controller = new AbortController()
    let cancelled = false

    async function generateWaveform() {
      const cached = waveformCache.get(url)

      if (cached) {
        setPeaks(cached)
        return
      }

      try {
        const response = await fetch(url, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error('Unable to load audio')
        }

        const buffer = await response.arrayBuffer()

        if (cancelled) return

        const context = new OfflineAudioContext(1, 1, 22050)
        const decoded = await context.decodeAudioData(buffer)

        if (cancelled) return

        const channels = Array.from(
          { length: decoded.numberOfChannels },
          (_, i) => decoded.getChannelData(i)
        )

        const values: number[] = []

        for (let i = 0; i < barCount; i++) {
          const start = Math.floor(
            (i * decoded.length) / barCount
          )

          const end = Math.floor(
            ((i + 1) * decoded.length) / barCount
          )

          let sum = 0

          for (const channel of channels) {
            for (let j = start; j < end; j++) {
              sum += channel[j] * channel[j]
            }
          }

          const samples = Math.max(
            1,
            (end - start) * channels.length
          )

          values.push(Math.sqrt(sum / samples))
        }

        const maximum = Math.max(...values, 0.0001)

        const normalized = values.map(value =>
          Math.max(4, (value / maximum) * 100)
        )

        waveformCache.set(url, normalized)

        if (!cancelled) {
          setPeaks(normalized)
        }
      } catch (error) {
        if (!cancelled) {
          console.warn('Waveform unavailable', error)
        }
      }
    }

    generateWaveform()

    return () => {
      cancelled = true
      controller.abort()
    }
  }, [audio])

  return Array.from({ length: barCount }, (_, i) => (
    <i
      key={i}
      style={{ height: `${peaks[i] ?? 5}%` }}
    />
  ))
}

function Timeline({ audio, playing }: { audio: HTMLAudioElement | null; playing: boolean }) {
  const [time, setTime] = useState(0)
  const bars = useWaveform(audio)
  const [duration, setDuration] = useState(0)
  useEffect(() => {
    if (!audio) return
    const update = () => setTime(audio.currentTime)
    const readDuration = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0)
    update()
    readDuration()
    audio.addEventListener('durationchange', readDuration)
    audio.addEventListener('timeupdate', update)
    let frame: number
    function animate() {
      update()
      frame = requestAnimationFrame(animate)
    }
    // Native timeupdate events still update the playhead with reduced motion.
    if (playing && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) animate()
    return () => {
      cancelAnimationFrame(frame)
      audio.removeEventListener('durationchange', readDuration)
      audio.removeEventListener('timeupdate', update)
    }
  }, [audio, playing])

  function seek(value: number) {
    if (!audio || !duration) return
    audio.currentTime = Math.min(duration, Math.max(value, 0))
    setTime(audio.currentTime)
  }
  return (
    <div className="timeline">
      <span>{clock(time)}</span>
      <div className="waveform">
        <div className="bars" aria-hidden="true">
          {bars}
        </div>
        <div
          className="bars played"
          aria-hidden="true"
          style={{ clipPath: `inset(0 ${duration ? 100 - (time / duration) * 100 : 100}% 0 0)` }}
        >
          {bars}
        </div>
        <input
          aria-label="Playback position"
          type="range"
          min={0}
          max={duration}
          disabled={!duration}
          step="any"
          value={time}
          aria-valuetext={`${clock(time)} of ${clock(duration)}`}
          onChange={(e) => seek(e.target.valueAsNumber)}
          onKeyDown={(e) => {
            if (['ArrowRight', 'ArrowUp', 'ArrowLeft', 'ArrowDown'].includes(e.key)) {
              e.preventDefault()
              seek(time + (['ArrowRight', 'ArrowUp'].includes(e.key) ? 5 : -5))
            }
          }}
        />
      </div>
      <span>{duration ? clock(duration) : '–:––'}</span>
    </div>
  )
}

const grooves = (
  <svg className="grooves" viewBox="-150 -150 300 300" aria-hidden="true">
    {Array.from({ length: 36 }, (_, i) => (
      <circle key={i} r={84 + i * 1.8} fill="none" stroke={i % 9 === 0 ? '#070707' : '#ffffff30'}
        strokeWidth={i % 9 === 0 ? 1.6 : 0.7} />
    ))}
  </svg>
)

function RecordLabel({ track }: { track: Pick<Track, 'title' | 'bpm'> }) {
  const arc = useId()
  const title = track.title.toUpperCase()
  return (
    <svg className="record-label" viewBox="-80 -80 160 160" aria-hidden="true">
      <defs>
        <path id={arc} d="M-58 0 A58 58 0 0 1 58 0" />
      </defs>
      <circle r="75" fill="none" stroke="currentColor" strokeOpacity=".42" />
      <circle r="45" fill="none" stroke="currentColor" strokeOpacity=".42" />
      <text textAnchor="middle" fontSize={Math.min(13, 255 / title.length)}>
        <textPath href={'#' + arc} startOffset="50%">{title}</textPath>
      </text>
      {track.bpm && <text textAnchor="middle" fontSize="13" y="62">{` ${track.bpm} BPM`}</text>}
      <circle r="6" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />
    </svg>
  )
}

export function SoundtrackRecord({ title }: { title: string }) {
  return (
    <div className="disc vinyl ost-record" aria-hidden="true">
      {grooves}
      <RecordLabel track={{ title }} />
    </div>
  )
}

interface MusicProps {
  soundtrack?: Track[]
  current: Track
  select: (id: string) => void
  category: Category
  filter: (category: Category) => void
  playing: boolean
  onPlaying: (playing: boolean) => void
}

export function Music({ soundtrack, current, select, playing, onPlaying, category, filter }: MusicProps) {
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null)
  const [error, setError] = useState('')
  const [list, setList] = useState(false)
  const start = useRef<number | null>(null)
  const dragged = useRef(false)
  const center = useRef<HTMLButtonElement>(null)
  const keyboardMove = useRef(false)
  const wheelTime = useRef(0)
  const preview = !soundtrack && <small className="preview-label">Preview</small>
  const collection = soundtrack ?? tracks.filter((t) => category === 'All' || t.category === category)
  const index = collection.indexOf(current)
  const count = collection.length
  const change = (step: number) => select(collection[(index + step + count) % count].id)
  const playLabel = (playing ? 'Pause ' : 'Play ') + current.title
  const Control = playing ? Pause : Play

  useLayoutEffect(() => {
    if (keyboardMove.current) center.current?.focus({ preventScroll: true })
    keyboardMove.current = false
  }, [current.id])
  useEffect(() => setError(''), [current.id])
  async function toggle() {
    if (!audio) return
    setError('')
    if (!audio.paused) {
      audio.pause()
      return
    }
    try {
      if (audio.error) audio.load()
      await audio.play()
    } catch (err) {
      if (err instanceof Error && err.name !== 'AbortError' && audio.isConnected)
        setError('Playback failed. Press play to retry.')
    }
  }

  return (
    <section className="music" id="music" aria-labelledby="music-title">
      <div className="wrap music-header">
        <h2 id="music-title">
          {soundtrack ? 'Original Soundtrack' : 'Selected Tracks'}
          <svg className="rays" viewBox="0 0 34 35" aria-hidden="true">
            <path
              d="M4 17L8 3 M13 21L25 9 M18 30L31 27"
              stroke="currentColor"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </svg>
        </h2>
        {!soundtrack && <div className="filters" role="group" aria-label="Filter tracks">
          {categories
            .filter((c) => c === 'All' || tracks.some((t) => t.category === c))
            .map((c) => (
              <button key={c} aria-pressed={category === c} onClick={() => filter(c)}>
                {c}
              </button>
            ))}
        </div>}
        <div className="switches">
          <button
            className="circle"
            aria-label="Previous track"
            onClick={() => change(-1)}
            disabled={count < 2}
          >
            <ArrowLeft />
          </button>
          <button
            className="circle"
            aria-label="Next track"
            onClick={() => change(1)}
            disabled={count < 2}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
      {soundtrack && <div className="wrap"><p className="soundtrack-note">{game.soundtrackNote}</p></div>}
      <audio
        ref={setAudio}
        src={asset(current.audio)}
        preload="metadata"
        onPlay={() => onPlaying(true)}
        onPause={() => onPlaying(false)}
        onEnded={(e) => {
          onPlaying(false)
          e.currentTarget.currentTime = 0
        }}
        onError={() => {
          onPlaying(false)
          setError('Unable to load this track. Press play to retry.')
        }}
      />
      <div
        className="carousel"
        role="group"
        aria-label="Vinyl records"
        aria-roledescription="carousel"
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault()
            keyboardMove.current = true
            change(e.key === 'ArrowLeft' ? -1 : 1)
          }
        }}
        onWheel={(e) => {
          const now = performance.now()
          if (Math.abs(e.deltaX) > Math.max(16, Math.abs(e.deltaY)) && now - wheelTime.current > 480) {
            wheelTime.current = now
            change(e.deltaX > 0 ? 1 : -1)
          }
        }}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return
          start.current = e.clientX
          dragged.current = false
          if (e.target instanceof Element) e.target.setPointerCapture(e.pointerId)
        }}
        onPointerCancel={() => {
          start.current = null
        }}
        onPointerUp={(e) => {
          if (start.current === null) return
          const distance = e.clientX - start.current
          start.current = null
          if (Math.abs(distance) > 35) {
            dragged.current = true
            change(distance > 0 ? -1 : 1)
          }
        }}
        onClickCapture={(e) => {
          if (dragged.current && e.detail) {
            e.stopPropagation()
            dragged.current = false
          }
        }}
      >
        {collection.map((t, i) => {
          let offset = (i - index + count) % count
          if (offset > count / 2) offset -= count
          if (Math.abs(offset) > 2 || (count === 4 && offset === 2)) return null
          const active = offset === 0
          return (
            <button
              className="record"
              data-category={t.category}
              data-position={offset}
              key={count === 5 && Math.abs(offset) === 2 ? t.id + offset : t.id}
              ref={active ? center : undefined}
              tabIndex={active ? 0 : -1}
              aria-label={(active ? playLabel : 'Select ' + t.title) + (t.bpm ? ` ${t.bpm} BPM` : '')}
              onClick={() => (active ? toggle() : select(t.id))}
            >
              <span className="disc vinyl">
                {grooves}
                <RecordLabel track={t} />
              </span>
              {active && (
                <span className="cover-play">
                  <Control size={26} fill="currentColor" />
                </span>
              )}
            </button>
          )
        })}
      </div>
      <div className="player wrap">
        <div aria-live="polite" aria-atomic="true">
          <h3>{current.title}{preview}</h3>
          <p>
            {current.category}
            {current.bpm && ` · ${current.bpm} BPM`}
            {current.project && ' · ' + current.project}
          </p>
          {current.description && <p>{current.description}</p>}
        </div>
        <div className="transport">
          <button aria-label="Skip back one track" disabled={count < 2} onClick={() => change(-1)}>
            <SkipBack fill="currentColor" size={19} />
          </button>
          <button aria-label={playLabel} onClick={toggle} className="main-play">
            <Control size={23} fill="currentColor" />
          </button>
          <button aria-label="Skip ahead one track" disabled={count < 2} onClick={() => change(1)}>
            <SkipForward fill="currentColor" size={19} />
          </button>
          <Timeline audio={audio} key={current.id} playing={playing} />
          <button
            className="list-toggle"
            aria-expanded={list}
            aria-controls="track-list"
            aria-label="Track list"
            onClick={() => setList(!list)}
            title="Track list"
          >
            <ListMusic />
          </button>
        </div>
        {error && <p role="alert">{error}</p>}
        <div hidden={!list} id="track-list">
          {collection.map((t, i) => (
            <button key={t.id} aria-current={current === t} onClick={() => select(t.id)}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <strong>{t.title}{preview}</strong>
              <span>{t.category}</span>
              {t === current && <Disc3 size={18} />}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
