import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ children, role }) => {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  console.log("ProtectedRoute:", { token, userRole, role });

  // ❌ Not logged in
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // ❌ Role mismatch (CASE SAFE)
  if (role && userRole && userRole.toUpperCase() !== role.toUpperCase()) {
    return <Navigate to="/login" replace />;
  }

  // ✅ Render children OR nested routes
  return children ? children : <Outlet />;
};

export default ProtectedRoute;