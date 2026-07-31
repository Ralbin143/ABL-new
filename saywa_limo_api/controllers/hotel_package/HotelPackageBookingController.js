const Trips = require("../../models/Trips");
const Customers = require("../../models/Customers");
const {
  updateToGoogleCalendar,
} = require("../Calendar/GoogleCalendarController");
const {
  AdminOrderPaymentMailTemplate,
} = require("../email_templates/AdminOrderPaymentMailTemplate");
const { handleSendEmail } = require("../gmail_controller/GmailController");
const stripe = require("stripe")(process.env.STRIPE_KEY);

const newHotelTrip = async (req, res) => {
  try {
    const tripDataz = await Trips.find().sort({ no: -1 }).limit(1);

    const tripCount = tripDataz.length === 0 ? 0 : parseInt(tripDataz[0]?.no);
    const zeroPad = (num, places) => String(num).padStart(places, "0");
    const {
      returnnoOfPassengers,
      returnnoOfBags,
      returncarryOnBagsCount,
      returncheckedBagCount,
      returnmeetAndGreet,
      returngratuityAmount,
      returnseats,
      returnCharge,
      returnViaSameRoute,
      returnNightCharge,
      returnDate,
      returnTime,
      gratuityFinalAmount,
      returngratuityFinalAmount,
      packageName,
      hotelMultiCityData,
    } = req.body;

    const tripData = new Trips({
      no: tripCount + 1,
      tripNo: zeroPad(tripCount + 1, 4),
      rideType: req.body.rideType,
      source: req.body.source,
      destination: req.body.destination,
      scheduledDate: req.body.scheduledDate,
      scheduledTime: req.body.scheduledTime,
      noOfPassengers: req.body.noOfPassengers,
      meetAndGreet: req.body.meetAndGreet,
      gratuityAmount: req.body.gratuity,
      noOfBags: req.body.noOfBags,
      checkedBagCount: req.body.checkInBags,
      carryOnBagsCount: req.body.carryBags,
      flightInformation: req.body.flightInformation,
      shortDescription: req.body.shortDescription,
      baseRate: req.body.baseRate,
      tripStatus: "Pending",
      tripSource: "Hotel",
      wheelChair: req.body.wheelChair,
      vehicleId: req.body.vehicleId,
      totalAmount: parseInt(req.body.totalAmount),
      tax: req.body.tax,
      discount: req.body.discount,
      customerId: req.body.customerId,
      customerName: req.body.customerName,
      paymentStatus: "",
      paymentMode: "Online",
      nightCharge: "0",
      returngratuityFinalAmount: "0",
      paymentMode: "",
      gratuityFinalAmount,
      hotelMultiCityData: hotelMultiCityData,
      multicityData: hotelMultiCityData,

      paymentReference: req.body.paymentReference,
      tripOccasion: req.body.tripOccassion,
      tripOccasionDetails: req.body.tripOccasionDetails,
      totalKms: req.body.totalKms,
      stops: JSON.stringify(req.body.stops),
      totalHours: req.body.totalHours,
      bagType: req.body.bagType,
      needCarSeat: req.body.needCarSeat,
      seatCount: req.body.seatCount,
      additionalInfo: req.body.additionalInfo,
      gratuiryTypeCash: req.body.gratuiryTypeCash,
      packageName,
      hotelId: req.body.hotelId,
      staffId: req.body.staffId,

      returnDate,
      returnTime,
      returnnoOfPassengers,
      returnnoOfBags,
      returncarryOnBagsCount,
      returncheckedBagCount,
      returnmeetAndGreet,
      returngratuityAmount: returngratuityAmount || "0",
      returnseats: JSON.stringify(returnseats),
      returnCharge,
      returnViaSameRoute,
      returnNightCharge,
    });
    const tripDATA = await tripData.save();
    const paymentIntent = await stripe.paymentIntents.create({
      amount: parseInt(req.body.totalAmount) * 100,
      currency: "USD",
      receipt_email: req.body.emailId,

      metadata: {
        custName: tripDATA.customerName,
        source: req.body.source,
        destination: req.body.destination,
        tripID: tripDATA._id.toString(),
        tripNo: tripDATA.tripNo,
      },
      description: `Payment for trip ${zeroPad(tripCount + 1, 4).toString()}`,
    });
    var userName = tripDATA.customerName;
    var custData = await Customers.find({ user_id: req.body.customerId });
    tripID = paymentIntent._id;
    if (paymentIntent.error) {
      console.error("Stripe API error:", paymentIntent.error);
    } else {
    }

    const mailOptionssss = {
      from: `"All Black Limo" <${process.env.CONTACT_EMAIL}>`,
      to: custData[0]?.email,
      subject: "New Order from All Black Limo",
      text: await AdminOrderPaymentMailTemplate(
        userName,
        req.body.totalAmount,
        zeroPad(tripCount + 1, 4),
        req.body.source,
        req.body.destination,
        tripDATA?._id,
        paymentIntent?.client_secret
      ),
    };
    handleSendEmail(mailOptionssss);
    updateToGoogleCalendar(tripDATA._id);
    return res.status(200).json([]);
  } catch (error) {
    return res.status(500).json(error);
  }
};

module.exports = { newHotelTrip };
