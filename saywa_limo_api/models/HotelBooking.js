const mongoose = require("mongoose");

const HotelBookingSchema = mongoose.Schema({
  fullName: { type: String, required: false },
  email: { type: String, required: false },
  phone: { type: String, required: false },
  comment: { type: String, required: false },
  fromLocation: { type: String, required: false },
  toLocation: { type: String, required: false },
  hotelId: { type: mongoose.Types.ObjectId, required: false },
  staffId: { type: mongoose.Types.ObjectId, required: false },
});
module.exports = mongoose.model("HotelBooking", HotelBookingSchema);
