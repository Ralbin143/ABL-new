const bcrypt = require("bcrypt");
const Companies = require("../../../../models/Companies");
const CompanyUsers = require("../../../../models/CompanyUsers");
const CompanyEmployees = require("../../../../models/CompanyEmployees");
const Trips = require("../../../../models/Trips");
const mongoose = require("mongoose");
const { settleInvoiceTrips } = require("../service/invoicePayment.service");

const createCompany = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      address,
      billingEmail,
      paymentTerms,
      notes,
      portalUserName,
      portalUserEmail,
      portalPassword,
      createdBy,
    } = req.body;

    if (!name || !email || !billingEmail) {
      return res.status(400).json({ message: "Name, email and billing email are required." });
    }

  if (portalUserEmail) {
      const existingUser = await CompanyUsers.findOne({
        email: portalUserEmail.toLowerCase().trim(),
      });
      if (existingUser) {
        return res.status(400).json({ message: "Portal user email already exists." });
      }
    }

    const company = await Companies.create({
      name,
      email,
      phone,
      address,
      billingEmail,
      paymentTerms: paymentTerms || "Net 30",
      notes,
      status: "Active",
      createdBy: createdBy || undefined,
    });

    let portalUser = null;
    if (portalUserEmail && portalPassword) {
      const salt = await bcrypt.genSalt(8);
      const hashedPassword = await bcrypt.hash(portalPassword, salt);
      portalUser = await CompanyUsers.create({
        companyId: company._id,
        name: portalUserName || name,
        email: portalUserEmail.toLowerCase().trim(),
        password: hashedPassword,
        role: "company_admin",
        status: "Active",
      });
    }

    return res.status(200).json({
      message: "Partner created successfully",
      data: company,
      portalUser: portalUser
        ? { _id: portalUser._id, email: portalUser.email, name: portalUser.name }
        : null,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message || error });
  }
};

const listCompanies = async (req, res) => {
  try {
    const { searchKey = "", page = 1, per_page = 20 } = req.body;
    const filter = {};
    if (searchKey) {
      filter.$or = [
        { name: { $regex: searchKey, $options: "i" } },
        { email: { $regex: searchKey, $options: "i" } },
        { billingEmail: { $regex: searchKey, $options: "i" } },
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(per_page);
    const [data, total] = await Promise.all([
      Companies.find(filter).sort({ createdAt: -1 }).skip(skip).limit(parseInt(per_page)),
      Companies.countDocuments(filter),
    ]);

    return res.status(200).json({ data, total, page: parseInt(page), per_page: parseInt(per_page) });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message || error });
  }
};

const getCompany = async (req, res) => {
  try {
    const { id } = req.body;
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Valid partner id required." });
    }

    const company = await Companies.findById(id);
    if (!company) {
      return res.status(404).json({ message: "Partner not found." });
    }

    const portalUsers = await CompanyUsers.find({ companyId: id }).select("-password");
    const employeeCount = await CompanyEmployees.countDocuments({ companyId: id });

    const invoiceAgg = await Trips.aggregate([
      {
        $match: {
          companyId: new mongoose.Types.ObjectId(id),
          paymentStatus: "Invoice",
        },
      },
      {
        $group: {
          _id: null,
          outstandingTotal: { $sum: "$grandTotal" },
          count: { $sum: 1 },
        },
      },
    ]);

    return res.status(200).json({
      data: company,
      portalUsers,
      employeeCount,
      outstanding: invoiceAgg[0] || { outstandingTotal: 0, count: 0 },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message || error });
  }
};

