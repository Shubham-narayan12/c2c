import React from 'react'
import { BookOpen, Target, Users, Calculator, FileText, Phone } from 'lucide-react'

const ServicesSection = () => {
  const services = [
    {
      icon: Target,
      title: 'College Predictor',
      description: 'AI-powered tool to predict your admission chances based on your scores and preferences.',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: BookOpen,
      title: 'Entrance Exam Prep',
      description: 'Comprehensive preparation materials and mock tests for JEE, NEET, CAT, CLAT, and more.',
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: Users,
      title: 'Expert Counselling',
      description: 'One-on-one guidance from experienced counsellors to choose the right college and course.',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      icon: Calculator,
      title: 'Fee Calculator',
      description: 'Calculate total education costs including fees, accommodation, and living expenses.',
      color: 'bg-orange-100 text-orange-600'
    },
    {
      icon: FileText,
      title: 'Application Support',
      description: 'Complete assistance with application forms, document verification, and admission processes.',
      color: 'bg-pink-100 text-pink-600'
    },
    {
      icon: Phone,
      title: '24/7 Support',
      description: 'Round-the-clock support for all your admission-related queries and concerns.',
      color: 'bg-indigo-100 text-indigo-600'
    }
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive admission consulting services to help you secure admission in your dream college
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 group">
              <div className={`w-12 h-12 rounded-lg ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-6 h-6" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
              
              <button className="mt-4 text-primary font-semibold hover:text-primary-dark transition-colors">
                Learn More →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection