import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";
import EventCard from "../components/Cards/EventCard.jsx";

export default function EventList() {
  const { category } = useParams();
  const [events, setEvents] = useState([]);
  const [city, setCity] = useState("");
  const [date, setDate] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/events/category/${category}`).then((res) => setEvents(res.data));
  }, [category]);

  const filtered = events.filter((e) => {
    const byCity = city
      ? e.location && e.location.toLowerCase().includes(city.toLowerCase())
      : true;
    const byDate = date
      ? e.eventDateTime && e.eventDateTime.startsWith(date)
      : true;
    return byCity && byDate;
  });

  const title =
    category.charAt(0).toUpperCase() + category.slice(1).toLowerCase();

  return (
    <div className="page-container">
      <h2 className="section-title">{title} Events</h2>

      <div className="filters-row">
        <input
          type="text"
          placeholder="Filter by city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <p className="muted" style={{ marginTop: "1rem" }}>
          No events found for this category / filters.
        </p>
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
    </div>
  );
}
