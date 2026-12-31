
import express from "express";

import {
  registerUser,
  loginUser,
} from "../controllers/authController.js";

const router = express.Router();

// User Registration API
router.post("/register", registerUser);

// User Login API
router.post("/login", loginUser);

export default router;
