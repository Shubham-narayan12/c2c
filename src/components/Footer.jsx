import React from 'react'
import { Link } from 'react-router-dom'
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">C2C</span>
              </div>
              <span className="text-xl font-bold">Connect 2 College</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Your trusted partner in higher education. We help students find the perfect college match and achieve their academic dreams.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/colleges/engineering" className="text-gray-400 hover:text-white transition-colors">Engineering Colleges</Link></li>
              <li><Link to="/colleges/medical" className="text-gray-400 hover:text-white transition-colors">Medical Colleges</Link></li>
              <li><Link to="/colleges/management" className="text-gray-400 hover:text-white transition-colors">MBA Colleges</Link></li>
              <li><Link to="/college-predictor" className="text-gray-400 hover:text-white transition-colors">College Predictor</Link></li>
              <li><Link to="/counselling" className="text-gray-400 hover:text-white transition-colors">Counselling</Link></li>
            </ul>
          </div>

          {/* Entrance Exams */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Entrance Exams</h3>
            <ul className="space-y-2">
              <li><Link to="/exams/jee" className="text-gray-400 hover:text-white transition-colors">JEE Main & Advanced</Link></li>
              <li><Link to="/exams/neet" className="text-gray-400 hover:text-white transition-colors">NEET</Link></li>
              <li><Link to="/exams/cat" className="text-gray-400 hover:text-white transition-colors">CAT</Link></li>
              <li><Link to="/exams/clat" className="text-gray-400 hover:text-white transition-colors">CLAT</Link></li>
              <li><Link to="/exams/gate" className="text-gray-400 hover:text-white transition-colors">GATE</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary" />
                <span className="text-gray-400">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary" />
                <span className="text-gray-400">info@connect2college.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary mt-1" />
                <span className="text-gray-400">123 Education Hub, New Delhi, India 110001</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 Connect 2 College. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</Link>
              <Link to="/sitemap" className="text-gray-400 hover:text-white text-sm transition-colors">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer