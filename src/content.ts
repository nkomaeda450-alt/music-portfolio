// Asset paths are relative to public/. Keep IDs stable when changing display titles.
export const profile = {
  name: "Smat Zhangir",
  email: "zhangirsmat217@gmail.com",
  heading: ['Music Composer', '&', 'Producer'],
  intro: 'I create electronic music, dance-pop, and original soundtracks for video games.',
  about:
    'I’m a composer and producer working primarily in FL Studio. I love the directness of a dance-pop hook and the way a game soundtrack can give a place its own identity.',
  approach:
    'I’m interested in bringing those two worlds together, writing melodies that stay with you long after you put down the controller.',
  contact:
    'For composer and producer roles, game audio opportunities, or other professional inquiries, please email me.',
}

export const categories = ['All', 'Video Game Music', 'Dance & Pop', 'Electronic'] as const
export type Category = (typeof categories)[number]

export interface Track {
  id: string
  title: string
  category: Exclude<Category, 'All'>
  audio: string
  artwork?: string
  description?: string
  project?: string
  bpm?: number
}

function track(
  id: string,
  title: string,
  category: Track['category'],
  extra: Partial<Track> = {},
): Track {
  return { id, title, category, audio: `music/${id}.mp3`, artwork: `artwork/${id}.webp`, ...extra }
}

export const tracks: Track[] = [
  track('the-long-way-home', 'Piano n Guitar', 'Video Game Music', { bpm: 122 }),
  track('pink-skies', 'Uplifting Dance-Pop', 'Dance & Pop', { bpm: 147 }),
  track('redline', 'High-Energy Club EDM', 'Electronic', { bpm: 149 }),
  track('lantern-wood', 'Mysterious Game Theme', 'Video Game Music', { bpm: 143 }),
  track('mirrorball', 'Disco-Inspired', 'Dance & Pop', { bpm: 120 }),
  track('fault-line', 'Dubstep-Inspired EDM', 'Electronic', { bpm: 135 }),
  track('meadow-run', 'Disco Game Theme', 'Video Game Music', { bpm: 124 }),
  track('static-kiss', 'Electroclash Dance-Pop', 'Dance & Pop', { bpm: 130 }),
  track('rooms-without-walls', 'Haunting Ambience', 'Electronic', { bpm: 90 }),
  track('the-hollow-keep', 'Spooky Game Theme', 'Video Game Music', { bpm: 109 }),
  track('polar-expressway', 'Hi-Tech EDM', 'Electronic', { bpm: 134 }),
  track('cherry-crush', 'Melodic Dance-Pop', 'Dance & Pop', { bpm: 118 }),
  track('concrete-rhythm', 'Old-School Electro & Techno', 'Electronic', { bpm: 124 }),
  track('tidal-rush', 'Electronic Game Theme', 'Video Game Music', { bpm: 155 }),
]

// Themed portfolio groupings. Replace with specific project credits when available.
export const projects = [
  {
    title: 'Worlds in Motion',
    description:
      'Game music for moments of movement and discovery, from a race across open water to the quiet journey home.',
    artwork: 'artwork/meadow-run.webp',
    trackIds: ['meadow-run', 'tidal-rush', 'the-long-way-home'],
  },
  {
    title: 'After Hours',
    description:
      'A collection of dance-pop tracks built around disco rhythms, electronic textures, and bright pop melodies.',
    artwork: 'artwork/mirrorball.webp',
    trackIds: ['mirrorball', 'static-kiss', 'pink-skies', 'cherry-crush'],
  },
  {
    title: 'Uncharted Rooms',
    description:
      'A study in suspense for games, pairing mysterious themes with ambient music for unfamiliar spaces.',
    artwork: 'artwork/rooms-without-walls.webp',
    trackIds: ['rooms-without-walls', 'lantern-wood', 'the-hollow-keep'],
  },
]

export const asset = (path: string) => import.meta.env.BASE_URL + path
