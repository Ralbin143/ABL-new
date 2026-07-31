const mongoose = require("mongoose");
const { required } = require("nodemon/lib/config");

const tripSchema = new mongoose.Schema(
  {
    source: { type: String, required: true },
    destination: { type: String, required: false },
    scheduledDate: { type: String, required: true },
    scheduledTime: { type: String, required: true },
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
    distance: { type: String, required: false },
    time: { type: String, required: false },
    baseRate: { type: Number, required: true },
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
    gratuity: { type: String, required: false },
    gratuityAmount: { type: Number, required: false },
    flightInformation: { type: String, required: false },
    shortDescription: { type: String, required: false },
    status: { type: String, default: "Pending", required: false },
    driverId: { type: mongoose.Schema.ObjectId, required: false },
    calendarEventId: { type: String, default: "", required: false },
  },
  { _id: true }
);

const UnPaidTripSchema = new mongoose.Schema({
  no: { type: Number, required: true },
  tripNo: { type: String, required: true },
  bookingSource: {
    type: String,
    enum: ["Mobile", "Web", "Admin", "Company"],
    required: false,
  },
  customerId: { type: String, required: false },
  companyId: { type: mongoose.Schema.ObjectId, ref: "companies", required: false },
  companyEmployeeId: {
    type: mongoose.Schema.ObjectId,
    ref: "company_employees",
    required: false,
  },
  bookedByCompanyUserId: {
    type: mongoose.Schema.ObjectId,
    ref: "company_users",
    required: false,
  },
  rideType: { type: String, required: true },
  vehicleId: { type: mongoose.Schema.ObjectId, required: false },
  packageId: { type: mongoose.Schema.ObjectId, required: false },
  tripdata: [tripSchema],
  tripOccasion: { type: String, required: false },
  tripOccasionDetails: { type: String, required: false },
  noOfBags: { type: String, required: false },
  noOfPassengers: { type: String, required: false },
  carryOnBagsCount: { type: String, required: false },
  checkedBagCount: { type: String, required: false },
  customerName: { type: String, required: false },
  subTotal: { type: Number, required: false },
  tax: { type: Number, required: false },
  gratuityFinalAmount: { type: Number, required: false },
  grandTotal: { type: Number, required: false },
  tripStatus: { type: String, default: "Pending", required: false },
  discount: { type: String, required: false },
  paymentStatus: { type: String, default: "Unpaid", required: true },
  paymentId: { type: String, required: true },
  paymentReference: { type: String, required: true },
  paymentMethod: { type: String, required: false },
  paidAt: { type: Date, required: false },
  pendingPaymentSessionId: { type: String, required: false },
  driverId: { type: mongoose.Schema.ObjectId, required: false },
  rejectionReason: { type: String, required: false },
  returnViaSameRoute: { type: Boolean, default: false, required: false },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  additionalPassengerDetails: { type: Array, required: false },
});

module.exports = mongoose.model("trips", UnPaidTripSchema);
