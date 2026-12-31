
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  CalendarDays,
  Users,
  Ticket,
  IndianRupee,
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  Database,
  LayoutDashboard,
} from "lucide-react";

import API from "../api/axios";
import initialEvents from "../data/events";

const AdminDashboard = () => {
  const [events, setEvents] = useState([]);
  const [bookings, setBookings] = useState([]);

  const [loading, setLoading] = useState(true);
  const [bookingsLoading, setBookingsLoading] = useState(true);

  const [migrationLoading, setMigrationLoading] = useState(false);
  const [migrationMessage, setMigrationMessage] = useState("");

  const [error, setError] = useState("");
  const [bookingError, setBookingError] = useState("");

  // FETCH EVENTS FROM MONGODB
  const fetchEvents = async () => {
    try {
      setError("");

      const response = await API.get("/events");

      setEvents(response.data.events || []);
    } catch (err) {
      console.error("Error fetching events:", err);

      setError(
        err.response?.data?.message || "Unable to load events."
      );
    } finally {
      setLoading(false);
    }
  };

  // FETCH BOOKINGS FROM MONGODB
  const fetchBookings = async () => {
    try {
      setBookingError("");

      const response = await API.get("/bookings");

      setBookings(response.data.bookings || []);
    } catch (err) {
      console.error("Error fetching bookings:", err);

      setBookingError(
        err.response?.data?.message ||
          "Unable to load bookings."
      );

      setBookings([]);
    } finally {
      setBookingsLoading(false);
    }
  };

  // REFRESH DASHBOARD
  const fetchDashboardData = async () => {
    await Promise.all([
      fetchEvents(),
      fetchBookings(),
    ]);
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // RESTORE OLD EVENTS INTO MONGODB
  const migrateOldEvents = async () => {
    try {
      setMigrationLoading(true);
      setMigrationMessage("");

      let savedEvents = [];

      try {
        savedEvents = JSON.parse(
          localStorage.getItem("eventease_events") || "[]"
        );

        if (!Array.isArray(savedEvents)) {
          savedEvents = [];
        }
      } catch {
        savedEvents = [];
      }

      const allOldEvents = [...initialEvents, ...savedEvents];

      const response = await API.get("/events");
      const existingEvents = response.data.events || [];

      const getEventKey = (event) => {
        const title = event.title?.trim().toLowerCase() || "";
        const location = event.location?.trim().toLowerCase() || "";
        const date = new Date(event.date).toISOString().slice(0, 10);

        return `${title}-${date}-${location}`;
      };

      const existingKeys = new Set();

      existingEvents.forEach((event) => {
        try {
          existingKeys.add(getEventKey(event));
        } catch {
          // Ignore invalid dates.
        }
      });

      let added = 0;
      let skipped = 0;
      let failed = 0;

      const allowedCategories = [
        "Music",
        "Business",
        "Art & Culture",
        "Sports",
        "Other",
      ];

      for (const event of allOldEvents) {
        try {
          const parsedDate = new Date(event.date);
          const price = Number(event.price);

          if (
            !event.title?.trim() ||
            !event.date ||
            Number.isNaN(parsedDate.getTime()) ||
            !event.location?.trim() ||
            !event.description?.trim() ||
            !Number.isFinite(price) ||
            price < 0
          ) {
            failed++;
            continue;
          }

          const category = allowedCategories.includes(event.category)
            ? event.category
            : "Other";

          const eventKey = getEventKey({
            ...event,
            date: parsedDate,
          });

          if (existingKeys.has(eventKey)) {
            skipped++;
            continue;
          }

          await API.post("/events", {
            title: event.title.trim(),
            category,
            date: parsedDate.toISOString(),
            location: event.location.trim(),
            price,
            image: event.image || "",
            description: event.description.trim(),
            availableTickets: Number(
              event.availableTickets ?? 100
            ),
          });

          existingKeys.add(eventKey);
          added++;
        } catch (err) {
          console.error(
            `Failed to restore event: ${event.title}`,
            err
          );

          failed++;
        }
      }

      await fetchEvents();

      setMigrationMessage(
        `Restoration complete! Added: ${added}, Already existed: ${skipped}, Failed: ${failed}.`
      );
    } catch (err) {
      console.error("Migration error:", err);

      setMigrationMessage(
        err.response?.data?.message ||
          "Restoration failed. Please check your admin login and backend."
      );
    } finally {
      setMigrationLoading(false);
    }
  };

  // DELETE EVENT
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/events/${id}`);

      setEvents((previousEvents) =>
        previousEvents.filter((event) => event._id !== id)
      );

      alert("Event deleted successfully!");
    } catch (err) {
      console.error("Delete error:", err);

      alert(
        err.response?.data?.message ||
          "Unable to delete event."
      );
    }
  };

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Invalid date";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // DASHBOARD STATISTICS
  const totalEvents = events.length;

  const totalBookings = bookings.length;

  const totalRevenue = bookings.reduce((total, booking) => {
    if (booking.status !== "Confirmed") {
      return total;
    }

    const amount = Number(booking.totalPrice || 0);

    return total + (Number.isFinite(amount) ? amount : 0);
  }, 0);

  const availableEvents = events.filter(
    (event) => Number(event.availableTickets ?? 0) > 0
  ).length;

  const stats = [
    {
      title: "Total Events",
      value: totalEvents,
      icon: CalendarDays,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Total Bookings",
      value: totalBookings,
      icon: Ticket,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString("en-IN")}`,
      icon: IndianRupee,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Available Events",
      value: availableEvents,
      icon: Users,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="flex min-h-screen">

        {/* SIDEBAR */}
        <aside className="hidden w-64 bg-gray-900 p-6 text-white md:block">

          <h1 className="mb-10 text-2xl font-bold">
            Event<span className="text-pink-400">Ease</span>
          </h1>

          <nav className="space-y-3">

            <div className="flex items-center gap-3 rounded-lg bg-pink-600 px-4 py-3 font-medium">
              <LayoutDashboard size={20} />
              Dashboard
            </div>

            <Link
              to="/events"
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-300 transition hover:bg-gray-800 hover:text-white"
            >
              <CalendarDays size={20} />
              View Events
            </Link>

            <Link
              to="/admin/events/add"
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-300 transition hover:bg-gray-800 hover:text-white"
            >
              <Plus size={20} />
              Add Event
            </Link>

            {/* ALL BOOKINGS LINK */}
            <Link
              to="/admin/bookings"
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-300 transition hover:bg-gray-800 hover:text-white"
            >
              <Ticket size={20} />
              All Bookings
            </Link>

          </nav>
        </aside>

        {/* MAIN CONTENT */}
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-10">

          {/* HEADER */}
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

            <div>
              <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
                Admin Dashboard
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Manage your events and monitor your website.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">

              <button
                type="button"
                onClick={fetchDashboardData}
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
              >
                <RefreshCw size={18} />
                Refresh
              </button>

              <Link
                to="/admin/events/add"
                className="flex items-center justify-center gap-2 rounded-xl bg-pink-600 px-5 py-3 font-semibold text-white transition hover:bg-pink-700"
              >
                <Plus size={18} />
                Add New Event
              </Link>

            </div>
          </div>

          {/* MIGRATION MESSAGE */}
          {migrationMessage && (
            <div className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm font-medium text-blue-700">
              {migrationMessage}
            </div>
          )}

          {/* RESTORE OLD EVENTS */}
          <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

              <div>
                <h2 className="flex items-center gap-2 text-lg font-bold text-gray-800">
                  <Database size={20} className="text-pink-600" />
                  Restore Previous Events
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Transfer your previously created events into MongoDB.
                </p>
              </div>

              <button
                type="button"
                onClick={migrateOldEvents}
                disabled={migrationLoading}
                className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <RefreshCw
                  size={18}
                  className={migrationLoading ? "animate-spin" : ""}
                />

                {migrationLoading
                  ? "Restoring Events..."
                  : "Restore Old Events"}
              </button>

            </div>
          </div>

          {/* ERROR */}
          {error && (
            <div className="mb-6 rounded-xl bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* STATISTICS */}
          <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">

                    <div>
                      <p className="text-sm font-medium text-gray-500">
                        {stat.title}
                      </p>

                      <h2 className="mt-3 text-2xl font-bold text-gray-800">
                        {stat.value}
                      </h2>
                    </div>

                    <div className={`rounded-xl p-4 ${stat.color}`}>
                      <Icon size={24} />
                    </div>

                  </div>
                </div>
              );
            })}

          </div>

          {/* MANAGE EVENTS */}
          <div className="overflow-hidden rounded-2xl bg-white shadow-sm">

            <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center">

              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  Manage Events
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Events stored in your MongoDB database.
                </p>
              </div>

              <span className="w-fit rounded-full bg-pink-100 px-4 py-2 text-sm font-semibold text-pink-700">
                {events.length} Events
              </span>

            </div>

            {loading ? (
              <div className="p-10 text-center text-gray-500">
                Loading events...
              </div>
            ) : events.length === 0 ? (
              <div className="p-10 text-center">

                <CalendarDays
                  size={45}
                  className="mx-auto mb-4 text-gray-300"
                />

                <h3 className="text-lg font-semibold text-gray-700">
                  No events found
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Add a new event or restore your previous events.
                </p>

                <Link
                  to="/admin/events/add"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-pink-600 px-5 py-3 font-semibold text-white hover:bg-pink-700"
                >
                  <Plus size={18} />
                  Add Event
                </Link>

              </div>
            ) : (
              <div className="overflow-x-auto">

                <table className="w-full min-w-[750px] text-left">

                  <thead className="bg-gray-50 text-sm text-gray-500">
                    <tr>
                      <th className="px-6 py-4">Event</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4">Price</th>
                      <th className="px-6 py-4">Tickets</th>
                      <th className="px-6 py-4">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">

                    {events.map((event) => (
                      <tr
                        key={event._id}
                        className="transition hover:bg-gray-50"
                      >

                        <td className="px-6 py-4">

                          <div className="flex items-center gap-3">

                            <img
                              src={
                                event.image ||
                                "https://placehold.co/100x100?text=Event"
                              }
                              alt={event.title}
                              className="h-12 w-12 rounded-lg object-cover"
                            />

                            <div>
                              <p className="font-semibold text-gray-800">
                                {event.title}
                              </p>

                              <p className="text-xs text-gray-500">
                                {event.location}
                              </p>
                            </div>

                          </div>

                        </td>

                        <td className="px-6 py-4">
                          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                            {event.category}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-sm text-gray-600">
                          {formatDate(event.date)}
                        </td>

                        <td className="px-6 py-4 font-semibold text-gray-700">
                          ₹{Number(event.price || 0).toLocaleString("en-IN")}
                        </td>

                        <td className="px-6 py-4 text-sm text-gray-600">
                          {event.availableTickets ?? 0}
                        </td>

                        <td className="px-6 py-4">

                          <div className="flex items-center gap-3">

                            <Link
                              to={`/admin/events/edit/${event._id}`}
                              title="Edit Event"
                              className="rounded-lg bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-100"
                            >
                              <Pencil size={17} />
                            </Link>

                            <button
                              type="button"
                              onClick={() => handleDelete(event._id)}
                              title="Delete Event"
                              className="rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                            >
                              <Trash2 size={17} />
                            </button>

                          </div>

                        </td>

                      </tr>
                    ))}

                  </tbody>

                </table>

              </div>
            )}

          </div>

          {/* RECENT BOOKINGS */}
          <div className="mt-10 overflow-hidden rounded-2xl bg-white shadow-sm">

            <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center">

              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  Recent Bookings
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Booking information fetched directly from MongoDB.
                </p>
              </div>

              <Link
                to="/admin/bookings"
                className="w-fit rounded-lg bg-pink-50 px-4 py-2 text-sm font-semibold text-pink-700 transition hover:bg-pink-100"
              >
                View All Bookings →
              </Link>

            </div>

            {bookingsLoading ? (
              <div className="p-8 text-center text-sm text-gray-500">
                Loading bookings...
              </div>
            ) : bookingError ? (
              <div className="p-8 text-center text-sm text-red-600">
                {bookingError}
              </div>
            ) : bookings.length === 0 ? (
              <div className="p-8 text-center text-sm text-gray-500">
                No bookings found.
              </div>
            ) : (
              <div className="overflow-x-auto">

                <table className="w-full min-w-[650px] text-left">

                  <thead className="bg-gray-50 text-sm text-gray-500">
                    <tr>
                      <th className="px-6 py-4">Customer</th>
                      <th className="px-6 py-4">Event</th>
                      <th className="px-6 py-4">Tickets</th>
                      <th className="px-6 py-4">Amount</th>
                      <th className="px-6 py-4">Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">

                    {bookings.slice(0, 5).map((booking) => (
                      <tr
                        key={booking._id}
                        className="transition hover:bg-gray-50"
                      >

                        <td className="px-6 py-4">

                          <p className="text-sm font-semibold text-gray-800">
                            {booking.user?.name || "Customer"}
                          </p>

                          <p className="text-xs text-gray-500">
                            {booking.user?.email || "No email"}
                          </p>

                        </td>

                        <td className="px-6 py-4 text-sm text-gray-700">
                          {booking.event?.title || "Event unavailable"}
                        </td>

                        <td className="px-6 py-4 text-sm text-gray-700">
                          {booking.quantity || 0}
                        </td>

                        <td className="px-6 py-4 text-sm font-semibold text-gray-700">
                          ₹{Number(
                            booking.totalPrice || 0
                          ).toLocaleString("en-IN")}
                        </td>

                        <td className="px-6 py-4">

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium ${
                              booking.status === "Confirmed"
                                ? "bg-green-50 text-green-700"
                                : "bg-red-50 text-red-700"
                            }`}
                          >
                            {booking.status || "Unknown"}
                          </span>

                        </td>

                      </tr>
                    ))}

                  </tbody>

                </table>

              </div>
            )}

          </div>

        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
