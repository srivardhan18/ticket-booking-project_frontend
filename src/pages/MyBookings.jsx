import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { getBookingsByUser } from "../api";

export default function MyBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (!user) return;

    getBookingsByUser(user.id).then((res) => {
      setBookings(res.data);
    });
  }, [user]);

  if (!user) {
    return (
      <div className="page-container">
        <h2>Please login to view your bookings.</h2>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h1>My Bookings</h1>

      {bookings.length === 0 ? (
        <p>You have not booked any tickets yet.</p>
      ) : (
        <div className="booking-list">
          {bookings.map((b) => (
            <div className="booking-card" key={b.id}>
              <h3>{b.event.title}</h3>
              <p>
                <strong>Seats:</strong> {b.seats}
              </p>
              <p>
                <strong>Date:</strong> {new Date(b.bookedAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
