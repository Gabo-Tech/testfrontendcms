import { Link, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import About from './pages/About.jsx'
import Home from './pages/Home.jsx'

function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="brand">Acme Cloud</div>
        <nav className="site-nav">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
        </nav>
      </header>

      <main className="site-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <p>Creado para startups que quieren moverse más rápido.</p>
      </footer>
    </div>
  )
}

export default App
