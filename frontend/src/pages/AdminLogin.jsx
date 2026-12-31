
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/axios";
import { Mail, Lock, ShieldCheck } from "lucide-react";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  console.log("Admin login button clicked!");

  setError("");
  setLoading(true);

  try {
    console.log("Sending login request...");

    const response = await API.post("/auth/login", formData);

    console.log("Backend response:", response.data);

    const { token, user } = response.data;

    if (user.role !== "admin") {
      setError("Access denied! Only administrators can login here.");
      return;
    }

    localStorage.setItem("token", token);
    localStorage.setItem("currentUser", JSON.stringify(user));
    localStorage.setItem("role", user.role);

    navigate("/admin/dashboard");

  } catch (error) {
    console.error("Login error:", error);

    setError(
      error.response?.data?.message ||
      error.message ||
      "Admin login failed. Please try again."
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        <div className="text-center mb-8">

          <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShieldCheck size={32} />
          </div>

          <h1 className="text-3xl font-bold text-slate-800">
            Admin Login
          </h1>

          <p className="text-gray-500 mt-2">
            Login to manage EventEase.
          </p>

        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-sm font-medium mb-2">
              Admin Email
            </label>

            <div className="relative">
              <Mail
                size={20}
                className="absolute left-3 top-3 text-gray-400"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter admin email"
                required
                className="w-full border border-gray-300 rounded-lg pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Password
            </label>

            <div className="relative">
              <Lock
                size={20}
                className="absolute left-3 top-3 text-gray-400"
              />

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter admin password"
                required
                className="w-full border border-gray-300 rounded-lg pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {error && (
            <p className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login as Admin"}
          </button>

        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Are you a user?{" "}
          <Link
            to="/login"
            className="text-indigo-600 font-semibold hover:underline"
          >
            User Login
          </Link>
        </p>

      </div>

    </div>
  );
};

export default AdminLogin;
