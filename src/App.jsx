import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Viajantes from './pages/Viajantes'
import Pacotes from './pages/Pacotes'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/viajantes" element={<Viajantes />} />
        <Route path="/pacotes" element={<Pacotes />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App