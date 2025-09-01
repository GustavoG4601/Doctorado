import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'

// 👇 importa el contexto
import { PeriodoProvider } from './context/PeriodoContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <PeriodoProvider>
      <App />
    </PeriodoProvider>
  </BrowserRouter>
)
