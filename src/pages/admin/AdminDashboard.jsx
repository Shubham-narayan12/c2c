import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';
import DataImporter from './DataImporter';
import AuthService from '../../services/authService';

const AdminDashboard = () => {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Check for token on component mount
  useEffect(() => {
    // Validate token with AuthService
    const validateToken = async () => {
      try {
        if (!AuthService.isAuthenticated()) {
          navigate('/admin/login');
          return;
        }
        
        // For more secure validation, use the backend API endpoint
        const isValid = await AuthService.validateToken();
        if (isValid) {
          setIsAuthorized(true);
        } else {
          AuthService.logout();
          navigate('/admin/login');
        }
      } catch (error) {
        console.error('Token validation failed:', error);
        AuthService.logout();
        navigate('/admin/login');
      } finally {
        setIsLoading(false);
      }
    };

    validateToken();
  }, [navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#ab0c2f]"></div>
      </div>
    );
  }

  if (!isAuthorized) {
    return null; // Will redirect to login in useEffect
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <AdminSidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminHeader />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100">
          <div className="container mx-auto px-6 py-8">
            <h1 className="text-3xl font-semibold text-gray-800 mb-6">Admin Dashboard</h1>
            
            {/* Dashboard Content */}
            <div className="grid grid-cols-1 gap-6 mb-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">College Data Management</h2>
                <p className="text-gray-600 mb-4">
                  Upload and manage college data by importing CSV files, JSON files, or directly pasting JSON data.
                </p>
                
                <DataImporter />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Statistics</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-500 text-sm">Total Colleges</p>
                    <p className="text-2xl font-bold text-gray-800">--</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-500 text-sm">Total Courses</p>
                    <p className="text-2xl font-bold text-gray-800">--</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-500 text-sm">Universities</p>
                    <p className="text-2xl font-bold text-gray-800">--</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-500 text-sm">Last Update</p>
                    <p className="text-xl font-bold text-gray-800">--</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Activity</h2>
                <div className="space-y-4">
                  <div className="border-l-4 border-[#ab0c2f] pl-4 py-1">
                    <p className="text-gray-700">No recent activities</p>
                    <p className="text-xs text-gray-500">Upload some data to get started</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;