const mongoose = require("mongoose");

const HotelStaffActivities = mongoose.Schema({
  //   hotelId: {
  //     type: mongoose.Types.ObjectId,
  //     required: false,
  //   },
  staffId: {
    type: mongoose.Types.ObjectId,
    required: false,
  },
  activityType: {
    type: String,
    required: false,
  },
  activityDetails: {
    type: String,
    required: false,
  },
  amount: {
    type: String,
    required: false,
  },
  status: {
    type: String,
    default: "Pending",
    required: false,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});
module.exports = mongoose.model("hotel_staff_activities", HotelStaffActivities);
