
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../api/axios";
import {
  ArrowLeft,
  PlusCircle,
} from "lucide-react";

const AddEvent = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    date: "",
    location: "",
    price: "",
    image: "",
    description: "",
    availableTickets: "100",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Submit event to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (Number(formData.price) < 0) {
      setError("Price cannot be negative.");
      return;
    }

    if (Number(formData.availableTickets) < 0) {
      setError("Available tickets cannot be negative.");
      return;
    }

    try {
      setLoading(true);

      const eventData = {
        ...formData,
        price: Number(formData.price),
        availableTickets: Number(formData.availableTickets),
      };

      console.log("Sending event data:", eventData);

      const response = await API.post("/events", eventData);

      console.log("Event created:", response.data);

      alert("Event added successfully!");

      navigate("/admin/dashboard");

    } catch (err) {
      console.error("Add event error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to add event. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100 transition bg-white";

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="max-w-4xl mx-auto px-5 sm:px-8 py-10">

        {/* Back Button */}
        <Link
          to="/admin/dashboard"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-purple-700 mb-8 font-medium"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        {/* Heading */}
        <div className="mb-8">
          <p className="text-purple-700 text-sm font-bold mb-2">
            ADMIN PANEL
          </p>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
            Add New Event
          </h1>

          <p className="text-gray-500 mt-2">
            Fill in the details below to create a new event.
          </p>
        </div>

        {/* Event Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-6"
        >

          {/* Error Message */}
          {error && (
            <p className="text-red-600 bg-red-50 p-3 rounded-lg text-sm">
              {error}
            </p>
          )}

          {/* Event Title */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Event Title
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter event title"
              className={inputClass}
              required
            />
          </div>

          {/* Category and Date */}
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

          {/* Location and Price */}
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
                placeholder="Enter event location"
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
                placeholder="Enter ticket price"
                min="0"
                className={inputClass}
                required
              />
            </div>

          </div>

          {/* Available Tickets */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Available Tickets
            </label>

            <input
              type="number"
              name="availableTickets"
              value={formData.availableTickets}
              onChange={handleChange}
              min="0"
              className={inputClass}
              required
            />
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Event Image URL
            </label>

            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://example.com/event-image.jpg"
              className={inputClass}
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Event Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your event..."
              rows="5"
              className={inputClass}
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-3">

            <button
              type="submit"
              disabled={loading}
              className="flex-1 flex items-center justify-center gap-2 bg-purple-700 text-white py-4 rounded-xl font-bold hover:bg-purple-800 transition disabled:opacity-60"
            >
              <PlusCircle size={19} />
              {loading ? "Creating Event..." : "Create Event"}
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

export default AddEvent;
