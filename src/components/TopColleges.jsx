import React from 'react'
import { Star, MapPin, Users, TrendingUp } from 'lucide-react'

const TopColleges = () => {
  const engineeringColleges = [
    {
      name: 'Indian Institute of Technology, Delhi',
      location: 'New Delhi',
      rating: 4.8,
      fees: '₹2.5 Lakhs',
      placements: '₹15-20 Lakhs',
      image: 'https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Indian Institute of Technology, Mumbai',
      location: 'Mumbai',
      rating: 4.7,
      fees: '₹2.3 Lakhs',
      placements: '₹12-18 Lakhs',
      image: 'https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Delhi Technological University',
      location: 'New Delhi',
      rating: 4.5,
      fees: '₹1.8 Lakhs',
      placements: '₹8-12 Lakhs',
      image: 'https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ]

  const mbaColleges = [
    {
      name: 'Indian Institute of Management, Ahmedabad',
      location: 'Ahmedabad',
      rating: 4.9,
      fees: '₹25 Lakhs',
      placements: '₹25-30 Lakhs',
      image: 'https://images.pexels.com/photos/267507/pexels-photo-267507.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Indian School of Business',
      location: 'Hyderabad',
      rating: 4.8,
      fees: '₹35 Lakhs',
      placements: '₹30-35 Lakhs',
      image: 'https://images.pexels.com/photos/267507/pexels-photo-267507.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Xavier Labour Relations Institute',
      location: 'Jamshedpur',
      rating: 4.6,
      fees: '₹18 Lakhs',
      placements: '₹18-22 Lakhs',
      image: 'https://images.pexels.com/photos/267507/pexels-photo-267507.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ]

  const CollegeCard = ({ college }) => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
      <div className="relative">
        <img 
          src={college.image} 
          alt={college.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4 bg-white px-2 py-1 rounded-full flex items-center space-x-1">
          <Star className="w-4 h-4 text-yellow-500 fill-current" />
          <span className="text-sm font-semibold">{college.rating}</span>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
          {college.name}
        </h3>
        
        <div className="flex items-center space-x-2 text-gray-600 mb-4">
          <MapPin className="w-4 h-4" />
          <span>{college.location}</span>
        </div>
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-gray-500">Annual Fees</div>
            <div className="font-semibold text-primary">{college.fees}</div>
          </div>
          <div>
            <div className="text-gray-500">Avg. Package</div>
            <div className="font-semibold text-green-600">{college.placements}</div>
          </div>
        </div>
        
        <button className="mt-4 w-full bg-primary hover:bg-primary-dark text-white py-2 px-4 rounded-lg transition-colors font-medium">
          View Details
        </button>
      </div>
    </div>
  )

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Engineering Colleges */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Top Engineering Colleges in India
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the best engineering colleges with excellent placement records and industry connections
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {engineeringColleges.map((college, index) => (
              <CollegeCard key={index} college={college} />
            ))}
          </div>
          
          <div className="text-center mt-8">
            <button className="btn-secondary">
              View All Engineering Colleges
            </button>
          </div>
        </div>

        {/* MBA Colleges */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Top MBA Colleges in India
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get into premier business schools with our expert guidance and proven admission strategies
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mbaColleges.map((college, index) => (
              <CollegeCard key={index} college={college} />
            ))}
          </div>
          
          <div className="text-center mt-8">
            <button className="btn-secondary">
              View All MBA Colleges
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TopColleges