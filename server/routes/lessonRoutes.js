const express = require("express");

const {
    getLessons,
    getLessonById
} = require("../controllers/lessonController");

const router = express.Router();

router.get("/", getLessons);

router.get("/:id", getLessonById);

module.exports = router;