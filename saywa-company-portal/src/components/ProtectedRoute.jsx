import React from "react";
import { Navigate } from "react-router-dom";

export const isLoggedIn = () => !!sessionStorage.getItem("company_token");

function ProtectedRoute({ children }) {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default ProtectedRoute;
