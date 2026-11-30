import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './style.css'
import './navbar.css'
import './memory.css'
createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>)
if (import.meta.env.PROD && 'serviceWorker' in navigator && window.isSecureContext) {
  window.addEventListener('load', () => {
    void navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`, {scope: import.meta.env.BASE_URL, updateViaCache: 'none'}).catch(() => {
      // Il gioco resta disponibile online anche se il service worker non viene registrato.
    })
  })
}
