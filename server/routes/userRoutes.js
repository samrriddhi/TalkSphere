const express = require("express");

const {
  updateCurrentUser,
  getCurrentUser,
} = require("../controllers/userController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/me", protect, getCurrentUser);
router.patch("/me", protect, updateCurrentUser);

router.get("/leaders", protect, async (req, res) => {
  try {
    const leaders = await require("../models/User")
      .find({ "preferences.ranked": true, xp: { $gt: 0 } })
      .sort({ xp: -1, username: 1 })
      .limit(50)
      .select("username level xp -_id")
      .lean();
    res.json({ leaders });
  } catch {
    res.status(500).json({ message: "Rankings unavailable" });
  }
});
module.exports = router;
