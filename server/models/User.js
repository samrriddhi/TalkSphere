const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        username: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: true
        },

        nativeLanguage: {
            type: String,
            required: true
        },

        learningLanguage: {
            type: String,
            required: true
        },

        xp: {
            type: Number,
            default: 0
        },

        level: {
            type: Number,
            default: 1
        },

        knownWords: { type: [Number], default: [] },
        preferences: {
            notifications: { type: Boolean, default: true },
            reminders: { type: Boolean, default: true },
            sound: { type: Boolean, default: true }
        },
        streak: {
            type: Number,
            default: 0
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("User", userSchema);