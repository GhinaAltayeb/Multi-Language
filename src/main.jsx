import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import App from './App.jsx'
import './i18n/index.js'
import { RTL_LANGUAGES } from './i18n/rtl.js'

import './index.css'

const savedLang = localStorage.getItem("lng") || "en";
document.documentElement.dir = RTL_LANGUAGES.includes(savedLang)
  ? "rtl"
  : "ltr";
  
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename='/Multi-Language'>
      <Routes>
        <Route index element={<App />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
