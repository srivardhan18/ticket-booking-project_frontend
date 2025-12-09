import React, { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import api from "../api";
import { formatDateTime } from "../utils/formatDate.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // seat counter
  const [seats, setSeats] = useState(1);

  useEffect(() => {
    api.get(`/events/${id}`).then((res) => setEvent(res.data));
  }, [id]);

  if (!event) return <div className="page-container">Loading…</div>;

  const seatsLeft = event.totalSeats - event.bookedSeats;

  const increaseSeats = () => {
    if (seats < seatsLeft) setSeats(seats + 1);
  };

  const decreaseSeats = () => {
    if (seats > 1) setSeats(seats - 1);
  };

  const handleBookNow = async () => {
    if (!user) {
      navigate("/login", { state: { from: location } });
      return;
    }

    try {
      const res = await api.post("/bookings", {
        userId: user.id,
        eventId: event.id,
        seats: seats,
      });

      alert("Booking Successful!");

      navigate("/my-bookings");
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Booking failed. Please try again later."
      );
    }
  };

  return (
    <div className="page-container">
      <div className="event-detail">
        <div className="event-detail-banner">
          <img
            src={
              event.imageUrl ||
              "https://images.pexels.com/photos/799091/pexels-photo-799091.jpeg"
            }
            alt={event.title}
          />
        </div>

        <div className="event-detail-info">
          <h1>{event.title}</h1>

          {event.category && (
            <p className="event-detail-category">
              {event.category.toUpperCase()}
            </p>
          )}

          {event.description && (
            <p className="event-detail-description">{event.description}</p>
          )}

          <p>
            <strong>Venue:</strong> {event.location}
          </p>
          <p>
            <strong>Date & Time:</strong> {formatDateTime(event.eventDateTime)}
          </p>
          <p>
            <strong>Available Seats:</strong> {seatsLeft}
          </p>

          {/* Seat Counter */}
          <div className="seat-counter">
            <button className="counter-btn" onClick={decreaseSeats}>
              -
            </button>
            <span className="seat-count">{seats}</span>
            <button className="counter-btn" onClick={increaseSeats}>
              +
            </button>
          </div>

          <button
            className="primary-btn"
            onClick={handleBookNow}
            disabled={seatsLeft === 0}
          >
            {seatsLeft === 0 ? "Sold Out" : "Book Now"}
          </button>
        </div>
      </div>

      <div className="map-wrapper">
        <h3>Location</h3>
        <iframe
          title="map"
          width="100%"
          height="320"
          loading="lazy"
          style={{ border: 0, borderRadius: "16px" }}
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${encodeURIComponent(
            event.location || ""
          )}&output=embed`}
        />
      </div>
    </div>
  );
}
