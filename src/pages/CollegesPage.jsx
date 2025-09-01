import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Search, Filter, MapPin, Star, Users, TrendingUp } from 'lucide-react'

const CollegesPage = () => {
  const { stream } = useParams()
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    location: '',
    fees: '',
    rating: ''
  })

  const colleges = [
    {
      id: 1,
      name: 'Indian Institute of Technology, Delhi',
      location: 'New Delhi',
      type: 'Government',
      rating: 4.8,
      fees: '₹2.5 Lakhs',
      placements: '₹15-20 Lakhs',
      courses: ['BTech', 'MTech', 'PhD'],
      image: 'https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg?auto=compress&cs=tinysrgb&w=400',
      established: 1961,
      students: 8000
    },
    {
      id: 2,
      name: 'Delhi Technological University',
      location: 'New Delhi',
      type: 'Government',
      rating: 4.5,
      fees: '₹1.8 Lakhs',
      placements: '₹8-12 Lakhs',
      courses: ['BTech', 'MTech'],
      image: 'https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg?auto=compress&cs=tinysrgb&w=400',
      established: 1941,
      students: 12000
    },
    {
      id: 3,
      name: 'Netaji Subhas University of Technology',
      location: 'New Delhi',
      type: 'Government',
      rating: 4.3,
      fees: '₹1.5 Lakhs',
      placements: '₹6-10 Lakhs',
      courses: ['BTech', 'MTech'],
      image: 'https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg?auto=compress&cs=tinysrgb&w=400',
      established: 1983,
      students: 10000
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-primary text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2 capitalize">
            {stream} Colleges in India
          </h1>
          <p className="text-xl text-gray-100">
            Find the best {stream} colleges with detailed information about fees, placements, and admissions
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search colleges..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            </div>
            
            <select 
              value={filters.location}
              onChange={(e) => setFilters({...filters, location: e.target.value})}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">All Locations</option>
              <option value="delhi">Delhi</option>
              <option value="mumbai">Mumbai</option>
              <option value="bangalore">Bangalore</option>
              <option value="chennai">Chennai</option>
            </select>
            
            <select 
              value={filters.fees}
              onChange={(e) => setFilters({...filters, fees: e.target.value})}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">All Fees Range</option>
              <option value="0-1">Under ₹1 Lakh</option>
              <option value="1-5">₹1-5 Lakhs</option>
              <option value="5-10">₹5-10 Lakhs</option>
              <option value="10+">Above ₹10 Lakhs</option>
            </select>
            
            <select 
              value={filters.rating}
              onChange={(e) => setFilters({...filters, rating: e.target.value})}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">All Ratings</option>
              <option value="4.5">4.5+ Rating</option>
              <option value="4">4+ Rating</option>
              <option value="3.5">3.5+ Rating</option>
            </select>
          </div>
        </div>

        {/* Results */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* College List */}
          <div className="lg:col-span-2 space-y-6">
            {colleges.map((college) => (
              <div key={college.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <img 
                      src={college.image} 
                      alt={college.name}
                      className="w-full h-48 md:h-full object-cover"
                    />
                  </div>
                  
                  <div className="md:w-2/3 p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-bold text-gray-900 hover:text-primary transition-colors cursor-pointer">
                        {college.name}
                      </h3>
                      <div className="flex items-center space-x-1 bg-green-100 px-2 py-1 rounded-full">
                        <Star className="w-4 h-4 text-green-600 fill-current" />
                        <span className="text-sm font-semibold text-green-600">{college.rating}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-gray-600 mb-4">
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>{college.location}</span>
                      </div>
                      <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs font-medium">
                        {college.type}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4 text-sm">
                      <div>
                        <div className="text-gray-500">Annual Fees</div>
                        <div className="font-semibold text-primary">{college.fees}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Avg. Package</div>
                        <div className="font-semibold text-green-600">{college.placements}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Students</div>
                        <div className="font-semibold">{college.students.toLocaleString()}</div>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {college.courses.map((course, index) => (
                        <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                          {course}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex space-x-3">
                      <button className="btn-primary">
                        Apply Now
                      </button>
                      <button className="btn-secondary">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Featured Colleges */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Featured Colleges</h3>
              <div className="space-y-4">
                {colleges.slice(0, 2).map((college) => (
                  <div key={college.id} className="flex space-x-3">
                    <img 
                      src={college.image} 
                      alt={college.name}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm hover:text-primary transition-colors cursor-pointer">
                        {college.name}
                      </h4>
                      <p className="text-xs text-gray-600">{college.location}</p>
                      <div className="flex items-center space-x-1 mt-1">
                        <Star className="w-3 h-3 text-yellow-400 fill-current" />
                        <span className="text-xs font-semibold">{college.rating}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Admission Updates */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Latest Updates</h3>
              <div className="space-y-3">
                <div className="border-l-4 border-primary pl-4">
                  <h4 className="font-semibold text-sm">JEE Main 2025 Registration</h4>
                  <p className="text-xs text-gray-600">Registration starts from January 1, 2025</p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="font-semibold text-sm">NEET 2025 Dates Announced</h4>
                  <p className="text-xs text-gray-600">Exam scheduled for May 5, 2025</p>
                </div>
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-semibold text-sm">CAT 2025 Syllabus</h4>
                  <p className="text-xs text-gray-600">Updated syllabus released</p>
                </div>
              </div>
            </div>

            {/* Contact Card */}
            <div className="bg-primary rounded-lg p-6 text-white">
              <h3 className="text-lg font-bold mb-3">Need Help?</h3>
              <p className="text-sm text-gray-100 mb-4">
                Get free counselling from our expert advisors
              </p>
              <button className="w-full bg-white text-primary hover:bg-gray-100 py-2 px-4 rounded-lg transition-colors font-semibold">
                Book Free Session
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CollegesPage