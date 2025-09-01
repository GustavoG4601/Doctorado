import { Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Documentos from './pages/Documentos'
import Estadisticas from './pages/Estadisticas'
import Cronograma from './pages/Cronograma'
import Tablas from './pages/Tablas'
import NavbarComponent from './components/NavbarComponent'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<><NavbarComponent/><Dashboard/></>} />
      <Route path="/documentos" element={<><NavbarComponent/><Documentos/></>} />
      <Route path="/estadisticas" element={<><NavbarComponent/><Estadisticas/></>} />
      <Route path="/cronograma" element={<><NavbarComponent/><Cronograma/></>} />
      <Route path="/tablas" element={<><NavbarComponent/><Tablas/></>} />
    </Routes>
  )
}

export default App
