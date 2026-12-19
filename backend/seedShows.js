require("dotenv").config();

const mongoose = require("mongoose");
const Movie = require("./models/Movie");
const Cinema = require("./models/Cinema");
const Show = require("./models/Show");

const showTimes = ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"];

const seedShows = async() => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected.");

        const movies = await Movie.find({ status: "Now Showing" });
        const cinemas = await Cinema.find({ status: "Active" });

        if (!movies.length || !cinemas.length) {
            throw new Error("Movies or cinemas were not found.");
        }

        // Avoid creating duplicate sample shows when rerunning.
        await Show.deleteMany({});

        const shows = [];
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        for (const movie of movies) {
            for (const cinema of cinemas) {
                for (let day = 0; day < 7; day++) {
                    const showDate = new Date(today);
                    showDate.setDate(today.getDate() + day);

                    for (const showTime of showTimes) {
                        shows.push({
                            movie: movie._id,
                            cinema: cinema._id,
                            showDate,
                            showTime,
                            ticketPrice: 350,
                            totalSeats: 40,
                            bookedSeats: [],
                            status: "Active",
                        });
                    }
                }
            }
        }

        await Show.insertMany(shows);

        console.log(`${shows.length} shows created successfully.`);
    } catch (error) {
        console.error("Seeding failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

seedShows();