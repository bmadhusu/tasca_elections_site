import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import AdminPage from './components/AdminPage'
import HomePage from './components/HomePage'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <header className="header">
          <div className="container">
            <h1>TASCA Elections 2025</h1>
            <nav>
              <Link to="/">Home</Link>
              <Link to="/admin">Admin</Link>
            </nav>
          </div>
        </header>
        
        <main className="main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </main>

        <footer className="footer">
          <div className="container">
            <p>© 2025 TASCA Elections. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  )
}

export default App

