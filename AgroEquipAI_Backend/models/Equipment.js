

import mongoose from "mongoose";

const equipmentSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: String,
  image: String,
  status: { type: String, default: "Available" },
  ownerId: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Equipment", equipmentSchema);