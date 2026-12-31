
import mongoose from "mongoose";
import Booking from "../models/Booking.js";
import Event from "../models/Event.js";

// CREATE BOOKING
export const createBooking = async (req, res) => {
  let reservedEvent = null;
  let bookingCreated = false;
  let quantity = 0;

  try {
    const { eventId } = req.body;
    quantity = Number(req.body.quantity);

    // Validate event ID
    if (!eventId || !mongoose.Types.ObjectId.isValid(eventId)) {
      return res.status(400).json({
        message: "Valid event ID is required",
      });
    }

    // Validate quantity
    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({
        message: "Quantity must be a positive number",
      });
    }

    // Reserve available tickets
    reservedEvent = await Event.findOneAndUpdate(
      {
        _id: eventId,
        availableTickets: { $gte: quantity },
      },
      {
        $inc: { availableTickets: -quantity },
      },
      {
        new: true,
      }
    );

    if (!reservedEvent) {
      const eventExists = await Event.exists({ _id: eventId });

      if (!eventExists) {
        return res.status(404).json({
          message: "Event not found",
        });
      }

      return res.status(400).json({
        message: "Not enough tickets available",
      });
    }

    // Calculate total price on the server
    const totalPrice = reservedEvent.price * quantity;

    // Save booking in MongoDB
    const booking = await Booking.create({
      user: req.user._id,
      event: reservedEvent._id,
      quantity,
      totalPrice,
    });

    bookingCreated = true;

    return res.status(201).json({
      message: "Booking successful",
      booking,
    });
  } catch (error) {
    // Restore tickets if booking creation fails
    if (reservedEvent && !bookingCreated) {
      await Event.findByIdAndUpdate(reservedEvent._id, {
        $inc: { availableTickets: quantity },
      });
    }

    return res.status(500).json({
      message: error.message,
    });
  }
};

// GET MY BOOKINGS
export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.user._id,
    })
      .populate("event", "title date location image price")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// CANCEL BOOKING
export const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid booking ID",
      });
    }

    // Find booking belonging to logged-in user
    const booking = await Booking.findOne({
      _id: id,
      user: req.user._id,
    });

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    if (booking.status === "Cancelled") {
      return res.status(400).json({
        message: "Booking is already cancelled",
      });
    }

    booking.status = "Cancelled";
    await booking.save();

    // Restore available tickets
    await Event.findByIdAndUpdate(booking.event, {
      $inc: { availableTickets: booking.quantity },
    });

    return res.status(200).json({
      message: "Booking cancelled successfully",
      booking,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL BOOKINGS (ADMIN ONLY)
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate("event", "title date location image price")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};
