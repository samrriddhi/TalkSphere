const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        language: {
            type: String,
            required: true,
            trim: true
        },

        level: {
            type: String,
            required: true,
            enum: ["Beginner", "Intermediate", "Advanced"]
        },

        category: {
            type: String,
            required: true,
            trim: true
        },

        content: {
            type: String,
            required: true
        },

        vocabulary: [
            {
                word: {
                    type: String,
                    required: true
                },

                meaning: {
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

module.exports = mongoose.model("Lesson", lessonSchema);