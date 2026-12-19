const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const movieRoutes = require("./routes/MovieRoutes");
const cinemaRoutes = require("./routes/cinemaRoutes");
const showRoutes = require("./routes/showRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const adminAuthRoutes = require("./routes/adminAuthRoutes");
const app = express();
const uploadRoutes = require("./routes/uploadRoutes");
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("FlickSpot Backend is running!");
});

// API routes
app.use("/api/movies", movieRoutes);
app.use("/api/cinemas", cinemaRoutes);
app.use("/api/shows", showRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/admin", adminAuthRoutes);
app.use("/api/upload", uploadRoutes);
// Start server
const PORT = process.env.PORT || 5000;

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
    });