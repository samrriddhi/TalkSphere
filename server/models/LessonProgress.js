const mongoose = require("mongoose");

const lessonProgressSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        lesson: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Lesson",
            required: true
        },

        progress: {
            type: Number,
            default: 0,
            min: 0,
            max: 100
        },

        completed: {
            type: Boolean,
            default: false
        },

        xpEarned: {
            type: Number,
            default: 0
        },

        completedAt: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

lessonProgressSchema.index(
    { user: 1, lesson: 1 },
    { unique: true }
);

module.exports = mongoose.model(
    "LessonProgress",
    lessonProgressSchema
);