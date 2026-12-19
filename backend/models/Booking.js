const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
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

    show: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Show",
        required: true,
    },

    customerName: {
        type: String,
        required: true,
        trim: true,
    },

    customerEmail: {
        type: String,
        required: true,
        trim: true,
    },

    customerPhone: {
        type: String,
        required: true,
    },

    seats: {
        type: [String],
        required: true,
    },

    totalAmount: {
        type: Number,
        required: true,
    },

    paymentMethod: {
        type: String,
        enum: ["eSewa", "Khalti", "Cash at Counter"],
        required: true,
    },

    paymentStatus: {
        type: String,
        enum: ["Pending", "Paid", "Failed"],
        default: "Pending",
    },

    bookingStatus: {
        type: String,
        enum: ["Confirmed", "Cancelled"],
        default: "Confirmed",
    },
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);