const mongoose = require("mongoose");

const quizResultSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        quiz: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Quiz",
            required: true
        },

        score: {
            type: Number,
            required: true,
            min: 0
        },

        totalQuestions: {
            type: Number,
            required: true
        },

        percentage: {
            type: Number,
            required: true
        },

        xpEarned: {
            type: Number,
            default: 0
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("QuizResult", quizResultSchema);