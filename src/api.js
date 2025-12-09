import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
});

// GET USER BOOKINGS
export const getBookingsByUser = (userId) =>
  api.get(`/bookings/user/${userId}`);

export default api;
