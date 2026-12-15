import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { preloadPage } from './pageLoader'

const render = () =>
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>,
  )

// Load this page's chunk first so the prerendered content stays visible until
// the interactive version can replace it in one step.
preloadPage(window.location.pathname).then(render, render)
