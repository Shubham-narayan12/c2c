import axiosInstance from "./axiosInstance.js";
import { extractApiData, formatApiParams } from "./apiUtils.js";

// Fetch all colleges (summary)
export const getAllColleges = (params = {}) => {
  const formattedParams = formatApiParams(params);
  return axiosInstance.get("/colleges", { params: formattedParams });
};

// Fetch college by category and slug - main method for getting college details
export const getCollegeByCategory = (slug) => {
  // Always use "management" as the fixed category
  const fixedCategory = "management";
  const encodedSlug = encodeURIComponent(slug);
  
  console.log(`Fetching college data from: /colleges/category/${fixedCategory}/${encodedSlug}`);
  return axiosInstance.get(`/colleges/category/${fixedCategory}/${encodedSlug}`);
};

// Simple college fetcher - always uses the management category endpoint
export const getCollege = async (_, slug) => {
  try {
    // Always use the fixed category endpoint - ignore any category parameter
    console.log(`Getting college data for slug: ${slug}`);
    const response = await getCollegeByCategory(slug);
    console.log("API Response:", response);
    
    const data = extractApiData(response);
    
    if (data) {
      console.log("Successfully extracted college data");
      return data;
    }
    
    console.error("No data found in API response:", response);
    throw new Error("No college data found in API response");
  } catch (error) {
    console.error("Error in getCollege:", error.message);
    if (error.response) {
      console.error("Response data:", error.response.data);
      console.error("Response status:", error.response.status);
    }
    throw error;
  }
};

/**
 * Get all colleges with pagination and filtering
 * @param {Object} options - Query options
 * @returns {Promise<Array>} Colleges data
 */
export const fetchCollegesList = async (options = {}) => {
  try {
    const response = await getAllColleges(options);
    if (response.data && response.data.success && Array.isArray(response.data.data)) {
      return {
        colleges: response.data.data,
        pagination: response.data.pagination || null,
        totalCount: response.data.count || null
      };
    }
    return { colleges: [], pagination: null, totalCount: 0 };
  } catch (error) {
    console.error('Error fetching colleges list:', error);
    return { colleges: [], pagination: null, totalCount: 0, error };
  }
};