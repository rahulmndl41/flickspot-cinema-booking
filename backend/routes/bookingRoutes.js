const express = require("express");
const router = express.Router();

const Booking = require("../models/Booking");
const Show = require("../models/Show");
const adminAuth = require("../middleware/adminAuth");

// GET: Fetch all bookings (Admin Only)
router.get("/", adminAuth, async(req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("movie")
            .populate("cinema")
            .populate("show")
            .sort({ createdAt: -1 });

        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET: Fetch a single booking (Admin Only)
router.get("/:id", adminAuth, async(req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate("movie")
            .populate("cinema")
            .populate("show");

        if (!booking) {
            return res.status(404).json({ message: "Booking not found" });
        }

        res.status(200).json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST: Create a booking (Public)
router.post("/", async(req, res) => {
    try {
        const {
            showId,
            customerName,
            customerEmail,
            customerPhone,
            seats,
            paymentMethod,
        } = req.body;

        if (!showId ||
            !customerName ||
            !customerEmail ||
            !customerPhone ||
            !Array.isArray(seats) ||
            seats.length === 0 ||
            !paymentMethod
        ) {
            return res.status(400).json({
                message: "Please provide all required booking details.",
            });
        }

        if (!["eSewa", "Khalti", "Cash at Counter"].includes(paymentMethod)) {
            return res.status(400).json({
                message: "Invalid payment method.",
            });
        }

        if (new Set(seats).size !== seats.length) {
            return res.status(400).json({
                message: "Duplicate seats are not allowed.",
            });
        }

        const show = await Show.findById(showId);

        if (!show || show.status !== "Active") {
            return res.status(404).json({
                message: "Show not found or unavailable.",
            });
        }

        // Atomically reserve seats
        const updatedShow = await Show.findOneAndUpdate({
            _id: showId,
            status: "Active",
            bookedSeats: { $nin: seats },
        }, {
            $addToSet: { bookedSeats: { $each: seats } },
        }, { new: true });

        if (!updatedShow) {
            return res.status(409).json({
                message: "One or more selected seats are already booked.",
            });
        }

        try {
            const booking = await Booking.create({
                movie: show.movie,
                cinema: show.cinema,
                show: show._id,
                customerName,
                customerEmail,
                customerPhone,
                seats,
                totalAmount: seats.length * show.ticketPrice,
                paymentMethod,
                paymentStatus: "Pending",
                bookingStatus: "Confirmed",
            });

            res.status(201).json({
                message: "Booking created successfully.",
                booking,
            });
        } catch (error) {
            // Release reserved seats if booking creation fails
            await Show.findByIdAndUpdate(showId, {
                $pull: { bookedSeats: { $in: seats } },
            });

            throw error;
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE: Cancel a booking (Admin Only)
router.delete("/:id", adminAuth, async(req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ message: "Booking not found" });
        }

        await Show.findByIdAndUpdate(booking.show, {
            $pull: { bookedSeats: { $in: booking.seats } },
        });

        await Booking.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Booking cancelled successfully.",
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;