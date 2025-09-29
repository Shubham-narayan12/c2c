  import { useState, useEffect, useMemo } from "react";
import PropTypes from 'prop-types';
import HierarchicalCourseSelector from "../components/college/HierarchicalCourseSelector";
import CourseDetails from "../components/college/CourseDetails";
import { getCourseHierarchy } from "../utils/courseCategoryHelper";

/**
 * CourseAndFee com                      <div 
                      key={index} 
                      className={`group relative overflow-hidden rounded-xl border transition-all duration-300 cursor-pointer hover:-translate-y-1 ${
                        selectedCourse?.name === course.name 
                          ? 'ring-2 ring-blue-500 border-transparent shadow-md bg-blue-50' 
                          : 'bg-white hover:bg-gray-50 border-gray-100 hover:shadow-md'
                      }`} * 
 * This component displays course information with an improved UI
 * that organizes courses by category, subcategory, and specialization.
 * It shows both a course selector and detailed course information.
 */
const CourseAndFee = ({ collegeData }) => {
  const collegeName = collegeData?.CollegeName || collegeData?.name || "College";
  // Use useMemo to avoid recreating courses array on every render
  const courses = useMemo(() => collegeData?.courses || [], [collegeData]);
  const [selectedCourse, setSelectedCourse] = useState(courses.length > 0 ? courses[0] : null);
  const [isMobileView, setIsMobileView] = useState(window.innerWidth < 768);
  const [showMobileSelector, setShowMobileSelector] = useState(true);
  const [animateDetails, setAnimateDetails] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(
    selectedCourse?.category || selectedCourse?.categoryName || ''
  );

  // Handle window resize to determine mobile/desktop view
  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setShowMobileSelector(true); // Always show selector in desktop view
      }
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Initialize hierarchy and categories on component mount
  useEffect(() => {
    if (courses && courses.length > 0) {
      const hierarchy = getCourseHierarchy(courses);
      if (Object.keys(hierarchy).length > 0) {
        // Initialize with first category
        const firstCategory = Object.keys(hierarchy)[0];
        setSelectedCategory(firstCategory);
        
        // If a course is already selected and has a category, use that instead
        if (selectedCourse && selectedCourse.category) {
          setSelectedCategory(selectedCourse.category);
        }
      }
    }
  }, [courses, selectedCourse]);

  const handleCourseSelect = (course) => {
    setSelectedCourse(course);
    setAnimateDetails(true);
    
    // Update selected category - first try category, then categoryName
    if (course.category) {
      setSelectedCategory(course.category);
    } else if (course.categoryName) {
      setSelectedCategory(course.categoryName);
    }
    
    // In mobile view, switch to course details after selection
    if (isMobileView) {
      setShowMobileSelector(false);
    }
    
    // Scroll to course details in desktop view
    if (!isMobileView) {
      document.getElementById('course-details')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
    
    // Reset animation after it completes
    setTimeout(() => {
      setAnimateDetails(false);
    }, 500);
  };

  // Toggle between course selector and details in mobile view
  const toggleMobileView = () => {
    setShowMobileSelector(prev => !prev);
  };

  return (
    <div className="mt-8 pb-20">
      {/* Page Header with Animation */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-purple-900 opacity-90"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1588580000645-4562a6d2c839?ixlib=rb-4.0.3')] bg-cover bg-center opacity-20"></div>
        
        <div className="relative z-10 py-8 px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 animate-fade-in">
            {`${collegeName} - Courses & Fees`}
          </h2>
          <p className="text-teal-100 text-lg max-w-3xl mx-auto">
            Explore courses by category and view detailed information
          </p>
          <div className="flex justify-center mt-6">
            <div className="flex space-x-2 items-center bg-white bg-opacity-20 backdrop-blur-sm rounded-full px-4 py-2">
              <span className="text-white font-medium">{courses.length}</span>
              <span className="text-white">Courses Available</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile View Toggle Button - Only visible on mobile */}
      {isMobileView && selectedCourse && (
        <div className="fixed bottom-4 left-0 right-0 z-30 px-4">
          <button
            onClick={toggleMobileView}
            className="w-full bg-gradient-to-r from-teal-500 to-blue-500 text-white py-3 rounded-full shadow-lg flex items-center justify-center font-medium text-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 animate-pulse-subtle"
          >
            {showMobileSelector ? 'Show Selected Course Details' : 'Back to Course Selection'}
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ml-2 transition-transform duration-300 ${showMobileSelector ? 'rotate-0' : 'rotate-180'}`} viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      )}

      {courses && courses.length > 0 ? (
        <div className="container mx-auto px-4 mt-6">
          {/* Desktop Layout */}
          <div className={`${isMobileView ? 'hidden' : 'grid'} grid-cols-1 lg:grid-cols-3 gap-8`}>
            {/* Course Selection Panel - Left Side */}
            <div className="lg:col-span-1">
              <div className="sticky top-20">
                <div className="course-selector">
                  <HierarchicalCourseSelector 
                    courses={courses}
                    onCourseSelect={handleCourseSelect}
                    initialCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                  />
                </div>
              </div>
            </div>
            
            {/* Course Details Panel - Right Side */}
            <div className="lg:col-span-2" id="course-details">
              {/* Quick Category Switch Bar */}
              {Object.keys(getCourseHierarchy(courses)).length > 1 && (
                <div className="mb-4 bg-white rounded-xl border border-gray-200 shadow-sm p-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm text-gray-600 font-medium">Quick Category Switch:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {Object.keys(getCourseHierarchy(courses)).map((category) => (
                        <button
                          key={`quick-${category}`}
                          onClick={() => {
                            setSelectedCategory(category);
                            // Scroll course selector into view
                            document.querySelector('.course-selector')?.scrollIntoView({ 
                              behavior: 'smooth',
                              block: 'nearest' 
                            });
                            // Add a subtle animation
                            const selector = document.querySelector('.course-selector');
                            if (selector) {
                              selector.classList.add('ring-2', 'ring-blue-300');
                              setTimeout(() => {
                                selector.classList.remove('ring-2', 'ring-blue-300');
                              }, 1000);
                            }
                          }}
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                            selectedCategory === category 
                              ? 'bg-blue-600 text-white shadow-sm' 
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              
              <div className={`transition-all duration-500 ${animateDetails ? 'opacity-0 transform translate-y-4' : 'opacity-100 transform translate-y-0'}`}>
                {selectedCourse ? (
                  <>
                    {/* Course Category Chip */}
                    <div className="mb-3 flex">
                      <div className="inline-flex items-center bg-blue-50 text-blue-700 rounded-full px-3 py-1">
                        <span className="text-sm font-medium">{selectedCourse.category || selectedCourse.categoryName || selectedCategory}</span>
                        <div className="ml-1.5 w-1 h-1 rounded-full bg-blue-500"></div>
                      </div>
                    </div>
                    <CourseDetails course={selectedCourse} />
                  </>
                ) : (
                  <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-12 text-center">
                    <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-teal-100 to-blue-100 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <p className="mt-6 text-gray-600 font-medium text-xl">
                      Select a course to view details
                    </p>
                    <p className="mt-2 text-gray-500 max-w-md mx-auto">
                      Choose any course from the selector to see complete information about fees, eligibility, and more.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Mobile Layout - Conditionally display selector or details */}
          <div className={isMobileView ? 'block' : 'hidden'}>
            {showMobileSelector ? (
              <HierarchicalCourseSelector 
                courses={courses}
                onCourseSelect={handleCourseSelect}
                initialCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />
            ) : (
              <>
                {/* Quick Category Switch Bar for Mobile */}
                {Object.keys(getCourseHierarchy(courses)).length > 1 && (
                  <div className="mb-4 bg-white rounded-xl border border-gray-200 shadow-sm p-3">
                    <div className="flex flex-col">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 font-medium">Quick Category Switch:</span>
                        <span className="text-xs text-blue-600">Current: {selectedCategory}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {Object.keys(getCourseHierarchy(courses)).map((category) => (
                          <button
                            key={`mobile-quick-${category}`}
                            onClick={() => {
                              setSelectedCategory(category);
                              setShowMobileSelector(true);
                            }}
                            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                              selectedCategory === category 
                                ? 'bg-blue-600 text-white shadow-sm' 
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            {category}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className="animate-fade-in">
                  {selectedCourse && (
                    <>
                      {/* Course Category Chip - Mobile */}
                      <div className="mb-3 flex">
                        <div className="inline-flex items-center bg-blue-50 text-blue-700 rounded-full px-3 py-1">
                          <span className="text-sm font-medium">{selectedCourse.category || selectedCourse.categoryName || selectedCategory}</span>
                          <div className="ml-1.5 w-1 h-1 rounded-full bg-blue-500"></div>
                        </div>
                      </div>
                      <CourseDetails course={selectedCourse} />
                    </>
                  )}
                </div>

                {/* Featured Courses for Mobile View */}
                <div className="mt-8 bg-white p-5 rounded-xl shadow-lg border border-gray-100">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-bold text-gray-800 flex items-center">
                      <span className="bg-gradient-to-r from-blue-600 to-indigo-600 w-1.5 h-6 rounded-full mr-2.5 inline-block"></span>
                      Featured Courses
                    </h2>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-3">
                    {courses
                      .filter((course) => course.name)
                      .slice(0, 3) // Show fewer on mobile
                      .map((course, index) => (
                        <div 
                          key={index} 
                          className={`relative overflow-hidden rounded-lg border transition-all duration-300 cursor-pointer hover:-translate-y-0.5 ${
                            selectedCourse?.name === course.name 
                            ? 'ring-2 ring-blue-500 border-transparent shadow-md bg-blue-50' 
                            : 'border-gray-200 hover:shadow-sm bg-white'
                          }`}
                          onClick={() => handleCourseSelect(course)}
                        >
                          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 opacity-70"></div>
                          <div className="p-4">
                            <div className="flex items-center gap-2 mb-2">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                                course.level === 'undergraduate' ? 'bg-blue-100 text-blue-700' : 
                                course.level === 'postgraduate' ? 'bg-green-100 text-green-700' : 
                                'bg-gray-100 text-gray-700'
                              }`}>
                                {course.level ? course.level.substring(0, 1).toUpperCase() : "C"}
                              </div>
                              <h4 className="font-medium text-gray-900 line-clamp-1">{course.name}</h4>
                            </div>
                            
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {course.fee && (
                                <div className="flex items-center text-xs bg-gray-50 px-2 py-1 rounded">
                                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                                  </svg>
                                  {course.fee}
                                </div>
                              )}
                              
                              {course.level && (
                                <span className={`text-xs px-2 py-1 rounded ${
                                  course.level === 'undergraduate' ? 'bg-blue-50 text-blue-700' : 
                                  course.level === 'postgraduate' ? 'bg-green-50 text-green-700' : 
                                  'bg-gray-50 text-gray-700'
                                }`}>
                                  {course.level}
                                </span>
                              )}
                              
                              {course.duration && (
                                <div className="flex items-center text-xs bg-gray-50 px-2 py-1 rounded">
                                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                  </svg>
                                  {course.duration}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                  
                  {courses.length > 3 && (
                    <div className="text-center mt-4">
                      <button
                        onClick={() => setShowMobileSelector(true)}
                        className="inline-flex items-center justify-center w-full px-4 py-2 border border-blue-200 rounded-md text-blue-600 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 transition-colors duration-200 text-sm font-medium"
                      >
                        View All {courses.length} Courses
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M6.293 9.293a1 1 0 011.414 0L10 11.586l2.293-2.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Featured Courses - Full Width Section */}
          {!isMobileView && (
            <div className="mt-12 bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800 flex items-center">
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 w-1.5 h-8 rounded-full mr-3 inline-block"></span>
                  Featured Courses
                </h2>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-md font-medium text-sm">
                    Popular Programs
                  </span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {courses
                  .filter((course) => course.name)
                  .slice(0, 8) // Show more courses in the full width view
                  .map((course, index) => (
                    <div 
                      key={index} 
                      className={`group relative overflow-hidden rounded-xl border transition-all duration-300 cursor-pointer ${
                        selectedCourse?.name === course.name 
                          ? 'ring-2 ring-blue-500 border-transparent shadow-md bg-blue-50' 
                          : 'bg-white hover:bg-gray-50 border-gray-100 hover:shadow-md'
                      }`}
                      onClick={() => handleCourseSelect(course)}
                    >
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-600 opacity-70"></div>
                      <div className="p-4">
                        <div className="flex flex-col h-full">
                          <div className="flex items-center mb-2">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                              course.level === 'undergraduate' ? 'bg-blue-100 text-blue-700' : 
                              course.level === 'postgraduate' ? 'bg-green-100 text-green-700' : 
                              course.level === 'doctorate' ? 'bg-purple-100 text-purple-700' :
                              'bg-gray-100 text-gray-700'
                            }`}>
                              {course.level ? course.level.substring(0, 1).toUpperCase() : "C"}
                            </div>
                            <h4 className="ml-2 font-semibold text-gray-900 line-clamp-1">{course.name}</h4>
                          </div>
                          
                          <div className="mt-2 space-y-2">
                            <div className="flex justify-between items-center">
                              <div className="flex items-center text-sm text-gray-800">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                                  <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                                </svg>
                                {course.fee || 'Contact for fee'}
                              </div>
                              
                              {course.level && (
                                <span className={`text-xs px-2 py-0.5 rounded-full ${
                                  course.level === 'undergraduate' ? 'bg-blue-100 text-blue-800' : 
                                  course.level === 'postgraduate' ? 'bg-green-100 text-green-800' : 
                                  'bg-gray-100 text-gray-800'
                                }`}>
                                  {course.level.slice(0, 1).toUpperCase() + course.level.slice(1, 3)}
                                </span>
                              )}
                            </div>
                            
                            {course.duration && (
                              <div className="text-xs text-gray-600 flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Duration: {course.duration}
                              </div>
                            )}
                            
                            {course.applicationDeadline && (
                              <div className="text-xs text-red-600 flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                Deadline: {course.applicationDeadline}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-transparent to-transparent group-hover:from-blue-400 group-hover:via-indigo-500 group-hover:to-purple-600 transition-all duration-500"></div>
                    </div>
                  ))}
              </div>
              
              {courses.length > 8 && (
                <div className="text-center mt-8 flex flex-col md:flex-row items-center justify-center gap-4">
                  <button 
                    className="inline-flex items-center justify-center px-6 py-2.5 border border-blue-200 rounded-md text-blue-600 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 transition-colors duration-200 text-sm font-medium"
                    onClick={() => document.querySelector('.course-selector')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    View All {courses.length} Courses
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                  
                  <button 
                    className="inline-flex items-center justify-center px-6 py-2.5 border border-gray-200 rounded-md text-gray-600 bg-gray-50 hover:bg-gray-100 hover:text-gray-700 transition-colors duration-200 text-sm font-medium"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  >
                    Back to Top
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="container mx-auto px-4 mt-8">
          <div className="text-center py-16 bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-teal-50 opacity-50"></div>
              <div className="relative z-10 py-8 px-6">
                <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-teal-100 to-blue-100 flex items-center justify-center mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <p className="text-gray-700 font-bold text-2xl">
                  No course data is available
                </p>
                <p className="text-gray-500 mt-4 max-w-md mx-auto">
                  Please contact the institution directly for information about courses, fees, and admission procedures.
                </p>
                <button className="mt-6 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600">
                  Contact College
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
    </div>
  );
};

CourseAndFee.propTypes = {
  collegeData: PropTypes.shape({
    CollegeName: PropTypes.string,
    name: PropTypes.string,
    courses: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string,
        categoryName: PropTypes.string,
        subCategory: PropTypes.string,
        specialization: PropTypes.string,
        level: PropTypes.string,
        fee: PropTypes.string,
        nriFee: PropTypes.string,
        eligibility: PropTypes.string,
        applicationDeadline: PropTypes.string,
        description: PropTypes.string,
        duration: PropTypes.string
      })
    )
  })
};

export default CourseAndFee;
