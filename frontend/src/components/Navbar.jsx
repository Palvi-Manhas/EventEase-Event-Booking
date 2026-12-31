
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  CalendarDays,
  Menu,
  X,
  User,
  LogOut,
  LayoutDashboard,
  Ticket,
  Home,
  Calendar,
  LogIn,
  UserPlus,
} from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const isAdmin = role === "admin";
  const isLoggedIn = Boolean(token);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    closeMenu();
    navigate("/login");
    window.location.reload();
  };

  const navLink =
    "flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-purple-700 transition";

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="h-20 flex items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-2.5"
          >
            <div className="w-11 h-11 bg-purple-700 rounded-xl flex items-center justify-center shadow-md">
              <CalendarDays size={24} className="text-white" />
            </div>

            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Event<span className="text-purple-700">Ease</span>
              </h1>

              <p className="text-[10px] font-semibold tracking-[2px] text-slate-400 uppercase">
                Discover. Book. Enjoy.
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">

            <Link to="/" className={navLink}>
              <Home size={17} />
              Home
            </Link>

            <Link to="/events" className={navLink}>
              <Calendar size={17} />
              Events
            </Link>

            {isLoggedIn && !isAdmin && (
              <Link to="/my-bookings" className={navLink}>
                <Ticket size={17} />
                My Bookings
              </Link>
            )}

            {isLoggedIn && isAdmin && (
              <Link to="/admin/dashboard" className={navLink}>
                <LayoutDashboard size={17} />
                Dashboard
              </Link>
            )}

          </div>

          {/* Desktop Buttons */}
          <div className="hidden lg:flex items-center gap-3">

            {!isLoggedIn ? (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2.5 text-sm font-semibold text-slate-700 hover:text-purple-700 transition"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="flex items-center gap-2 bg-purple-700 text-white px-5 py-3 rounded-xl text-sm font-semibold hover:bg-purple-800 transition shadow-md"
                >
                  <UserPlus size={17} />
                  Get Started
                </Link>

                <Link
                  to="/admin-login"
                  className="text-sm font-semibold text-slate-500 hover:text-purple-700 transition"
                >
                  Admin
                </Link>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2 text-slate-600 text-sm font-semibold">
                  <div className="w-9 h-9 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center">
                    <User size={19} />
                  </div>

                  <span>
                    {isAdmin ? "Admin" : "User"}
                  </span>
                </div>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 border border-red-100 text-red-600 px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-red-50 transition"
                >
                  <LogOut size={17} />
                  Logout
                </button>
              </>
            )}

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 transition"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="lg:hidden border-t border-slate-100 py-5">

            <div className="flex flex-col gap-5">

              <Link
                to="/"
                onClick={closeMenu}
                className={navLink}
              >
                <Home size={18} />
                Home
              </Link>

              <Link
                to="/events"
                onClick={closeMenu}
                className={navLink}
              >
                <Calendar size={18} />
                Events
              </Link>

              {isLoggedIn && !isAdmin && (
                <Link
                  to="/my-bookings"
                  onClick={closeMenu}
                  className={navLink}
                >
                  <Ticket size={18} />
                  My Bookings
                </Link>
              )}

              {isLoggedIn && isAdmin && (
                <Link
                  to="/admin/dashboard"
                  onClick={closeMenu}
                  className={navLink}
                >
                  <LayoutDashboard size={18} />
                  Admin Dashboard
                </Link>
              )}

              <div className="border-t border-slate-100 pt-5 flex flex-col gap-3">

                {!isLoggedIn ? (
                  <>
                    <Link
                      to="/login"
                      onClick={closeMenu}
                      className="flex items-center gap-2 text-slate-700 font-semibold py-2"
                    >
                      <LogIn size={18} />
                      User Login
                    </Link>

                    <Link
                      to="/register"
                      onClick={closeMenu}
                      className="flex items-center gap-2 bg-purple-700 text-white px-5 py-3 rounded-xl font-semibold justify-center"
                    >
                      <UserPlus size={18} />
                      Create Account
                    </Link>

                    <Link
                      to="/admin-login"
                      onClick={closeMenu}
                      className="text-center text-sm font-semibold text-slate-500 py-2"
                    >
                      Admin Login
                    </Link>
                  </>
                ) : (
                  <button
                    onClick={handleLogout}
                    className="flex items-center justify-center gap-2 bg-red-50 text-red-600 px-5 py-3 rounded-xl font-semibold"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                )}

              </div>

            </div>
          </div>
        )}

      </div>
    </nav>
  );
};

export default Navbar;
