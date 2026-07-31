const mongoose = require("mongoose");
const { required } = require("nodemon/lib/config");

const tripSchema = new mongoose.Schema({
  no: {
    type: Number,
    required: true,
  },
  tripNo: {
    type: String,
    required: true,
  },
  invoiceId: {
    type: String,
    required: false,
  },
  source: {
    type: String,
    required: true,
  },
  destination: {
    type: String,
    required: false,
  },
  routeNo: {
    type: String,
    required: false,
  },
  customerId: {
    type: String,
    required: true,
  },
  customerName: {
    type: String,
    required: false,
  },
  vehicleId: {
    type: mongoose.Schema.ObjectId,
    required: true,
  },
  rideType: {
    type: String,
    required: true,
  },
  totalHours: {
    type: String,
    required: false,
  },

  driverId: {
    type: mongoose.Schema.ObjectId,
    required: false,
  },
  scheduledDate: {
    type: String,
    required: true,
  },

  scheduledTime: {
    type: String,
    required: false,
  },
  shortDescription: {
    type: String,
    required: false,
  },
  driverId: {
    type: mongoose.Schema.ObjectId,
    required: false,
  },
  tripStatus: {
    type: String,
    required: false,
  },
  subTotal: {
    type: String,
    required: false,
  },
  totalAmount: {
    type: String,
    required: false,
  },
  totalKms: {
    type: String,
    required: false,
  },
  meetAndGreet: {
    type: String,
    default: "No",
    required: false,
  },
  meetAndGreetCost: {
    type: String,
    default: "0",
    required: false,
  },
  tripOccasion: {
    type: String,
    required: false,
  },
  tripOccasionDetails: {
    type: String,
    required: false,
  },
  stops: {
    type: Array,
    required: false,
  },
  paymentStatus: {
    type: String,
    required: false,
  },
  paymentId: {
    type: String,
    required: false,
  },
  paymentReference: {
    type: String,
    required: false,
  },
  paymentMode: {
    type: String,
    required: false,
  },
  noOfPassengers: {
    type: String,
    default: "1",
    required: false,
  },
  noOfBags: {
    type: String,
    required: false,
  },
  signature: {
    type: String,
    required: false,
  },
  documents: {
    type: Array,
    required: false,
  },
  bagType: {
    type: String,
    required: false,
  },
  flightInformation: {
    type: String,
    required: false,
  },
  needCarSeat: {
    type: String,
    required: false,
  },
  seatCount: {
    type: Array,
    required: false,
  },
  carryOnBagsCount: {
    type: String,
    required: false,
  },
  checkedBagCount: {
    type: String,
    required: false,
  },
  additionalInfo: {
    type: String,
    required: false,
  },
  gratuiryTypeCash: {
    type: String,
    required: false,
  },
  gratuityAmount: {
    type: String,
    required: false,
  },
  checkInBags: {
    type: String,
    required: false,
  },
  carryBags: {
    type: String,
    required: false,
  },
  wheelChair: {
    type: String,
    required: false,
  },
  tripSource: {
    type: String,
    required: false,
  },
  nightCharge: {
    type: String,
    required: false,
  },
  discount: {
    type: String,
    required: false,
  },
  walletAmount: {
    type: Number,
    required: false,
  },
  referalCode: {
    type: String,
    required: false,
  },
  returnData: {
    type: Array,
    required: false,
  },
  returnDate: {
    type: String,
    required: false,
  },
  returnTime: {
    type: String,
    required: false,
  },
  tax: {
    type: String,
    required: false,
  },
  additionalSeats: {
    type: Array,
    required: false,
  },
  baseRate: {
    type: String,
    required: false,
  },
  packageName: {
    type: String,
    default: "",
    required: false,
  },

  returnnoOfPassengers: {
    type: String,
    required: false,
  },
  returnmeetAndGreet: {
    type: String,
    required: false,
  },
  returngratuityAmount: {
    type: String,
    required: false,
  },
  returnnoOfBags: {
    type: String,
    required: false,
  },
  returncheckedBagCount: {
    type: String,
    required: false,
  },
  returncarryOnBagsCount: {
    type: String,
    required: false,
  },
  returnneedWheelChair: {
    type: String,
    required: false,
  },
  returnseats: {
    type: Array,
    required: false,
  },
  returnCharge: {
    type: String,
    required: false,
  },
  returnViaSameRoute: {
    type: String,
    required: false,
  },
  returnNightCharge: {
    type: String,
    required: false,
  },
  gratuityFinalAmount: {
    type: String,
    required: false,
  },
  returngratuityFinalAmount: {
    type: String,
    required: false,
  },
  rejectionReason: {
    type: String,
    required: false,
  },
  hotelId: {
    type: mongoose.Schema.ObjectId,
    required: false,
  },
  staffId: {
    type: mongoose.Schema.ObjectId,
    required: false,
  },
  multicityData: {
    type: Array,
    required: false,
  },
  hotelMultiCityData: {
    type: Array,
    required: false,
  },
  mainTripCalendarEventId: {
    type: String,
    required: false,
  },
  returnTripCalendarEventId: {
    type: String,
    required: false,
  },

  primeTimeCost: {
    type: String,
    required: false,
  },

  created_at: {
    type: Date,
    default: Date.now,
    required: true,
  },
});

module.exports = mongoose.model("trips", tripSchema);
