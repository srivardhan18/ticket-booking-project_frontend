import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api";
import { formatDateTime } from "../utils/formatDate.js";

export default function Profile() {
  const { user, logout } = useAuth();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (user) {
      api
        .get(`/bookings/user/${user.id}`)
        .then((res) => setBookings(res.data))
        .catch(() => setBookings([]));
    }
  }, [user]);

  if (!user) return <div className="page-container">Loading...</div>;

  const upcoming = bookings.filter(
    (b) => new Date(b.event.eventDateTime) > new Date()
  );

  const past = bookings.filter(
    (b) => new Date(b.event.eventDateTime) <= new Date()
  );

  return (
    <div className="page-container">
      <h1 className="page-title">My Profile</h1>

      <div className="profile-card">
        <h2>
          Hi, {user.name} 👋
        </h2>
        <p>Email: {user.email}</p>
        <p>Member since: 2024</p>

        <button className="secondary-btn" onClick={logout}>
          Logout
        </button>
      </div>

      <section className="section">
        <h2 className="section-title">My Bookings</h2>

        {/* UPCOMING BOOKINGS */}
        <h3>Upcoming Events</h3>
        {upcoming.length === 0 ? (
          <p className="muted">No upcoming events.</p>
        ) : (
          <div className="booking-list">
            {upcoming.map((b) => (
              <div key={b.id} className="booking-card">
                <img
                  src={
                    b.event.imageUrl ||
                    "https://images.pexels.com/photos/799091/pexels-photo-799091.jpeg"
                  }
                  alt={b.event.title}
                />
                <div>
                  <h4>{b.event.title}</h4>
                  <p>{b.event.location}</p>
                  <p>{formatDateTime(b.event.eventDateTime)}</p>
                  <p>Seats: {b.seats}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PAST BOOKINGS */}
        <h3 style={{ marginTop: "30px" }}>Past Events</h3>
        {past.length === 0 ? (
          <p className="muted">No past events.</p>
        ) : (
          <div className="booking-list">
            {past.map((b) => (
              <div key={b.id} className="booking-card">
                <img
                  src={
                    b.event.imageUrl ||
                    "https://images.pexels.com/photos/799091/pexels-photo-799091.jpeg"
                  }
                  alt={b.event.title}
                />
                <div>
                  <h4>{b.event.title}</h4>
                  <p>{b.event.location}</p>
                  <p>{formatDateTime(b.event.eventDateTime)}</p>
                  <p>Seats: {b.seats}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
