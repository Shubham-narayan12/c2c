import React from 'react'
import { Calendar, Clock, FileText, Award } from 'lucide-react'

const ExamsPage = () => {
  const exams = [
    {
      name: 'JEE Main',
      description: 'Joint Entrance Examination for Engineering admission',
      date: 'April 2025',
      applicationDate: 'January 2025',
      category: 'Engineering',
      difficulty: 'High',
      eligibility: '12th pass with PCM'
    },
    {
      name: 'NEET',
      description: 'National Eligibility cum Entrance Test for Medical courses',
      date: 'May 2025',
      applicationDate: 'February 2025',
      category: 'Medical',
      difficulty: 'High',
      eligibility: '12th pass with PCB'
    },
    {
      name: 'CAT',
      description: 'Common Admission Test for MBA programs',
      date: 'November 2025',
      applicationDate: 'August 2025',
      category: 'Management',
      difficulty: 'High',
      eligibility: 'Bachelor\'s degree'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-primary text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Entrance Exams</h1>
          <p className="text-xl text-gray-100">
            Complete information about entrance exams, dates, eligibility, and preparation
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exams.map((exam, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-900">{exam.name}</h3>
                <span className="bg-primary text-white px-2 py-1 rounded-full text-xs font-medium">
                  {exam.category}
                </span>
              </div>
              
              <p className="text-gray-600 mb-4">{exam.description}</p>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span className="text-sm"><strong>Exam Date:</strong> {exam.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="text-sm"><strong>Application:</strong> {exam.applicationDate}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FileText className="w-4 h-4 text-primary" />
                  <span className="text-sm"><strong>Eligibility:</strong> {exam.eligibility}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="w-4 h-4 text-primary" />
                  <span className="text-sm"><strong>Difficulty:</strong> {exam.difficulty}</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <button className="w-full btn-primary">
                  View Details
                </button>
                <button className="w-full btn-secondary">
                  Preparation Material
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ExamsPage