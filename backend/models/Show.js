const mongoose = require("mongoose");

const showSchema = new mongoose.Schema({
    movie: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Movie",
        required: true,
    },

    cinema: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Cinema",
        required: true,
    },

    showDate: {
        type: Date,
        required: true,
    },

    showTime: {
        type: String,
        required: true,
    },

    ticketPrice: {
        type: Number,
        required: true,
        default: 350,
    },

    totalSeats: {
        type: Number,
        required: true,
        default: 40,
    },

    bookedSeats: {
        type: [String],
        default: [],
    },

    status: {
        type: String,
        enum: ["Active", "Cancelled"],
        default: "Active",
    },
}, { timestamps: true });

module.exports = mongoose.model("Show", showSchema);