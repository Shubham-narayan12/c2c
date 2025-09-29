/**
 * Course Category Helper Functions
 * 
 * This file contains utilities for working with course categories and subcategories
 * in the Connect2College app.
 * 
 * Hierarchy:
 * - Course Category (e.g., "MBA", "BTech", "Law")
 *   - Course SubCategory (e.g., "PGPM", "Computer Science", "Criminal Law")
 *     - Course Specialization (e.g., "Finance", "Artificial Intelligence", "Corporate Law")
 * 
 * This structure follows the MongoDB schema design and enables better organization
 * and filtering of courses.
 * 
 * Course Level indicators:
 * - Undergraduate: Bachelor's level courses (BTech, BBA, LLB)
 * - Postgraduate: Master's level courses (MBA, MTech, LLM)
 * - Doctorate: PhD level courses
 * - Certificate: Short-term certificate courses
 * - Diploma: Diploma programs
 */

/**
 * Course categories mapping with common identifiers
 * Used to standardize course categorization
 */
const COURSE_CATEGORIES_MAP = {
  'MBA': ['mba', 'management', 'business administration', 'pgpm', 'pgdm', 'executive', 'ipmx'],
  'BTech': ['btech', 'engineering', 'be', 'bachelor of technology', 'bachelor of engineering'],
  'Law': ['law', 'llb', 'llm', 'legal', 'juris', 'advocate'],
  'Medical': ['mbbs', 'medical', 'medicine', 'health', 'doctor', 'md', 'ms', 'bams'],
  'Science': ['bsc', 'msc', 'science', 'physics', 'chemistry', 'biology'],
  'Arts': ['ba', 'ma', 'arts', 'humanities', 'literature', 'philosophy', 'history'],
  'Commerce': ['bcom', 'mcom', 'commerce', 'accounting', 'finance'],
  'BBA': ['bba', 'bachelor of business', 'business management'],
  'MCA': ['mca', 'computer applications'],
  'MTech': ['mtech', 'master of technology', 'me', 'master of engineering'],
  'PhD': ['phd', 'doctorate', 'doctoral', 'research scholar'],
  'Diploma': ['diploma', 'pgd', 'certificate']
};

/**
 * Categorize a course based on its name or categoryName
 * @param {Object} course - Course object with name and/or categoryName
 * @returns {String} - Standardized category name
 */
const categorizeCourse = (course) => {
  // Use explicit category field if available
  if (course.category) {
    return course.category;
  }
  
  // Use explicit categoryName if available
  if (course.categoryName) {
    return course.categoryName;
  }
  
  // Fallback to checking course name
  if (course.name) {
    const courseName = course.name.toLowerCase();
    
    for (const [category, identifiers] of Object.entries(COURSE_CATEGORIES_MAP)) {
      if (identifiers.some(identifier => courseName.includes(identifier))) {
        return category;
      }
    }
  }
  
  return 'Other';
};

/**
 * Extracts unique course categories from college data
 * @param {Object} collegeData - The college data object
 * @returns {Array} - Array of unique course categories
 */
export const extractCourseCategories = (collegeData) => {
  // If the college data already has courseCategories defined, use that
  if (collegeData && collegeData.courseCategories && Array.isArray(collegeData.courseCategories)) {
    return collegeData.courseCategories;
  }
  
  // Otherwise try to extract categories from courses
  if (collegeData && collegeData.courses && Array.isArray(collegeData.courses)) {
    // Map each course to its category
    const categories = collegeData.courses.map(course => {
      if (course.categoryName) {
        return course.categoryName;
      }
      return categorizeCourse(course);
    });
    
    // Return unique categories
    return [...new Set(categories)];
  }
  
  return [];
};

/**
 * Filter courses by category
 * @param {Array} courses - Array of course objects
 * @param {String} category - Category to filter by
 * @returns {Array} - Filtered array of courses
 */
