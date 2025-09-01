import React from 'react'
import { Search, TrendingUp, Award, Users } from 'lucide-react'
import { Link } from 'react-router-dom'

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary via-primary-dark to-primary-light min-h-[600px] flex items-center">
      <div className="absolute inset-0 bg-black opacity-10"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Your Gateway to 
              <span className="block text-yellow-400">Top Colleges</span>
              in India
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-100 leading-relaxed">
              Expert admission counselling for Engineering, Medical, Management, Law & more. 
              Find your perfect college match with our AI-powered predictor.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2">
                <Search className="w-5 h-5" />
                <span>Find Colleges</span>
              </button>
              <button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-3 rounded-lg font-semibold transition-all">
                Free Counselling
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <div className="flex items-center justify-center mb-2">
                  <TrendingUp className="w-6 h-6 text-yellow-400" />
                </div>
                <div className="text-2xl font-bold">15000+</div>
                <div className="text-sm text-gray-200">Colleges Listed</div>
              </div>
              <div>
                <div className="flex items-center justify-center mb-2">
                  <Award className="w-6 h-6 text-yellow-400" />
                </div>
                <div className="text-2xl font-bold">95%</div>
                <div className="text-sm text-gray-200">Success Rate</div>
              </div>
              <div>
                <div className="flex items-center justify-center mb-2">
                  <Users className="w-6 h-6 text-yellow-400" />
                </div>
                <div className="text-2xl font-bold">50000+</div>
                <div className="text-sm text-gray-200">Students Helped</div>
              </div>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Start Your Journey</h3>
              
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">What do you want to study?</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                    <option>Select Course</option>
                    <option>Engineering (BTech/BE)</option>
                    <option>Medical (MBBS/BDS)</option>
                    <option>Management (MBA/BBA)</option>
                    <option>Law (LLB/BA LLB)</option>
                    <option>Pharmacy (BPharm)</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Location</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                    <option>Select State</option>
                    <option>Delhi</option>
                    <option>Mumbai</option>
                    <option>Bangalore</option>
                    <option>Chennai</option>
                    <option>Hyderabad</option>
                    <option>Pune</option>
                  </select>
                </div>
                
                <button type="submit" className="w-full btn-primary py-3">
                  Find Best Colleges
                </button>
              </form>
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600 text-center">
                  Or try our <Link to="/college-predictor" className="text-primary font-semibold hover:underline">College Predictor Tool</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection