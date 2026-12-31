
import express from "express";
import {
  protect,
  adminOnly,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin dashboard API
router.get("/dashboard", protect, adminOnly, (req, res) => {
  res.status(200).json({
    message: "Welcome to EventEase Admin Dashboard",
    admin: req.user,
  });
});

export default router;
