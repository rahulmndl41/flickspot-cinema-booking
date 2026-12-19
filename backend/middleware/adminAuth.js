const jwt = require("jsonwebtoken");

const adminAuth = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Access denied. Admin login required.",
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (decoded.role !== "admin") {
            return res.status(403).json({
                message: "You are not authorised to access this resource.",
            });
        }

        req.admin = decoded;

        next();
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired login session. Please log in again.",
        });
    }
};

module.exports = adminAuth;