
import express from "express";

import {
  addEvent,
  getAllEvents,
  getSingleEvent,
  updateEvent,
  deleteEvent,
} from "../controllers/eventController.js";

import {
  protect,
  adminOnly,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all events - Public
router.get("/", getAllEvents);

// Get single event - Public
router.get("/:id", getSingleEvent);

// Add event - Admin only
router.post("/", protect, adminOnly, addEvent);

// Update event - Admin only
router.put("/:id", protect, adminOnly, updateEvent);

// Delete event - Admin only
router.delete("/:id", protect, adminOnly, deleteEvent);

export default router;
