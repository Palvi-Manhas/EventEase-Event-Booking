
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../api/axios";

import {
  CalendarDays,
  MapPin,
  Ticket,
  Users,
  ArrowLeft,
  Minus,
  Plus,
  ShieldCheck,
  Clock,
} from "lucide-react";

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch event from MongoDB
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true);
        setError("");
        setEvent(null);

        const response = await API.get(`/events/${id}`);

        console.log("Event API response:", response.data);

        // Support different backend response formats
        const fetchedEvent =
          response.data?.event ||
          response.data?.data?.event ||
          response.data?.data ||
          response.data;

        if (!fetchedEvent || !fetchedEvent._id) {
          throw new Error("Event details were not found in the API response.");
        }

        setEvent(fetchedEvent);
      } catch (err) {
        console.error("Error fetching event:", err);

        setError(
          err.response?.data?.message ||
            err.message ||
            "Unable to load event details."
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

  // Format date
  const formattedDate = event?.date
    ? new Date(event.date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Date not available";

  // Loading screen
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />

        <div className="flex items-center justify-center py-32">
          <p className="text-lg font-semibold text-purple-700">
            Loading event details...
          </p>
        </div>
      </div>
    );
  }

  // Event not found
  if (error || !event) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />

        <div className="px-5 py-24 text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-900">
            Event Not Found
          </h2>

          <p className="mb-6 text-gray-500">
            {error ||
              "Sorry, this event does not exist or may have been removed."}
          </p>

          <Link
            to="/events"
            className="inline-flex items-center justify-center rounded-xl bg-purple-700 px-6 py-3 font-semibold text-white transition hover:bg-purple-800"
          >
            Browse Events
          </Link>
        </div>
      </div>
    );
  }

  const price = Number(event.price) || 0;
  const availableTickets = Number(event.availableTickets) || 0;
  const totalPrice = price * quantity;

  // Book tickets
  const handleBooking = () => {
    if (availableTickets < quantity) {
      alert("Not enough tickets are available.");
      return;
    }

    navigate(`/booking/${event._id}?quantity=${quantity}`);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Back Button */}
      <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 lg:px-12">
        <Link
          to="/events"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-purple-700"
        >
          <ArrowLeft size={18} />
          Back to Events
        </Link>
      </div>

      {/* Event Image */}
      <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-12">
        <div className="relative h-[280px] overflow-hidden rounded-3xl bg-purple-100 sm:h-[420px]">
          {event.image ? (
            <img
              src={event.image}
              alt={event.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xl font-semibold text-purple-700">
              Event Image
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

          <span className="absolute bottom-6 left-6 rounded-full bg-white px-4 py-2 text-sm font-bold text-purple-700 shadow">
            {event.category}
          </span>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

          {/* Left Side */}
          <div className="lg:col-span-2">
            <h1 className="mb-6 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
              {event.title}
            </h1>

            <p className="mb-8 text-base leading-8 text-gray-600 sm:text-lg">
              {event.description}
            </p>

            {/* Date and Location */}
            <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <CalendarDays
                  className="mb-4 text-purple-700"
                  size={27}
                />

                <h3 className="mb-2 font-bold text-gray-900">
                  Event Date
                </h3>

                <p className="text-sm text-gray-500">
                  {formattedDate}
                </p>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <MapPin
                  className="mb-4 text-purple-700"
                  size={27}
                />

                <h3 className="mb-2 font-bold text-gray-900">
                  Event Location
                </h3>

                <p className="text-sm text-gray-500">
                  {event.location}
                </p>
              </div>
            </div>

            {/* About Event */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="mb-4 text-2xl font-bold text-gray-900">
                About This Event
              </h2>

              <p className="leading-8 text-gray-600">
                {event.description}
              </p>
            </div>
          </div>

          {/* Right Side - Booking Card */}
          <div>
            <div className="sticky top-24 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <p className="mb-2 text-sm font-medium text-gray-500">
                Ticket Price
              </p>

              <h2 className="mb-6 text-3xl font-extrabold text-purple-700">
                ₹{price.toLocaleString("en-IN")}
                <span className="text-sm font-medium text-gray-400">
                  {" "}/ person
                </span>
              </h2>

              {/* Available Tickets */}
              <p className="mb-5 text-sm text-gray-500">
                Available tickets:{" "}
                <span className="font-bold text-gray-800">
                  {availableTickets}
                </span>
              </p>

              {/* Quantity Selector */}
              <div className="mb-6 border-t border-gray-100 pt-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-semibold text-gray-800">
                    Tickets
                  </span>

                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((q) => Math.max(1, q - 1))
                      }
                      disabled={quantity === 1}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 transition hover:bg-purple-50 disabled:opacity-40"
                    >
                      <Minus size={16} />
                    </button>

                    <span className="w-5 text-center font-bold text-gray-900">
                      {quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((q) =>
                          Math.min(10, availableTickets, q + 1)
                        )
                      }
                      disabled={
                        quantity >= 10 ||
                        quantity >= availableTickets
                      }
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 transition hover:bg-purple-50 disabled:opacity-40"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-gray-400">
                  You can select up to 10 tickets.
                </p>
              </div>

              {/* Total Amount */}
              <div className="mb-6 border-t border-gray-100 pt-5">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-500">
                    Total Amount
                  </span>

                  <span className="text-2xl font-extrabold text-gray-900">
                    ₹{totalPrice.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              {/* Book Now */}
              <button
                type="button"
                onClick={handleBooking}
                disabled={availableTickets === 0}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-700 py-4 font-bold text-white shadow-md transition hover:bg-purple-800 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Ticket size={19} />
                {availableTickets === 0 ? "Sold Out" : "Book Now"}
              </button>

              {/* Benefits */}
              <div className="mt-5 space-y-3 text-sm text-gray-500">
                <p className="flex items-center gap-2">
                  <ShieldCheck size={17} className="text-green-600" />
                  Secure booking experience
                </p>

                <p className="flex items-center gap-2">
                  <Users size={17} className="text-purple-700" />
                  Great experiences await
                </p>

                <p className="flex items-center gap-2">
                  <Clock size={17} className="text-purple-700" />
                  Book your tickets anytime
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EventDetails;
