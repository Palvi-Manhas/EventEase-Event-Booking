
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  LayoutDashboard,
  CalendarDays,
  Ticket,
  Search,
  RefreshCw,
  ArrowLeft,
  Users,
  IndianRupee,
} from "lucide-react";

import API from "../api/axios";

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // FETCH ALL BOOKINGS
  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/bookings");

      setBookings(response.data.bookings || []);
    } catch (err) {
      console.error("Booking fetch error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load bookings."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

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

  // SEARCH AND FILTER
  const filteredBookings = bookings.filter((booking) => {
    const customerName = booking.user?.name || "";
    const customerEmail = booking.user?.email || "";
    const eventName = booking.event?.title || "";

    const searchText = search.toLowerCase();

    const matchesSearch =
      customerName.toLowerCase().includes(searchText) ||
      customerEmail.toLowerCase().includes(searchText) ||
      eventName.toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "All" ||
      booking.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const confirmedBookings = bookings.filter(
    (booking) => booking.status === "Confirmed"
  ).length;

  const cancelledBookings = bookings.filter(
    (booking) => booking.status === "Cancelled"
  ).length;

  const totalRevenue = bookings.reduce((total, booking) => {
    if (booking.status !== "Confirmed") return total;

    return total + Number(booking.totalPrice || 0);
  }, 0);

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="flex min-h-screen">

        {/* SIDEBAR */}
        <aside className="hidden w-64 bg-gray-900 p-6 text-white md:block">

          <h1 className="mb-10 text-2xl font-bold">
            Event<span className="text-pink-400">Ease</span>
          </h1>

          <nav className="space-y-3">

            <Link
              to="/admin/dashboard"
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-300 transition hover:bg-gray-800 hover:text-white"
            >
              <LayoutDashboard size={20} />
              Dashboard
            </Link>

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
              <Users size={20} />
              Add Event
            </Link>

            <Link
              to="/admin/bookings"
              className="flex items-center gap-3 rounded-lg bg-pink-600 px-4 py-3 font-medium"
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
              <Link
                to="/admin/dashboard"
                className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-pink-600"
              >
                <ArrowLeft size={16} />
                Back to Dashboard
              </Link>

              <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
                Manage Bookings
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                View and monitor all customer bookings.
              </p>
            </div>

            <button
              type="button"
              onClick={fetchBookings}
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-3 font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-60"
            >
              <RefreshCw
                size={18}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

          </div>

          {/* STATISTICS */}
          <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-gray-500">
                Total Bookings
              </p>

              <h2 className="mt-3 text-2xl font-bold text-gray-800">
                {bookings.length}
              </h2>

              <Ticket className="mt-3 text-blue-600" />
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-gray-500">
                Confirmed Bookings
              </p>

              <h2 className="mt-3 text-2xl font-bold text-green-600">
                {confirmedBookings}
              </h2>

              <Users className="mt-3 text-green-600" />
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-gray-500">
                Cancelled Bookings
              </p>

              <h2 className="mt-3 text-2xl font-bold text-red-600">
                {cancelledBookings}
              </h2>

              <Ticket className="mt-3 text-red-600" />
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-gray-500">
                Total Revenue
              </p>

              <h2 className="mt-3 text-2xl font-bold text-purple-600">
                ₹{totalRevenue.toLocaleString("en-IN")}
              </h2>

              <IndianRupee className="mt-3 text-purple-600" />
            </div>

          </div>

          {/* SEARCH AND FILTER */}
          <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm">

            <div className="flex flex-col gap-4 md:flex-row">

              <div className="relative flex-1">

                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search customer, email or event..."
                  className="w-full rounded-xl border border-gray-200 py-3 pl-12 pr-4 outline-none transition focus:border-pink-500"
                />

              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-pink-500"
              >
                <option value="All">All Bookings</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Cancelled">Cancelled</option>
              </select>

            </div>

          </div>

          {/* ERROR */}
          {error && (
            <div className="mb-6 rounded-xl bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* BOOKINGS TABLE */}
          <div className="overflow-hidden rounded-2xl bg-white shadow-sm">

            <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center">

              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  All Customer Bookings
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Bookings retrieved from MongoDB.
                </p>
              </div>

              <span className="w-fit rounded-full bg-pink-100 px-4 py-2 text-sm font-semibold text-pink-700">
                {filteredBookings.length} Bookings
              </span>

            </div>

            {loading ? (
              <div className="p-10 text-center text-gray-500">
                Loading bookings...
              </div>
            ) : filteredBookings.length === 0 ? (
              <div className="p-10 text-center text-gray-500">
                No matching bookings found.
              </div>
            ) : (
              <div className="overflow-x-auto">

                <table className="w-full min-w-[850px] text-left">

                  <thead className="bg-gray-50 text-sm text-gray-500">
                    <tr>
                      <th className="px-6 py-4">Customer</th>
                      <th className="px-6 py-4">Event</th>
                      <th className="px-6 py-4">Booking Date</th>
                      <th className="px-6 py-4">Tickets</th>
                      <th className="px-6 py-4">Amount</th>
                      <th className="px-6 py-4">Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">

                    {filteredBookings.map((booking) => (
                      <tr
                        key={booking._id}
                        className="transition hover:bg-gray-50"
                      >

                        <td className="px-6 py-4">
                          <p className="font-semibold text-gray-800">
                            {booking.user?.name || "Customer"}
                          </p>

                          <p className="text-xs text-gray-500">
                            {booking.user?.email || "No email"}
                          </p>
                        </td>

                        <td className="px-6 py-4">
                          <p className="font-medium text-gray-700">
                            {booking.event?.title || "Event unavailable"}
                          </p>

                          <p className="text-xs text-gray-500">
                            {booking.event?.location || ""}
                          </p>
                        </td>

                        <td className="px-6 py-4 text-sm text-gray-600">
                          {formatDate(booking.createdAt)}
                        </td>

                        <td className="px-6 py-4 text-sm text-gray-700">
                          {booking.quantity}
                        </td>

                        <td className="px-6 py-4 font-semibold text-gray-700">
                          ₹{Number(
                            booking.totalPrice || 0
                          ).toLocaleString("en-IN")}
                        </td>

                        <td className="px-6 py-4">

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              booking.status === "Confirmed"
                                ? "bg-green-50 text-green-700"
                                : "bg-red-50 text-red-700"
                            }`}
                          >
                            {booking.status}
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

export default AdminBookings;
