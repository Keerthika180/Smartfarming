const express = require("express");
const router = express.Router();
const Equipment = require("../models/Equipment");

// ADD EQUIPMENT
router.post("/add", async (req, res) => {
  try {
    console.log("ADD EQUIPMENT HIT", req.body);

    const equipment = new Equipment({
      name: req.body.name,
      category: req.body.category,
      price: req.body.price,
      location: req.body.location,
      owner: req.body.owner,
    });

    await equipment.save();

    res.json({ success: true });
  } catch (error) {
    console.log("ADD EQUIPMENT ERROR:", error);
    res.status(500).json({ success: false });
  }
});

module.exports = router;
