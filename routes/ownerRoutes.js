const express = require("express");
const router = express.Router();
const Owner = require("../models/Owner");
const auth = require("../middleware/authMiddleware");

router.get("/", auth, async (req, res) => {
  const owners = await Owner.find();
  res.json(owners);
});

router.post("/", auth, async (req, res) => {
  const owner = await Owner.create(req.body);
  res.json(owner);
});

// TEST route
router.get("/test", (req, res) => {
  res.send("Owners route working ✅");
});

// CREATE owner
router.post("/", async (req, res) => {
  try {
    const owner = await Owner.create(req.body);
    res.json(owner);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
