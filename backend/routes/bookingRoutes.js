
import express from "express";

import {
  createBooking,
  getMyBookings,
  cancelBooking,
  getAllBookings,
} from "../controllers/bookingController.js";

import {
  protect,
  adminOnly,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// ADMIN: Get all users' bookings
router.get("/", protect, adminOnly, getAllBookings);

// USER: Create booking
router.post("/", protect, createBooking);

// USER: Get logged-in user's bookings
router.get("/my-bookings", protect, getMyBookings);

// USER: Cancel booking
router.put("/:id/cancel", protect, cancelBooking);

export default router;
