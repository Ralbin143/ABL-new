const tripsRepository = require("../../trips/repository/trips.repository");
const customersRepository = require("../../customers/repository/customers.repository");
const vehiclesRepository = require("../../vehicles/repository/vehicles.repository");
const Referals = require("../../../../models/Referals");
const { constructWebhookEvent } = require("../../../infrastructure/stripe");
const { sendMail } = require("../../../infrastructure/mail");
const logger = require("../../../common/logger");
const {
  sendOrderSuccessMail,
} = require("../../../../controllers/payment_webhook_controller/PaymentWebhookController");
const {
  updateToGoogleCalendar,
  deleteCalendarEvent,
} = require("../../../../controllers/Calendar/GoogleCalendarController");
const {
  sendNewOrderAdminEmailTemplate,
} = require("../../../../controllers/admin_email_templates/AdminOrderSuccessEmail");
const config = require("../../../config");

const Trips = tripsRepository.Trips;
const UnPaidTrips = tripsRepository.UnPaidTrips;
const Customers = customersRepository.model || require("../../../../models/Customers");
const VEHICLES = vehiclesRepository.model || require("../../../../models/Vehicles");

async function sendTripSuccessMailToClient(tripData) {
  logger.info("Sending trip success mail to client", { tripId: tripData?._id });
  const tripDatas = await Trips.find({ _id: tripData._id });
  const customer = await Trips.find({ _id: tripData._id }).limit(1);
  const custData = await Customers.find({
    user_id: tripData.customerId,
  }).limit(1);
  const vehicleData = await VEHICLES.find({ _id: customer[0].vehicleId });

  await sendOrderSuccessMail(
    custData[0].email,
    custData[0]?.fullName,
    tripDatas,
    custData,
    vehicleData
  );
}

async function sendTripSuccessMailToAdmin(tripData) {
  const mailOptions = {
    from: `"All Black Limo" <${config.mail.admin || process.env.ADMIN_MAIL}>`,
    to: config.mail.admin || process.env.ADMIN_MAIL,
    subject: "New Order from All Black Limo",
    text: await sendNewOrderAdminEmailTemplate({ tripId: tripData?._id }),
  };
  sendMail(mailOptions);
}

/**
 * Handle Stripe webhook event body (already verified).
 * Returns { status, body } — no Express objects.
 */
async function handleStripeWebhook({ rawBody, signature }) {
  let event;
  try {
    event = constructWebhookEvent(rawBody, signature);
  } catch (err) {
    logger.error("Webhook Error", { error: err.message });
    return { status: 400, body: `Webhook Error: ${err.message}`, raw: true };
  }

  if (event.type === "charge.refund.updated") {
    const session = event.data.object;
    const paymentId = session?.payment_intent;
    const query = { paymentReference: paymentId };
    await Trips.updateOne(query, { $set: { paymentStatus: "Refunded" } });
    const singleTrip = await Trips.findOne(query);
    const calendarIds = singleTrip?.tripdata?.map((t) => t.calendarEventId);
    calendarIds?.forEach(async (element) => {
      await deleteCalendarEvent(element);
    });
  } else if (event.type === "charge.succeeded") {
    const session = event.data.object;
    const tripId = session.metadata.tripID;
    updateToGoogleCalendar(tripId);
  } else if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const invoiceData = event.data.object.metadata || {};

    const existingTrip = await Trips.findOne({ paymentId: session.id });
    if (existingTrip) {
      logger.info("Duplicate webhook call ignored", { sessionId: session.id });
      return { status: 200, body: { received: true } };
    }

    const tripId = invoiceData.tripId;

    // Partner portal invoice(s) already exist in Trips collection
    if (
      invoiceData.source === "partner_invoice" ||
      invoiceData.source === "partner_invoice_bulk"
    ) {
      let partnerTrips = await Trips.find({
        pendingPaymentSessionId: session.id,
      });

      if (!partnerTrips.length && invoiceData.tripId) {
        const one = await Trips.findById(invoiceData.tripId);
        if (one) partnerTrips = [one];
      }

      if (!partnerTrips.length) {
        const alreadyPaid = await Trips.find({ paymentId: session.id });
        if (alreadyPaid.length) {
          logger.info("Partner invoice webhook duplicate", { sessionId: session.id });
          return { status: 200, body: { received: true } };
        }
        logger.warn("Partner invoice trip(s) not found for webhook", {
          tripId,
          sessionId: session.id,
        });
        return { status: 400, body: { error: "Trip not found" } };
      }

      const paymentReference =
        typeof session.payment_intent === "string"
          ? session.payment_intent
          : session.payment_intent?.id || session.id;

      for (const partnerTrip of partnerTrips) {
        if (partnerTrip.paymentStatus === "Paid") continue;
        if (partnerTrip.paymentStatus !== "Invoice") {
          logger.warn("Partner invoice unexpected status", {
            tripId: partnerTrip._id,
            paymentStatus: partnerTrip.paymentStatus,
          });
          continue;
        }
        partnerTrip.paymentStatus = "Paid";
        partnerTrip.paymentMethod = "Card/Online";
        partnerTrip.paymentId = session.id;
        partnerTrip.paymentReference = paymentReference;
        partnerTrip.paidAt = new Date();
        partnerTrip.pendingPaymentSessionId = undefined;
        await partnerTrip.save();
      }

      logger.info("Partner invoice(s) marked paid via Stripe", {
        count: partnerTrips.length,
        sessionId: session.id,
      });
      return { status: 200, body: { received: true } };
    }

    const tripData = await UnPaidTrips.findOne({ _id: tripId });
    if (!tripData) {
      logger.warn("Trip not found for webhook", { tripId });
      return { status: 400, body: { error: "Trip not found" } };
    }

    const newTripObj = tripData.toObject();
    delete newTripObj._id;
    const newTrip = new Trips(newTripObj);
    newTrip.paymentStatus = "Paid";
    newTrip.paymentId = session.id;
    newTrip.paymentReference = session.payment_intent;
    newTrip.paymentMethod = "Card/Online";
    newTrip.paidAt = new Date();
    await newTrip.save();
    sendTripSuccessMailToClient(newTrip);
    updateToGoogleCalendar(newTrip?._id);
    await UnPaidTrips.deleteOne({ _id: tripId });

    if (
      invoiceData.voucherCode !== "" ||
      invoiceData.voucherCode !== null ||
      invoiceData.voucherCode !== undefined
    ) {
      await Referals.updateOne(
        { referal_code: invoiceData.voucherCode },
        { status: "applied" }
      );
    }

    sendTripSuccessMailToAdmin(newTrip);
  }

  return { status: 200, body: { received: true } };
}

module.exports = {
  handleStripeWebhook,
  sendTripSuccessMailToClient,
  sendTripSuccessMailToAdmin,
};
