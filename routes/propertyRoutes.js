const express = require("express");
const Property = require("../models/Property");

const router = express.Router();

// GET all properties
router.get("/", async (req, res) => {
  const properties = await Property.find();
  res.json(properties);
});


// ADD new property
router.post("/", async (req, res) => {
  const property = await Property.create(req.body);
  res.json(property);
});

// APPROVE / REJECT
router.patch("/:id", async (req, res) => {
  const updated = await Property.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(updated);
});

module.exports = router;
