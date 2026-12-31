
import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import EventCard from "../components/EventCard";
import { useEvents } from "../context/EventContext";

import {
  Music,
  BriefcaseBusiness,
  Palette,
  Trophy,
  ArrowRight,
  Sparkles,
  Ticket,
  CalendarDays,
  Users,
  MapPin,
  ShieldCheck,
  Clock,
  Star,
} from "lucide-react";


// Categories
const categories = [
  {
    name: "Music",
    description: "Concerts, festivals and live performances",
    icon: Music,
  },
  {
    name: "Business",
    description: "Networking, conferences and workshops",
    icon: BriefcaseBusiness,
  },
  {
    name: "Art & Culture",
    description: "Art exhibitions and cultural experiences",
    icon: Palette,
  },
  {
    name: "Sports",
    description: "Sports events and exciting competitions",
    icon: Trophy,
  },
];

// Features
const features = [
  {
    icon: Ticket,
    title: "Easy Ticket Booking",
    description:
      "Book your favourite events in just a few simple steps.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Experience",
    description:
      "Enjoy a smooth and secure ticket booking experience.",
  },
  {
    icon: Clock,
    title: "Save Your Time",
    description:
      "Discover and book exciting events without any hassle.",
  },
];

const Home = () => {
    const { events } = useEvents();
  return (
    <div className="min-h-screen bg-slate-50">

      <Navbar />

      {/* ================= HERO SECTION ================= */}

      <section className="bg-[#21143F] text-white overflow-hidden">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20">

          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-14">

            {/* Left Content */}
            <div className="max-w-xl">

              <div className="inline-flex items-center gap-2 bg-white/10 text-purple-200 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Sparkles size={16} />
                Discover Amazing Experiences
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.12] tracking-tight mb-6">

                Find Your Next

                <span className="block text-yellow-400 mt-2">
                  Unforgettable
                </span>

                <span className="block mt-2">
                  Experience.
                </span>

              </h1>

              <p className="text-base sm:text-lg text-purple-100 leading-8 max-w-lg mb-8">
                Discover exciting events, book your tickets with
                ease, and create memories that last forever.
                Your next unforgettable experience starts here.
              </p>

              {/* Hero Buttons */}
              <div className="flex flex-wrap items-center gap-4 mb-10">

                <Link
                  to="/events"
                  className="inline-flex items-center justify-center gap-2 bg-yellow-400 text-[#21143F] px-6 py-3.5 rounded-xl font-bold hover:bg-yellow-300 transition"
                >
                  Explore Events
                  <ArrowRight size={19} />
                </Link>

                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-2 border border-white/40 text-white px-6 py-3.5 rounded-xl font-semibold hover:bg-white/10 transition"
                >
                  <Ticket size={19} />
                  Get Tickets
                </Link>

              </div>

              {/* Statistics */}
              <div className="grid grid-cols-3 gap-4 max-w-md border-t border-white/20 pt-6">

                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold">
                    500+
                  </h3>
                  <p className="text-sm text-purple-200 mt-1">
                    Events
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold">
                    10K+
                  </h3>
                  <p className="text-sm text-purple-200 mt-1">
                    Happy Users
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold">
                    50+
                  </h3>
                  <p className="text-sm text-purple-200 mt-1">
                    Cities
                  </p>
                </div>

              </div>
            </div>

            {/* Right Image */}
            <div className="relative">

              <img
                src="https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200"
                alt="People enjoying a live event"
                className="w-full h-[320px] sm:h-[420px] lg:h-[490px] object-cover rounded-3xl shadow-2xl"
              />

              <div className="absolute bottom-5 left-5 right-5 sm:left-8 sm:right-auto bg-white text-gray-900 rounded-2xl p-4 shadow-xl max-w-xs">

                <div className="flex items-center gap-3">

                  <div className="bg-yellow-100 p-3 rounded-xl">
                    <Ticket className="text-purple-700" size={23} />
                  </div>

                  <div>
                    <p className="font-bold">
                      Your next event
                    </p>

                    <p className="text-sm text-gray-500">
                      Book your experience today
                    </p>
                  </div>

                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ================= CATEGORIES SECTION ================= */}

      <section
        id="categories"
        className="py-16 sm:py-20 bg-slate-50"
      >

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

          {/* Section Heading */}
          <div className="text-center max-w-2xl mx-auto mb-12">

            <p className="text-purple-700 uppercase tracking-[0.2em] text-sm font-bold mb-3">
              Browse Categories
            </p>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              Explore By Category
            </h2>

            <p className="text-gray-500 text-base sm:text-lg leading-7">
              Discover events based on your interests and find
              experiences worth remembering.
            </p>

          </div>

          {/* Category Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {categories.map((category, index) => {

              const Icon = category.icon;

              return (
                <Link
                  to="/events"
                  key={index}
                  className="group bg-white border border-gray-100 rounded-2xl p-7 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >

                  <div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center mb-5 group-hover:bg-purple-700 transition">

                    <Icon
                      size={27}
                      className="text-purple-700 group-hover:text-white transition"
                    />

                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {category.name}
                  </h3>

                  <p className="text-sm text-gray-500 leading-6 mb-5">
                    {category.description}
                  </p>

                  <span className="inline-flex items-center gap-2 text-purple-700 text-sm font-bold">
                    Explore
                    <ArrowRight
                      size={17}
                      className="group-hover:translate-x-1 transition"
                    />
                  </span>

                </Link>
              );

            })}

          </div>
        </div>
      </section>

      {/* ================= POPULAR EVENTS SECTION ================= */}

      <section
        id="events"
        className="py-16 sm:py-20 bg-white"
      >

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

          {/* Heading and View All */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">

            <div>

              <p className="text-purple-700 uppercase tracking-[0.2em] text-sm font-bold mb-3">
                Don't Miss Out
              </p>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
                Popular Events
              </h2>

              <p className="text-gray-500 leading-7">
                Find the most exciting events happening near you.
              </p>

            </div>

            <Link
              to="/events"
              className="inline-flex items-center gap-2 text-purple-700 font-bold hover:gap-3 transition-all"
            >
              View All Events
              <ArrowRight size={19} />
            </Link>

          </div>

          {/* Event Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

            {events.map((event) => (
              <EventCard
                key={event.id}
                event={event}
              />
            ))}

          </div>

        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}

      <section className="py-16 sm:py-20 bg-slate-50">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

          <div className="text-center max-w-2xl mx-auto mb-12">

            <p className="text-purple-700 uppercase tracking-[0.2em] text-sm font-bold mb-3">
              Why EventEase?
            </p>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              Your Events, Made Easier
            </h2>

            <p className="text-gray-500 text-base sm:text-lg leading-7">
              Everything you need to discover, explore and book
              your next memorable experience.
            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">

            {features.map((feature, index) => {

              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 text-center border border-gray-100 hover:shadow-lg transition"
                >

                  <div className="w-16 h-16 rounded-2xl bg-purple-100 flex items-center justify-center mx-auto mb-6">

                    <Icon
                      size={30}
                      className="text-purple-700"
                    />

                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>

                  <p className="text-gray-500 leading-7">
                    {feature.description}
                  </p>

                </div>
              );

            })}

          </div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}

      <section className="py-16 sm:py-20 bg-white">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

          <div className="bg-[#21143F] rounded-3xl px-6 py-12 sm:px-12 sm:py-16 text-center text-white">

            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <CalendarDays
                size={32}
                className="text-yellow-400"
              />
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold mb-5">
              Ready for Your Next Adventure?
            </h2>

            <p className="text-purple-200 max-w-2xl mx-auto leading-7 mb-8">
              Don't just watch life happen. Be part of amazing
              experiences. Discover events and book your tickets today.
            </p>

            <Link
              to="/events"
              className="inline-flex items-center gap-2 bg-yellow-400 text-[#21143F] px-7 py-4 rounded-xl font-bold hover:bg-yellow-300 transition"
            >
              Discover Events
              <ArrowRight size={19} />
            </Link>

          </div>
        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}

      <section
        id="about"
        className="py-16 sm:py-20 bg-slate-50"
      >

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            <div>

              <p className="text-purple-700 uppercase tracking-[0.2em] text-sm font-bold mb-3">
                About EventEase
              </p>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight mb-6">
                Bringing People Together Through Experiences
              </h2>

              <p className="text-gray-500 leading-8 mb-5">
                EventEase is an event discovery and booking platform
                designed to help people find exciting experiences
                around them.
              </p>

              <p className="text-gray-500 leading-8 mb-8">
                From live music and business conferences to art
                exhibitions and sports events, discover experiences
                that make every moment special.
              </p>

              <Link
                to="/events"
                className="inline-flex items-center gap-2 bg-purple-700 text-white px-6 py-3.5 rounded-xl font-semibold hover:bg-purple-800 transition"
              >
                Explore Events
                <ArrowRight size={18} />
              </Link>

            </div>

            <div className="grid grid-cols-2 gap-4">

              <img
                src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=700"
                alt="Live event"
                className="w-full h-64 object-cover rounded-2xl"
              />

              <img
                src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=700"
                alt="Event gathering"
                className="w-full h-64 object-cover rounded-2xl mt-10"
              />

            </div>

          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className="bg-[#170E2C] text-white pt-14 pb-8">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">

            {/* Brand */}
            <div>

              <Link
                to="/"
                className="inline-flex items-center gap-2 mb-5"
              >
                <CalendarDays
                  size={27}
                  className="text-yellow-400"
                />

                <span className="text-2xl font-extrabold">
                  Event<span className="text-yellow-400">Ease.</span>
                </span>

              </Link>

              <p className="text-purple-200 text-sm leading-7 max-w-xs">
                Discover amazing events, book your tickets and
                create unforgettable memories with EventEase.
              </p>

            </div>

            {/* Quick Links */}
            <div>

              <h3 className="text-lg font-bold mb-5">
                Quick Links
              </h3>

              <div className="flex flex-col gap-3 text-sm text-purple-200">

                <Link to="/" className="hover:text-yellow-400 transition">
                  Home
                </Link>

                <Link to="/events" className="hover:text-yellow-400 transition">
                  Explore Events
                </Link>

                <a href="#categories" className="hover:text-yellow-400 transition">
                  Categories
                </a>

                <a href="#about" className="hover:text-yellow-400 transition">
                  About Us
                </a>

              </div>
            </div>

            {/* Account */}
            <div>

              <h3 className="text-lg font-bold mb-5">
                Your Account
              </h3>

              <div className="flex flex-col gap-3 text-sm text-purple-200">

                <Link to="/login" className="hover:text-yellow-400 transition">
                  User Login
                </Link>

                <Link to="/register" className="hover:text-yellow-400 transition">
                  Create Account
                </Link>

                <Link to="/admin-login" className="hover:text-yellow-400 transition">
                  Admin Login
                </Link>

              </div>
            </div>

            {/* Contact */}
            <div>

              <h3 className="text-lg font-bold mb-5">
                Get In Touch
              </h3>

              <div className="flex flex-col gap-4 text-sm text-purple-200">

                <p className="flex items-center gap-3">
                  <MapPin size={17} className="text-yellow-400" />
                  India
                </p>

                <p className="flex items-center gap-3">
                  <Users size={17} className="text-yellow-400" />
                  Event community
                </p>

                <p className="flex items-center gap-3">
                  <Star size={17} className="text-yellow-400" />
                  Memorable experiences
                </p>

              </div>
            </div>

          </div>

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-7 text-sm text-purple-300">

            <p>
              © 2027 EventEase. All rights reserved.
            </p>

            <p>
              Made for unforgettable experiences.
            </p>

          </div>

        </div>
      </footer>

    </div>
  );
};

export default Home;
