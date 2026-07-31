const mongoose = require("mongoose");

const HotelSchema = mongoose.Schema({
  image: {
    type: Array,
    required: false,
  },
  packageName: {
    type: String,
    required: false,
  },
  commission: {
    type: String,
    required: false,
  },
  discount: {
    type: String,
    required: false,
  },
  address: {
    type: String,
    required: false,
  },
});

module.exports = mongoose.model("hotels", HotelSchema);
