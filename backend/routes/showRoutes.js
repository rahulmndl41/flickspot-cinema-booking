const express = require("express");
const router = express.Router();

const Show = require("../models/Show");
const adminAuth = require("../middleware/adminAuth");

// GET: Fetch all shows (Public)
router.get("/", async(req, res) => {
    try {
        const shows = await Show.find()
            .populate("movie")
            .populate("cinema")
            .sort({ showDate: 1 });

        res.status(200).json(shows);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET: Fetch shows for a specific movie (Public)
router.get("/movie/:movieId", async(req, res) => {
    try {
        const shows = await Show.find({
                movie: req.params.movieId,
                status: "Active",
            })
            .populate("movie")
            .populate("cinema");

        res.status(200).json(shows);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET: Fetch a single show (Public)
router.get("/:id", async(req, res) => {
    try {
        const show = await Show.findById(req.params.id)
            .populate("movie")
            .populate("cinema");

        if (!show) {
            return res.status(404).json({ message: "Show not found" });
        }

        res.status(200).json(show);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST: Create a new show (Admin Only)
router.post("/", adminAuth, async(req, res) => {
    try {
        const show = await Show.create(req.body);

        res.status(201).json(show);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// PUT: Update a show (Admin Only)
router.put("/:id", adminAuth, async(req, res) => {
    try {
        const show = await Show.findByIdAndUpdate(
            req.params.id,
            req.body, { new: true, runValidators: true }
        );

        if (!show) {
            return res.status(404).json({ message: "Show not found" });
        }

        res.status(200).json(show);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE: Delete a show (Admin Only)
router.delete("/:id", adminAuth, async(req, res) => {
    try {
        const show = await Show.findByIdAndDelete(req.params.id);

        if (!show) {
            return res.status(404).json({ message: "Show not found" });
        }

        res.status(200).json({
            message: "Show deleted successfully",
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;