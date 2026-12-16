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

if (
  !process.env.MONGO_URI ||
  !process.env.JWT_SECRET ||
  process.env.JWT_SECRET.length < 32
)
  throw new Error("Set MONGO_URI and a JWT_SECRET of at least 32 characters");
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        "upgrade-insecure-requests": null,
        "media-src": ["'self'", "blob:"],
      },
    },
  }),
);
app.use(express.json({ limit: "100kb" }));
app.use("/api/coach", require("./coach"));
app.use(
  "/api/auth",
  require("express-rate-limit").rateLimit({
    limit: 30,
    windowMs: 600000,
    message: { message: "Too many attempts. Please wait ten minutes." },
  }),
  authRoutes,
);
app.use("/api/users", userRoutes);
app.use("/api/lessons", lessonRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/quizzes", quizRoutes);

if (process.env.SERVE_CLIENT === "true") {
  const path = require("path");
  const root = path.resolve(__dirname, "../dist");
  app.use(express.static(root));
  app.get("/api/{*path}", (req, res) =>
    res.status(404).json({ message: "Unknown endpoint" }),
  );
  app.get("/{*path}", (req, res) =>
    res.sendFile(path.join(root, "index.html")),
  );
}
app.get("/", (req, res) => {
  res.json({
    message: "TalkSphere API is running!",
  });
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    app.listen(PORT, "127.0.0.1", () => {
      console.log(`TalkSphere server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exitCode = 1;
  });
