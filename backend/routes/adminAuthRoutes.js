const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const router = express.Router();

// Admin Login
router.post("/login", async(req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required.",
            });
        }

        // Check admin email
        if (email.toLowerCase() !== process.env.ADMIN_EMAIL.toLowerCase()) {
            return res.status(401).json({
                message: "Invalid email or password.",
            });
        }

        // Check password against stored hash
        const passwordMatch = await bcrypt.compare(
            password,
            process.env.ADMIN_PASSWORD_HASH
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: "Invalid email or password.",
            });
        }

        // Generate authentication token
        const token = jwt.sign({ role: "admin", email: process.env.ADMIN_EMAIL },
            process.env.JWT_SECRET, { expiresIn: "1d" }
        );

        res.status(200).json({
            message: "Admin login successful.",
            token,
        });
    } catch (error) {
        console.error("Admin login error:", error);

        res.status(500).json({
            message: "Login failed. Please try again.",
        });
    }
});

module.exports = router;