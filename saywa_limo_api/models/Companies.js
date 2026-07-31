const mongoose = require("mongoose");

const CompanySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: false },
    address: { type: String, required: false },
    billingEmail: { type: String, required: true },
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
      required: true,
    },
    paymentTerms: { type: String, default: "Net 30", required: false },
    notes: { type: String, required: false },
    createdBy: { type: mongoose.Schema.ObjectId, required: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("companies", CompanySchema);
