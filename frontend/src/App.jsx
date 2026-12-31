
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { EventProvider } from "./context/EventContext";

import Home from "./pages/Home";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import Booking from "./pages/Booking";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminBookings from "./pages/AdminBookings";
import AddEvent from "./pages/AddEvent";
import EditEvent from "./pages/EditEvent";
import MyBookings from "./pages/MyBookings";

import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

function App() {
  return (
    <EventProvider>
      <BrowserRouter>
        <Routes>

          {/* PUBLIC PAGES */}
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetails />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin-login" element={<AdminLogin />} />

          {/* USER PROTECTED PAGES */}
          <Route element={<ProtectedRoute />}>
            <Route path="/booking/:id" element={<Booking />} />
            <Route path="/my-bookings" element={<MyBookings />} />
          </Route>

          {/* ADMIN PROTECTED PAGES */}
          <Route element={<AdminRoute />}>
            <Route
              path="/admin/dashboard"
              element={<AdminDashboard />}
            />

            <Route
              path="/admin/bookings"
              element={<AdminBookings />}
            />

            <Route
              path="/admin/events/add"
              element={<AddEvent />}
            />

            <Route
              path="/admin/events/edit/:id"
              element={<EditEvent />}
            />
          </Route>

        </Routes>
      </BrowserRouter>
    </EventProvider>
  );
}

export default App;
