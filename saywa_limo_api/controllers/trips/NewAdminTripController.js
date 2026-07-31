const Trips = require("../../models/Trips");
const TaxData = require("../../models/Tax");
const {
  handleSendEmail,
  handleSendEmailAttachment,
} = require("../gmail_controller/GmailController");
const {
  PaymentLinkMailTemplate,
} = require("../email_templates/PaymentLinkMailTemplate");
const { default: mongoose } = require("mongoose");
const { newInvoice } = require("../invoice/InvoiceController");
const stripe = require("stripe")(process.env.STRIPE_KEY);
const path = require("path");

const newAdminTrip = async (req, res) => {
  const CLIENT_URL = process.env.CLIENT_URL;

  const taxData = await TaxData.find();

  const tripDataz = await Trips.find().sort({ no: -1 }).limit(1);
  const tripCount = tripDataz.length === 0 ? 0 : parseInt(tripDataz[0]?.no);
  const zeroPad = (num, places) => String(num).padStart(places, "0");
  try {
    const {
      source,
      destination,
      scheduleDate,
      scheduleTime,
      nightCharge,
      meetAndGreet,
      stops,
      customerId,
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
    } = req.body;

    let tripDataInfo = [];
    tripDataInfo.push({
      source,
      destination,
      scheduledDate: scheduleDate,
      scheduledTime: scheduleTime,
      primeTime: nightCharge === "0" ? false : true,
      primeTimeCost: taxData[0]?.primeTimeCost,
      baseRate,
      meetAndGreet: meetAndGreet === "Yes" ? true : false,
      meetAndGreetCost: taxData[0]?.meetGreetCost,
      additionalSeats: seatCount,
      time: totalHours,
      stops: stops || [],
      tripOccasion,
      tripOccasionDetails,
      gratuity: parseFloat(gratuityAmount),
      gratuityAmount: gratuityFinalAmount,
      flightInformation,
      shortDescription,
    });

    if (rideType === "round-trip") {
      tripDataInfo.push({
        source: destination,
        destination: source,
        scheduledDate: returnDate,
        scheduledTime: returnTime,
        primeTime: returnNightCharge === "Day" ? false : true,
        primeTimeCost: taxData[0]?.primeTimeCost,
        baseRate: returnCharge,
        meetAndGreet: returnmeetAndGreet === "Yes" ? true : false,
        meetAndGreetCost: taxData[0]?.meetGreetCost,
        additionalSeats: returnseats,
        // time: totalHours,
        stops: stops || [],
        // tripOccasion,
        // tripOccasionDetails,
        gratuity: parseFloat(returngratuityAmount),
        gratuityAmount: parseFloat(returngratuityFinalAmount),
        flightInformation: returnFlightInfo,
        shortDescription: returnShortDescription,
      });
    }

    if (rideType === "multi-city-trip") {
      multicityData.forEach((element) => {
        tripDataInfo.push({
          source: element?.from,
          destination: element?.to,
          scheduledDate: element?.scheduledDate,
          scheduledTime: element?.scheduledTime,
          primeTime: element?.isPrimeTime === "Yes" ? true : false,
          primeTimeCost: element?.primeTimeCost,
          baseRate: element?.baseRate || 0,
          meetAndGreet: element?.meetAndGreet === "Yes" ? true : false,
          meetAndGreetCost: taxData[0]?.meetGreetCost,
          additionalSeats: element?.additionalSeats,
          // time: totalHours,
          // stops: stops || [],
          // tripOccasion,
          // tripOccasionDetails,
          gratuity: parseFloat(element?.gratuity),

          gratuityAmount: parseFloat(element?.gratuity),
          flightInformation: element?.flightInformation || "",
          shortDescription: element?.shortDescription || "",
        });
      });
    }

    const newTrip = await Trips.create({
      no: tripCount + 1,
      tripNo: zeroPad(tripCount + 1, 4),
      bookingSource: "Admin",
      customerId,
      rideType,
      noOfBags,
      noOfPassengers,
      tripOccasion,
      tripOccasionDetails,
      carryOnBagsCount: carryBags,
      checkedBagCount: checkInBags,
      vehicleId,
      tripdata: tripDataInfo,
      paymentId: "-",
      paymentReference: "-",
      subTotal,
      tax,
      //   gratuityFinalAmount,
      grandTotal: totalAmount,
      discount,
      additionalPassengerDetails,
    });

    updatePaymentDetails(newTrip?._id);

    return res.status(200).json([]);
  } catch (error) {
    console.log(error);

    return res.status(500).json(error);
  }
};

const updatePaymentDetails = async (id) => {
  const pipeLine = [
    {
      $match: {
        _id: new mongoose.Types.ObjectId(id),
      },
    },

    {
      $lookup: {
        from: "customers",
        localField: "customerId",
        foreignField: "user_id",
        as: "customerdata",
      },
    },
  ];

  const tripDatas = await Trips.aggregate(pipeLine);
  const fullName = tripDatas[0]?.customerdata[0]?.fullName;
  const custEmail = tripDatas[0]?.customerdata[0]?.email;
  const totalAmount = tripDatas[0]?.grandTotal;
  const tripNo = tripDatas[0]?.tripNo;

  const paymentIntent = await stripe.paymentIntents.create({
    amount: parseInt(totalAmount) * 100,
    currency: "USD",
    receipt_email: custEmail,

    metadata: {
      custName: fullName,
      tripID: tripDatas[0]._id.toString(),
      tripNo: tripDatas[0]?.tripNo,
    },
    description: `Payment for trip ${tripDatas[0]?.tripNo}`,
  });

  const client_secret = paymentIntent?.client_secret;
  const _id = tripDatas[0]?._id;

  await newInvoice({ tripId: tripDatas[0]?._id });

  const mailOptions = {
    from: `"All Black Limo" <${process.env.NO_REPLY}>`,
    to: custEmail,
    subject: "New Booking",
    text: PaymentLinkMailTemplate(
      fullName,
      totalAmount,
      tripNo,
      "source",
      "destination",
      _id,
      client_secret
    ),
    attachments: [
      {
        filename: "invoice.pdf",
        path: path.join(__dirname, "../invoice/invoice.pdf"),
        contentType: "application/pdf",
      },
    ],
  };
  handleSendEmailAttachment(mailOptions);
  // handleSendEmail(mailOptions);
};

module.exports = { newAdminTrip };
