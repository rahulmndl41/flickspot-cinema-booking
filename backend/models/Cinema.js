const mongoose = require("mongoose");

const cinemaSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },

    city: {
        type: String,
        required: true,
    },

    address: {
        type: String,
        required: true,
    },

    image: {
        type: String,
        default: "",
    },

    facilities: {
        type: [String],
        default: [],
    },

    status: {
        type: String,
        enum: ["Active", "Inactive"],
        default: "Active",
    },
}, { timestamps: true });

module.exports = mongoose.model("Cinema", cinemaSchema);