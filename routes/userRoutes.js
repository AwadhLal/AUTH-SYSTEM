const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

// Protected route - any logged-in user
router.get("/profile", protect, (req, res) => {
    res.status(200).json({
        success: true,
        message: "Protected profile accessed successfully",
        user: req.user
    });
});

// Admin-only route
router.get("/admin", protect, authorize("admin"), (req, res) => {
    res.status(200).json({
        success: true,
        message: "Admin route accessed successfully",
        user: req.user
    });
});

module.exports = router;