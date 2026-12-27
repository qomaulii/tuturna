import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/fredoka'
import '@fontsource-variable/plus-jakarta-sans'
import './style.css'
import App from './App.tsx'

// Setelah halaman dimuat ulang, latihan selalu mulai dari layar pertama.
history.replaceState(null, '')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
