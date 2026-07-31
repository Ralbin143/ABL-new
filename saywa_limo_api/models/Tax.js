const mongoose = require("mongoose");

const TaxSchema = new mongoose.Schema({
  value: {
    type: Number,
    default: 9,
    required: true,
  },
  welcomeDiscount: {
    type: Number,
    required: true,
    default: 0,
  },
  fourthDiscount: {
    type: Number,
    required: true,
    default: 0,
  },
  meetGreetCost: {
    type: Number,
    required: true,
    default: 0,
  },
  primeTimeCost: {
    type: Number,
    required: true,
    default: 0,
  },
  carSeatCost: {
    type: Number,
    required: true,
    default: 0,
  },
  created_at: {
    type: Date,
    default: new Date(),
    required: true,
  },
});

module.exports = mongoose.model("tax", TaxSchema);
