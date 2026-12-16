import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/dm-sans'
import './style.css'
import { App } from './App'
import { profile } from './content'

document.title = profile.name + ' — ' + (location.search === '?game' ? 'Game Development' : profile.heading.join(' '))
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
