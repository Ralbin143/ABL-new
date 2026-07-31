const mongoose = require("mongoose");

const HomeServiceSchema = new mongoose.Schema({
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

module.exports = mongoose.model("home_service", HomeServiceSchema);
