const mongoose = require("mongoose");

const HotelStaffs = mongoose.Schema({
  image: {
    type: Array,
    required: false,
  },
  hotelId: {
    type: mongoose.Types.ObjectId,
    required: true,
  },
  stripId: {
    type: String,
    default: "",
    required: false,
  },
  userName: {
    type: String,
    required: false,
  },
  contactNo: {
    type: String,
    required: false,
  },
  email: {
    type: String,
    required: false,
  },
  designation: {
    type: String,
    required: false,
  },
  address: {
    type: String,
    default: "",
    required: false,
  },
  accountNo: {
    type: String,
    default: "",
    required: false,
  },
  walletBalance: {
    type: Number,
    default: 0,
    required: false,
  },
  password: {
    type: String,
    required: false,
  },
});

module.exports = mongoose.model("hotel_staffs", HotelStaffs);
