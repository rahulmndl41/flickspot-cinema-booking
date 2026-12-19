const express = require("express");
const router = express.Router();

const Cinema = require("../models/Cinema");
const adminAuth = require("../middleware/adminAuth");

// GET: Fetch all cinemas (Public)
router.get("/", async(req, res) => {
    try {
        const cinemas = await Cinema.find().sort({ createdAt: -1 });

        res.status(200).json(cinemas);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET: Fetch a single cinema (Public)
router.get("/:id", async(req, res) => {
    try {
        const cinema = await Cinema.findById(req.params.id);

        if (!cinema) {
            return res.status(404).json({ message: "Cinema not found" });
        }

        res.status(200).json(cinema);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST: Add a new cinema (Admin Only)
router.post("/", adminAuth, async(req, res) => {
    try {
        const cinema = await Cinema.create(req.body);

        res.status(201).json(cinema);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// PUT: Update a cinema (Admin Only)
router.put("/:id", adminAuth, async(req, res) => {
    try {
        const cinema = await Cinema.findByIdAndUpdate(
            req.params.id,
            req.body, { new: true, runValidators: true }
        );

        if (!cinema) {
            return res.status(404).json({ message: "Cinema not found" });
        }

        res.status(200).json(cinema);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE: Remove a cinema (Admin Only)
router.delete("/:id", adminAuth, async(req, res) => {
    try {
        const cinema = await Cinema.findByIdAndDelete(req.params.id);

        if (!cinema) {
            return res.status(404).json({ message: "Cinema not found" });
        }

        res.status(200).json({
            message: "Cinema deleted successfully",
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;