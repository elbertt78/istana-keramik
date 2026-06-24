import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { css } from './styles.js'

// Inject global CSS once
const styleEl = document.createElement('style')
styleEl.textContent = css
document.head.appendChild(styleEl)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
