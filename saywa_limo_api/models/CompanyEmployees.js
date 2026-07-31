const mongoose = require("mongoose");

const CompanyEmployeeSchema = new mongoose.Schema(
  {
    companyId: {
      type: mongoose.Schema.ObjectId,
      ref: "companies",
      required: true,
    },
    customerId: {
      type: String,
      required: false, // Firebase UID / customers.user_id
    },
    name: { type: String, required: true },
    email: { type: String, required: false },
    phone: { type: String, required: false },
    employeeCode: { type: String, required: false },
    department: { type: String, required: false },
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("company_employees", CompanyEmployeeSchema);
