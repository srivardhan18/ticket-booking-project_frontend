import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const loc = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo">
          🎟️ <span>TicketZone</span>
        </Link>

        <nav className="nav-links">
          <Link className={loc.pathname === "/" ? "active" : ""} to="/">
            Home
          </Link>

          {user && (
            <Link
              className={loc.pathname === "/my-bookings" ? "active" : ""}
              to="/my-bookings"
            >
              My Bookings
            </Link>
          )}

          <Link
            className={loc.pathname.startsWith("/profile") ? "active" : ""}
            to="/profile"
          >
            My Profile
          </Link>
        </nav>
      </div>

      <div className="nav-right">
        {user ? (
          <>
            <span className="user-name">Hi, {user.name}</span>
            <button className="secondary-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="secondary-btn nav-btn">
              Login
            </Link>
            <Link to="/register" className="primary-btn nav-btn">
              Register
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
