
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../api/axios";

import {
  CalendarDays,
  MapPin,
  Ticket,
  IndianRupee,
  ArrowLeft,
  ClipboardList,
  XCircle,
} from "lucide-react";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);
  const [error, setError] = useState("");

  // Fetch user's bookings from MongoDB
  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/bookings/my-bookings");

      const bookingData =
        response.data?.bookings ||
        response.data?.data?.bookings ||
        response.data?.data ||
        [];

      setBookings(Array.isArray(bookingData) ? bookingData : []);
    } catch (err) {
      console.error("Fetch bookings error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load your bookings. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // Cancel booking
  const cancelBooking = async (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    try {
      setCancellingId(id);
      setError("");

      await API.put(`/bookings/${id}/cancel`);

      alert("Your booking has been cancelled successfully!");

      // Refresh bookings after cancellation
      await fetchBookings();
    } catch (err) {
      console.error("Cancel booking error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to cancel booking. Please try again."
      );
    } finally {
      setCancellingId(null);
    }
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return "Date not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  // Get event details from populated event or booking fields
  const getEvent = (booking) => {
    return booking.event || {};
  };

  const getEventTitle = (booking) => {
    const event = getEvent(booking);

    return (
      event.title ||
      booking.eventTitle ||
      "Event"
    );
  };

  const getEventImage = (booking) => {
    const event = getEvent(booking);

    return (
      event.image ||
      booking.eventImage ||
      "https://placehold.co/800x400?text=Event"
    );
  };

  const getEventDate = (booking) => {
    const event = getEvent(booking);

    return formatDate(event.date || booking.date);
  };

  const getEventLocation = (booking) => {
    const event = getEvent(booking);

    return event.location || booking.location || "Location unavailable";
  };

  const getQuantity = (booking) => {
    return Number(booking.quantity) || 1;
  };

  const getTotalPrice = (booking) => {
    return Number(
      booking.totalPrice ??
      booking.totalAmount ??
      booking.amount ??
      0
    );
  };

  const getStatus = (booking) => {
    return booking.status || "Confirmed";
  };

  const getBookingDate = (booking) => {
    return formatDate(
      booking.createdAt ||
      booking.bookingDate
    );
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-9">
          <Link
            to="/events"
            className="mb-6 inline-flex items-center gap-2 text-slate-500 transition hover:text-purple-700"
          >
            <ArrowLeft size={18} />
            Back to Events
          </Link>

          <div className="mb-2 flex items-center gap-3 text-purple-700">
            <ClipboardList size={22} />

            <span className="text-sm font-semibold">
              Your Activity
            </span>
          </div>

          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            My Bookings
          </h1>

          <p className="mt-2 text-slate-500">
            View and manage your event bookings.
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Booking Count */}
        <div className="mb-7 flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div>
            <p className="text-sm text-slate-500">
              Total Bookings
            </p>

            <h2 className="mt-1 text-3xl font-extrabold text-purple-700">
              {bookings.length}
            </h2>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
            <Ticket size={24} />
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="rounded-2xl border border-slate-100 bg-white py-16 text-center">
            <p className="font-semibold text-purple-700">
              Loading your bookings...
            </p>
          </div>
        ) : bookings.length === 0 ? (

          /* Empty State */
          <div className="rounded-2xl border border-slate-100 bg-white px-5 py-16 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-50 text-purple-700">
              <Ticket size={30} />
            </div>

            <h2 className="text-xl font-bold text-slate-900">
              No bookings yet
            </h2>

            <p className="mb-6 mt-2 text-slate-500">
              You haven't booked any events. Discover something exciting!
            </p>

            <Link
              to="/events"
              className="inline-flex items-center gap-2 rounded-xl bg-purple-700 px-6 py-3 font-semibold text-white transition hover:bg-purple-800"
            >
              Explore Events
            </Link>
          </div>

        ) : (

          /* Booking List */
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

            {bookings.map((booking) => {
              const bookingId = booking._id || booking.id;
              const status = getStatus(booking);
              const isCancelled =
                status.toLowerCase() === "cancelled";

              return (
                <div
                  key={bookingId}
                  className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:shadow-md"
                >
                  <img
                    src={getEventImage(booking)}
                    alt={getEventTitle(booking)}
                    className="h-52 w-full object-cover"
                  />

                  <div className="p-5 sm:p-6">

                    {/* Event Title and Status */}
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="text-xl font-bold text-slate-900">
                        {getEventTitle(booking)}
                      </h2>

                      <span
                        className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold ${
                          isCancelled
                            ? "bg-red-50 text-red-700"
                            : "bg-green-50 text-green-700"
                        }`}
                      >
                        {status}
                      </span>
                    </div>

                    {/* Booking Details */}
                    <div className="mt-5 space-y-3 text-sm text-slate-500">

                      <div className="flex items-center gap-3">
                        <CalendarDays
                          size={18}
                          className="shrink-0 text-purple-700"
                        />
                        {getEventDate(booking)}
                      </div>

                      <div className="flex items-center gap-3">
                        <MapPin
                          size={18}
                          className="shrink-0 text-purple-700"
                        />
                        {getEventLocation(booking)}
                      </div>

                      <div className="flex items-center gap-3">
                        <Ticket
                          size={18}
                          className="shrink-0 text-purple-700"
                        />
                        {getQuantity(booking)} Ticket(s)
                      </div>

                      <div className="flex items-center gap-3">
                        <IndianRupee
                          size={18}
                          className="shrink-0 text-purple-700"
                        />
                        Total: ₹
                        {getTotalPrice(booking).toLocaleString("en-IN")}
                      </div>

                    </div>

                    {/* Booking Footer */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">

                      <p className="text-xs text-slate-400">
                        Booked on: {getBookingDate(booking)}
                      </p>

                      {!isCancelled && (
                        <button
                          type="button"
                          onClick={() => cancelBooking(bookingId)}
                          disabled={cancellingId === bookingId}
                          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <XCircle size={17} />

                          {cancellingId === bookingId
                            ? "Cancelling..."
                            : "Cancel"}
                        </button>
                      )}

                    </div>
                  </div>
                </div>
              );
            })}

          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
