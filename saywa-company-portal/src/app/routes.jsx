import React, { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "../components/Layout";
import ProtectedRoute, { isLoggedIn } from "../components/ProtectedRoute";

const LoginPage = lazy(() => import("../features/auth/pages/LoginPage"));
const DashboardPage = lazy(() => import("../features/dashboard/pages/DashboardPage"));
const EmployeesPage = lazy(() => import("../features/employees/pages/EmployeesPage"));
const BookRidePage = lazy(() => import("../features/bookings/pages/BookRidePage"));
const BookingsPage = lazy(() => import("../features/bookings/pages/BookingsPage"));
const BillingPage = lazy(() => import("../features/billing/pages/BillingPage"));

function RouteFallback() {
  return <div style={{ padding: 24 }}>Loading…</div>;
}

function AppRoutes() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route
          path="/login"
          element={isLoggedIn() ? <Navigate to="/" replace /> : <LoginPage />}
        />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="employees" element={<EmployeesPage />} />
          <Route path="book" element={<BookRidePage />} />
          <Route path="bookings" element={<BookingsPage />} />
          <Route path="billing" element={<BillingPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

export default AppRoutes;
