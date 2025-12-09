import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import CategoryCard from "../components/Cards/CategoryCard.jsx";

const CATEGORY_META = {
  comedy: {
    label: "Comedy Shows",
    gradient: "linear-gradient(135deg,#ff4b2b,#ff416c)",
  },
  music: {
    label: "Music Shows",
    gradient: "linear-gradient(135deg,#7f00ff,#e100ff)",
  },
  theatre: {
    label: "Theatre Shows",
    gradient: "linear-gradient(135deg,#2193b0,#6dd5ed)",
  },
  kids: {
    label: "Kids",
    gradient: "linear-gradient(135deg,#36d1dc,#5b86e5)",
  },
  workshops: {
    label: "Workshops & More",
    gradient: "linear-gradient(135deg,#ff9966,#ff5e62)",
  },
  games: {
    label: "Interactive Games",
    gradient: "linear-gradient(135deg,#8360c3,#2ebf91)",
  },
  amusement: {
    label: "Amusement Park",
    gradient: "linear-gradient(135deg,#56ccf2,#2f80ed)",
  },
  art: {
    label: "Art & Crafts",
    gradient: "linear-gradient(135deg,#f7971e,#ffd200)",
  },
  adventure: {
    label: "Adventure & Fun",
    gradient: "linear-gradient(135deg,#00b09b,#96c93d)",
  },
  upskill: {
    label: "Upskill & Training",
    gradient: "linear-gradient(135deg,#f953c6,#b91d73)",
  },
};

export default function EventCategories() {
  const [summary, setSummary] = useState({});
  const navigate = useNavigate();

  // Load all events and build category counts
  useEffect(() => {
    api
      .get("/events")
      .then((res) => {
        const events = res.data;

        const counts = events.reduce((acc, e) => {
          const cat = e.category?.toLowerCase();
          if (!cat) return acc;
          acc[cat] = (acc[cat] || 0) + 1;
          return acc;
        }, {});

        setSummary(counts);
      })
      .catch(() => setSummary({}));
  }, []);

  return (
    <section className="section">
      <h2 className="section-title">The Best Of Live Events</h2>
      <div className="category-grid">
        {Object.entries(CATEGORY_META).map(([key, meta]) => (
          <CategoryCard
            key={key}
            label={meta.label}
            count={summary[key] || 0}
            gradient={meta.gradient}
            onClick={() => navigate(`/events/${key}`)}
          />
        ))}
      </div>
    </section>
  );
}
