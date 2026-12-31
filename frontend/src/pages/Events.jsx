
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";
import { CalendarDays, MapPin, Ticket } from "lucide-react";

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await API.get("/events");
        setEvents(response.data.events);
      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to load events. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-600">Loading events...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 sm:px-8 lg:px-16 py-12">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">
          <p className="text-indigo-600 font-semibold uppercase tracking-widest text-sm">
            Discover experiences
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3">
            Explore Events
          </h1>

          <p className="text-gray-500 mt-3">
            Find your next unforgettable experience.
          </p>
        </div>

        {events.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl">
            <h2 className="text-xl font-semibold text-slate-800">
              No events available
            </h2>
            <p className="text-gray-500 mt-2">
              Please check again later.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {events.map((event) => (
              <div
                key={event._id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition"
              >
                <img
                  src={
                    event.image ||
                    "https://placehold.co/600x400?text=Event"
                  }
                  alt={event.title}
                  className="w-full h-56 object-cover"
                />

                <div className="p-5">

                  <span className="text-xs font-semibold bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">
                    {event.category}
                  </span>

                  <h2 className="text-xl font-bold text-slate-800 mt-4">
                    {event.title}
                  </h2>

                  <div className="space-y-2 mt-4 text-sm text-gray-500">

                    <p className="flex items-center gap-2">
                      <CalendarDays size={17} />
                      {new Date(event.date).toLocaleDateString("en-IN")}
                    </p>

                    <p className="flex items-center gap-2">
                      <MapPin size={17} />
                      {event.location}
                    </p>

                    <p className="flex items-center gap-2">
                      <Ticket size={17} />
                      {event.availableTickets} tickets available
                    </p>

                  </div>

                  <div className="flex items-center justify-between mt-6">

                    <p className="text-xl font-bold text-indigo-600">
                      ₹{event.price}
                    </p>

                    <Link
                      to={`/events/${event._id}`}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg text-sm font-semibold transition"
                    >
                      View Details
                    </Link>

                  </div>

                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
};

export default Events;
