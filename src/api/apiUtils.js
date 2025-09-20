/**
 * Extract data from API response
 * @param {Object} response - Axios response object
 * @returns {Object|Array|null} - The data from the API
 */
export const extractApiData = (response) => {
  if (response && response.data && response.data.success && response.data.data) {
    return response.data.data;
  }
  return null;
};

/**
 * Format API parameters for queries
 * @param {Object} params - Object containing parameters
 * @returns {Object} - Formatted parameters
 */
export const formatApiParams = (params) => {
  const formattedParams = {};
  
  // Convert any non-string values to strings
  Object.keys(params).forEach(key => {
    if (params[key] !== undefined && params[key] !== null) {
      formattedParams[key] = params[key];
    }
  });
  
  return formattedParams;
};