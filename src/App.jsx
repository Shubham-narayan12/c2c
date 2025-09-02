import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import CollegesPage from './pages/CollegesPage'
import ExamsPage from './pages/ExamsPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import Footer from './components/Footer'

function App() {
  const isAuthPage = (pathname) => {
    return ['/login', '/signup', '/forgot-password'].includes(pathname);
  };

  return (
    <div className="min-h-screen bg-white">
      {!isAuthPage(window.location.pathname) && <Header />}
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/colleges/:stream" element={<CollegesPage />} />
          <Route path="/exams" element={<ExamsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        </Routes>
      </main>
      {!isAuthPage(window.location.pathname) && <Footer />}
    </div>
  )
}

export default App