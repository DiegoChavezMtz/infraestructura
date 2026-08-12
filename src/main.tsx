import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import { Landing } from './routes/Landing'
import { Edificio } from './routes/edificio/Edificio'
import { CostosPaso } from './routes/simulador/CostosPaso'
import { DiagnosticoPaso } from './routes/simulador/DiagnosticoPaso'
import { ServidoresPaso } from './routes/simulador/ServidoresPaso'
import { Simulador } from './routes/simulador/Simulador'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/edificio" element={<Edificio />} />
        <Route path="/simulador" element={<Simulador />}>
          <Route path="diagnostico" element={<DiagnosticoPaso />} />
          <Route path="servidores" element={<ServidoresPaso />} />
          <Route path="costos" element={<CostosPaso />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
