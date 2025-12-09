import React from "react";

export default function CategoryCard({ label, count, gradient, onClick }) {
  return (
    <div className="category-card" style={{ background: gradient }} onClick={onClick}>
      <div className="category-title">{label.toUpperCase()}</div>
      <div className="category-count">{count} Events</div>
      <div className="category-cta">View Events →</div>
    </div>
  );
}
