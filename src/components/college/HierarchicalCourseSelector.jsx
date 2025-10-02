import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { 
  filterCoursesByCategory,
  filterCoursesBySubCategory,
  getCourseHierarchy
} from '../../utils/courseCategoryHelper';

/**
 * HierarchicalCourseSelector component
 * 
 * This component renders a hierarchical selector for courses,
 * showing categories, subcategories, and specializations in a nested structure.
 * 
 * @param {Array} courses - Array of course objects
 * @param {Function} onCourseSelect - Callback when a course is selected
 * @param {String} initialCategory - Optional initial category to select
 * @param {Function} onCategoryChange - Optional callback when category changes
 */
const HierarchicalCourseSelector = ({ 
  courses, 
  onCourseSelect,
  initialCategory = '',
  onCategoryChange = null
}) => {
  const [courseHierarchy, setCourseHierarchy] = useState({});
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedSubCategory, setSelectedSubCategory] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('');
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [specializations, setSpecializations] = useState([]);

  // Initialize hierarchy and categories on component mount
  useEffect(() => {
    if (courses && courses.length > 0) {
      const hierarchy = getCourseHierarchy(courses);
      setCourseHierarchy(hierarchy);
      
      // Always extract all available categories from the course hierarchy
      const extractedCategories = Object.keys(hierarchy).sort();
      setCategories(extractedCategories);
    }
  }, [courses]);
  
  // Handle initialCategory changes separately
  useEffect(() => {
    const handleInitialCategoryChange = () => {
      if (initialCategory && categories.includes(initialCategory)) {
        setSelectedCategory(initialCategory);
      } else if (categories.length > 0 && !selectedCategory) {
        setSelectedCategory(categories[0]);
      }
    };

    handleInitialCategoryChange();
    // We're purposely excluding selectedCategory from dependencies
    // to prevent circular updates but still making the logic work
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCategory, categories]);

  // Update subcategories when category changes
  useEffect(() => {
    if (selectedCategory && courseHierarchy[selectedCategory]) {
      const extractedSubCategories = Object.keys(courseHierarchy[selectedCategory]).sort();
      setSubCategories(extractedSubCategories);
      
      // Reset subcategory selection and set default
      if (extractedSubCategories.length > 0) {
        setSelectedSubCategory(extractedSubCategories[0]);
      } else {
        setSelectedSubCategory('');
      }
      
      // Reset specialization
      setSelectedSpecialization('');
      
      // Filter courses by category
      setFilteredCourses(filterCoursesByCategory(courses, selectedCategory));
    }
  }, [selectedCategory, courseHierarchy, courses]);

  // Update specializations when subcategory changes
  useEffect(() => {
    if (selectedCategory && selectedSubCategory && 
        courseHierarchy[selectedCategory] && 
        courseHierarchy[selectedCategory][selectedSubCategory]) {
      
      const extractedSpecializations = Object.keys(
        courseHierarchy[selectedCategory][selectedSubCategory]
      ).sort();
      
      setSpecializations(extractedSpecializations);
      
      // Set default specialization if available
      if (extractedSpecializations.length > 0) {
        setSelectedSpecialization(extractedSpecializations[0]);
      } else {
        setSelectedSpecialization('');
      }
      
      // Filter courses by subcategory
      const categoryFiltered = filterCoursesByCategory(courses, selectedCategory);
      setFilteredCourses(filterCoursesBySubCategory(categoryFiltered, selectedSubCategory));
    }
  }, [selectedCategory, selectedSubCategory, courseHierarchy, courses]);

  // Update filtered courses when specialization changes
  useEffect(() => {
    if (selectedCategory && selectedSubCategory && selectedSpecialization &&
        courseHierarchy[selectedCategory] &&
        courseHierarchy[selectedCategory][selectedSubCategory] &&
        courseHierarchy[selectedCategory][selectedSubCategory][selectedSpecialization]) {
      
      setFilteredCourses(
        courseHierarchy[selectedCategory][selectedSubCategory][selectedSpecialization]
      );
    }
  }, [selectedSpecialization, courseHierarchy, selectedCategory, selectedSubCategory]);
  
  // Handle closing dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      const dropdown = document.getElementById('category-dropdown');
      if (dropdown && !dropdown.contains(event.target) && !event.target.closest('button[aria-controls="category-dropdown"]')) {
        dropdown.classList.add('hidden');
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // If no courses, don't render anything
  if (!courses || courses.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 mb-6 overflow-hidden w-full mx-auto">
      {/* Header with gradient background */}
      <div className="bg-gradient-to-r from-[#ab0c2f] to-[#ab0c2f]/80 px-6 py-4 flex items-center justify-between">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
          Explore Courses
        </h3>
        <span className="bg-white/20 text-white text-sm px-3 py-1 rounded-full font-medium">
          {filteredCourses.length} {filteredCourses.length === 1 ? 'course' : 'courses'}
        </span>
      </div>
      
      <div className="p-6">
        {/* Category Tabs - All Categories Display */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3">
            <div className="flex items-center">
              <label className="block text-sm font-bold text-gray-800 uppercase tracking-wide">Course Category</label>
              <div className="ml-2 bg-[#ab0c2f]/10 text-[#ab0c2f] text-xs px-2 py-0.5 rounded-full flex items-center">
                <span>All Categories</span>
                <div className="relative group ml-1 cursor-help">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#ab0c2f]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                  </svg>
                  <div className="absolute z-10 hidden group-hover:block bg-gray-800 text-white text-xs rounded py-1 px-2 right-0 bottom-full w-48">
                    Click on any category to view courses in that category. All available categories are always shown here.
                    <svg className="absolute text-gray-800 h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255">
                      <polygon className="fill-current" points="0,0 127.5,127.5 255,0" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-xl p-3">
            <div className="flex flex-wrap gap-2 overflow-x-auto pb-2 max-h-40 sm:max-h-28 overflow-y-auto">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    // First update the internal state
                    setSelectedCategory(category);
                    // Then notify parent component if callback provided
                    if (onCategoryChange) {
                      onCategoryChange(category);
                    }
                    
                    // Add debug logging to verify click handler is working
                    console.log(`Category clicked: ${category}`);
                    
                    // Force re-render by triggering a DOM update
                    setTimeout(() => {
                      const el = document.getElementById('explore-courses-selected-category');
                      if (el) el.textContent = category;
                    }, 0);
                  }}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    selectedCategory === category 
                      ? 'bg-[#ab0c2f] text-white shadow-md ring-2 ring-[#ab0c2f]/30' 
                      : 'bg-white text-gray-700 hover:bg-gray-100 hover:text-[#ab0c2f] border border-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Subcategory Selector - Modern Dropdown */}
          {subCategories.length > 0 && (
            <div className="mb-4">
              <label className="block text-sm font-bold text-gray-800 mb-2">Course Type</label>
              <div className="relative">
                <select
                  className="block w-full px-4 py-3 pr-10 border border-gray-300 bg-white rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#ab0c2f] focus:border-[#ab0c2f] appearance-none"
                  value={selectedSubCategory}
                  onChange={(e) => setSelectedSubCategory(e.target.value)}
                  style={{ backgroundImage: "url('data:image/svg+xml;charset=US-ASCII,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"%23666\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"6 9 12 15 18 9\"></polyline></svg>')", backgroundPosition: "right 1rem center", backgroundRepeat: "no-repeat", backgroundSize: "1em" }}
                >
                  {subCategories.map((subCategory) => (
                    <option key={subCategory} value={subCategory}>
                      {subCategory}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
          
          {/* Specialization Selector - Modern Dropdown */}
          {specializations.length > 0 && specializations[0] !== 'General' && (
            <div className="mb-4">
              <label className="block text-sm font-bold text-gray-800 mb-2">Specialization</label>
              <div className="relative">
                <select
                  className="block w-full px-4 py-3 pr-10 border border-gray-300 bg-white rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#ab0c2f] focus:border-[#ab0c2f] appearance-none"
                  value={selectedSpecialization}
                  onChange={(e) => setSelectedSpecialization(e.target.value)}
                  style={{ backgroundImage: "url('data:image/svg+xml;charset=US-ASCII,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"%23666\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"6 9 12 15 18 9\"></polyline></svg>')", backgroundPosition: "right 1rem center", backgroundRepeat: "no-repeat", backgroundSize: "1em" }}
                >
                  {specializations.map((specialization) => (
                    <option key={specialization} value={specialization}>
                      {specialization}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>
        
        {/* Selected Category Information */}
        <div className="mt-2 mb-4 py-3 px-4 bg-gradient-to-r from-[#ab0c2f]/5 to-[#ab0c2f]/10 border border-[#ab0c2f]/20 rounded-lg shadow-sm">
          <div className="flex items-start">
            <div className="mr-3 mt-0.5">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#ab0c2f]" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h4 className="font-medium text-[#ab0c2f] flex items-center flex-wrap">
                <span>Currently Viewing:</span> 
                <span 
                  id="explore-courses-selected-category"
                  className="ml-1 font-bold text-[#ab0c2f] bg-white px-2 py-0.5 rounded border border-[#ab0c2f]/20 shadow-sm"
                >
                  {selectedCategory}
                </span>
                <span className="ml-2 inline-block animate-pulse">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#ab0c2f]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </span>
              </h4>
              <p className="text-sm text-[#ab0c2f]/80 mt-1">
                {subCategories.length > 0 ? (
                  <>
                    Showing <span className="font-medium">{selectedSubCategory}</span> courses 
                    <span className="ml-1 text-xs text-[#ab0c2f]/70">(Select any category above to change view)</span>
                  </>
                ) : (
                  <>
                    Browse all courses in this category
                    <span className="ml-1 text-xs text-[#ab0c2f]/70">(Select any category above to change view)</span>
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Course List - Enhanced UI */}
      <div className="border-t border-gray-200 pt-4 mt-4 px-4">
        <div className="flex flex-wrap items-center justify-between mb-4">
          <h4 className="text-base font-bold text-gray-900 flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#ab0c2f]" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
            </svg>
            Available Courses
            <span className="ml-2 bg-[#ab0c2f]/10 text-[#ab0c2f] text-xs px-2 py-0.5 rounded-full">
              {filteredCourses.length} {filteredCourses.length === 1 ? 'course' : 'courses'}
            </span>
          </h4>
          
          {/* Quick Category Selector */}
          <div className="flex flex-wrap items-center gap-2 mt-3 sm:mt-0 w-full sm:w-auto">
            <span className="text-sm text-gray-600 font-medium">Quick Switch:</span>
            {categories.length <= 5 ? (
              // Show buttons for a small number of categories
              <div className="flex flex-wrap gap-1.5">
                {categories.map((category) => (
                  <button
                    key={`quick-${category}`}
                    onClick={() => {
                      setSelectedCategory(category);
                      if (onCategoryChange) {
                        onCategoryChange(category);
                      }
                    }}
                    className={`px-2 py-1 rounded text-xs font-medium transition-all duration-200 ${
                      selectedCategory === category 
                        ? 'bg-[#ab0c2f] text-white shadow-sm' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-[#ab0c2f]'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            ) : (
              // Show dropdown for more categories
              <div className="relative inline-block text-left w-full sm:w-auto">
                <div>
                  <button 
                    type="button" 
                    className="inline-flex items-center justify-between w-full rounded-md border border-gray-300 shadow-sm px-3 py-1.5 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-1 focus:ring-offset-1 focus:ring-[#ab0c2f]"
                    onClick={() => document.getElementById("category-dropdown").classList.toggle("hidden")}
                    aria-controls="category-dropdown"
                  >
                    {selectedCategory}
                    <svg className="-mr-1 ml-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>

                <div 
                  id="category-dropdown"
                  className="hidden origin-top-right absolute right-0 mt-2 w-full sm:w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-10"
                >
                  <div className="py-1 max-h-60 overflow-auto" role="none">
                    {categories.map((category) => (
                      <button
                        key={`dropdown-${category}`}
                        onClick={() => {
                          // First set the category internally
                          setSelectedCategory(category);
                          // Then notify parent component
                          if (onCategoryChange) {
                            onCategoryChange(category);
                          }
                          // Hide dropdown after selection
                          document.getElementById("category-dropdown").classList.add("hidden");
                          
                          // Debug logging
                          console.log(`HierarchicalCourseSelector dropdown: Selected ${category}`);
                          
                          // Force UI update
                          setTimeout(() => {
                            const el = document.getElementById('explore-courses-selected-category');
                            if (el) el.textContent = category;
                          }, 0);
                        }}
                        style={{ cursor: 'pointer' }}
                        className={`cursor-pointer block w-full text-left px-4 py-2 text-sm ${
                          selectedCategory === category 
                            ? 'bg-[#ab0c2f]/10 text-[#ab0c2f] font-medium' 
                            : 'text-gray-700 hover:bg-gray-50 hover:text-[#ab0c2f]'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="space-y-3 px-2 sm:px-4 pb-4">
          {filteredCourses.map((course, index) => (
            <div 
              key={index}
              className="border border-gray-200 rounded-xl p-3 sm:p-4 cursor-pointer hover:shadow-md transition-all duration-300 hover:border-[#ab0c2f]/30 bg-white hover:-translate-y-0.5"
              onClick={() => onCourseSelect(course)}
            >
              <div className="flex flex-wrap sm:flex-nowrap items-start gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mb-2 sm:mb-0 ${
                  course.level === 'undergraduate' ? 'bg-[#ab0c2f]/10 text-[#ab0c2f]' : 
                  course.level === 'postgraduate' ? 'bg-[#ab0c2f]/20 text-[#ab0c2f]' : 
                  course.level === 'doctorate' ? 'bg-[#ab0c2f]/30 text-[#ab0c2f]' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {course.level ? course.level.substring(0, 1).toUpperCase() : "C"}
                </div>
                <div className="flex-1 w-full">
                  <h4 className="font-semibold text-gray-800 text-sm sm:text-base">{course.name}</h4>
                  
                  <div className="flex flex-wrap gap-2 mt-2">
                    {course.fee && (
                      <span className="inline-flex items-center text-xs bg-[#ab0c2f]/5 text-[#ab0c2f] px-2 py-1 rounded">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {course.fee}
                      </span>
                    )}
                    
                    {course.duration && (
                      <span className="inline-flex items-center text-xs bg-gray-50 text-gray-700 px-2 py-1 rounded">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {course.duration}
                      </span>
                    )}
                    
                    {course.level && (
                      <span className={`inline-flex items-center text-xs px-2 py-1 rounded ${
                        course.level === 'undergraduate' ? 'bg-[#ab0c2f]/10 text-[#ab0c2f]' : 
                        course.level === 'postgraduate' ? 'bg-[#ab0c2f]/20 text-[#ab0c2f]' : 
                        course.level === 'doctorate' ? 'bg-[#ab0c2f]/30 text-[#ab0c2f]' :
                        'bg-gray-50 text-gray-700'
                      }`}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path d="M12 14l9-5-9-5-9 5 9 5z" />
                          <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                        </svg>
                        {course.level}
                      </span>
                    )}
                  </div>
                  
                  {course.description && (
                    <div className="mt-2 text-xs text-gray-600 line-clamp-2">
                      {course.description}
                    </div>
                  )}
                  
                  {course.applicationDeadline && (
                    <div className="mt-2 text-xs text-[#ab0c2f] flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="font-medium">Deadline:</span> {course.applicationDeadline}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

HierarchicalCourseSelector.propTypes = {
  courses: PropTypes.arrayOf(PropTypes.object).isRequired,
  onCourseSelect: PropTypes.func.isRequired,
  initialCategory: PropTypes.string,
  onCategoryChange: PropTypes.func
};

export default HierarchicalCourseSelector;