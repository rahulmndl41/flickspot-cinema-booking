const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },

    description: {
        type: String,
        default: "",
    },

    genre: {
        type: String,
        required: true,
    },

    language: {
        type: String,
        default: "Not announced",
    },

    duration: {
        type: Number,
        default: null,
    },

    releaseDate: {
        type: Date,
        default: null,
    },

    poster: {
        type: String,
        required: true,
    },

    cover: {
        type: String,
        default: "",
    },

    trailer: {
        type: String,
        default: "",
    },

    status: {
        type: String,
        enum: ["Now Showing", "Coming Soon"],
        default: "Coming Soon",
    },
}, { timestamps: true });

module.exports = mongoose.model("Movie", movieSchema);