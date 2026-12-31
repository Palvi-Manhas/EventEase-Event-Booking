
import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useEvents } from "../context/EventContext";
import { ArrowLeft, Save } from "lucide-react";

const EditEvent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { events, updateEvent } = useEvents();

  const event = events.find(
    (item) => item.id === Number(id)
  );

  const [formData, setFormData] = useState(() => ({
    title: event?.title || "",
    category: event?.category || "",
    date: event?.date || "",
    location: event?.location || "",
    price: event?.price ?? "",
    image: event?.image || "",
    description: event?.description || "",
  }));

  const [error, setError] = useState("");

  if (!event) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="text-center py-24">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Event Not Found
          </h2>
          <Link
            to="/admin/dashboard"
            className="text-purple-700 font-semibold"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (Number(formData.price) < 0) {
      setError("Price cannot be negative.");
      return;
    }

    updateEvent(event.id, {
      ...formData,
      price: Number(formData.price),
    });

    alert("Event updated successfully!");

    navigate("/admin/dashboard");
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100 transition bg-white";

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="max-w-4xl mx-auto px-5 sm:px-8 py-10">

        <Link
          to="/admin/dashboard"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-purple-700 mb-8 font-medium"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <p className="text-purple-700 text-sm font-bold mb-2">
            ADMIN PANEL
          </p>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
            Edit Event
          </h1>

          <p className="text-gray-500 mt-2">
            Update the event information below.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-6"
        >

          {error && (
            <p className="text-red-600 bg-red-50 p-3 rounded-lg text-sm">
              {error}
            </p>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Event Title
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select category</option>
                <option value="Music">Music</option>
                <option value="Business">Business</option>
                <option value="Art & Culture">Art & Culture</option>
                <option value="Sports">Sports</option>
                <option value="Technology">Technology</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Event Date
              </label>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Location
              </label>

              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Ticket Price (₹)
              </label>

              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                min="0"
                className={inputClass}
                required
              />
            </div>

          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Event Image URL
            </label>

            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Event Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="5"
              className={inputClass}
              required
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-3">

            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-2 bg-purple-700 text-white py-4 rounded-xl font-bold hover:bg-purple-800 transition"
            >
              <Save size={19} />
              Save Changes
            </button>

            <Link
              to="/admin/dashboard"
              className="flex-1 text-center border border-gray-200 text-gray-700 py-4 rounded-xl font-semibold hover:bg-gray-50 transition"
            >
              Cancel
            </Link>

          </div>

        </form>
      </main>
    </div>
  );
};

export default EditEvent;
