const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

console.log("AUTH ROUTES LOADED");

const User = require("../models/User");

const router = express.Router();

// ================= REGISTER =================
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      msg: "User Registered",
      userId: user._id,
    });
  } catch (error) {
    res.status(500).json(error);
  }
});

// ================= LOGIN (MISSING था) =================
// नीचे register route के बाद paste करो

router.post("/login", (req, res) => {
  console.log("LOGIN HIT");

  res.json({
    msg: "LOGIN WORKING",
    token: "test123",
  });
 
});
module.exports = router;