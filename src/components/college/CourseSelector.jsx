import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';

/**
 * CourseSelector component
 * 
 * This component renders a dropdown selector for different course categories
 * (like MBA, BTech, BBA etc.) available in a college.
 * 
 * It will only render if there are multiple categories available.
 * 
 * @param {Array} courseCategories - Array of course category names
 * @param {String} selectedCategory - Currently selected category
 * @param {Function} onCategoryChange - Callback when category changes
 */
const CourseSelector = ({ courseCategories, selectedCategory, onCategoryChange }) => {
  // State to manage custom dropdown visibility
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const dropdownRef = useRef(null);
  const optionsRef = useRef([]);
  
  // Get the initial focused index based on selected category
  useEffect(() => {
    if (selectedCategory && courseCategories) {
      const categoryIndex = courseCategories.findIndex(cat => cat === selectedCategory);
      if (categoryIndex !== -1) {
        setFocusedIndex(categoryIndex + 1); // +1 because index 0 is "All Categories"
      } else {
        setFocusedIndex(0); // Default to "All Categories"
      }
    } else {
      setFocusedIndex(0);
    }
  }, [selectedCategory, courseCategories]);
  
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isDropdownOpen && !event.target.closest('.course-category-selector')) {
        setIsDropdownOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);
  
  // Focus and scroll to the selected option when dropdown opens
  useEffect(() => {
    if (isDropdownOpen && focusedIndex >= 0 && optionsRef.current[focusedIndex]) {
      optionsRef.current[focusedIndex].focus();
      optionsRef.current[focusedIndex].scrollIntoView({ block: 'nearest' });
    }
  }, [isDropdownOpen, focusedIndex]);
  
  // Handler for category selection - ensures proper sync
  const handleCategorySelection = (category) => {
    console.log(`Selected category: ${category}`);
    onCategoryChange(category); // Call the parent's handler
    setIsDropdownOpen(false);
    dropdownRef.current?.focus();
  };
  
  // Handle keyboard navigation
  const handleKeyDown = (event) => {
    if (!isDropdownOpen) {
      if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowDown') {
        event.preventDefault();
        setIsDropdownOpen(true);
        // Don't reset focused index here - keep the current selection
      }
      return;
    }

    switch (event.key) {
      case 'Escape':
        setIsDropdownOpen(false);
        dropdownRef.current.focus();
        break;
      case 'ArrowDown':
        event.preventDefault();
        setFocusedIndex(prev => {
          const nextIndex = prev < courseCategories.length ? prev + 1 : 0;
          // Ensure the element is scrolled into view
          if (optionsRef.current[nextIndex]) {
            optionsRef.current[nextIndex].scrollIntoView({ block: 'nearest' });
          }
          return nextIndex;
        });
        break;
      case 'ArrowUp':
        event.preventDefault();
        setFocusedIndex(prev => {
          const nextIndex = prev > 0 ? prev - 1 : courseCategories.length;
          // Ensure the element is scrolled into view
          if (optionsRef.current[nextIndex]) {
            optionsRef.current[nextIndex].scrollIntoView({ block: 'nearest' });
          }
          return nextIndex;
        });
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (focusedIndex === 0) {
          handleCategorySelection('');
        } else if (focusedIndex > 0 && focusedIndex <= courseCategories.length) {
          handleCategorySelection(courseCategories[focusedIndex - 1]);
        }
        break;
      default:
        break;
    }
  };
  
  // Always show the selector in courses tab
  // Only return null if there are no categories at all
  if (!courseCategories || courseCategories.length === 0) {
    return null;
  }

  return (
    <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200 mb-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-800 border-l-4 border-[#ab0c2f] pl-3 flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#ab0c2f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
        Select Course Category
      </h3>
      <p className="text-sm text-gray-500 mb-3">
        {courseCategories.length > 1 
          ? "Click to view and select from available course categories" 
          : "Currently showing the available course category"}
      </p>
      
      {/* Mobile-friendly custom dropdown */}
      <div className="course-category-selector relative">
        <button
          ref={dropdownRef}
          onClick={() => setIsDropdownOpen(!isDropdownOpen)} 
          onKeyDown={handleKeyDown}
          className={`relative w-full flex items-center justify-between px-4 py-3 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 hover:border-[#ab0c2f]/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#ab0c2f] focus:border-[#ab0c2f] text-left`}
          aria-haspopup="listbox"
          aria-expanded={isDropdownOpen}
          aria-labelledby="category-selector-label"
        >
          <span className="block truncate font-medium">
            {selectedCategory || 'All Categories'}
          </span>
          <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
            <svg className={`h-5 w-5 text-[#ab0c2f] transition-transform duration-200 ${isDropdownOpen ? 'transform rotate-180' : ''}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </span>
        </button>
        
        {isDropdownOpen && (
          <div 
            className="absolute z-50 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base overflow-auto focus:outline-none sm:text-sm border border-gray-200 animate-slideDown -webkit-overflow-scrolling-touch"
            role="listbox"
            aria-labelledby="category-selector-label"
            tabIndex={-1}>
            {/* "All Categories" option */}
            <div 
              ref={el => optionsRef.current[0] = el}
              onClick={() => handleCategorySelection("")}
              onTouchStart={() => {
                setFocusedIndex(0);
              }}
              className={`cursor-pointer select-none relative py-2.5 px-4 transition-all duration-200 ${
                !selectedCategory 
                  ? 'bg-[#ab0c2f]/10 text-[#ab0c2f] font-medium' 
                  : focusedIndex === 0
                    ? 'bg-[#ab0c2f]/5 text-[#ab0c2f] border-l-4 border-[#ab0c2f] pl-3'
                    : 'text-gray-900 hover:bg-[#ab0c2f]/5 hover:text-[#ab0c2f] hover:border-l-4 hover:border-[#ab0c2f] hover:pl-3'
              }`}
              role="option"
              aria-selected={!selectedCategory}
              tabIndex={focusedIndex === 0 ? 0 : -1}
            >
              All Categories
              {!selectedCategory && (
                <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-[#ab0c2f]">
                  <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
              )}
            </div>
            
            {/* Display all category options */}
            {courseCategories.map((category, index) => (
              <div
                key={`category-${index}`}
                ref={el => optionsRef.current[index + 1] = el}
                onClick={() => handleCategorySelection(category)}
                onTouchStart={() => {
                  setFocusedIndex(index + 1);
                }}
                style={{ cursor: 'pointer' }}
                className={`pointer-cursor select-none relative py-2.5 px-4 transition-all duration-200 ${
                  selectedCategory === category 
                    ? 'bg-[#ab0c2f]/10 text-[#ab0c2f] font-medium border-l-4 border-[#ab0c2f] pl-3' 
                    : focusedIndex === index + 1
                      ? 'bg-[#ab0c2f]/5 text-[#ab0c2f] border-l-4 border-[#ab0c2f] pl-3'
                      : 'text-gray-900 hover:bg-[#ab0c2f]/5 hover:text-[#ab0c2f] hover:border-l-4 hover:border-[#ab0c2f] hover:pl-3'
                }`}
                role="option"
                aria-selected={selectedCategory === category}
                tabIndex={focusedIndex === index + 1 ? 0 : -1}
              >
                {category}
                {selectedCategory === category && (
                  <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-[#ab0c2f]">
                    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* Native select for accessibility and fallback */}
      <select
        className="sr-only"
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        aria-label="Course category"
      >
        <option value="">All Categories</option>
        {courseCategories.map((category, index) => (
          <option key={index} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
};

CourseSelector.propTypes = {
  courseCategories: PropTypes.arrayOf(PropTypes.string),
  selectedCategory: PropTypes.string,
  onCategoryChange: PropTypes.func.isRequired
};

export default CourseSelector;