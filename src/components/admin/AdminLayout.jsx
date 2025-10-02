import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';

// Import icons
import { 
  HiOutlineHome, 
  HiOutlineDatabase, 
  HiOutlineDocumentText,
  HiOutlineUserGroup,
  HiOutlineCog,
  HiOutlineLogout,
  HiOutlineMenuAlt1
} from 'react-icons/hi';

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };
  
  const [userRole, setUserRole] = useState('');
  const [userName, setUserName] = useState('');
  
  useEffect(() => {
    // Get user info from localStorage
    const role = localStorage.getItem('adminRole');
    setUserRole(role || '');
    
    // Get user name from stored user data
    const userDataStr = localStorage.getItem('adminUser');
    if (userDataStr) {
      try {
        const userData = JSON.parse(userDataStr);
        setUserName(userData.name || '');
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }
  }, []);
  
  const handleLogout = () => {
    // Clear auth data
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminRole');
    localStorage.removeItem('adminUser');
    navigate('/admin/login');
  };
  
  // Base menu items available to all roles
  const baseMenuItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: <HiOutlineHome size={20} /> },
    { path: '/admin/colleges', label: 'Colleges', icon: <HiOutlineDocumentText size={20} /> },
  ];
  
  // Admin-only menu items
  const adminOnlyItems = [
    { path: '/admin/import', label: 'Import Data', icon: <HiOutlineDatabase size={20} /> },
    { path: '/admin/users', label: 'Users', icon: <HiOutlineUserGroup size={20} /> },
    { path: '/admin/settings', label: 'Settings', icon: <HiOutlineCog size={20} /> },
  ];
  
  // Filter menu items based on user role
  const menuItems = userRole === 'admin' 
    ? [...baseMenuItems, ...adminOnlyItems] 
    : baseMenuItems;

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? '' : 'collapsed'}`}>
        {/* Logo/Brand */}
        <div className="p-4 flex items-center justify-between">
          {sidebarOpen && (
            <Link to="/admin/dashboard" className="text-white text-lg font-semibold">
              Connect2College Admin
            </Link>
          )}
          <button 
            onClick={toggleSidebar}
            className="text-white hover:bg-blue-800 rounded-md p-2"
          >
            <HiOutlineMenuAlt1 size={20} />
          </button>
        </div>
        
        {/* Navigation Menu */}
        <nav className="mt-6">
          <ul>
            {menuItems.map(item => (
              <li key={item.path}>
                <Link 
                  to={item.path} 
                  className={`sidebar-menu-item ${location.pathname === item.path ? 'active' : ''}`}
                >
                  {item.icon}
                  {sidebarOpen && <span>{item.label}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        
        {/* Logout Button */}
        <div className="mt-auto p-4">
          <button 
            onClick={handleLogout}
            className="sidebar-menu-item w-full justify-center"
          >
            <HiOutlineLogout size={20} />
            {sidebarOpen && <span className="ml-2">Logout</span>}
          </button>
        </div>
      </aside>
      
      {/* Main Content */}
      <div className="admin-content flex-1 flex flex-col">
        {/* Header */}
        <header className="admin-header flex justify-between items-center">
          <div>
            <h1 className="text-xl font-semibold">
              {/* Map location pathname to a user-friendly title */}
              {location.pathname === '/admin/dashboard' && 'Dashboard'}
              {location.pathname === '/admin/import' && 'Import Data'}
              {location.pathname === '/admin/colleges' && 'Manage Colleges'}
              {location.pathname === '/admin/users' && 'Manage Users'}
              {location.pathname === '/admin/settings' && 'Settings'}
            </h1>
          </div>
          
          {/* User info */}
          <div className="flex items-center gap-3">
            {userName && (
              <span className="text-gray-700 font-medium">
                {userName}
              </span>
            )}
            <span className={`px-3 py-1 rounded-full text-xs font-medium
              ${userRole === 'admin' 
                ? 'bg-purple-100 text-purple-800' 
                : 'bg-blue-100 text-blue-800'}`}
            >
              {userRole === 'admin' ? 'Administrator' : 'Counselor'}
            </span>
          </div>
        </header>
        
        {/* Main */}
        <main className="admin-main flex-1">
          {children}
        </main>
      </div>
    </div>
  );
};

AdminLayout.propTypes = {
  children: PropTypes.node.isRequired
};

export default AdminLayout;