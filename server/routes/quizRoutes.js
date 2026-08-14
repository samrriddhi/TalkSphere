const express = require("express");

const {
    getQuizzes,
    getQuizById,
    submitQuiz
} = require("../controllers/quizController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getQuizzes);

router.get("/:id", protect, getQuizById);

router.post("/:id/submit", protect, submitQuiz);

module.exports = router;