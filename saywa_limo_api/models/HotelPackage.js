const mongoose = require("mongoose");

const HotelPackageSchema = mongoose.Schema({
  packageImage: {
    type: String,
    required: false,
  },
  hotelId: {
    type: mongoose.Types.ObjectId,
    required: true,
  },
  packageName: {
    type: String,
    required: false,
  },
  passengers: { type: String, required: false },
  description: { type: String, required: false },
  distance: { type: String, required: false },
  fromLocation: {
    type: String,
    required: false,
  },
  toLocation: {
    type: String,
    required: false,
  },
  vehicles: { type: Array, required: false },
  status: {
    type: String,
    default: "Active",
    default: true,
  },
});

module.exports = mongoose.model("hotel_package", HotelPackageSchema);
