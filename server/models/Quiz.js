const mongoose = require("mongoose");

const quizSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        language: {
            type: String,
            required: true
        },

        level: {
            type: String,
            required: true,
            enum: ["Beginner", "Intermediate", "Advanced"]
        },

        lesson: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Lesson",
            required: true
        },

        questions: [
            {
                question: {
                    type: String,
                    required: true
                },

                options: [
                    {
                        type: String,
                        required: true
                    }
                ],

                correctAnswer: {
                    type: String,
                    required: true
                }
            }
        ]
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Quiz", quizSchema);