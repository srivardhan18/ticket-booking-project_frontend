import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page-container">
      <h2 className="section-title">404 - Page Not Found</h2>
      <p className="muted" style={{ textAlign: "center" }}>
        The page you are trying to access does not exist.
      </p>
      <div style={{ textAlign: "center", marginTop: "1rem" }}>
        <Link to="/" className="primary-btn">
          Go Home
        </Link>
      </div>
    </div>
  );
}
