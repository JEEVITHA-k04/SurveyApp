import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import Navbar from './components/Navbar'
import SurveyList from './components/SurveyList'
import CreateSurvey from './components/CreateSurvey'
import TakeSurvey from './components/TakeSurvey'
import SurveyAnalytics from './components/SurveyAnalytics'
import Login from './components/Login'
import Register from './components/Register'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)

  const handleLogin = (userData) => {
    setIsAuthenticated(true)
    setUser(userData)
    localStorage.setItem('token', 'dummy-jwt-token')
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setUser(null)
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  useState(() => {
    const token = localStorage.getItem('token')
    const storedUser = localStorage.getItem('user')
    if (token && storedUser) {
      setIsAuthenticated(true)
      setUser(JSON.parse(storedUser))
    }
  }, [])

  return (
    
      <div className="min-h-screen bg-gray-50">
        <Navbar isAuthenticated={isAuthenticated} user={user} onLogout={handleLogout} />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<SurveyList />} />
            <Route path="/login" element={
              isAuthenticated ? <Navigate to="/" /> : <Login onLogin={handleLogin} />
            } />
            <Route path="/register" element={
              isAuthenticated ? <Navigate to="/" /> : <Register onRegister={handleLogin} />
            } />
            <Route path="/create" element={
              isAuthenticated ? <CreateSurvey /> : <Navigate to="/login" />
            } />
            <Route path="/survey/:id" element={<TakeSurvey />} />
            <Route path="/analytics/:id" element={
              isAuthenticated ? <SurveyAnalytics /> : <Navigate to="/login" />
            } />
          </Routes>
        </main>
      </div>
    
  )
}

export default App