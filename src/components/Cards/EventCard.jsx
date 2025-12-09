import React from "react";
import { formatDateTime } from "../../utils/formatDate.js";

export default function EventCard({ event, onClick }) {
  return (
    <div className="event-card" onClick={onClick}>
      <img
        src={
          event.imageUrl ||
          "https://images.pexels.com/photos/799091/pexels-photo-799091.jpeg"
        }
        alt={event.title}
      />
      <div className="event-body">
        <h4>{event.title}</h4>
        <p className="event-meta">
          <span>{event.location}</span>
          {event.eventDateTime && (
            <span>• {formatDateTime(event.eventDateTime)}</span>
          )}
        </p>
        <p className="event-seats">
          {event.totalSeats - event.bookedSeats} seats left
        </p>
      </div>
    </div>
  );
}
