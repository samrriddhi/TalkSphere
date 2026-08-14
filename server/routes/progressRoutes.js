const express = require("express");

const {
    completeLesson,
    getMyProgress
} = require("../controllers/progressController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/me", protect, getMyProgress);

router.post(
    "/lessons/:lessonId/complete",
    protect,
    completeLesson
);

module.exports = router;