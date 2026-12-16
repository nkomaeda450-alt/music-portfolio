import type { Track } from './content'

function ost(id: string, title: string, bpm: number): Track {
  return { id, title, bpm, category: 'Video Game Music', audio: 'music/btc/' + id + '.mp3' }
}

export const game = {
  title: 'Beyond the Canvas',
  description: 'I built Beyond the Canvas, a 2D puzzle platformer, in Godot for my college diploma project.',
  firstWorld: 'For the first world, I programmed the gameplay, created all the artwork, and composed the music. I wanted the world to feel like a sketchbook come to life, so I drew on the loose lines of pencil sketches and the playful simplicity of MS Paint doodles.',
  demo: 'https://dangennn.itch.io/beyond-the-canvas-demo',
  screenshots: [
    { file: 'artwork/btc/title screen.png', caption: 'Title Screen' },
    { file: 'artwork/btc/hub.png', caption: 'Hub' },
    { file: 'artwork/btc/level selectin.png', caption: 'Level Selection' },
    { file: 'artwork/btc/level 1 preview.png', caption: 'Level 1 Preview' },
  ] as { file: string; caption: string }[],
  soundtrackNote: 'I’ve grown a lot as a composer and producer since writing these tracks. I wanted to share them here because they helped give the first world of Beyond the Canvas its character.',
  soundtrack: [
    ost('trance-inspired-edm', 'Trance-Inspired EDM', 135),
    ost('chill-summer-ambience', 'Chill Summer Ambience', 105),
    ost('house', 'House', 113),
    ost('lo-fi-beat', 'Lo-Fi Beat', 86),
    ost('video-game-track', 'Video Game Track', 163),
  ],
}
