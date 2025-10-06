import { useNavigate } from 'react-router-dom';

const Unauthorized = () => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-[#ab0c2f] to-[#800920] py-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white">Access Denied</h2>
            <p className="mt-2 text-gray-200">Unauthorized Access</p>
          </div>
        </div>
        
        <div className="px-8 py-6">
          <div className="mb-6 text-center">
            <svg className="mx-auto h-16 w-16 text-[#ab0c2f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m0 0v2m0-2h2m-2 0H9m3-3V8m0 0V6m0 0h2M9 8h2" />
            </svg>
            <h3 className="mt-4 text-xl font-semibold text-gray-700">You do not have access to this area</h3>
            <p className="mt-2 text-gray-600">
              Your current role does not have permission to view this content. Please contact your administrator
              if you believe this is a mistake.
            </p>
          </div>
          
          <div className="flex flex-col space-y-4">
            <button
              onClick={() => navigate('/admin/dashboard')}
              className="bg-[#ab0c2f] hover:bg-[#800920] text-white font-medium py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#ab0c2f] transition-colors"
            >
              Return to Dashboard
            </button>
            
            <button
              onClick={() => {
                localStorage.removeItem('adminToken');
                localStorage.removeItem('adminRole');
                navigate('/admin/login');
              }}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
            >
              Log Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;