import express from "express";
import User from "../models/User.js";

const router = express.Router();

// LOGIN
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ error: "Invalid username or password" });
    }

    // For now plain text compare (later use bcrypt)
    if (user.password !== password) {
      return res.status(401).json({ error: "Invalid username or password" });
    }

    const token = "dummy-token-" + Date.now();
    res.json({
      user: { id: user._id, username: user.username, role: user.role },
      token,
    });
  } catch (err) {
    res.status(500).json({ error: "Login failed", details: err });
  }
});

export default router;
