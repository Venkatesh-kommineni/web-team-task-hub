import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import Login from './login/Login.tsx'
import Dashboard from './dashboard/dashboard.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path = "/" element = {<Login/>} />
      <Route path = "/dashboard" element  = {<Dashboard/>} />
    </Routes>
    </BrowserRouter>
  </StrictMode>
)
