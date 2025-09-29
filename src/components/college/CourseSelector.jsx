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
  // If there's only one category or no categories, don't render the selector
  if (!courseCategories || courseCategories.length <= 1) {
    return null;
  }

  return (
    <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200 mb-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-800 border-l-4 border-[#ab0c2f] pl-3">
        Select Course Category
      </h3>
      <div className="relative">
        <select
          className="block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="">All Categories</option>
          {courseCategories.map((category, index) => (
            <option key={index} value={category}>
              {category}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
          <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
          </svg>
        </div>
      </div>
    </div>
  );
};

CourseSelector.propTypes = {
  courseCategories: PropTypes.arrayOf(PropTypes.string),
  selectedCategory: PropTypes.string,
  onCategoryChange: PropTypes.func.isRequired
};

export default CourseSelector;