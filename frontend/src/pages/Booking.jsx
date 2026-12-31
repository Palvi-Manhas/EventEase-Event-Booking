
import React, { useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";

import Navbar from "../components/Navbar";
import API from "../api/axios";

import {
  CalendarDays,
  MapPin,
  Ticket,
  CheckCircle,
  ArrowLeft,
} from "lucide-react";

const Booking = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const quantity = Math.max(
    1,
    Number(searchParams.get("quantity")) || 1
  );

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch selected event from MongoDB
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get(`/events/${id}`);

        const fetchedEvent =
          response.data?.event ||
          response.data?.data?.event ||
          response.data?.data ||
          response.data;

        if (!fetchedEvent?._id) {
          throw new Error("Event not found.");
        }

        setEvent(fetchedEvent);
      } catch (err) {
        console.error("Fetch event error:", err);

        setError(
          err.response?.data?.message ||
          err.message ||
          "Unable to load event."
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchEvent();
    } else {
      setError("Invalid event ID.");
      setLoading(false);
    }
  }, [id]);

  // Confirm booking using backend API
  const handleBooking = async () => {
    if (!event) return;

    if (!localStorage.getItem("token")) {
      alert("Please login before booking.");
      navigate("/login");
      return;
    }

    if (quantity > Number(event.availableTickets)) {
      setError("Not enough tickets are available.");
      return;
    }

    try {
      setBookingLoading(true);
      setError("");

      const response = await API.post("/bookings", {
        eventId: event._id,
        quantity: quantity,
      });

      console.log("Booking response:", response.data);

      alert("Your booking has been confirmed!");

      navigate("/my-bookings");
    } catch (err) {
      console.error("Booking error:", err);

      setError(
        err.response?.data?.message ||
        "Booking failed. Please try again."
      );
    } finally {
      setBookingLoading(false);
    }
  };

  // Loading screen
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />

        <div className="flex justify-center py-32">
          <p className="text-lg font-semibold text-purple-700">
            Loading booking details...
          </p>
        </div>
      </div>
    );
  }

  // Event not found
  if (error && !event) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />

        <div className="mx-auto max-w-xl px-5 py-24 text-center">
          <h2 className="text-2xl font-bold text-slate-900">
            Event not found
          </h2>

          <p className="mt-3 text-gray-500">{error}</p>

          <Link
            to="/events"
            className="mt-5 inline-block font-semibold text-purple-700"
          >
            Browse Events
          </Link>
        </div>
      </div>
    );
  }

  const totalPrice = Number(event.price) * quantity;

  const formattedDate = event.date
    ? new Date(event.date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Date not available";

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">

        {/* Back Button */}
        <Link
          to={`/events/${event._id}`}
          className="mb-7 inline-flex items-center gap-2 text-slate-500 transition hover:text-purple-700"
        >
          <ArrowLeft size={18} />
          Back to event
        </Link>

        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Complete Your Booking
        </h1>

        <p className="mb-8 mt-2 text-slate-500">
          Review your event details before confirming.
        </p>

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-5">

          {/* Event Details */}
          <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm lg:col-span-3">
            <img
              src={
                event.image ||
                "https://placehold.co/800x400?text=Event"
              }
              alt={event.title}
              className="h-64 w-full object-cover"
            />

            <div className="p-6">
              <span className="rounded-full bg-purple-50 px-3 py-2 text-xs font-bold text-purple-700">
                {event.category}
              </span>

              <h2 className="mt-5 text-2xl font-bold text-slate-900">
                {event.title}
              </h2>

              <div className="mt-5 flex items-center gap-3 text-slate-500">
                <CalendarDays size={19} className="text-purple-700" />
                {formattedDate}
              </div>

              <div className="mt-3 flex items-center gap-3 text-slate-500">
                <MapPin size={19} className="text-purple-700" />
                {event.location}
              </div>

              <div className="mt-3 flex items-center gap-3 text-slate-500">
                <Ticket size={19} className="text-purple-700" />
                {quantity} Ticket(s)
              </div>
            </div>
          </div>

          {/* Booking Summary */}
          <div className="h-fit rounded-2xl border border-slate-100 bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="mb-6 text-xl font-bold text-slate-900">
              Booking Summary
            </h2>

            <div className="mb-4 flex justify-between text-slate-500">
              <span>Ticket Price</span>
              <span>₹{Number(event.price).toLocaleString("en-IN")}</span>
            </div>

            <div className="mb-4 flex justify-between text-slate-500">
              <span>Quantity</span>
              <span>{quantity}</span>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5">
              <span className="font-bold text-slate-900">
                Total Amount
              </span>

              <span className="text-2xl font-extrabold text-purple-700">
                ₹{totalPrice.toLocaleString("en-IN")}
              </span>
            </div>

            <button
              type="button"
              onClick={handleBooking}
              disabled={
                bookingLoading ||
                Number(event.availableTickets) < quantity ||
                quantity > 10
              }
              className="mt-7 w-full rounded-xl bg-purple-700 py-4 font-bold text-white transition hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {bookingLoading
                ? "Processing..."
                : Number(event.availableTickets) < quantity
                ? "Tickets Not Available"
                : "Confirm Booking"}
            </button>

            <p className="mt-4 text-center text-xs text-slate-400">
              <CheckCircle
                size={14}
                className="mr-1 inline text-green-600"
              />
              Demo booking — payment is not connected yet.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
