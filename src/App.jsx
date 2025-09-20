import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import CollegesPage from './pages/CollegesPage'
import ExamsPage from './pages/ExamsPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import ClickCollege from './pages/ClickColleges'
import NotFound from './pages/NotFound'
import Footer from './components/Footer'
import AuthSuccess from './pages/AuthSuccess'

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
          <Route path="/auth-success" element={<AuthSuccess />} />
          <Route path="/colleges/:stream" element={<CollegesPage />} />
          <Route path="/colleges/:category/:collegeName" element={<ClickCollege />} />
          <Route path="/colleges/:category/:collegeName/:subroute" element={<ClickCollege />} />
          <Route path="/exams" element={<ExamsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/college/:category" element={<CollegesPage />} />
          <Route path="/college/:category/:collegeName" element={<ClickCollege />} />
          <Route path="/college/:category/:collegeName/:subroute" element={<ClickCollege />} />
        
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isAuthPage(window.location.pathname) && <Footer />}
    </div>
  )
}

export default App