export const filterCoursesByCategory = (courses, category) => {
  if (!courses || !Array.isArray(courses)) {
    return [];
  }
  
  if (!category) {
    return courses;
  }
  
  return courses.filter(course => {
    // Check if course has the exact category property
    if (course.category) {
      return course.category === category;
    }
    
    // If the course has a categoryName property, use that
    if (course.categoryName) {
      return course.categoryName === category;
    }
    
    // Otherwise infer from course name
    if (course.name) {
      const courseName = course.name.toLowerCase();
      const identifiers = COURSE_CATEGORIES_MAP[category] || [];
      return identifiers.some(identifier => courseName.includes(identifier));
    }
    
    return false;
  });
};

/**
 * Extract subcategories for a specific category
 * @param {Array} courses - Array of course objects 
 * @param {String} category - Main category to filter by
 * @returns {Array} - Array of unique subcategories
 */
export const extractSubCategories = (courses, category) => {
  if (!courses || !Array.isArray(courses)) {
    return [];
  }
  
  // Filter courses by the main category first
  const categoryCourses = filterCoursesByCategory(courses, category);
  
  // Extract subcategories
  const subcategories = categoryCourses
    .map(course => course.subCategory)
    .filter(Boolean); // Remove nulls/undefined
    
  return [...new Set(subcategories)];
};

/**
 * Filter courses by subcategory
 * @param {Array} courses - Array of course objects
 * @param {String} subcategory - Subcategory to filter by
 * @returns {Array} - Filtered array of courses
 */
export const filterCoursesBySubCategory = (courses, subcategory) => {
  if (!courses || !Array.isArray(courses) || !subcategory) {
    return courses || [];
  }
  
  return courses.filter(course => course.subCategory === subcategory);
};

/**
 * Extract specializations for a specific subcategory
 * @param {Array} courses - Array of course objects
 * @param {String} subcategory - Subcategory to filter by
 * @returns {Array} - Array of unique specializations
 */
export const extractSpecializations = (courses, subcategory) => {
  if (!courses || !Array.isArray(courses)) {
    return [];
  }
  
  // Filter by subcategory first
  const subcategoryCourses = filterCoursesBySubCategory(courses, subcategory);
  
  // Extract specializations
  const specializations = subcategoryCourses
    .map(course => course.specialization)
    .filter(Boolean); // Remove nulls/undefined
    
  return [...new Set(specializations)];
};

/**
 * Filter courses by course level (undergraduate, postgraduate, etc.)
 * @param {Array} courses - Array of course objects
 * @param {String} level - Course level to filter by
 * @returns {Array} - Filtered array of courses
 */
export const filterCoursesByLevel = (courses, level) => {
  if (!courses || !Array.isArray(courses) || !level) {
    return courses || [];
  }
  
  return courses.filter(course => course.level === level);
};

/**
 * Group courses by their categories for easier navigation
 * @param {Array} courses - Array of course objects
 * @returns {Object} - Object with categories as keys and arrays of courses as values
 */
export const groupCoursesByCategory = (courses) => {
  if (!courses || !Array.isArray(courses)) {
    return {};
  }
  
  const groupedCourses = {};
  
  courses.forEach(course => {
    const category = course.categoryName || categorizeCourse(course);
    
    if (!groupedCourses[category]) {
      groupedCourses[category] = [];
    }
    
    groupedCourses[category].push(course);
  });
  
  return groupedCourses;
};

/**
 * Get a hierarchical structure of course organization
 * @param {Array} courses - Array of course objects
 * @returns {Object} - Nested object with category -> subcategory -> specialization hierarchy
 */
export const getCourseHierarchy = (courses) => {
  if (!courses || !Array.isArray(courses)) {
    return {};
  }
  
  const hierarchy = {};
  
  courses.forEach(course => {
    const category = course.categoryName || categorizeCourse(course);
    const subcategory = course.subCategory || 'General';
    const specialization = course.specialization || 'General';
    
    // Create category if it doesn't exist
    if (!hierarchy[category]) {
      hierarchy[category] = {};
    }
    
    // Create subcategory if it doesn't exist
    if (!hierarchy[category][subcategory]) {
      hierarchy[category][subcategory] = {};
    }
    
    // Create specialization if it doesn't exist
    if (!hierarchy[category][subcategory][specialization]) {
      hierarchy[category][subcategory][specialization] = [];
    }
    
    // Add course to the hierarchy
    hierarchy[category][subcategory][specialization].push(course);
  });
  
  return hierarchy;
};