function Star({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${size / 100})`}
      d="M0 -50 C6 -13 10 -6 45 0 C10 6 6 13 0 50 C-6 13 -10 6 -45 0 C-10 -6 -6 -13 0 -50"
    />
  )
}

export function Sticker() {
  const points = Array.from({ length: 32 }, (_, i) => {
    const a = (i * Math.PI) / 16
    const r = i % 2 === 0 ? 78 : 65
    return [Math.sin(a) * r, Math.cos(a) * r].join(',')
  })
  return (
    <g transform="rotate(13)">
      <polygon points={points.join(' ')} fill="#c3c5ff" />
      <ellipse cx="-13" cy="-12" rx="5.5" ry="14" />
      <ellipse cx="14" cy="-12" rx="5.5" ry="14" />
      <path
        d="M-34 10 Q0 57 34 10 M-38 14 l8 -8 M30 6 l8 8"
        fill="none"
        stroke="currentColor"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
    </g>
  )
}

export function HeroArt({ playing }: { playing: boolean }) {
  return (
    <div className="hero-art" aria-hidden="true">
      <svg viewBox="0 0 600 460">
        <defs>
          <radialGradient id="sun" cx=".76" cy=".2" r=".82">
            <stop stopColor="#bddeff" />
            <stop offset="1" stopColor="#76a8ff" />
          </radialGradient>
        </defs>
        <circle cx="437" cy="149" r="114" fill="url(#sun)" />
        <g fill="none" stroke="currentColor" strokeWidth="1.85">
          {Array.from({ length: 6 }, (_, i) => (
            <path
              key={i}
              d={`M-12 ${195 + i * 15} C110 ${122 + i * 14} 145 ${339 + i * 1.5} 285 ${277 + i * 11} S489 ${144 + i * 27} 616 ${204 + i * 11}`}
            />
          ))}
        </g>
        <Star x={116} y={101} size={74} />
        <Star x={75} y={135} size={32} />
        <Star x={553} y={333} size={47} />
        <path
          d="M0 1 L46 -10 L46 36 C46 49 23 55 21 44 C19 34 32 28 40 29 L40 3 L6 11 L6 46 C6 60 -18 65 -20 54 C-22 45 -10 38 0 39Z"
          transform="translate(524 50) rotate(12) scale(.86)"
        />
      </svg>
      <div className="disc hero-disc">
        <svg viewBox="-180 -180 360 360">
          <circle r="177" stroke="#696966" strokeWidth=".8" fill="none" />
          <circle r="173" stroke="#090909" strokeWidth="3" fill="none" />
          {Array.from({ length: 64 }, (_, i) => (
            <circle
              key={i}
              r={70 + i * 1.6}
              fill="none"
              stroke={i % 13 === 0 ? '#030303' : '#aaa'}
              strokeOpacity={i % 13 === 0 ? 0.65 : 0.17 + (i % 5) * 0.014}
              strokeWidth={i % 13 === 0 ? 2.1 : 0.62}
            />
          ))}
          <circle r="65" stroke="#696967" fill="#111" />
          <circle r="61" fill="var(--accent)" />
          <g className={playing ? 'label spin' : 'label'}>
            <g transform="rotate(-16)" fill="var(--paper)">
              <circle r="55" fill="none" stroke="var(--paper)" strokeOpacity=".6" strokeWidth=".65" />
              <g
                transform="translate(-15 -43) scale(.63) skewX(-14)"
                stroke="var(--paper)"
                strokeWidth="7"
                strokeLinecap="round"
              >
                <path d="M10 19v7M19.4 11v21M28.8 4v34M38.2 10v21M47.6 16v7" />
              </g>
              <path d="M-48 -7h33m30 0h33M-48 7h33m30 0h33" stroke="var(--paper)" strokeWidth=".9" />
              <g fontSize="6" textAnchor="middle" fontWeight="900" letterSpacing=".5">
                <text x="-32" y="2.2">
                  SIDE A
                </text>
                <text x="32" y="2.2">
                  33 RPM
                </text>
                <text y="29" fontSize="7" letterSpacing="1.5">
                  STEREO
                </text>
              </g>
              <path d="M-16 34h32m-27 3h22m-18 3H7" stroke="var(--paper)" strokeWidth="1" />
            </g>
          </g>
          <circle r="6" fill="#faf9f5" stroke="#141413" strokeWidth="1.5" />
        </svg>
      </div>
      <svg viewBox="0 0 600 460">
        <g transform="translate(450 351)">
          <Sticker />
        </g>
        <path
          d="M48 352 q20 -41 41 0 t41 0 t41 0 t41 0"
          transform="rotate(-17 130 352)"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="13"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}
