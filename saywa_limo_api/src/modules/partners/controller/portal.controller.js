const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const CompanyUsers = require("../../../../models/CompanyUsers");
const Companies = require("../../../../models/Companies");
const CompanyEmployees = require("../../../../models/CompanyEmployees");
const Trips = require("../../../../models/Trips");
const TaxData = require("../../../../models/Tax");
const Vehicles = require("../../../../models/Vehicles");
const Packages = require("../../../../models/Packages");
const mongoose = require("mongoose");
const config = require("../../../config");
const stripe = require("stripe")(config.stripeKey || process.env.STRIPE_KEY);
const admin = require("firebase-admin");
const Customers = require("../../../../models/Customers");
const { newInvoice } = require("../../../../controllers/invoice/InvoiceController");
const {
  handleSendEmailAttachment,
  handleSendEmail,
} = require("../../../../controllers/gmail_controller/GmailController");
const path = require("path");
const {
  signUpWithEmailEMailTemplate,
} = require("../../../../controllers/email_templates/SignUpWithEmailEmailTemplate");
const {
  settleInvoiceTrips,
  loadOpenInvoiceTrips,
} = require("../service/invoicePayment.service");

try {
  const serviceAccount = require("../../../../all-black-limo-72492-firebase-adminsdk.json");
  if (!admin.apps.length) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  }
} catch (e) {
  console.log("Firebase admin init skipped:", e.message);
}

const splitName = (fullName = "") => {
  const parts = String(fullName).trim().split(/\s+/);
  const firstName = parts[0] || "Partner";
  const lastName = parts.slice(1).join(" ") || "Employee";
  return { firstName, lastName };
};

const generateTempPassword = () => {
  const raw = Math.random().toString(36).slice(-8);
  return `Abl${raw}!1A`;
};

/**
 * Ensure employee has a booking-engine customer account (Firebase + Stripe + customers).
 */
const ensureCustomerForEmployee = async ({
  name,
  email,
  phone,
  companyId,
  password,
}) => {
  const normalizedEmail = email.toLowerCase().trim();
  const { firstName, lastName } = splitName(name);
  const displayName = `${firstName} ${lastName}`.trim();

  const existing = await Customers.findOne({ email: normalizedEmail });
  if (existing) {
    if (companyId && !existing.companyId) {
      existing.companyId = companyId;
      existing.isPartnerEmployee = true;
      await existing.save();
    }
    return {
      customer: existing,
      created: false,
      password: null,
    };
  }

  const pwd = password && String(password).length >= 8 ? password : generateTempPassword();

  // Clean orphan firebase users with this email but no DB customer
  try {
    const userRecord = await admin.auth().getUserByEmail(normalizedEmail);
    await admin.auth().deleteUser(userRecord.uid);
  } catch (_) {
    // not found — ok
  }

  const firebaseAccount = await admin.auth().createUser({
    email: normalizedEmail,
    password: pwd,
    displayName,
  });

  const stripeCustomer = await stripe.customers.create({
    name: displayName,
    email: normalizedEmail,
    phone: phone || undefined,
  });

  const customer = await Customers.create({
    user_id: firebaseAccount.uid,
    stripeId: stripeCustomer.id,
    fullName: displayName,
    firstName,
    lastName,
    email: normalizedEmail,
    contact_no: phone || "",
    companyId,
    isPartnerEmployee: true,
    customerStatus: "active",
    documentStatus: "",
  });

  try {
    const mailData = signUpWithEmailEMailTemplate({
      customerName: displayName,
    });
    const emailData = {
      from: process.env.NO_REPLY || process.env.CONTACT_EMAIL,
      to: normalizedEmail,
      subject: "Welcome to All Black Limo – Your Account Has Been Created",
      text: `<div>
        ${mailData}
        <p>You can sign in to the booking site with:</p>
        <p><strong>Email:</strong> ${normalizedEmail}<br/>
        <strong>Temporary password:</strong> ${pwd}</p>
        <p>Please change your password after first login.</p>
      <div>`,
    };
    handleSendEmail(emailData);
  } catch (mailErr) {
    console.log("Welcome email skipped:", mailErr?.message || mailErr);
  }

  return {
    customer,
    created: true,
    password: pwd,
  };
};

const companyLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const user = await CompanyUsers.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    if (user.status !== "Active") {
      return res.status(401).json({ message: "Account is inactive." });
    }

    const company = await Companies.findById(user.companyId);
    if (!company || company.status !== "Active") {
      return res.status(401).json({ message: "Partner account is inactive." });
    }

    const valid = bcrypt.compareSync(password, user.password);
    if (!valid) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const token = jwt.sign(
      {
        id: user._id,
        companyId: user.companyId,
        type: "company",
        role: user.role,
      },
      config.jwtPrivateKey,
      { expiresIn: "8h" }
    );

    return res.status(200).json({
      token,
      message: "Login Success",
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        companyId: company._id,
        companyName: company.name,
        paymentTerms: company.paymentTerms,
      },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message || error });
  }
};

const getPortalMe = async (req, res) => {
  try {
    return res.status(200).json({
      data: {
        user: {
          _id: req.companyUser._id,
          name: req.companyUser.name,
          email: req.companyUser.email,
          role: req.companyUser.role,
        },
        company: req.company,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || error });
  }
};

const listEmployees = async (req, res) => {
  try {
    const { searchKey = "", status, page = 1, per_page = 50 } = req.body;
    const filter = { companyId: req.companyId };
    if (status) filter.status = status;
    if (searchKey) {
      filter.$or = [
        { name: { $regex: searchKey, $options: "i" } },
        { email: { $regex: searchKey, $options: "i" } },
        { employeeCode: { $regex: searchKey, $options: "i" } },
        { department: { $regex: searchKey, $options: "i" } },
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(per_page);
    const [data, total] = await Promise.all([
      CompanyEmployees.find(filter).sort({ createdAt: -1 }).skip(skip).limit(parseInt(per_page)),
      CompanyEmployees.countDocuments(filter),
    ]);

    return res.status(200).json({ data, total });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message || error });
  }
};

const createEmployee = async (req, res) => {
  try {
    const { name, email, phone, employeeCode, department, password } = req.body;
    if (!name) {
      return res.status(400).json({ message: "Employee name is required." });
    }
    if (!email) {
      return res.status(400).json({
        message: "Employee email is required to create a booking account.",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingEmp = await CompanyEmployees.findOne({
      companyId: req.companyId,
      email: normalizedEmail,
    });
    if (existingEmp) {
      return res.status(400).json({
        message: "An employee with this email already exists for your partner account.",
      });
    }

    const { customer, created, password: tempPassword } = await ensureCustomerForEmployee({
      name,
      email: normalizedEmail,
      phone,
      companyId: req.companyId,
      password,
    });

    const employee = await CompanyEmployees.create({
      companyId: req.companyId,
      customerId: customer.user_id,
      name,
      email: normalizedEmail,
      phone,
      employeeCode,
      department,
      status: "Active",
    });

    return res.status(200).json({
      message: created
        ? "Employee created and registered as a customer for the booking engine"
        : "Employee created and linked to existing customer account",
      data: employee,
      customerCreated: created,
      // Only return temp password when newly created and auto-generated
      temporaryPassword: created && !password ? tempPassword : undefined,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: error?.errorInfo?.message || error.message || error,
    });
  }
};

const updateEmployee = async (req, res) => {
  try {
    const { id, name, email, phone, employeeCode, department, status } = req.body;
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Valid employee id required." });
    }

    const employee = await CompanyEmployees.findOne({ _id: id, companyId: req.companyId });
    if (!employee) {
      return res.status(404).json({ message: "Employee not found." });
    }

    if (name !== undefined) employee.name = name;
    if (email !== undefined) employee.email = email?.toLowerCase()?.trim();
    if (phone !== undefined) employee.phone = phone;
    if (employeeCode !== undefined) employee.employeeCode = employeeCode;
    if (department !== undefined) employee.department = department;
    if (status !== undefined) employee.status = status;

    // If still not linked to a customer and email is present, create/link account
    if (!employee.customerId && employee.email) {
      const { customer } = await ensureCustomerForEmployee({
        name: employee.name,
        email: employee.email,
        phone: employee.phone,
        companyId: req.companyId,
      });
      employee.customerId = customer.user_id;
    } else if (employee.customerId) {
      // Keep booking-engine customer profile in sync
      const { firstName, lastName } = splitName(employee.name);
      await Customers.findOneAndUpdate(
        { user_id: employee.customerId },
        {
          $set: {
            fullName: employee.name,
            firstName,
            lastName,
            email: employee.email,
            contact_no: employee.phone || "",
            companyId: req.companyId,
            isPartnerEmployee: true,
          },
        }
      );
    }

    await employee.save();
    return res.status(200).json({ message: "Employee updated", data: employee });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: error?.errorInfo?.message || error.message || error,
    });
  }
};

const getDashboard = async (req, res) => {
  try {
    const companyId = req.companyId;

    const upcoming = await Trips.find({
      companyId,
      tripStatus: { $nin: ["Complete", "Cancelled", "Rejected"] },
    })
      .sort({ createdAt: -1 })
      .limit(10);

    const invoiceAgg = await Trips.aggregate([
      {
        $match: {
          companyId: new mongoose.Types.ObjectId(companyId),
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

    const tripCounts = await Trips.aggregate([
      { $match: { companyId: new mongoose.Types.ObjectId(companyId) } },
      { $group: { _id: "$tripStatus", count: { $sum: 1 } } },
    ]);

    const employeeCount = await CompanyEmployees.countDocuments({
      companyId,
      status: "Active",
    });

    return res.status(200).json({
      upcoming,
      outstanding: invoiceAgg[0] || { outstandingTotal: 0, count: 0 },
      tripCounts,
      employeeCount,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message || error });
  }
};

const listTrips = async (req, res) => {
  try {
    const { paymentStatus, tripStatus, page = 1, per_page = 20, searchKey = "" } = req.body;
    const filter = { companyId: req.companyId };
    if (paymentStatus) filter.paymentStatus = paymentStatus;
    if (tripStatus) filter.tripStatus = tripStatus;
    if (searchKey) {
      filter.$or = [
        { tripNo: { $regex: searchKey, $options: "i" } },
        { customerName: { $regex: searchKey, $options: "i" } },
      ];
    }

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

const getTrip = async (req, res) => {
  try {
    const { id } = req.body;
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Valid trip id required." });
    }

    const trip = await Trips.findOne({ _id: id, companyId: req.companyId });
    if (!trip) {
      return res.status(404).json({ message: "Trip not found." });
    }

    return res.status(200).json({ data: trip });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message || error });
  }
};

const cancelTrip = async (req, res) => {
  try {
    const { id, reason } = req.body;
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Valid trip id required." });
    }

    const trip = await Trips.findOne({ _id: id, companyId: req.companyId });
    if (!trip) {
      return res.status(404).json({ message: "Trip not found." });
    }

    if (["Complete", "Cancelled", "Onboard"].includes(trip.tripStatus)) {
      return res.status(400).json({ message: "This trip cannot be cancelled." });
    }

    trip.tripStatus = "Cancelled";
    trip.rejectionReason = reason || "Cancelled by company";
    await trip.save();

    return res.status(200).json({ message: "Trip cancelled", data: trip });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message || error });
  }
};

const getBilling = async (req, res) => {
  try {
    const { page = 1, per_page = 50 } = req.body;
    const filter = { companyId: req.companyId, paymentStatus: "Invoice" };
    const skip = (parseInt(page) - 1) * parseInt(per_page);

    const [data, total] = await Promise.all([
      Trips.find(filter).sort({ createdAt: -1 }).skip(skip).limit(parseInt(per_page)),
      Trips.countDocuments(filter),
    ]);

    const sumAgg = await Trips.aggregate([
      {
        $match: {
          companyId: new mongoose.Types.ObjectId(req.companyId),
          paymentStatus: "Invoice",
        },
      },
      { $group: { _id: null, outstandingTotal: { $sum: "$grandTotal" } } },
    ]);

    return res.status(200).json({
      data,
      total,
      outstandingTotal: sumAgg[0]?.outstandingTotal || 0,
      paymentTerms: req.company.paymentTerms,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message || error });
  }
};

const markBillingPaid = async (req, res) => {
  try {
    const { tripId, tripIds, paymentMethod } = req.body;
    if (paymentMethod !== "Cash/Check") {
      return res.status(400).json({
        message:
          'Use Cash/Check for offline settlement, or Card/Online checkout for card payments.',
      });
    }

    const ids = Array.isArray(tripIds) && tripIds.length
      ? tripIds
      : tripId
        ? [tripId]
        : [];

    const result = await settleInvoiceTrips({
      tripIds: ids,
      paymentMethod,
      companyId: req.companyId,
    });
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

const createBillingCheckout = async (req, res) => {
  try {
    const { tripId, tripIds } = req.body;
    const ids = Array.isArray(tripIds) && tripIds.length
      ? tripIds
      : tripId
        ? [tripId]
        : [];

    const loaded = await loadOpenInvoiceTrips({
      tripIds: ids,
      companyId: req.companyId,
    });
    if (loaded.error) {
      return res.status(loaded.error.status).json({ message: loaded.error.message });
    }

    const { trips, total } = loaded;

    const portalBase =
      config.partnerPortalUrl ||
      process.env.PARTNER_PORTAL_URL ||
      config.clientUrl ||
      process.env.CLIENT_URL ||
      "";

    if (!portalBase) {
      return res.status(500).json({
        message: "PARTNER_PORTAL_URL is not configured.",
      });
    }

    if (!config.stripeKey && !process.env.STRIPE_KEY) {
      return res.status(500).json({ message: "Stripe is not configured (STRIPE_KEY)." });
    }

    const unitAmount = Math.round(Number(total) * 100);
    if (!Number.isFinite(unitAmount) || unitAmount < 50) {
      return res.status(400).json({
        message: "Payable amount must be at least $0.50.",
      });
    }

    const isBulk = trips.length > 1;
    const label = isBulk
      ? `Partner invoices (${trips.length} trips)`
      : `Invoice ${trips[0].tripNo || trips[0]._id}`;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            unit_amount: unitAmount,
            product_data: { name: label },
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      metadata: {
        tripId: String(trips[0]._id),
        companyId: String(req.companyId),
        source: isBulk ? "partner_invoice_bulk" : "partner_invoice",
        tripCount: String(trips.length),
      },
      success_url: `${portalBase.replace(/\/$/, "")}/billing?paid=1`,
      cancel_url: `${portalBase.replace(/\/$/, "")}/billing?cancel=1`,
    });

    await Trips.updateMany(
      { _id: { $in: trips.map((t) => t._id) } },
      { $set: { pendingPaymentSessionId: session.id } }
    );

    return res.status(200).json({
      url: session.url,
      sessionId: session.id,
      tripCount: trips.length,
      total,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: error?.message || "Stripe checkout failed",
      type: error?.type,
      code: error?.code,
    });
  }
};

const listVehicles = async (req, res) => {
  try {
    const data = await Vehicles.find({
      $or: [{ status: "Live" }, { status: "live" }, { status: { $exists: false } }],
    })
      .sort({ vehicleName: 1 })
      .lean();

    // Prefer Live vehicles; if none match status, return all so booking still works
    let result = data;
    if (!result.length) {
      result = await Vehicles.find({}).sort({ vehicleName: 1 }).lean();
    }

    return res.status(200).json({ data: result });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message || error });
  }
};

