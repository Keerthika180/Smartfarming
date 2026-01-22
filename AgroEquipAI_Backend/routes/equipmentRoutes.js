

import express from "express";
import Equipment from "../models/Equipment.js";

const router = express.Router();

/* ADD EQUIPMENT */
router.post("/add", async (req, res) => {
  try {
    console.log("ADD EQUIPMENT HIT:", req.body);

    const equipment = new Equipment({
      name: req.body.name,
      category: req.body.category,
      price: req.body.price,
      image: req.body.image,
      status: req.body.status || "Available",
      ownerId: req.body.ownerId,
    });

    await equipment.save();

    res.status(201).json({
      success: true,
      message: "Equipment added successfully",
      equipment,
    });
  } catch (error) {
    console.error("ADD EQUIPMENT ERROR:", error);
    res.status(500).json({ success: false });
  }
});

/* GET ALL EQUIPMENTS (FARMER) */
router.get("/", async (req, res) => {
  try {
    const equipments = await Equipment.find({ status: "Available" });
    res.json(equipments);
  } catch (error) {
    console.error("FETCH EQUIPMENTS ERROR:", error);
    res.status(500).json({ message: "Failed to fetch equipments" });
  }
});

export default router;