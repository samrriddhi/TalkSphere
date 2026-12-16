const User = require("../models/User");

const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      user,
    });
  } catch (error) {
    console.error("Get current user error:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const updateCurrentUser = async (req, res) => {
  try {
    const patch = {};
    if (["French", "Spanish"].includes(req.body.learningLanguage))
      patch.learningLanguage = req.body.learningLanguage;
    if (
      typeof req.body.name === "string" &&
      req.body.name.trim().length <= 80 &&
      req.body.name.trim()
    )
      patch.name = req.body.name.trim();
    if (Array.isArray(req.body.knownWords)) {
      if (
        req.body.knownWords.length > 1000 ||
        !req.body.knownWords.every((n) => Number.isSafeInteger(n) && n > 0)
      )
        return res.status(400).json({ message: "Invalid vocabulary IDs" });
      patch.knownWords = [...new Set(req.body.knownWords)];
    }
    for (const key of ["ranked", "reminders", "hints"]) {
      if (typeof req.body.preferences?.[key] === "boolean")
        patch["preferences." + key] = req.body.preferences[key];
    }
    if (!Object.keys(patch).length)
      return res.status(400).json({ message: "No valid profile changes" });
    const user = await User.findByIdAndUpdate(
      req.user,
      { $set: patch },
      { returnDocument: "after", runValidators: true },
    ).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.json({ user });
  } catch (error) {
    return res.status(500).json({ message: "Could not update profile" });
  }
};

module.exports = {
  updateCurrentUser,
  getCurrentUser,
};
