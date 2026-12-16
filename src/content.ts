// Asset paths are relative to public/. Keep IDs stable when changing display titles.
export const profile = {
  name: "Smat Zhangir",
  email: "zhangirsmat217@gmail.com",
  heading: ['Music Composer', '&', 'Producer'],
  intro: 'I create electronic music, dance-pop, and original soundtracks for video games.',
  about:
    'I’m a composer and producer working primarily in FL Studio. My music draws on dance-pop and electronic production, with a focus on melody and rhythm.',
  approach:
    '',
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
  return { id, title, category, audio: `music/${id}.mp3`, ...extra }
}

export const tracks: Track[] = [
  track('redline', 'High-Energy Club EDM', 'Electronic', { bpm: 149 }),
  track('pink-skies', 'Uplifting Dance-Pop', 'Dance & Pop', { bpm: 147 }),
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
  track('the-long-way-home', 'Piano n Guitar', 'Video Game Music', { bpm: 122 }),
]

export function asset(path: string) {
  if (location.protocol !== 'file:') return import.meta.env.BASE_URL + path
  // The offline preview embeds MP3s because file URLs cannot be fetched for decoding.
  const embedded = document.getElementById('audio/' + path)
  if (!embedded) return './public/' + path
  if (!embedded.dataset.url) {
    const bytes = Uint8Array.from(atob(embedded.textContent || ''), c => c.charCodeAt(0))
    embedded.dataset.url = URL.createObjectURL(new Blob([bytes], { type: 'audio/mpeg' }))
    embedded.textContent = ''
  }
  return embedded.dataset.url
}
