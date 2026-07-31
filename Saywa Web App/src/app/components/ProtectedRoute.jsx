import React from "react";
import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";
import { auth } from '@/shared/config/firebase';

/**
 * Auth check used by Profile / rides routes.
 * Primary: Cookies `udtl` (set on Firebase/email login).
 * Fallback: sessionStorage `udtl` or Firebase currentUser.
 */
export const isLoggedIn = () => {
  try {
    const cookie = Cookies.get("udtl");
    if (cookie) {
      const parsed = JSON.parse(cookie);
      if (parsed?.uid || parsed?.email) return true;
    }
  } catch (_) {
    /* ignore malformed cookie */
  }

  try {
    const session = sessionStorage.getItem("udtl");
    if (session) {
      const parsed = JSON.parse(session);
      if (parsed?.uid || parsed?.email || parsed?.user) return true;
      return true;
    }
  } catch (_) {
    /* ignore */
  }

  if (auth?.currentUser) return true;
  return false;
};

function ProtectedRoute({ children }) {
  if (!isLoggedIn()) {
    return <Navigate to="/" replace />;
  }
  return children;
}

export default ProtectedRoute;
