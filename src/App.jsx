import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import Layout from "./components/Layout/Layout.jsx";

import Home from "./pages/Home.jsx";
import EventList from "./pages/EventList.jsx";
import EventDetails from "./pages/EventDetails.jsx";
import Profile from "./pages/Profile.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import NotFound from "./pages/NotFound.jsx";
import MyBookings from "./pages/MyBookings.jsx";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        {/* Toast system for full app */}
        <ToastContainer position="top-center" autoClose={2000} theme="light" />

        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/events/:category" element={<EventList />} />
            <Route path="/event/:id" element={<EventDetails />} />

            <Route path="/my-bookings" element={<MyBookings />} />

            <Route path="/profile" element={<Profile />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AuthProvider>
  );
}
