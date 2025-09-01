import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, ChevronDown, Menu, X, User, LogIn } from 'lucide-react'

const navigationItems = [
  {
    title: 'MANAGEMENT',
    items: ['MBA Colleges', 'BBA Colleges', 'Management Entrance Exams', 'Management Counselling']
  },
  {
    title: 'MEDICAL',
    items: ['MBBS Colleges', 'BDS Colleges', 'NEET Preparation', 'Medical Counselling']
  },
  {
    title: 'LAW',
    items: ['LLB Colleges', 'BA LLB Colleges', 'CLAT Preparation', 'Law Counselling']
  },
  {
    title: 'ENGINEERING',
    items: ['BTech Colleges', 'BE Colleges', 'JEE Preparation', 'Engineering Counselling']
  },
  {
    title: 'PHARMACY',
    items: ['BPharm Colleges', 'DPharm Colleges', 'Pharmacy Entrance Exams', 'Pharmacy Counselling']
  },
  {
    title: 'ART & COMMERCE',
    items: ['BA Colleges', 'BCom Colleges', 'Fine Arts Colleges', 'Commerce Counselling']
  },
  {
    title: 'ARCHITECTURE',
    items: ['BArch Colleges', 'Planning Colleges', 'NATA Preparation', 'Architecture Counselling']
  }
]

const Header = () => {
  const [activeDropdown, setActiveDropdown] = useState(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const handleDropdownToggle = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    console.log('Searching for:', searchQuery)
  }

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <img 
              src="/connect2collegelogo.webp" 
              alt="Connect 2 College Logo" 
              className="h-10 w-auto" 
            />
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <input
                type="text"
                placeholder="Search colleges, courses, exams..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 pl-10 pr-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            </form>
          </div>

          {/* Auth Buttons - Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="flex items-center space-x-2 text-gray-700 hover:text-primary transition-colors">
              <LogIn className="w-4 h-4" />
              <span>Login</span>
            </button>
            <button className="btn-primary">
              Sign Up
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-primary hover:bg-gray-100"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Navigation - Desktop */}
        <nav className="hidden md:block border-t border-gray-200">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-8">
              {navigationItems.map((item, index) => (
                <div key={index} className="relative">
                  <button
                    onClick={() => handleDropdownToggle(index)}
                    className="flex items-center space-x-1 text-gray-700 hover:text-primary transition-colors py-2 font-medium"
                  >
                    <span>{item.title}</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  
                  <div className={`dropdown-menu ${activeDropdown === index ? 'active' : ''}`}>
                    <div className="py-2">
                      {item.items.map((subItem, subIndex) => (
                        <Link
                          key={subIndex}
                          to={`/colleges/${item.title.toLowerCase()}`}
                          className="block px-4 py-2 text-gray-700 hover:bg-primary hover:text-white transition-colors"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {subItem}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
              
              <Link
                to="/college-predictor"
                className="text-primary font-semibold hover:text-primary-dark transition-colors py-2"
              >
                COLLEGE PREDICTOR
              </Link>
            </div>
          </div>
        </nav>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="relative mb-4">
              <input
                type="text"
                placeholder="Search colleges, courses, exams..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 pl-10 pr-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            </form>

            {/* Mobile Navigation Items */}
            <div className="space-y-2">
              {navigationItems.map((item, index) => (
                <div key={index}>
                  <button
                    onClick={() => handleDropdownToggle(index)}
                    className="flex items-center justify-between w-full px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                  >
                    <span className="font-medium">{item.title}</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  
                  {activeDropdown === index && (
                    <div className="ml-4 mt-2 space-y-1">
                      {item.items.map((subItem, subIndex) => (
                        <Link
                          key={subIndex}
                          to={`/colleges/${item.title.toLowerCase()}`}
                          className="block px-4 py-2 text-gray-600 hover:text-primary transition-colors"
                          onClick={() => {
                            setActiveDropdown(null)
                            setIsMobileMenuOpen(false)
                          }}
                        >
                          {subItem}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              
              <Link
                to="/college-predictor"
                className="block px-4 py-2 text-primary font-semibold hover:bg-gray-100 rounded-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                COLLEGE PREDICTOR
              </Link>
            </div>

            {/* Mobile Auth Buttons */}
            <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
              <button className="flex items-center space-x-2 w-full px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                <LogIn className="w-4 h-4" />
                <span>Login</span>
              </button>
              <button className="btn-primary w-full">
                Sign Up
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header