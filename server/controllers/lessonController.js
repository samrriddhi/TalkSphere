const Lesson = require("../models/Lesson");

const getLessons = async (req, res) => {
    try {
        const lessons = await Lesson.find().sort({ createdAt: -1 });

        res.status(200).json({
            lessons
        });

    } catch (error) {
        console.error("Get lessons error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};

const getLessonById = async (req, res) => {
    try {
        const lesson = await Lesson.findById(req.params.id);

        if (!lesson) {
            return res.status(404).json({
                message: "Lesson not found"
            });
        }

        res.status(200).json({
            lesson
        });

    } catch (error) {
        console.error("Get lesson error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};

module.exports = {
    getLessons,
    getLessonById
};