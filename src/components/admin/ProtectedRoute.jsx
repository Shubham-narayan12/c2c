import { Navigate } from 'react-router-dom';
import PropTypes from 'prop-types';

const ProtectedRoute = ({ children, allowedRoles = ['admin', 'counselor'] }) => {
  // Check if user is authenticated
  const token = localStorage.getItem('adminToken');
  const userRole = localStorage.getItem('adminRole');
  
  if (!token) {
    // Redirect to login page if not authenticated
    return <Navigate to="/admin/login" replace />;
  }
  
  // Check if user has the required role
  if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
    // Redirect to unauthorized page or dashboard
    return <Navigate to="/admin/unauthorized" replace />;
  }
  
  // If authenticated and authorized, render the children components
  return children;
};

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
  allowedRoles: PropTypes.arrayOf(PropTypes.string)
};

export default ProtectedRoute;