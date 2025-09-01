import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import CollegesPage from './pages/CollegesPage'
import ExamsPage from './pages/ExamsPage'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/colleges/:stream" element={<CollegesPage />} />
          <Route path="/exams" element={<ExamsPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App