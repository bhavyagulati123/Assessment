const express = require("express");
const auth = require("../middleware/auth");
const User = require("../models/User");

const router = express.Router();

router.get("/", auth, async (req, res, next) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }
    return res.json(user);
  } catch (error) {
    return next(error);
  }
});

router.put("/", auth, async (req, res, next) => {
  try {
    const { name, bio } = req.body;
    if (!name || String(name).trim().length < 2) {
      return res
        .status(400)
        .json({ message: "Name must be at least 2 characters." });
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      { name: String(name).trim(), bio: String(bio || "").trim() },
      { new: true, runValidators: true }
    ).select("-password");

    return res.json(user);
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
