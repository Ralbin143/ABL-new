const mongoose = require("mongoose");
const { required } = require("nodemon/lib/config");

const tripSchema = new mongoose.Schema(
  {
    source: {
      type: String,
      required: true,
    },
    destination: {
      type: String,
      required: false,
    },
    scheduledDate: {
      type: String,
      required: true,
    },
    scheduledTime: {
      type: String,
      required: true,
    },
    primeTime: {
      type: Boolean,
      default: false,
      required: true,
    },
    primeTimeCost: {
      type: Number,
      default: 0,
      required: true,
    },
    distance: {
      type: String,
      required: false,
    },
    time: {
      type: String,
      required: false,
    },
    baseRate: {
      type: Number,
      required: true,
    },
    meetAndGreet: {
      type: Boolean,
      default: false,
      required: true,
    },
    meetAndGreetCost: {
      type: Number,
      default: false,
      required: true,
    },
    additionalSeats: {
      type: Array,
      default: [],
      required: true,
    },
    stops: {
      type: Array,
      default: [],
      required: true,
    },
    gratuity: {
      type: String,
      required: false,
    },
    gratuityAmount: {
      type: Number,
      required: false,
    },
    flightInformation: { type: String, required: false },
    shortDescription: { type: String, required: false },
    status: { type: String, default: "Pending", required: false },
  },
  { _id: true }
);

const UnPaidTripSchema = new mongoose.Schema({
  no: {
    type: Number,
    required: true,
  },
  tripNo: {
    type: String,
    required: true,
  },
  bookingSource: {
    type: String,
    enum: ["Mobile", "Web", "Admin"],
    required: false,
  },
  customerId: {
    type: String,
    required: true,
  },
  rideType: {
    type: String,
    required: true,
  },
  vehicleId: { type: mongoose.Schema.ObjectId, required: false },
  tripdata: [tripSchema],
  tripOccasion: { type: String, required: false },
  tripOccasionDetails: { type: String, required: false },
  noOfBags: { type: String, required: false },
  noOfPassengers: { type: String, required: false },
  carryOnBagsCount: { type: String, required: false },
  checkedBagCount: { type: String, required: false },
  customerName: {
    type: String,
    required: false,
  },
  subTotal: { type: Number, required: false },
  tax: { type: Number, required: false },
  discount: {
    type: String,
    required: false,
  },
  gratuityFinalAmount: { type: Number, required: false },
  grandTotal: { type: Number, required: false },
  returnViaSameRoute: { type: Boolean, default: false, required: false },
  additionalPassengerDetails: { type: Array, required: false },
});

module.exports = mongoose.model("unpaid_trips", UnPaidTripSchema);
