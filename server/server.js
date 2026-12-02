const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const mongoose = require("mongoose");
require("dotenv").config();
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const lessonRoutes = require("./routes/lessonRoutes");
const progressRoutes = require("./routes/progressRoutes");
const quizRoutes = require("./routes/quizRoutes");

const app = express();

if (!process.env.MONGO_URI || !process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) throw new Error("Set MONGO_URI and a JWT_SECRET of at least 32 characters");
app.use(cors({origin:process.env.CLIENT_ORIGIN || "http://localhost:5173"}));
app.use(helmet());
app.use(express.json({limit:"100kb"}));
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/lessons", lessonRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/quizzes", quizRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "TalkSphere API is running!"
    });
});

const PORT = process.env.PORT || 5000;

mongoose
    .connect(process.env.MONGO_URI)
    .then(async () => {
        await Promise.all([require('./models/User').init(),require('./models/LessonProgress').init()]);
        console.log("MongoDB connected successfully");

        app.listen(PORT, () => {
            console.log(`TalkSphere server running on http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
        process.exitCode = 1;
    });