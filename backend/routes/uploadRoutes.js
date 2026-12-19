const express = require("express");
const cloudinary = require("../config/cloudinary");
const upload = require("../middleware/upload");
const adminAuth = require("../middleware/adminAuth");

const router = express.Router();

// Upload image to Cloudinary (Admin only)
router.post(
    "/",
    adminAuth,
    upload.single("image"),
    async(req, res) => {
        try {
            if (!req.file) {
                return res.status(400).json({
                    message: "Please select an image.",
                });
            }

            const uploadResult = await new Promise((resolve, reject) => {
                const stream = cloudinary.uploader.upload_stream({
                        folder: "flickspot",
                        resource_type: "image",
                    },
                    (error, result) => {
                        if (error) reject(error);
                        else resolve(result);
                    }
                );

                stream.end(req.file.buffer);
            });

            res.status(200).json({
                message: "Image uploaded successfully.",
                imageUrl: uploadResult.secure_url,
                publicId: uploadResult.public_id,
            });
        } catch (error) {
            console.error("Image upload error:", error);

            res.status(500).json({
                message: "Image upload failed.",
            });
        }
    }
);

module.exports = router;