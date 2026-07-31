const mongoose = require("mongoose");
const Trips = require("../../../../models/Trips");

const PAYMENT_METHODS = ["Cash/Check", "Card/Online"];

/**
 * Settle a corporate invoice trip as Paid.
 */
async function settleInvoiceTrip({
  tripId,
  paymentMethod,
  companyId,
  paymentId,
  paymentReference,
}) {
  if (!tripId || !mongoose.Types.ObjectId.isValid(tripId)) {
    return { error: { status: 400, message: "Valid tripId required." } };
  }

  if (!PAYMENT_METHODS.includes(paymentMethod)) {
    return {
      error: {
        status: 400,
        message: 'paymentMethod must be "Cash/Check" or "Card/Online".',
      },
    };
  }

  const trip = await Trips.findById(tripId);
  if (!trip) {
    return { error: { status: 404, message: "Trip not found." } };
  }
  if (!trip.companyId) {
    return { error: { status: 400, message: "Not a company invoice trip." } };
  }
  if (companyId && String(trip.companyId) !== String(companyId)) {
    return { error: { status: 403, message: "Trip does not belong to this partner." } };
  }
  if (trip.paymentStatus === "Paid") {
    return { error: { status: 400, message: "Trip is already paid." } };
  }
  if (trip.paymentStatus !== "Invoice") {
    return {
      error: {
        status: 400,
        message: `Trip payment status must be Invoice (current: ${trip.paymentStatus}).`,
      },
    };
  }

  trip.paymentStatus = "Paid";
  trip.paymentMethod = paymentMethod;
  trip.paidAt = new Date();
  trip.pendingPaymentSessionId = undefined;
  if (paymentId) trip.paymentId = paymentId;
  if (paymentReference) trip.paymentReference = paymentReference;
  await trip.save();

  return { trip };
}

/**
 * Settle multiple invoice trips. Stops on first hard error after collecting valid IDs.
 */
async function settleInvoiceTrips({
  tripIds,
  paymentMethod,
  companyId,
  paymentId,
  paymentReference,
}) {
  const ids = Array.isArray(tripIds)
    ? [...new Set(tripIds.map((id) => String(id)).filter(Boolean))]
    : [];

  if (!ids.length) {
    return { error: { status: 400, message: "At least one tripId is required." } };
  }

  if (!PAYMENT_METHODS.includes(paymentMethod)) {
    return {
      error: {
        status: 400,
        message: 'paymentMethod must be "Cash/Check" or "Card/Online".',
      },
    };
  }

  const settled = [];
  const failures = [];

  for (const tripId of ids) {
    const result = await settleInvoiceTrip({
      tripId,
      paymentMethod,
      companyId,
      paymentId,
      paymentReference,
    });
    if (result.error) {
      failures.push({ tripId, ...result.error });
    } else {
      settled.push(result.trip);
    }
  }

  if (!settled.length) {
    const first = failures[0];
    return {
      error: {
        status: first?.status || 400,
        message: first?.message || "No trips could be settled.",
        failures,
      },
    };
  }

  return { trips: settled, failures };
}

/**
 * Load and validate open invoice trips for a company (checkout / bulk pay).
 */
async function loadOpenInvoiceTrips({ tripIds, companyId }) {
  const ids = Array.isArray(tripIds)
    ? [...new Set(tripIds.map((id) => String(id)).filter(Boolean))]
    : [];

  if (!ids.length) {
    return { error: { status: 400, message: "At least one tripId is required." } };
  }

  const invalid = ids.filter((id) => !mongoose.Types.ObjectId.isValid(id));
  if (invalid.length) {
    return { error: { status: 400, message: "One or more tripIds are invalid." } };
  }

  let companyObjectId;
  try {
    companyObjectId = new mongoose.Types.ObjectId(String(companyId));
  } catch (e) {
    return { error: { status: 400, message: "Invalid company context." } };
  }

  const trips = await Trips.find({
    _id: { $in: ids.map((id) => new mongoose.Types.ObjectId(id)) },
    companyId: companyObjectId,
    paymentStatus: "Invoice",
  });

  if (!trips.length) {
    return { error: { status: 404, message: "No open invoice trips found." } };
  }

  if (trips.length !== ids.length) {
    return {
      error: {
        status: 400,
        message: "Some selected trips are missing, already paid, or not yours.",
      },
    };
  }

  const total = trips.reduce((sum, t) => sum + Number(t.grandTotal || 0), 0);
  if (!total || total <= 0) {
    return { error: { status: 400, message: "Selected trips have no payable amount." } };
  }

  return { trips, total };
}

module.exports = {
  PAYMENT_METHODS,
  settleInvoiceTrip,
  settleInvoiceTrips,
  loadOpenInvoiceTrips,
};
