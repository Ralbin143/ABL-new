const { default: mongoose } = require("mongoose");
const Trips = require("../../models/Trips");
const UnPaidTrips = require("../../models/UnPaidTrips");
const {
  deleteCalendarEvent,
  updateToGoogleCalendar,
} = require("../Calendar/GoogleCalendarController");
const { newInvoice } = require("../invoice/InvoiceController");
const stripe = require("stripe")(process.env.STRIPE_KEY);
const fs = require("fs");
const path = require("path");
const ExcelJS = require("exceljs");
const {
  BookingCancellationMailTemplate,
} = require("../email_templates/BookingCancellationMailTemplate");
const {
  handleSendEmail,
  handleSendEmailAttachment,
} = require("../gmail_controller/GmailController");
const {
  AdminOrderPaymentMailTemplate,
} = require("../email_templates/AdminOrderPaymentMailTemplate");
const { lookup } = require("dns");
const {
  SendInvoiceEmailTemplate,
} = require("../email_templates/SendInvoiceEmailTemplate");
const {
  PaymentLinkMailTemplate,
} = require("../email_templates/PaymentLinkMailTemplate");
const {
  BookingRejectionMailTemplate,
} = require("../email_templates/BookingRejectionMailTemplate");
const { pipeline } = require("stream");

