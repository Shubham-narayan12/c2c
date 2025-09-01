import React from 'react'
import { BookOpen, GraduationCap, Users, Award } from 'lucide-react'

const StatsSection = () => {
  const stats = [
    { icon: BookOpen, number: '15,000+', label: 'Colleges Listed', color: 'text-blue-600' },
    { icon: GraduationCap, number: '500+', label: 'Entrance Exams', color: 'text-green-600' },
    { icon: Users, number: '50,000+', label: 'Students Helped', color: 'text-purple-600' },
    { icon: Award, number: '95%', label: 'Success Rate', color: 'text-orange-600' }
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center mb-4">
                <div className={`p-4 rounded-full bg-white shadow-lg ${stat.color}`}>
                  <stat.icon className="w-8 h-8" />
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsSection