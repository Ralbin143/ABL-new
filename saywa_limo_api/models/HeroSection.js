const mongoose = require("mongoose");

const HeroSectionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: false,
  },
  image: {
    type: Array,
    required: false,
  },
  description: {
    type: String,
    required: false,
  },
});

module.exports = mongoose.model("hero_section", HeroSectionSchema);
