require("dotenv").config();

const mongoose = require("mongoose");
const Cinema = require("./models/Cinema");

const cinemas = [{
        name: "Civil Mall",
        city: "Kathmandu",
        address: "Sundhara, Kathmandu",
        facilities: ["Parking", "Food Court", "Online Booking"],
        status: "Active",
    },
    {
        name: "Chhaya Center",
        city: "Kathmandu",
        address: "Thamel, Kathmandu",
        facilities: ["Parking", "Food Court", "Online Booking"],
        status: "Active",
    },
    {
        name: "Labim Mall",
        city: "Lalitpur",
        address: "Pulchowk, Lalitpur",
        facilities: ["Parking", "Food Court", "Online Booking"],
        status: "Active",
    },
    {
        name: "Bhaktapur",
        city: "Bhaktapur",
        address: "Bhaktapur, Nepal",
        facilities: ["Parking", "Online Booking"],
        status: "Active",
    },
];

const seedCinemas = async() => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected.");

        for (const cinema of cinemas) {
            await Cinema.findOneAndUpdate({ name: cinema.name },
                cinema, { upsert: true, new: true, runValidators: true }
            );
        }

        console.log(`${cinemas.length} cinemas added or updated.`);
    } catch (error) {
        console.error("Seeding failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

seedCinemas();