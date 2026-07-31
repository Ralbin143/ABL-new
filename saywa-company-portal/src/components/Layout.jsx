import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import "./layout.css";

const links = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/employees", label: "Employees" },
  { to: "/book", label: "Book Ride" },
  { to: "/bookings", label: "Bookings" },
  { to: "/billing", label: "Billing" },
];

function Layout() {
  const navigate = useNavigate();
  const companyName = sessionStorage.getItem("company_name") || "Partner Portal";
  const userName = sessionStorage.getItem("company_user_name") || "";

  const logout = () => {
    sessionStorage.removeItem("company_token");
    sessionStorage.removeItem("company_name");
    sessionStorage.removeItem("company_user_name");
    sessionStorage.removeItem("company_id");
    navigate("/login");
    window.location.reload();
  };

  return (
    <div className="portal-shell">
      <aside className="portal-sidebar">
        <div className="portal-brand">
          <img src="/logo.png" alt="All Black Limo" />
          <div>
            <strong>All Black Limo</strong>
            <span>{companyName}</span>
          </div>
        </div>
        <nav>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <button type="button" className="logout-btn" onClick={logout}>
          Logout
        </button>
      </aside>
      <div className="portal-main">
        <header className="portal-header">
          <div>
            <h1>
              Corporate <em>Travel</em>
            </h1>
            <p>
              Partner portal · Invoice billing ·{" "}
              {sessionStorage.getItem("company_terms") || "Net 30"}
            </p>
          </div>
          <div className="user-chip">{userName || "Partner"}</div>
        </header>
        <main className="portal-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