const updateCompany = async (req, res) => {
  try {
    const { id, name, email, phone, address, billingEmail, paymentTerms, notes, status } =
      req.body;

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Valid partner id required." });
    }

    const update = {};
    if (name !== undefined) update.name = name;
    if (email !== undefined) update.email = email;
    if (phone !== undefined) update.phone = phone;
    if (address !== undefined) update.address = address;
    if (billingEmail !== undefined) update.billingEmail = billingEmail;
    if (paymentTerms !== undefined) update.paymentTerms = paymentTerms;
    if (notes !== undefined) update.notes = notes;
    if (status !== undefined) update.status = status;

    const company = await Companies.findByIdAndUpdate(id, update, { new: true });
    if (!company) {
      return res.status(404).json({ message: "Partner not found." });
    }

    return res.status(200).json({ message: "Partner updated", data: company });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message || error });
  }
};

const createPortalUser = async (req, res) => {
  try {
    const { companyId, name, email, password } = req.body;

    if (!companyId || !name || !email || !password) {
      return res.status(400).json({ message: "companyId, name, email and password are required." });
    }

    const company = await Companies.findById(companyId);
    if (!company) {
      return res.status(404).json({ message: "Partner not found." });
    }

    const existing = await CompanyUsers.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(400).json({ message: "Email already in use." });
    }

    const salt = await bcrypt.genSalt(8);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await CompanyUsers.create({
      companyId,
      name,
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role: "company_admin",
      status: "Active",
    });

    return res.status(200).json({
      message: "Portal user created",
      data: { _id: user._id, name: user.name, email: user.email, status: user.status },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message || error });
  }
};

const resetPortalPassword = async (req, res) => {
  try {
    const { userId, password } = req.body;
    if (!userId || !password) {
      return res.status(400).json({ message: "userId and password are required." });
    }

    const salt = await bcrypt.genSalt(8);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await CompanyUsers.findByIdAndUpdate(
      userId,
      { password: hashedPassword },
      { new: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "Portal user not found." });
    }

    return res.status(200).json({ message: "Password updated", data: user });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message || error });
  }
};

const togglePortalUserStatus = async (req, res) => {
  try {
    const { userId, status } = req.body;
    if (!userId || !["Active", "Inactive"].includes(status)) {
      return res.status(400).json({ message: "userId and valid status required." });
    }

    const user = await CompanyUsers.findByIdAndUpdate(userId, { status }, { new: true }).select(
      "-password"
    );
    if (!user) {
      return res.status(404).json({ message: "Portal user not found." });
    }

    return res.status(200).json({ message: "Status updated", data: user });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message || error });
  }
};

const getCompanyTrips = async (req, res) => {
  try {
    const { companyId, paymentStatus, page = 1, per_page = 20 } = req.body;
    if (!companyId || !mongoose.Types.ObjectId.isValid(companyId)) {
      return res.status(400).json({ message: "Valid companyId required." });
    }

    const filter = { companyId: new mongoose.Types.ObjectId(companyId) };
    if (paymentStatus) filter.paymentStatus = paymentStatus;

    const skip = (parseInt(page) - 1) * parseInt(per_page);
    const [data, total] = await Promise.all([
      Trips.find(filter).sort({ createdAt: -1 }).skip(skip).limit(parseInt(per_page)),
      Trips.countDocuments(filter),
    ]);

    return res.status(200).json({ data, total });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message || error });
  }
};

const markInvoicePaid = async (req, res) => {
  try {
    const { tripId, tripIds, paymentMethod } = req.body;
    const ids = Array.isArray(tripIds) && tripIds.length
      ? tripIds
      : tripId
        ? [tripId]
        : [];

    const result = await settleInvoiceTrips({ tripIds: ids, paymentMethod });
    if (result.error) {
      return res.status(result.error.status).json({
        message: result.error.message,
        failures: result.error.failures,
      });
    }
    return res.status(200).json({
      message:
        result.trips.length === 1
          ? "Invoice marked as paid"
          : `${result.trips.length} invoices marked as paid`,
      data: result.trips.length === 1 ? result.trips[0] : result.trips,
      failures: result.failures || [],
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message || error });
  }
};

module.exports = {
  createCompany,
  listCompanies,
  getCompany,
  updateCompany,
  createPortalUser,
  resetPortalPassword,
  togglePortalUserStatus,
  getCompanyTrips,
  markInvoicePaid,
};
