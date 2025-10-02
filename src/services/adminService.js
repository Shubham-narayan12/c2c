import { axiosInstance } from './authService';

const AdminService = {
  // Import data from JSON file
  importJsonFile: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const response = await axiosInstance.post('/admin/data/import/json', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Import data from CSV file
  importCsvFile: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const response = await axiosInstance.post('/admin/data/import/csv', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Import data from JSON text
  importJsonText: async (jsonText) => {
    try {
      const response = await axiosInstance.post('/admin/data/import/json-text', { data: jsonText });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get import history
  getImportHistory: async () => {
    try {
      const response = await axiosInstance.get('/admin/data/import/history');
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Get college statistics
  getCollegeStats: async () => {
    try {
      const response = await axiosInstance.get('/admin/dashboard/stats');
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default AdminService;