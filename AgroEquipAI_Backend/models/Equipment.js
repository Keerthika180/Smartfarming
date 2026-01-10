const mongoose = require("mongoose");

const EquipmentSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: String,
  location: String,
  owner: String, // phone number
});

module.exports = mongoose.model("Equipment", EquipmentSchema);
