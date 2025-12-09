import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import HeroSlider from "../components/Slider/HeroSlider.jsx";
import EventCategories from "./EventCategories.jsx";
import EventCard from "../components/Cards/EventCard.jsx";

export default function Home() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);

  const navigate = useNavigate();

  // Load all events one time
  useEffect(() => {
    api
      .get("/events")
      .then((res) => {
        setEvents(res.data);
        setFiltered(res.data); // default show all
      })
      .catch((e) => console.error("Failed to load events", e));
  }, []);

  // Filter when typing
  const handleSearchChange = (e) => {
    const term = e.target.value.toLowerCase();
    setSearch(term);

    if (!term.trim()) {
      setFiltered(events);
      return;
    }

    const match = events.filter((event) => {
      return (
        event.title.toLowerCase().includes(term) ||
        event.location.toLowerCase().includes(term) ||
        event.category?.toLowerCase().includes(term)
      );
    });

    setFiltered(match);
  };

  return (
    <div className="page-container">
      <HeroSlider />

      {/* Search */}
      <section className="search-wrapper">
        <input
          type="text"
          className="search-input"
          placeholder="Search by event, city or category..."
          value={search}
          onChange={handleSearchChange}
        />
      </section>

      {/* Categories */}
      <EventCategories />

      {/* All Events (but filtered) */}
      <section className="section">
        <div className="section-header">
          <h3>🎟️ Events</h3>
        </div>

        {filtered.length === 0 ? (
          <p className="muted">No matching events found.</p>
        ) : (
          <div className="card-row">
            {filtered.map((e) => (
              <EventCard
                key={e.id}
                event={e}
                onClick={() => navigate(`/event/${e.id}`)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