const updatePaymentInfo = async (req, res) => {
  try {
    const query = {
      _id: req.body.tripId,
    };
    const data = {
      $set: {
        paymentId: req.body.clientSecret,
        paymentReference: req.body.paymentId,
        paymentStatus: "Paid",
      },
    };

    const tripData = await Trips.updateOne(query, data);
    return res.status(200).json(tripData);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const getTripsCount = async (req, res) => {
  try {
    const tripsData = await Trips.countDocuments();
    const result = { count: tripsData };
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const tripCount = async (req, res) => {
  const query = { customerId: req.body.customerId };
  const count = await Trips.find(query);
  return res.status(200).json({
    count: count.length,
  });
};

const newTripPayment = async (req, res) => {
  const CLIENT_URL = process.env.CLIENT_URL;
  const tripDataz = await Trips.find().sort({ no: -1 }).limit(1);
  const tripCount = tripDataz.length === 0 ? 0 : parseInt(tripDataz[0]?.no);
  const zeroPad = (num, places) => String(num).padStart(places, "0");

  try {
    const result = await createUnPaidTrip(req.body);
    console.log("UNPAID TRIP RESULT ==== ", result);
    const tripId = result._id;

    const price = await stripe.prices.create({
      unit_amount: parseInt(req.body.totalAmount) * 100,
      currency: "USD",

      metadata: {
        tripNo: zeroPad(tripCount + 1, 6),
        custName: req.body.customerName,
        source: req.body.source,
        destination: req.body.destination,
      },
      product_data: {
        name: zeroPad(tripCount + 1, 4),
      },
    });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],

      line_items: [
        {
          price: price.id,
          quantity: 1,
        },
      ],
      mode: "payment",
      metadata: {
        tripId: tripId.toString(),
      },
      success_url: `${CLIENT_URL}/success?success=true`,
      cancel_url: `${CLIENT_URL}/reservation`,
    });

    return res.status(200).json(session.url);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const createUnPaidTrip = async (data) => {
  const tripDataz = await Trips.find().sort({ no: -1 }).limit(1);
  const tripCount = tripDataz.length === 0 ? 0 : parseInt(tripDataz[0]?.no);
  const zeroPad = (num, places) => String(num).padStart(places, "0");

  console.log(data);

  try {
    const {
      bookingSource,
      source,
      destination,
      scheduledDate,
      scheduledTime,
      nightCharge,
      customerId,
      rideType,
      baseRate,
      vehicleId,
      meetAndGreetCost,
      additionalSeats,
      meetAndGreet,
      tripOccasion,
      tripOccasionDetails,
      stops,
      noOfBags,
      noOfPassengers,
      gratuityAmount,
      gratuityFinalAmount,
      carryOnBagsCount,
      checkedBagCount,
      flightInformation,
      shortDescription,
      totalHours,
      subTotal,
      tax,
      discount,
      totalAmount,
      primeTimeCost,
      multicityData,
      returnnoOfPassengers,
      returnCharge,
      returngratuityAmount,
      returnNightCharge,
      returnmeetAndGreet,
      returnseats,
      returnDate,
      returnTime,
      returnFlightInfo,
      returnShortDescription,
      returnViaSameRoute,
      additionalPassengerDetails,
    } = data;

    let tripDataInfo = [];
    tripDataInfo.push({
      source,
      destination,
      scheduledDate,
      scheduledTime,
      primeTime: nightCharge === "Yes" ? true : false,
      primeTimeCost: primeTimeCost,
      baseRate,
      meetAndGreet: meetAndGreet === "Yes" ? true : false,
      meetAndGreetCost,
      additionalSeats,
      time: totalHours,
      stops: stops || [],
      tripOccasionDetails,
      meetAndGreetCost: meetAndGreetCost,
      gratuity: gratuityAmount,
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
        primeTime: returnNightCharge === "Yes" ? true : false,
        primeTimeCost: primeTimeCost,
        baseRate: returnCharge,
        meetAndGreet: returnmeetAndGreet === "Yes" ? true : false,
        additionalSeats: returnseats,
        time: totalHours,
        stops: returnViaSameRoute === "Yes" ? stops : [],
        tripOccasionDetails,
        meetAndGreetCost: meetAndGreetCost,
        gratuity: returngratuityAmount,
        gratuityAmount: gratuityFinalAmount,
        flightInformation: returnFlightInfo,
        shortDescription: returnShortDescription,
      });
    }

    if (rideType === "multi-city-trip") {
      multicityData.forEach((element) => {
        tripDataInfo.push({
          source: element?.from,
          destination: element?.to,
          scheduledDate: element?.pickupDate,
          scheduledTime: element?.pickupTime,
          primeTime: element?.isPrimeTime === "Yes" ? true : false,
          primeTimeCost: primeTimeCost,
          baseRate: element?.baseRate,
          meetAndGreet: element?.meetAndGreet === "Yes" ? true : false,
          meetAndGreetCost,
          additionalSeats: element?.additionalSeats,
          time: totalHours,
          stops: [],
          tripOccasionDetails,
          meetAndGreetCost: meetAndGreetCost,
          gratuity: element?.gratuity,
          gratuityAmount: gratuityFinalAmount,
          flightInformation: element?.flightInformation,
          shortDescription: element?.shortDescription,
        });
      });
    }

    const newTrip = await UnPaidTrips.create({
      no: tripCount + 1,
      tripNo: zeroPad(tripCount + 1, 4),
      bookingSource,
      customerId,
      rideType,
      noOfBags,
      noOfPassengers,
      tripOccasion,
      tripOccasionDetails,
      carryOnBagsCount,
      checkedBagCount,
      vehicleId,
      tripdata: tripDataInfo,
      subTotal,
      tax,
      gratuityFinalAmount,
      grandTotal: totalAmount,
      discount,
      returnViaSameRoute: returnViaSameRoute === "Yes" ? true : false,
      additionalPassengerDetails,
    });

    return newTrip;
  } catch (error) {
    return error;
  }
};

const downloadInvoice = async (req, res) => {
  try {
    const tripId = req.body.id;

    await newInvoice({ tripId });
    const filePath = path.join(__dirname, "../invoice/invoice.pdf");
    const fileName = "invoice.pdf";
    const file = fs.createReadStream(filePath);

    setTimeout(() => {
      res.setHeader("Content-Disposition", `attachment; filename=${fileName}`);
      file.pipe(res);
    }, 2000);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const updateTripDate = async (req, res) => {
  try {
    const { tripItemId, tripId, scheduledDate, scheduledTime } = req.body;

    const query = {
      _id: tripId,
      "tripdata._id": tripItemId,
    };
    const data = {
      $set: {
        "tripdata.$.scheduledDate": scheduledDate,
        "tripdata.$.scheduledTime": scheduledTime,
      },
    };

    await Trips.updateOne(query, data);
    const singleTrip = await Trips.findOne(query);
    const calendarIds = singleTrip?.tripdata?.map((t) => t.calendarEventId);

    calendarIds?.forEach(async (element) => {
      await deleteCalendarEvent(element);
    });

    updateToGoogleCalendar(tripId);

    const pipeLine = [];

    pipeLine.push({
      $match: { _id: new mongoose.Types.ObjectId(tripId) },
    });

    pipeLine.push({
      $lookup: {
        from: "customers",
        localField: "customerId",
        foreignField: "user_id",
        as: "customerdata",
      },
    });
    pipeLine.push({
      $lookup: {
        from: "vehicles",
        localField: "vehicleId",
        foreignField: "_id",
        as: "vehicles",
      },
    });
    pipeLine.push({
      $lookup: {
        from: "users",
        localField: "driverId",
        foreignField: "_id",
        as: "driverData",
      },
    });
    const result = await Trips.aggregate(pipeLine);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const updateTripStatus = async (req, res) => {
  try {
    const { tripItemId, tripId, status } = req.body;

    console.log(req.body);

    const query = {
      _id: tripId,
      "tripdata._id": tripItemId,
    };
    const data = {
      $set: {
        "tripdata.$.status": status,
        // "tripdata.$.scheduledDate": scheduledDate,
        // "tripdata.$.scheduledTime": scheduledTime,
      },
    };

    await Trips.updateOne(query, data);
    const singleTrip = await Trips.findOne(query);
    // await deleteCalendarEvent(singleTrip.mainTripCalendarEventId);
    // updateToGoogleCalendar(tripId);

    const pipeLine = [];

    pipeLine.push({
      $match: { _id: new mongoose.Types.ObjectId(tripId) },
    });

    pipeLine.push({
      $lookup: {
        from: "customers",
        localField: "customerId",
        foreignField: "user_id",
        as: "customerdata",
      },
    });
    pipeLine.push({
      $lookup: {
        from: "vehicles",
        localField: "vehicleId",
        foreignField: "_id",
        as: "vehicles",
      },
    });
    pipeLine.push({
      $lookup: {
        from: "users",
        localField: "driverId",
        foreignField: "_id",
        as: "driverData",
      },
    });
    const result = await Trips.aggregate(pipeLine);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const cancelTrip = async (req, res) => {
  try {
    const pipeLine = [
      {
        $match: { _id: new mongoose.Types.ObjectId(req.body.id) },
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
    const ddd = await Trips.aggregate(pipeLine);
    var userName = ddd[0].customerdata[0]?.fullName;

    const mailOptions = {
      from: `"All Black Limo" <${process.env.NO_REPLY}>`,
      to: req.body.email,
      subject: "Booking Cancellation Confirmation    ",
      text: BookingCancellationMailTemplate(userName),
    };

    const paymentId = req.body.paymentReference;
    const refundAmount = parseInt(req.body.cancelationAmount) * 100;

    const query = {
      _id: req.body.id,
    };
    const data = {
      $set: {
        tripStatus: "Cancelled",
        paymentStatus: "Refunded",
        "tripdata.$[].status": "Cancelled",
      },
    };
    await Trips.updateOne(query, data);
    //  await deleteCalendarEvent(ddd[0]?.mainTripCalendarEventId);

    handleSendEmail(mailOptions);

    if (
      req.body.paymentReference === undefined ||
      req.body.paymentReference === null ||
      req.body.paymentReference === ""
    ) {
    } else {
      await stripe.refunds.create({
        payment_intent: req.body.paymentReference,
        amount: refundAmount,
      });
    }

    res.status(200).json({ message: "Trip cancelled successfully" });
  } catch (error) {
    return res.status(500).json(error);
  }
};

// const downloadAdminReoprt = async (req, res) => {
//   try {
//     const { fromDate, toDate } = req.body;

//     const from = new Date(fromDate);
//     const to = new Date(toDate);

//     const pipeLine = [
//       {
//         $addFields: {
//           scheduledDateObj: {
//             $dateFromString: {
//               dateString: "$scheduledDate",
//               format: "%m-%d-%Y", // Matches "06-03-2025"
//               onError: null,
//               onNull: null,
//             },
//           },
//         },
//       },
//       {
//         $match: {
//           scheduledDateObj: {
//             $gte: from,
//             $lte: to,
//           },
//         },
//       },

//       {
//         $lookup: {
//           from: "customers",
//           localField: "customerId",
//           foreignField: "user_id",
//           as: "custData",
//         },
//       },

//       {
//         $project: {
//           tripNo: 1,
//           custName: { $arrayElemAt: ["$custData.fullName", 0] },
//           scheduledDate: 1,
//           tripDate: 1,
//           tripStatus: 1,
//         },
//       },
//     ];

//     const result = await Trips.aggregate(pipeLine);

//     // Create Excel Workbook
//     const workbook = new ExcelJS.Workbook();
//     const worksheet = workbook.addWorksheet("Trip Report");

//     // Header Row
//     worksheet.columns = [
//       { header: "Source", key: "bookingSource", width: 15 },
//       { header: "Trip No", key: "tripNo", width: 15 },
//       { header: "Customer", key: "custName", width: 15 },
//       { header: "Scheduled Date", key: "scheduledDate", width: 20 },
//       { header: "Trip Status", key: "tripStatus", width: 15 },
//     ];

//     worksheet.getRow(1).eachCell((cell) => {
//       cell.font = { bold: true };
//     });

//     // Add Data Rows
//     result.forEach((trip) => {
//       worksheet.addRow(trip);
//     });

//     // Set response headers for file download
//     res.setHeader(
//       "Content-Type",
//       "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
//     );
//     res.setHeader(
//       "Content-Disposition",
//       `attachment; filename=trip_report_${fromDate}_to_${toDate}.xlsx`,
//     );

//     // Send file
//     await workbook.xlsx.write(res);
//     res.end();
//   } catch (error) {
//     return res.status(500).error;
//   }
// };

const downloadAdminReoprt = async (req, res) => {
  try {
    const { fromDate, toDate } = req.body;

    // ✅ FIX 1: Proper IST day boundaries
    const from = new Date(fromDate + "T00:00:00.000+05:30");
    const to = new Date(toDate + "T23:59:59.999+05:30");

    const pipeline = [
      // ✅ Step 1: unwind tripdata
      { $unwind: "$tripdata" },

      // ✅ Step 2: clean date string
      {
        $addFields: {
          cleanedDate: {
            $trim: { input: "$tripdata.scheduledDate" },
          },
        },
      },

      // ✅ Step 3: allow only valid format
      {
        $match: {
          cleanedDate: {
            $nin: ["", null],
            $regex: /^\d{2}-\d{2}-\d{4}$/,
          },
        },
      },

      // ✅ Step 4: convert to Date (IST safe)
      {
        $addFields: {
          scheduledDateObj: {
            $dateFromString: {
              dateString: "$cleanedDate",
              format: "%m-%d-%Y",
              timezone: "Asia/Kolkata", // 🔥 critical
              onError: null,
              onNull: null,
            },
          },
        },
      },

      // ✅ Step 5: remove invalid conversions
      {
        $match: {
          scheduledDateObj: { $ne: null },
        },
      },

      // ✅ Step 6: filter by full day range
      {
        $match: {
          scheduledDateObj: {
            $gte: from,
            $lte: to,
          },
        },
      },

      // ✅ Step 7: lookup customer
      {
        $lookup: {
          from: "customers",
          localField: "customerId",
          foreignField: "user_id",
          as: "custData",
        },
      },

      // ✅ Step 8: final projection
      {
        $project: {
          _id: 0,
          tripNo: 1,
          custName: { $arrayElemAt: ["$custData.fullName", 0] },
          scheduledDate: "$cleanedDate",
          tripStatus: "$tripdata.status",
          bookingSource: "$tripdata.source",
        },
      },
    ];

    const result = await Trips.aggregate(pipeline);

    // ✅ Create Excel
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Trip Report");

    worksheet.columns = [
      { header: "Source", key: "bookingSource", width: 20 },
      { header: "Trip No", key: "tripNo", width: 15 },
      { header: "Customer", key: "custName", width: 25 },
      { header: "Scheduled Date", key: "scheduledDate", width: 20 },
      { header: "Trip Status", key: "tripStatus", width: 15 },
    ];

    // ✅ Header style
    worksheet.getRow(1).eachCell((cell) => {
      cell.font = { bold: true };
    });

    // ✅ Add rows
    result.forEach((trip) => {
      worksheet.addRow({
        bookingSource: trip.bookingSource || "-",
        tripNo: trip.tripNo || "-",
        custName: trip.custName || "-",
        scheduledDate: trip.scheduledDate || "-",
        tripStatus: trip.tripStatus || "-",
      });
    });

    // ✅ Response headers
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );

    res.setHeader(
      "Content-Disposition",
      `attachment; filename=trip_report_${fromDate}_to_${toDate}.xlsx`,
    );

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Failed to generate report",
      error: error.message,
    });
  }
};

const updateTripDriverStatus = async (req, res) => {
  try {
    const { tripItemId, tripId, status, driverId } = req.body;

    console.log(req.body);

    const query = {
      _id: tripId,
      "tripdata._id": tripItemId,
    };
    const data = {
      $set: {
        "tripdata.$.driverId": driverId,
        "tripdata.$.status": "Driver Assigned",
        // "tripdata.$.scheduledDate": scheduledDate,
        // "tripdata.$.scheduledTime": scheduledTime,
      },
    };

    await Trips.updateOne(query, data);
    const singleTrip = await Trips.findOne(query);
    // await deleteCalendarEvent(singleTrip.mainTripCalendarEventId);
    // updateToGoogleCalendar(tripId);

    const pipeLine = [];

    pipeLine.push({
      $match: { _id: new mongoose.Types.ObjectId(tripId) },
    });

    pipeLine.push({
      $lookup: {
        from: "customers",
        localField: "customerId",
        foreignField: "user_id",
        as: "customerdata",
      },
    });
    pipeLine.push({
      $lookup: {
        from: "vehicles",
        localField: "vehicleId",
        foreignField: "_id",
        as: "vehicles",
      },
    });
    pipeLine.push({
      $lookup: {
        from: "users",
        localField: "driverId",
        foreignField: "_id",
        as: "driverData",
      },
    });
    const result = await Trips.aggregate(pipeLine);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const sendInvoiceToClient = async (req, res) => {
  try {
    const { id } = req.body;

    const pipeLine = [
      {
        $match: { _id: new mongoose.Types.ObjectId(id) },
      },
      {
        $lookup: {
          from: "customers",
          foreignField: "user_id",
          localField: "customerId",
          as: "customerData",
        },
      },
    ];
    const tripData = await Trips.aggregate(pipeLine);

    await newInvoice({ tripId: id });
    const mailOptionssss = {
      from: `"All Black Limo" <${process.env.CONTACT_EMAIL}>`,
      to: tripData[0]?.customerData[0]?.email,
      subject: "Invoice",
      text: await SendInvoiceEmailTemplate(),
      attachments: [
        {
          filename: "invoice.pdf",
          path: path.join(__dirname, "../", "invoice/invoice.pdf"),
          contentType: "application/pdf",
        },
      ],
    };
    handleSendEmailAttachment(mailOptionssss);
    return res.status(200).json([]);
  } catch (error) {
    console.log(error);

    return res.status(500).json(error);
  }
};

const sendPaymentLinkController = async (req, res) => {
  try {
    console.log(req.body);

    const { id } = req.body;

    const pipeLine = [
      {
        $match: { _id: new mongoose.Types.ObjectId(id) },
      },
      {
        $lookup: {
          from: "customers",
          foreignField: "user_id",
          localField: "customerId",
          as: "customerData",
        },
      },
    ];
    const tripData = await Trips.aggregate(pipeLine);

    console.log(tripData[0]);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: parseFloat(tripData[0]?.grandTotal) * 100,
      currency: "USD",
      automatic_payment_methods: {
        enabled: true,
      },
      description: tripData[0]?.tripNo,
    });

    const mailOptions = {
      from: `"All Black Limo" <${process.env.CONTACT_EMAIL}>`,
      to: tripData[0]?.customerData[0]?.email,
      subject: "Payment requested",
      text: PaymentLinkMailTemplate(
        tripData[0]?.customerData[0]?.fullName,
        tripData[0]?.grandTotal,
        tripData[0]?.tripNo,
        "req.body.source",
        "req.body.destination",
        tripData[0]?._id,
        paymentIntent?.client_secret,
      ),
    };

    handleSendEmail(mailOptions);
    return res.status(200).json([]);
  } catch (error) {
    console.log(error);

    return res.status(500).json(error);
  }
};

const rejectTrip = async (req, res) => {
  const pipeLine = [
    {
      $match: {
        _id: new mongoose.Types.ObjectId(req.body.id),
      },
    },
    {
      $lookup: {
        from: "customers",
        localField: "customerId",
        foreignField: "user_id",
        as: "customersData",
      },
    },
  ];
  const tripInfoData = await Trips.aggregate(pipeLine);
  var userName = tripInfoData[0].customersData[0]?.fullName;

  const mailOptions = {
    from: `"All Black Limo" <${process.env.NO_REPLY}>`,
    to: req.body.email,
    subject: "Booking Rejection Notice",
    text: BookingRejectionMailTemplate(
      userName,
      req.body.rejectReason,
      tripInfoData[0]?.tripNo,
    ),
  };

  const refundAmount = parseInt(req.body.cancelationAmount) * 100;
  try {
    // Update trip status
    const query = {
      _id: req.body.id,
    };
    const data = {
      $set: {
        tripStatus: "Rejected",
        paymentStatus: "Refunded",
        rejectionReason: req.body.rejectReason,
      },
    };

    handleSendEmail(mailOptions);
    if (
      req.body.paymentReference === undefined ||
      req.body.paymentReference === null ||
      req.body.paymentReference === ""
    ) {
    } else {
      await stripe.refunds.create({
        payment_intent: req.body.paymentReference,
        amount: refundAmount,
      });
    }
    await Trips.updateOne(query, data);

    res.status(200).json({ message: "Trip cancelled successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to cancel trip" });
  }
};

const lastFiveTrips = async (req, res) => {
  try {
    const pipeLine = [
      {
        $lookup: {
          from: "customers",
          localField: "customerId",
          foreignField: "user_id",
          as: "customerdata",
        },
      },
      { $sort: { createdAt: -1 } },
      { $limit: 5 },
    ];

    const result = await Trips.aggregate(pipeLine);

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const getClientData = async (req, res) => {
  try {
    console.log(req.body);
    const { id } = req.body;

    const pipeLine = [
      {
        $match: { customerId: id },
      },
      {
        $lookup: {
          from: "vehicles",
          let: { vId: "$vehicleId" },
          pipeline: [
            {
              $match: {
                $expr: { $eq: ["$_id", "$$vId"] },
              },
            },
            {
              $project: {
                vehicleName: 1,
                model: 1,
                _id: 0,
              },
            },
          ],
          as: "vehicleData",
        },
      },
      {
        $unwind: {
          path: "$vehicleData",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $project: {
          tripNo: 1,
          tripStatus: 1,
          vehicleData: 1,
          createdAt: 1,
          grandTotal: 1,
          paymentStatus: 1,
        },
      },
    ];

    const result = await Trips.aggregate(pipeLine);

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const unAssignedTripsDriver = async (req, res) => {
  try {
    const { status, userId } = req.body;
    const pipeLine = [
      {
        $unwind: "$tripdata",
      },
      {
        $match: {
          "tripdata.status": status,
        },
      },
      {
        $lookup: {
          from: "customers",
          localField: "customerId",
          foreignField: "user_id",
          as: "customerdata",
          pipeline: [
            {
              $project: {
                fullName: 1,
                email: 1,
                contact_no: 1,
              },
            },
          ],
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "driverId",
          foreignField: "_id",
          as: "driver",
        },
      },

      // {
      //   $project: {
      //     _id: 1,
      //     tripNo: 1,
      //     scheduledDate: 1,
      //     totalAmount: 1,
      //     customerdata: 1,
      //     source: 1,
      //     rideType: 1,
      //     stops: 1,
      //     paymentId: 1,
      //     // add more fields here as needed
      //   },
      // },
    ];
    const result = await Trips.aggregate(pipeLine);

    return res.status(200).json(result);
  } catch (error) {
    console.log(error);

    return res.status(500).json(error);
  }
};

module.exports = {
  updatePaymentInfo,
  getTripsCount,
  tripCount,
  newTripPayment,
  downloadInvoice,
  updateTripDate,
  cancelTrip,
  downloadAdminReoprt,
  updateTripStatus,
  updateTripDriverStatus,
  sendInvoiceToClient,
  sendPaymentLinkController,
  rejectTrip,
  lastFiveTrips,
  getClientData,
  unAssignedTripsDriver,
};
