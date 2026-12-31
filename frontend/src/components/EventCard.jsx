
import React from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

const EventCard = ({ event }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

      {/* Event Image */}
      <div className="relative h-56 sm:h-60 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        <span className="absolute top-4 left-4 bg-white text-purple-700 px-3 py-2 rounded-full text-xs font-bold shadow-sm">
          {event.category}
        </span>
      </div>

      {/* Event Details */}
      <div className="p-5 sm:p-6">

        <h3 className="text-xl font-bold text-gray-900 mb-4 leading-snug">
          {event.title}
        </h3>

        <div className="flex items-center gap-3 text-gray-500 text-sm mb-3">
          <CalendarDays
            size={18}
            className="text-purple-700 shrink-0"
          />
          <span>{event.date}</span>
        </div>

        <div className="flex items-center gap-3 text-gray-500 text-sm mb-6">
          <MapPin
            size={18}
            className="text-purple-700 shrink-0"
          />
          <span>{event.location}</span>
        </div>

        <div className="border-t border-gray-100 pt-5 flex items-center justify-between gap-3">

          <div>
            <p className="text-xs text-gray-400 font-medium mb-1">
              Starting from
            </p>

            <p className="text-2xl font-extrabold text-purple-700">
              ₹{event.price}
            </p>
          </div>

          <Link
            to={`/events/${event.id}`}
            className="inline-flex items-center gap-2 bg-purple-700 text-white px-4 py-3 rounded-xl text-sm font-semibold hover:bg-purple-800 transition"
          >
            Explore
            <ArrowUpRight size={17} />
          </Link>

        </div>
      </div>
    </div>
  );
};

export default EventCard;