const listBookingMeta = async (req, res) => {
  try {
    const [taxRows, packages] = await Promise.all([
      TaxData.find().lean(),
      Packages.find({
        $or: [{ status: "Active" }, { status: "active" }, { status: true }],
      })
        .sort({ packageName: 1 })
        .lean()
        .catch(() => []),
    ]);

    let packageList = packages;
    if (!packageList.length) {
      packageList = await Packages.find({}).lean().catch(() => []);
    }

    return res.status(200).json({
      tax: taxRows[0] || null,
      packages: packageList,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message || error });
  }
};

const createCompanyTrip = async (req, res) => {
  try {
    const taxData = await TaxData.find();
    const tripDataz = await Trips.find().sort({ no: -1 }).limit(1);
    const tripCount = tripDataz.length === 0 ? 0 : parseInt(tripDataz[0]?.no);
    const zeroPad = (num, places) => String(num).padStart(places, "0");

    const {
      source,
      destination,
      scheduleDate,
      scheduleTime,
      nightCharge,
      meetAndGreet,
      stops,
      rideType,
      noOfBags,
      noOfPassengers,
      checkInBags,
      carryBags,
      vehicleId,
      totalAmount,
      seatCount,
      gratuityFinalAmount,
      gratuityAmount,
      flightInformation,
      baseRate,
      discount,
      tripOccasion,
      tripOccasionDetails,
      totalHours,
      tax,
      returnDate,
      returnTime,
      returnCharge,
      returnmeetAndGreet,
      returnseats,
      returnNightCharge,
      returngratuityFinalAmount,
      subTotal,
      returngratuityAmount,
      multicityData,
      shortDescription,
      returnFlightInfo,
      returnShortDescription,
      additionalPassengerDetails,
      companyEmployeeId,
      packageId,
    } = req.body;

    if (!companyEmployeeId || !mongoose.Types.ObjectId.isValid(companyEmployeeId)) {
      return res.status(400).json({ message: "Valid companyEmployeeId is required." });
    }

    const employee = await CompanyEmployees.findOne({
      _id: companyEmployeeId,
      companyId: req.companyId,
      status: "Active",
    });

    if (!employee) {
      return res.status(404).json({ message: "Active employee not found for this company." });
    }

    if (!rideType || !source || !scheduleDate || !scheduleTime) {
      return res.status(400).json({
        message: "rideType, source, scheduleDate and scheduleTime are required.",
      });
    }

    let tripDataInfo = [];
    tripDataInfo.push({
      source,
      destination,
      scheduledDate: scheduleDate,
      scheduledTime: scheduleTime,
      primeTime: nightCharge === "0" || nightCharge === "Day" || !nightCharge ? false : true,
      primeTimeCost: taxData[0]?.primeTimeCost || 0,
      baseRate: baseRate || 0,
      meetAndGreet: meetAndGreet === "Yes" || meetAndGreet === true,
      meetAndGreetCost: taxData[0]?.meetGreetCost || 0,
      additionalSeats: seatCount || [],
      time: totalHours,
      stops: stops || [],
      tripOccasion,
      tripOccasionDetails,
      gratuity: parseFloat(gratuityAmount) || 0,
      gratuityAmount: parseFloat(gratuityFinalAmount) || 0,
      flightInformation,
      shortDescription,
    });

    if (rideType === "round-trip") {
      tripDataInfo.push({
        source: destination,
        destination: source,
        scheduledDate: returnDate,
        scheduledTime: returnTime,
        primeTime: returnNightCharge === "Day" || !returnNightCharge ? false : true,
        primeTimeCost: taxData[0]?.primeTimeCost || 0,
        baseRate: returnCharge || 0,
        meetAndGreet: returnmeetAndGreet === "Yes" || returnmeetAndGreet === true,
        meetAndGreetCost: taxData[0]?.meetGreetCost || 0,
        additionalSeats: returnseats || [],
        stops: stops || [],
        gratuity: parseFloat(returngratuityAmount) || 0,
        gratuityAmount: parseFloat(returngratuityFinalAmount) || 0,
        flightInformation: returnFlightInfo,
        shortDescription: returnShortDescription,
      });
    }

    if (rideType === "multi-city-trip" && Array.isArray(multicityData)) {
      multicityData.forEach((element) => {
        tripDataInfo.push({
          source: element?.from,
          destination: element?.to,
          scheduledDate: element?.scheduledDate,
          scheduledTime: element?.scheduledTime,
          primeTime: element?.isPrimeTime === "Yes",
          primeTimeCost: element?.primeTimeCost || taxData[0]?.primeTimeCost || 0,
          baseRate: element?.baseRate || 0,
          meetAndGreet: element?.meetAndGreet === "Yes",
          meetAndGreetCost: taxData[0]?.meetGreetCost || 0,
          additionalSeats: element?.additionalSeats || [],
          gratuity: parseFloat(element?.gratuity) || 0,
          gratuityAmount: parseFloat(element?.gratuity) || 0,
          flightInformation: element?.flightInformation || "",
          shortDescription: element?.shortDescription || "",
        });
      });
    }

    const newTrip = await Trips.create({
      no: tripCount + 1,
      tripNo: zeroPad(tripCount + 1, 4),
      bookingSource: "Company",
      customerId: employee.customerId || `company-emp-${employee._id}`,
      companyId: req.companyId,
      companyEmployeeId: employee._id,
      bookedByCompanyUserId: req.companyUserId,
      rideType,
      noOfBags,
      noOfPassengers,
      tripOccasion,
      tripOccasionDetails,
      carryOnBagsCount: carryBags,
      checkedBagCount: checkInBags,
      vehicleId: vehicleId || undefined,
      packageId: packageId || undefined,
      tripdata: tripDataInfo,
      paymentId: "INVOICE",
      paymentReference: "CORPORATE",
      paymentStatus: "Invoice",
      subTotal: subTotal || totalAmount || 0,
      tax: tax || 0,
      gratuityFinalAmount: gratuityFinalAmount || 0,
      grandTotal: totalAmount || 0,
      discount,
      customerName: employee.name,
      additionalPassengerDetails: additionalPassengerDetails || [
        {
          name: employee.name,
          email: employee.email,
          phone: employee.phone,
        },
      ],
      tripStatus: "Pending",
    });

    try {
      await newInvoice({ tripId: newTrip._id });
      const billingTo = req.company.billingEmail || req.company.email;
      if (billingTo) {
        const mailOptions = {
          from: `"All Black Limo" <${process.env.NO_REPLY}>`,
          to: billingTo,
          subject: `Corporate Invoice – Trip #${newTrip.tripNo}`,
          text: `A new corporate booking was created for ${employee.name} (Trip #${newTrip.tripNo}). Payment terms: ${req.company.paymentTerms}. Amount: $${newTrip.grandTotal}.`,
          attachments: [
            {
              filename: "invoice.pdf",
              path: path.join(__dirname, "../invoice/invoice.pdf"),
              contentType: "application/pdf",
            },
          ],
        };
        handleSendEmailAttachment(mailOptions);
      }
    } catch (mailErr) {
      console.log("Invoice email skipped:", mailErr?.message || mailErr);
    }

    return res.status(200).json({
      message: "Corporate trip booked successfully",
      data: newTrip,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message || error });
  }
};

module.exports = {
  companyLogin,
  getPortalMe,
  listEmployees,
  createEmployee,
  updateEmployee,
  getDashboard,
  listTrips,
  getTrip,
  cancelTrip,
  getBilling,
  markBillingPaid,
  createBillingCheckout,
  listVehicles,
  listBookingMeta,
  createCompanyTrip,
};
