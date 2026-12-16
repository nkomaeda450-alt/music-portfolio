import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Gamepad2, Images } from 'lucide-react'
import { asset } from './content'
import { game } from './game'
import { SoundtrackRecord } from './Music'

function Gallery() {
  const [{ index, previous, step }, setSlide] = useState({ index: 0, previous: -1, step: 0 })
  const touch = useRef<React.Touch | null>(null)
  const count = game.screenshots.length
  const shot = game.screenshots[index]
  function move(direction: number) {
    if (count < 2) return
    setSlide(({ index }) => ({
      index: (index + direction + count) % count,
      previous: index,
      step: direction,
    }))
  }

  if (!shot) return (
    <div className="screen empty-screen">
      <Images size={38} strokeWidth={1.5} />
      Screenshots coming soon
    </div>
  )
  return (
    <figure className="game-gallery">
      <a
        className="screen gallery-window"
        href={asset(shot.file)}
        target="_blank"
        rel="noopener"
        onKeyDown={event => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            move(event.key === 'ArrowLeft' ? -1 : 1)
          }
        }}
        onTouchStart={event => {
          touch.current = event.touches.length === 1 ? event.touches[0] : null
        }}
        onTouchEnd={event => {
          const start = touch.current
          touch.current = null
          if (!start) return
          const dx = event.changedTouches[0].clientX - start.clientX
          const dy = event.changedTouches[0].clientY - start.clientY
          if (Math.abs(dx) > Math.max(36, Math.abs(dy) * 1.5)) move(dx < 0 ? 1 : -1)
        }}
      >
        <div className="gallery-strip" data-hint={previous === -1 && count > 1}>
          {game.screenshots.map((image, i) => {
            const next = i === (index + 1) % count
            const offset = i === index ? 0 : i === previous ? -step : next ? 1 : -1
            return (
              <img
                key={image.file}
                src={asset(image.file)}
                alt={i === index ? image.caption : ''}
                aria-hidden={i !== index}
                data-moving={i === index || i === previous}
                style={{ transform: `translateX(${offset * 100}%)` }}
              />
            )
          })}
        </div>
      </a>
      <figcaption>
        <span aria-live="polite">{index + 1} / {count} &nbsp; {shot.caption}</span>
        {count > 1 && <>
          <button className="circle" aria-label="Previous screenshot"
            onClick={() => move(-1)}><ArrowLeft /></button>
          <button className="circle" aria-label="Next screenshot"
            onClick={() => move(1)}><ArrowRight /></button>
        </>}
      </figcaption>
    </figure>
  )
}

export function GameDev() {
  return (
    <>
      <section id="project" className="wrap">
        <div>
          <div className="game-label"><Gamepad2 /> Game development</div>
          <h1>{game.title}</h1>
          <p>{game.description}</p>
          <p>{game.firstWorld}</p>
          <a className="demo-link" href={game.demo} target="_blank" rel="noopener noreferrer">
            View demo on itch.io <ArrowUpRight size={18} />
          </a>
        </div>
        <Gallery />
      </section>
      {!game.soundtrack.length && (
        <section className="music">
          <div className="wrap ost-preview">
            <SoundtrackRecord title={game.title} />
            <div>
              <h2>Original Soundtrack</h2>
              <p>Tracks from the first world coming soon.</p>
            </div>
          </div>
        </section>
      )}
    </>
  )
}
