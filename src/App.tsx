import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy, Headphones, Menu, X } from 'lucide-react'
import { asset, profile, tracks, type Category } from './content'
import { Music } from './Music'
import { HeroArt, Sticker } from './HeroArt'

import { GameDev } from './GameDev'
import { game } from './game'

const isGame = new URLSearchParams(location.search).has('game')
const home = location.href.split(/[?#]/)[0]
const library = isGame ? game.soundtrack : tracks

function Logo() {
  return (
    <a className="logo" href={isGame ? home : "#top"}>
      <img src={asset('artwork/mark.svg')} alt="" />
      {profile.name}
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false)
          menuButton.current?.focus()
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <div
        className="wrap nav"
        onClick={(e) => {
          if ((e.target as Element).closest('a')) setOpen(false)
        }}
      >
        <Logo />
        <button
          className="menu"
          ref={menuButton}
          aria-controls="navigation"
          aria-expanded={open}
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main" className={open ? 'open' : ''}>
          <a href={isGame ? home + '#music' : '#music'}>Music</a>
          <a href={isGame ? '#top' : home + '?game'} aria-current={isGame ? 'page' : undefined}>Game Dev</a>
          <a href={isGame ? home + '#about' : '#about'}>About</a>
          <a className="contact-link" href="#contact">
            Contact <ArrowUpRight size={18} />
          </a>
        </nav>
      </div>
    </header>
  )
}

function Contact() {
  const [feedback, setFeedback] = useState('')
  useEffect(() => {
    if (!feedback) return
    const timer = setTimeout(() => setFeedback(''), 3000)
    return () => clearTimeout(timer)
  }, [feedback])
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setFeedback('Copied!')
    } catch {
      const selection = window.getSelection()
      selection?.selectAllChildren(document.querySelector('.email')!)
      setFeedback('Email selected. Copy it with your device’s copy command.')
    }
  }
  return (
    <section id="contact">
      <div className="wrap">
        <h2>Get in Touch</h2>
        <p>{profile.contact}</p>
        <div className="contact-actions">
          <a className="email" href={'mailto:' + profile.email}>
            {profile.email}
          </a>
          <button className="circle" aria-label="Copy email" title="Copy email" onClick={copy}>
            {feedback === 'Copied!' ? <Check /> : <Copy size={20} />}
          </button>
        </div>
        <span role="status">{feedback}</span>
      </div>
    </section>
  )
}

export function App() {
  const [category, setCategory] = useState<Category>('All')
  const [current, setCurrent] = useState(library[0])
  const [playing, setPlaying] = useState(false)
  function select(id: string) {
    const track = library.find((t) => t.id === id)
    if (!track || track === current) return
    setPlaying(false)
    setCurrent(track)
  }
  function filter(c: Category) {
    setCategory(c)
    if (c !== 'All' && current.category !== c) {
      const first = library.find((t) => t.category === c)
      if (first) select(first.id)
    }
  }
  return (
    <div id="top">
      <a className="skip" href={isGame ? "#project" : "#music"}>
        {isGame ? "Skip to project" : "Skip to music"}
      </a>
      <Header />
      <main>
        {isGame ? <GameDev /> : (
        <section className="hero wrap">
          <div className="intro">
            <h1>
              {profile.heading[0]}
              <br />
              {profile.heading[1]}{' '}
              <span>
                {profile.heading[2]}
                <svg viewBox="0 0 360 27" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M2 19 C66 0 246 -7 355 13 Q361 15 354 17 C212 6 105 12 7 27 Q-2 27 2 19"
                  />
                </svg>
              </span>
            </h1>
            <p>{profile.intro}</p>
            <div className="buttons">
              <a className="cta listen" href="#music">
                <Headphones size={20} strokeWidth={2.4} />
                Listen to Music
              </a>
              <a className="cta touch" href="#contact">
                Get in Touch <ArrowUpRight size={19} />
              </a>
            </div>
          </div>
          <HeroArt playing={playing} />
        </section>
         )}
        {current && <Music
          soundtrack={isGame ? library : undefined}
          current={current}
          select={select}
          category={category}
          filter={filter}
          playing={playing}
          onPlaying={setPlaying}
        />}
        {!isGame && <section id="about">
          <div className="wrap about-inner">
            <div>
              <h2>About Me</h2>
              <svg viewBox="-82 -82 164 164" aria-hidden="true">
                <Sticker />
              </svg>
            </div>
            <div>
              <p>{profile.about}</p>
              <p>{profile.approach}</p>
            </div>
          </div>
        </section>}
        <Contact />
      </main>
      <footer className="wrap">
        <Logo />
        <a href="#top">
          Back to top <ArrowUp size={17} />
        </a>
      </footer>
    </div>
  )
}
