const asyncHandler = require("express-async-handler");
const Trips = require("../../models/Trips");
const Notifications = require("../../models/Notifications");
const USERS = require("../../models/Users");
const custData = require("../../models/Customers");
const Vehicle = require("../../models/Vehicles");
const REFERAL = require("../../models/Referals");
const moment = require("moment/moment");
const nodemailer = require("nodemailer");
const mongoose = require("mongoose");
const Customers = require("../../models/Customers");
const stripe = require("stripe")(process.env.STRIPE_KEY);
const fs = require("fs");
const PDFDocument = require("pdfkit");
const path = require("path");
const HOTEL_STAFF_ACTIVITY_MODEL = require("../../models/HotelStaffActivities");
const HOTEL_STAFF_MODEL = require("../../models/HotelStaffs");
const HOTEL_MODEL = require("../../models/HotelService");
const ExcelJS = require("exceljs");
const HOTEL_BOOKING_MODEL = require("../../models/HotelBooking");
const MULTICITYMETADATA = require("../../models/MulticityMetaData");

const {
  handleSendEmail,
  handleSendEmailAttachment,
} = require("../gmail_controller/GmailController");
const {
  driverArrrivedMailTemplate,
} = require("../email_templates/ArrivedMailTemplate");
const {
  tripConfirmedMailTemplate,
} = require("../email_templates/TripConfirmedMailTemplate");
const {
  PaymentLinkMailTemplate,
} = require("../email_templates/PaymentLinkMailTemplate");
const {
  sendVerificationMailTemplate,
} = require("../email_templates/VerificationSuccessMailTemplate");
const {
  VerificationFailedMailTemplate,
} = require("../email_templates/VerificationFailedMailTemplate");
const {
  BookingCancellationMailTemplate,
} = require("../email_templates/BookingCancellationMailTemplate");
const {
  ReferalSuccessMailToClientTemplate,
} = require("../email_templates/ReferalSuccessMailToClientMail");
const { newInvoice } = require("../invoice/InvoiceController");
const {
  AdminOrderPaymentMailTemplate,
} = require("../email_templates/AdminOrderPaymentMailTemplate");
const {
  updateToGoogleCalendar,
  deleteCalendarEvent,
} = require("../Calendar/GoogleCalendarController");
const { unAssignedTripsController } = require("./UnAssignedTripSubController");
const {
  enroutedMailTemplate,
} = require("../email_templates/EnrouteMailTemplate");
const {
  OnboardMailTemplate,
} = require("../email_templates/OnboardMailTemplate");
const {
  TripCompleteMailTemplate,
} = require("../email_templates/TripCompleteMail");
const { json } = require("stream/consumers");
const {
  ReferalSuccessMailToCustomer,
} = require("../email_templates/ReferalSuccessMailToCustomerTemplate");
const {
  sendOrderSuccessMail,
} = require("../payment_webhook_controller/PaymentWebhookController");
const {
  BookingRejectionMailTemplate,
} = require("../email_templates/BookingRejectionMailTemplate");
const ChauffeurAssignmentConfirmationTemplate = require("../email_templates/ChaffeurAssignmentConfirmationTemplate");
const ThankYouEmailTemplate = require("../email_templates/ThankYouEmailTemplate");
const {
  sendNewOrderAdminEmailTemplate,
} = require("../admin_email_templates/AdminOrderSuccessEmail");

const tripCount = asyncHandler(async (req, res) => {
  const query = { customerId: req.body.customerId };
  const count = await Trips.find(query);
  return res.status(200).json({
    count: count.length,
  });
});

const newTripPayment = asyncHandler(async (req, res) => {
  const CLIENT_URL = process.env.CLIENT_URL;

  const tripDataz = await Trips.find().sort({ no: -1 }).limit(1);
  const tripCount = tripDataz.length === 0 ? 0 : parseInt(tripDataz[0]?.no);
  const zeroPad = (num, places) => String(num).padStart(places, "0");

  try {
    // Create a price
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

    const queryxx = { user_id: req.body.customerId };
    const custDetails = await Customers.find(queryxx).limit(1);

    const invoice = await stripe.invoices.create({
      customer: custDetails[0].stripeId,
    });

    const {
      walletAmount,
      returnnoOfPassengers,
      returnmeetAndGreet,
      returngratuityAmount,
      returnnoOfBags,
      returncheckedBagCount,
      returncarryOnBagsCount,
      returnneedWheelChair,
      returnseats,
      returnCharge,
      returnViaSameRoute,
      returnNightCharge,
      gratuityFinalAmount,
      returngratuityFinalAmount,
      multicityData,
      primeTimeCost,
      meetAndGreetCost,
      subTotal,
    } = req.body;

    if (req.body.rideType === "multi-city-trip") {
      const multicityMetaData = new MULTICITYMETADATA({
        tripId: zeroPad(tripCount + 1, 4),
        cities: multicityData,
      });

      await multicityMetaData.save();
    }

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
        invoiceId: invoice.id,
        no: tripCount + 1,
        tripNo: zeroPad(tripCount + 1, 4),
        invoiceId: invoice.id,
        source: req.body.source,
        destination: req.body.destination,
        routeNo: req.body.routeNo,
        vehicleId: req.body.vehicleId,
        customerId: req.body.customerId,
        customerName: req.body.customerName,
        scheduledDate: req.body.scheduledDate,
        scheduledTime: req.body.scheduledTime,
        shortDescription: req.body.shortDescription,
        tripStatus: "Pending",
        totalAmount: parseInt(req.body.totalAmount),
        paymentStatus: req.body.paymentStatus,
        // paymentId: session.id,
        paymentReference: "",
        paymentMode: req.body.paymentMode,
        noOfPassengers: req.body.noOfPassengers,
        noOfBags: req.body.noOfBags,
        // signature: req.body.signature,
        walletAmount,
        meetAndGreet: req.body.meetAndGreet,
        tripOccasion: req.body.tripOccasion,
        tripOccasionDetails: req.body.tripOccasionDetails,
        totalKms: req.body.totalKms,
        stops: JSON.stringify(req.body.stops),
        scheduleDate: req.body.scheduleDate,
        scheduleTime: req.body.scheduleTime,
        rideType: req.body.rideType,
        totalHours: req.body.totalHours,
        bagType: req.body.bagType,
        flightInformation: req.body.flightInformation,
        needCarSeat: req.body.needCarSeat,
        seatCount: JSON.stringify(req.body.seatCount),
        additionalInfo: req.body.additionalInfo,
        gratuiryTypeCash: req.body.gratuiryTypeCash,
        gratuityAmount: req.body.gratuityAmount,
        discount: req.body.discount,
        nightCharge: req.body.nightCharge,
        voucherAmount: req.body.voucherAmount,
        voucherCode: req.body.voucherCode,
        walletBalance: req.body.walletBalance,
        returnDate: req.body.returnDate,
        returnTime: req.body.returnTime,
        wheelChair: req.body.wheelChair,
        carryOnBagsCount: req.body.carryOnBagsCount,
        checkedBagCount: req.body.checkedBagCount,
        tax: req.body.tax,
        additionalSeats: JSON.stringify(req.body.seatCount),
        needWheelChair: req.body.needWheelChair,
        baseRate: req.body?.baseRate,
        packageName: req.body.PackageName,

        returnnoOfPassengers,
        returnmeetAndGreet,
        returngratuityAmount,
        returnnoOfBags,
        returncheckedBagCount,
        returncarryOnBagsCount,
        returnneedWheelChair,
        returnseats: JSON.stringify(returnseats),

        returnCharge,
        returnViaSameRoute,
        returnNightCharge,

        gratuityFinalAmount,
        returngratuityFinalAmount,
        // multicityData: JSON.stringify(multicityData),
        primeTimeCost,
        meetAndGreetCost,
        subTotal,
      },
      success_url: `${CLIENT_URL}/success?success=true`,
      cancel_url: `${CLIENT_URL}/reservation`,
    });

    return res.status(200).json(session.url);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal Server Error" + error });
  }
});

const newFreeTrip = asyncHandler(async (req, res) => {
  const tripDataz = await Trips.find().sort({ no: -1 }).limit(1);
  const tripCount = tripDataz.length === 0 ? 0 : parseInt(tripDataz[0]?.no);
  const zeroPad = (num, places) => String(num).padStart(places, "0");

  try {
    const queryxx = { user_id: req.body.customerId };
    const custDetails = await Customers.find(queryxx).limit(1);

    const {
      walletAmount,
      returnnoOfPassengers,
      returnmeetAndGreet,
      returngratuityAmount,
      returnnoOfBags,
      returncheckedBagCount,
      returncarryOnBagsCount,
      returnneedWheelChair,
      returnseats,
      returnCharge,
      returnViaSameRoute,
      returnNightCharge,
      gratuityFinalAmount,
      returngratuityFinalAmount,
      multicityData,
    } = req.body;

    const newOrder = new Trips({
      // invoiceId: invoice.id,
      no: tripCount + 1,
      tripNo: zeroPad(tripCount + 1, 4),
      // invoiceId: invoice.id,
      source: req.body.source,
      destination: req.body.destination,
      routeNo: req.body.routeNo,
      vehicleId: req.body.vehicleId,
      customerId: req.body.customerId,
      customerName: req.body.customerName,
      scheduledDate: req.body.scheduledDate,
      scheduledTime: req.body.scheduledTime,
      shortDescription: req.body.shortDescription,
      tripStatus: "Pending",
      totalAmount: parseInt(req.body.totalAmount),
      paymentStatus: req.body.paymentStatus,
      // paymentId: session.id,
      paymentReference: "",
      paymentMode: req.body.paymentMode,
      noOfPassengers: req.body.noOfPassengers,
      noOfBags: req.body.noOfBags,
      // signature: req.body.signature,
      walletAmount,
      meetAndGreet: req.body.meetAndGreet,
      tripOccasion: req.body.tripOccasion,
      tripOccasionDetails: req.body.tripOccasionDetails,
      totalKms: req.body.totalKms,
      stops: JSON.stringify(req.body.stops),
      scheduleDate: req.body.scheduleDate,
      scheduleTime: req.body.scheduleTime,
      rideType: req.body.rideType,
      totalHours: req.body.totalHours,
      bagType: req.body.bagType,
      flightInformation: req.body.flightInformation,
      needCarSeat: req.body.needCarSeat,
      seatCount: req.body.seatCount,
      additionalInfo: req.body.additionalInfo,
      gratuiryTypeCash: req.body.gratuiryTypeCash,
      gratuityAmount: req.body.gratuityAmount,
      discount: req.body.discount,
      nightCharge: req.body.nightCharge,
      voucherAmount: req.body.voucherAmount,
      voucherCode: req.body.voucherCode,
      walletBalance: req.body.walletBalance,
      returnDate: req.body.returnDate,
      returnTime: req.body.returnTime,
      wheelChair: req.body.wheelChair,
      carryOnBagsCount: req.body.carryOnBagsCount,
      checkedBagCount: req.body.checkedBagCount,
      tax: req.body.tax,
      additionalSeats: req.body.additionalSeats,
      needWheelChair: req.body.needWheelChair,
      baseRate: req.body?.baseRate,
      packageName: req.body.PackageName,
      returnnoOfPassengers,
      returnmeetAndGreet,
      returngratuityAmount,
      returnnoOfBags,
      returncheckedBagCount,
      returncarryOnBagsCount,
      returnneedWheelChair,
      returnseats: returnseats,

      returnCharge,
      returnViaSameRoute,
      returnNightCharge,

      gratuityFinalAmount,
      returngratuityFinalAmount,
      multicityData: multicityData,
    });

    const tripData = await newOrder.save();
    const customerx = await custData.find({ user_id: req.body.customerId });

    const vehicleData = await Vehicle.find({ _id: req.body.vehicleId });
    const customer = [{ customerName: customerx[0]?.fullName }];
    await sendOrderSuccessMail(
      customerx[0]?.email,
      customerx[0]?.fullName,
      [tripData],
      customerx,
      vehicleData
    );

    const mailOptionssss = {
      from: `"All Black Limo" <${process.env.ADMIN_MAIL}>`,
      to: process.env.ADMIN_MAIL,
      subject: "New Order from All Black Limo",
      text: await sendNewOrderAdminEmailTemplate({ tripData: tripData }),
    };

    handleSendEmail(mailOptionssss);

    updateToGoogleCalendar(tripData._id);

    return res.status(200).json([]);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal Server Error" + error });
  }
});

const newTrip = asyncHandler(async (req, res) => {
  const zeroPad = (num, places) => String(num).padStart(places, "0");
  const tripCount = await (await Trips.find()).length;

  const tripData = new Trips({
    no: tripCount + 1,
    tripNo: zeroPad(tripCount + 1, 4),
    source: req.body.source,
    destination: req.body.destination,
    vehicleId: req.body.vehicleId,
    customerId: req.body.customerId,
    customerName: req.body.customerName,
    scheduledDate: req.body.scheduledDate,
    scheduledTime: req.body.scheduledTime,
    shortDescription: req.body.shortDescription,
    tripStatus: "Pending",
    totalAmount: parseInt(req.body.totalAmount),
    paymentStatus: req.body.paymentStatus,
    paymentReference: req.body.paymentReference,
    paymentMode: req.body.paymentMode,
    noOfPassengers: req.body.noOfPassengers,
    noOfBags: req.body.noOfBags,
    // signature: req.body.signature,
    // documents: req.body.documents,
    meetAndGreet: req.body.meetAndGreet,
    tripOccasion: req.body.tripOccasion,
    tripOccasionDetails: req.body.tripOccasionDetails,
    totalKms: req.body.totalKms,
    stops: req.body.stops,
    scheduleDate: req.body.scheduleDate,
    scheduleTime: req.body.scheduleTime,
    rideType: req.body.rideType,
    totalHours: req.body.totalHours,
    bagType: req.body.bagType,
    flightInformation: req.body.flightInformation,
    needCarSeat: req.body.needCarSeat,
    seatCount: req.body.seatCount,
    additionalInfo: req.body.additionalInfo,
    gratuiryTypeCash: req.body.gratuiryTypeCash,
    gratuityAmount: req.body.gratuityAmount,
    returnDate: req.body.returnDate,
    returnTime: req.body.returnTime,
  });
  try {
    const newNotification = new Notifications({
      customerId: req.body.customerId,
      tripNo: zeroPad(tripCount + 1, 4),
      notificationTitle: "New Booking ",
      notificationMessage:
        "New Booking on " + moment(req.body.scheduledDate).format("MM-DD-YYYY"),
      notificationStatus: "New",
    });

    const updateQuery = {};
    const updateData = {
      $set: {
        signature: req.body.signature,
      },
    };

    await custData.updateOne(updateQuery, updateData);

    await tripData
      .save()
      .then((response) => {
        // mail setup
        let transporter = nodemailer.createTransport({
          service: process.env.EMAIL_SERVICE,
          host: process.env.EMAIL_HOST_NAME,
          port: process.env.EMAIL_PORT,
          secure: true, // true for 465, false for other ports
          auth: {
            user: process.env.AUTH_EMAIL_USER,
            pass: process.env.AUTH_EMAIL_PASSWORD,
          },
        });

        //   Mail Data
        const mailOptions = {
          from: `"All Black Limo" <${process.env.NO_REPLY}>`,
          to: req.body.email,
          subject: "All Black Limo Contact Number reset",
          html: `<div style="padding: 20px;">
    <p style="text-align: left;">Dear user,</p>
    <p style="text-align: left;">We hope this message finds you well. Thank you for choosing All Black Limo for your upcoming trip. We are delighted to inform you that the your new trip has been confirmed.</p>
    <p>Should you have any specific requirements or if there are changes to your travel plans, please feel free to contact our customer support at [Customer Support Email/Phone].</p>
    <p>Your satisfaction and safety are our top priorities, and we assure you that our driver will provide you with a comfortable and secure journey.</p>
    <p>Thank you for choosing All Black Limo. We look forward to serving you and ensuring a seamless travel experience.</p>
    <p>Best regards,</br>All Black Limo Support Team</p>
  </div>`,
        };

        //   Send Action
        transporter.sendMail(mailOptions);
        newNotification.save();
        return res.status(200).json({
          data: response,
        });
      })
      .catch((err) => {
        return res.status(500).json({
          message: err,
        });
      });
    // // Create a transporter
    let transporter = nodemailer.createTransport({
      service: process.env.EMAIL_SERVICE,
      host: process.env.EMAIL_HOST_NAME,
      port: process.env.EMAIL_PORT,
      secure: true, // true for 465, false for other ports
      auth: {
        user: process.env.AUTH_EMAIL_USER,
        pass: process.env.AUTH_EMAIL_PASSWORD,
      },
    });

    // Corrected mailOptions to use the html property directly in sendMail
    transporter.sendMail(
      {
        from: `"All Black Limo" <${process.env.NO_REPLY}>`,
        to: process.env.ADMIN_MAIL,
        subject: "New Trip Booked",
        html: `<div style="padding: 20px; text-align: center;">
        <p style="text-align: left;"> new  Trip Has Been Booked.Plese Verify</p>
       
        <p>If you have any questions or concerns, please don't hesitate to contact us at ${process.env.CONTACT_EMAIL}.</p>
        <p>Thank you for your business!</p>
        </div>`,
      },
      (error, info) => {
        if (error) {
          console.error("Error sending email:", error);
          // Handle the error, for example, return an error response
        } else {
          // Handle the success, for example, return a success response
        }
      }
    );
  } catch (error) {
    return res.status(400).json({
      message: error.message || "An error occurred",
    });
  }
});

const getTrip = asyncHandler(async (req, res) => {
  const limit = req.body.pageCount;
  const query = {
    customerId: req.body._id,
  };
  const trips = await Trips.countDocuments(query);
  const tripCount = trips;
  try {
    await Trips.aggregate([
      { $match: { customerId: req.body._id } },
      {
        $lookup: {
          from: "customers",
          localField: "customerId",
          foreignField: "user_id",
          as: "customerData",
        },
      },
      {
        $lookup: {
          from: "vehicles",
          localField: "vehicleId",
          foreignField: "_id",
          as: "vehicle",
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "driverId",
          foreignField: "_id",
          as: "drivers",
        },
      },
    ])
      .sort({ no: -1 })
      .limit(limit)
      .then((response) => {
        return res.status(200).json({
          data: response,
          count: tripCount,
        });
      })
      .catch((err) => {
        return res.status(500).json({
          message: err,
        });
      });
  } catch (error) {
    return res.status(400).json({
      message: error,
    });
  }
});

const getClientData = asyncHandler(async (req, res) => {
  try {
    await Trips.find({ customerId: req.body.id })
      .sort({ no: -1 })
      .then((response) => {
        return res.status(200).json({
          data: response,
        });
      })
      .catch((err) => {
        return res.status(500).json({
          message: err,
        });
      });
  } catch (error) {
    return res.status(400).json({
      message: error,
    });
  }
});

const unAssignedTrips = asyncHandler(async (req, res) => {
  try {
    const result = await unAssignedTripsController(req.body);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
});

const newUnAssignedTripsForAdminCard = async (req, res) => {
  try {
    const pageSize = req.body.per_page;
    const regex = new RegExp(req.body.searchKey, "i");
    const query = {
      tripStatus: req.body.status,
    };
    const total = await Trips.countDocuments(query);
    const cust_counts = await Trips.aggregate([
      {
        $group: {
          _id: "$customerId",
          count: { $sum: 1 },
        },
      },
    ]);
    const customerCountsMap = new Map();
    cust_counts.forEach((entry) => {
      customerCountsMap.set(entry._id, entry.count);
    });
    await Trips.aggregate([
      {
        $match: {
          $and: [
            { tripStatus: req.body.status },
            {
              $or: [
                { tripNo: regex },
                { customerName: regex },
                { contactNo: regex },
              ],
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
      {
        $lookup: {
          from: "customers",
          localField: "customerId",
          foreignField: "user_id",
          as: "customerdata",
        },
      },
      {
        $addFields: {
          totalCustomerTrips: {
            $sum: {
              $map: {
                input: cust_counts,
                as: "customerCount",
                in: {
                  $cond: {
                    if: { $eq: ["$$customerCount._id", "$customerId"] },
                    then: "$$customerCount.count",
                    else: 0,
                  },
                },
              },
            },
          },
        },
      },
    ])
      .sort({ no: -1 })
      .then((response) => {
        return res.status(200).json({
          data: response,
          total: total,
        });
      });
  } catch (error) {}
};

const getAllTrips = asyncHandler(async (req, res) => {
  try {
    const { page, per_page, searchKey, paymentFilter, date, status } = req.body;

    const regex = new RegExp(searchKey, "i");

    let countFilter = { tripNo: regex };

    // Apply paymentFilter
    if (paymentFilter === "Pending") {
      countFilter = {
        ...countFilter,
        rideType: { $ne: "return-trip" },
        $or: [
          { paymentReference: { $exists: false } },
          { paymentReference: null },
          { paymentReference: "" },
        ],
        totalAmount: { $ne: "0" },
      };
    } else if (paymentFilter === "Completed") {
      countFilter = {
        ...countFilter,
        rideType: { $ne: "return-trip" },
        $or: [{ paymentReference: { $nin: [null, ""] } }, { totalAmount: "0" }],
      };
    }

    const totalCount = await Trips.countDocuments(countFilter);

    const totalPages = Math.ceil(totalCount / per_page);
    const skip = (page - 1) * per_page;

    let pipeline = [];

    if (paymentFilter === "Pending") {
      pipeline.push({
        $match: {
          rideType: { $ne: "return-trip" },
          $or: [
            { paymentReference: { $exists: false } },
            { paymentReference: null },
            { paymentReference: "" },
          ],
          totalAmount: { $ne: "0" },
        },
      });
    } else if (paymentFilter === "Completed") {
      pipeline.push({
        $match: {
          paymentReference: { $ne: null },
        },
      });
    }

    if (
      date !== null &&
      date != undefined &&
      date !== "Invalid date" &&
      date !== ""
    ) {
      pipeline.push({
        $match: {
          scheduledDate: date,
        },
      });
    }

    const statusMap = {
      Pending: "Pending",
      Enroute: "Trip Confirmed",
      Arrival: "Enroute",
      Onboard: "Arrived",
      Completed: "Onboard",
      Cancelled: "Cancelled",
    };

    if (status !== "" && status !== null && status !== undefined) {
      const mappedStatus = statusMap[status];
      if (mappedStatus) {
        pipeline.push({
          $match: {
            tripStatus: mappedStatus,
          },
        });
      }
      // else: status did not match any, so do not modify the pipeline
    }

    pipeline.push({
      $lookup: {
        from: "customers",
        localField: "customerId",
        foreignField: "user_id",
        as: "customerdata",
      },
    });
    pipeline.push({ $unwind: "$customerdata" });
    pipeline.push({
      $match: { $or: [{ tripNo: regex }, { "customerdata.fullName": regex }] },
    });

    pipeline.push({ $sort: { created_at: -1 } });
    pipeline.push({ $skip: skip });
    pipeline.push({ $limit: per_page });

    pipeline.push({
      $project: {
        tripNo: 1,
        customerdata: { fullName: 1, contact_no: 1 },
        totalAmount: 1,
        scheduledDate: 1,
        scheduledTime: 1,
        tripStatus: 1,
        paymentReference: 1,
        rideType: 1,
        created_at: 1,
      },
    });

    const result = await Trips.aggregate(pipeline);

    const data = {
      tripData: result,
      page,
      totalPages,
      totalCount,
    };

    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json(error);
  }
});

const getSingleTrips = asyncHandler(async (req, res) => {
  try {
    await Trips.aggregate([
      {
        $match: {
          $expr: {
            $eq: [
              "$_id",
              {
                $toObjectId: req.body.id,
              },
            ],
          },
        },
      },
      {
        $lookup: {
          from: "vehicles",
          localField: "vehicleId",
          foreignField: "_id",
          as: "vehicles",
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
      {
        $lookup: {
          from: "hotel_staffs",
          localField: "staffId",
          foreignField: "_id",
          as: "hotelStaff",
        },
      },
      {
        $lookup: {
          from: "hotels",
          localField: "hotelId",
          foreignField: "_id",
          as: "hotelData",
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "driverId",
          foreignField: "_id",
          as: "driverData",
        },
      },
    ])
      .then((response) => {
        return res.status(200).json(response);
      })
      .catch((err) => {
        return res.status(500).json({
          message: err,
        });
      });
  } catch (error) {
    return res.status(400).json({
      message: error,
    });
  }
});

const updateDriver = asyncHandler(async (req, res) => {
  const query = {
    _id: new mongoose.Types.ObjectId(req.body.tripId),
  };

  let data = [];

  const TripDtls = await Trips.find(query).limit(1);
  const Vehicles = await Vehicle.find(TripDtls[0].vehicleId);

  const tripType = TripDtls[0].rideType;
  const multicityCount = TripDtls[0].multicityData;

  data = {
    $set: {
      driverId: req.body.driverId,
      tripStatus: "Trip Confirmed",
    },
  };

  const userDetais = await USERS.find({
    _id: new mongoose.Types.ObjectId(req.body.driverId),
  });
  const custDatas = await custData.find({
    user_id: TripDtls[0].customerId,
  });

  var toMailAddress = custDatas[0].email;
  var custName = custDatas[0].fullName;
  var driverName = userDetais[0].firstName + " " + userDetais[0].lastName;
  var driverContactNo = userDetais[0]?.contactNumber;
  var vehicleType = Vehicles[0]?.vehicleName;
  var vehicleNo = Vehicles[0]?.vehicleNo;

  const mailOptions = {
    from: `"All Black Limo" <${process.env.NO_REPLY}>`,
    to: toMailAddress,
    subject: "Chauffeur Assignment Confirmation for Your Trip",
    text: ChauffeurAssignmentConfirmationTemplate(
      custName,
      driverName,
      driverContactNo
    ),
  };
  handleSendEmail(mailOptions);

  // await Notifications.updateOne(notificationQuery, notoficationUpdateData);
  await Trips.updateOne(query, data).then((response) => {
    // Send email

    return res.status(200).json({
      data: response,
    });
  });
});

const cancelTrip = asyncHandler(async (req, res) => {
  const ddd = await Trips.find({ _id: req.body.id });
  var userName = ddd[0].customerName;

  const mailOptions = {
    from: `"All Black Limo" <${process.env.NO_REPLY}>`,
    to: req.body.email,
    subject: "Booking Cancellation Confirmation    ",
    text: BookingCancellationMailTemplate(userName),
  };

  const paymentId = req.body.paymentReference;
  const refundAmount = parseInt(req.body.cancelationAmount) * 100;

  try {
    // Update trip status

    const query = {
      _id: req.body.id,
    };
    const data = {
      $set: {
        tripStatus: "Cancelled",
        "multicityData.$[].status": "Cancelled",
      },
    };

    await Trips.updateOne(query, data);

    await deleteCalendarEvent(ddd[0]?.mainTripCalendarEventId);
    if (ddd[0].rideType === "round-trip") {
      await deleteCalendarEvent(ddd[0]?.returnTripCalendarEventId);
    }
    if (ddd[0]?.rideType === "multi-city-trip") {
      ddd[0]?.multicityData.forEach(async (element) => {
        await deleteCalendarEvent(element?.eventId);
      });
    }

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
    res.status(500).json({ error: "Failed to cancel trip" });
  }
});

const rejectTrip = async (req, res) => {
  const ddd = await Trips.find({ _id: req.body.id });
  var userName = ddd[0].customerName;

  const mailOptions = {
    from: `"All Black Limo" <${process.env.NO_REPLY}>`,
    to: req.body.email,
    subject: "Booking Cancellation Confirmation    ",
    text: BookingRejectionMailTemplate(userName, req.body.rejectReason),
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
        rejectionReason: req.body.rejectReason,
      },
    };

    await Trips.updateOne(query, data);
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
    res.status(500).json({ error: "Failed to cancel trip" });
  }
};

const driverTripData = asyncHandler(async (req, res) => {
  await Trips.aggregate([
    {
      $match: {
        $expr: {
          $eq: [
            "$driverId",
            {
              $toObjectId: req.body.id,
            },
          ],
        },
        $or: [{ tripStatus: "Trip Confirmed" }, { tripStatus: "Ride Started" }],
      },
    },
    {
      $lookup: {
        from: "vehicles",
        localField: "vehicleId",
        foreignField: "_id",
        as: "vehicle",
      },
    },
    {
      $lookup: {
        from: "customers",
        localField: "customerId",
        foreignField: "user_id",
        as: "customers",
      },
    },
  ])
    .then((response) => {
      return res.status(200).json({
        data: response,
      });
    })
    .catch((err) => {
      return res.status(500).json({
        message: err,
      });
    });
});

const updateDriverTripData = asyncHandler(async (req, res) => {
  const query = {
    _id: req.body.tripId,
  };
  const data = {
    tripStatus: "Ride Started",
  };
  const vehicleQuerty = {
    _id: req.body.vehicleId,
  };
  const VehicleData = {
    status: "On Ride",
  };
  await Trips.updateOne(query, data).then((response) => {
    return res.status(200).json({
      data: response,
    });
  });
  await Vehicle.updateOne(vehicleQuerty, VehicleData);
});

const updateCompleteDriverTrip = asyncHandler(async (req, res) => {
  const query = {
    _id: req.body.tripId,
  };
  const data = {
    tripStatus: "Trip Completed",
  };
  const vehicleQuerty = {
    _id: req.body.vehicleId,
  };
  const VehicleData = {
    status: "Live",
  };

  const tripData = await Trips.find({ _id: req.body.tripId });

  if (
    tripData[0]?.referalCode != "" ||
    tripData[0]?.referalCode != undefined ||
    tripData[0]?.referalCode != null
  ) {
    updateReferal(tripData);
  }

  await Trips.updateOne(query, data).then((response) => {
    // mail setup
    let transporter = nodemailer.createTransport({
      service: process.env.EMAIL_SERVICE,
      host: process.env.EMAIL_HOST_NAME,
      port: process.env.EMAIL_PORT,
      secure: true, // true for 465, false for other ports
      auth: {
        user: process.env.AUTH_EMAIL_USER,
        pass: process.env.AUTH_EMAIL_PASSWORD,
      },
    });

    //   Mail Data
    const mailOptions = {
      from: `"All Black Limo" <${process.env.NO_REPLY}>`,
      to: req.body.email,
      subject: "All Black Limo Trip Completed",
      html: `<div style="padding: 20px;">
    <p style="text-align: left;">Dear user,</p>
    <p>We hope this message finds you well. Thank you for choosing All Black Limo for your upcoming trip. We are delighted to inform you that your trip has completed successfully.</p>
    <p>Should you have any specific requirements or if there are changes to your travel plans, please feel free to contact our customer support at [Customer Support Email/Phone].</p>
    <p>Your satisfaction and safety are our top priorities, and we assure you that our driver will provide you with a comfortable and secure journey.</p>
    <p>Thank you for choosing All Black Limo. We look forward to serving you and ensuring a seamless travel experience.</p>
    <p>Best regards,</br>All Black Limo Support Team</p>
  </div>`,
    };

    transporter.sendMail(mailOptions);
    return res.status(200).json({
      data: response,
    });
  });
  await Vehicle.updateOne(vehicleQuerty, VehicleData);
});

const updateReferal = async (tripData) => {
  const refererData = await REFERAL.find({
    referal_code: tripData[0]?.referalCode,
  });

  const referralQuery = {
    user_id: refererData[0]?.refered_email,
  };

  const referralUpdateData = {
    $inc: { wallet_balance: 25 },
  };

  await custData.updateOne(referralQuery, referralUpdateData);

  const customer = await custData.find({ user_id: tripData[0]?.customerId });
  const referCustomer = await custData.find({
    user_id: refererData[0]?.user_id,
  });

  await custData.updateOne(
    { user_id: refererData[0]?.user_id },
    { $inc: { wallet_balance: 25 } }
  );

  const mailOptions = {
    from: `"All Black Limo" <${process.env.CONTACT_EMAIL}>`,
    to: referCustomer[0].email,
    subject: "You've Earned a Reward for Your Referral!",
    text: ReferalSuccessMailToClientTemplate(
      referCustomer,
      refererData[0]?.refered_email,
      tripData[0]?.referalCode
    ),
  };

  const mailOptionsxx = {
    from: `"All Black Limo" <${process.env.CONTACT_EMAIL}>`,
    to: customer[0].email,
    subject: "You've Earned a Reward for Your Referral!",
    text: ReferalSuccessMailToCustomer(
      customer,
      refererData[0]?.refered_email,
      tripData[0]?.referalCode
    ),
  };
  handleSendEmail(mailOptions);
  handleSendEmail(mailOptionsxx);

  await custData.updateOne(
    { email: refererData[0]?.refered_email },
    { $inc: { wallet_balance: 25 } }
  );
};

const newAdminTrip = asyncHandler(async (req, res) => {
  // const zeroPad = (num, places) => String(num).padStart(places, "0");
  // const tripCount = await (await Trips.find()).length;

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
    hotelId,
    hotelBookingId,
    staffId,
    multicityData,
    driverId,
  } = req.body;

  const tripData = new Trips({
    no: tripCount + 1,
    tripNo: zeroPad(tripCount + 1, 4),
    source: req.body.source,
    destination: req.body.destination,
    vehicleId: req.body.vehicleId,
    customerId: req.body.customerId,
    customerName: req.body.customerName,
    scheduledDate: req.body.scheduledDate,
    scheduledTime: req.body.scheduledTime,
    shortDescription: req.body.shortDescription,
    tripStatus: "Pending",
    totalAmount: parseInt(req.body.totalAmount),
    paymentStatus: req.body.paymentStatus,
    paymentReference: req.body.paymentReference,
    paymentMode: req.body.paymentMode,
    noOfPassengers: req.body.noOfPassengers,
    noOfBags: req.body.noOfBags,
    nightCharge: req.body.nightCharge,
    meetAndGreet: req.body.meetAndGreet,
    tripOccasion: req.body.tripOccasion,
    tripOccasionDetails: req.body.tripOccasionDetails,
    totalKms: req.body.totalKms,
    stops: JSON.stringify(req.body.stops),
    scheduledDate: req.body.scheduleDate,
    scheduledTime: req.body.scheduleTime,
    rideType: req.body.rideType,
    totalHours: req.body.totalHours,
    bagType: req.body.bagType,
    flightInformation: req.body.flightInformation,
    needCarSeat: req.body.needCarSeat,
    seatCount: req.body.seatCount,
    additionalInfo: req.body.additionalInfo,
    gratuiryTypeCash: req.body.gratuiryTypeCash,
    gratuityAmount: req.body.gratuityAmount,
    paymentMode: req.body.paymentMode,
    checkedBagCount: req.body.checkInBags,
    carryOnBagsCount: req.body.carryBags,
    tripSource: "Admin",
    discount: req.body.discount,
    wheelChair: req.body.wheelChair,
    baseRate: req.body.baseRate,
    tax: req.body.tax,
    packageName,
    returnDate,
    returnTime,
    returnnoOfPassengers,
    returnnoOfBags,
    returncarryOnBagsCount,
    returncheckedBagCount,
    returnmeetAndGreet,
    returngratuityAmount,
    returnseats: JSON.stringify(returnseats),
    returnCharge,
    returnViaSameRoute,
    returnNightCharge,
    gratuityFinalAmount,
    returngratuityFinalAmount,
    hotelId: hotelId || null,
    staffId: staffId || null,
    multicityData,
    driverId: driverId || null,
  });

  var tripID = "";
  try {
    const tripDATA = await tripData.save();
    if (req.body.rideType === "hotel-trip") {
      await HOTEL_BOOKING_MODEL.deleteOne({ _id: hotelBookingId });
    }

    if (req.body.paymentMode !== "Cash") {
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
      // Mail setup

      const tripIDxxx = tripDATA?._id;
      await newInvoice({ tripId: tripIDxxx });
      const mailOptionssss = {
        from: `"All Black Limo" <${process.env.CONTACT_EMAIL}>`,
        to: custData[0]?.email,
        subject: "New Order from All Black Limo",
        text: await AdminOrderPaymentMailTemplate(
          custData[0]?.fullName,
          req.body.totalAmount,
          zeroPad(tripCount + 1, 4),
          req.body.source,
          req.body.destination,
          tripDATA?._id,
          paymentIntent?.client_secret
        ),
        attachments: [
          {
            filename: "invoice.pdf",
            path: path.join(__dirname, "../", "invoice/invoice.pdf"),
            contentType: "application/pdf",
          },
        ],
      };
      handleSendEmailAttachment(mailOptionssss);
      // updateToGoogleCalendar(tripDATA._id);
    }
    return res.status(200).json({
      data: tripDATA,
    });
  } catch (error) {
    return res.status(400).json({
      message: error,
    });
  }
});

const verifyContent = asyncHandler(async (req, res) => {
  const query = {
    _id: new mongoose.Types.ObjectId(req.body.id), //User Id
  };
  const data = {
    $set: {
      documentStatus: req.body.status, //Document Status
    },
  };

  if (data === "verified") {
    await Customers.updateOne(query, data);
    return res.status(200).json({ message: "Document Verified" });
  } else if (data === "rejected") {
    await Customers.updateOne(query, data);
    return res.status(200).json({ message: "Document Rejected" });
  }
});

const update_driver_state = asyncHandler(async (req, res) => {
  const query = {
    _id: req.body.tripId,
  };

  const data = {
    $set: {
      tripStatus: req.body.status,
    },
  };

  const datax = await Trips.updateOne(query, data);
  return res.status(200).json({ data: "Done" });
});

const filteredTripData = asyncHandler(async (req, res) => {
  const query = {
    tripStatus: req.body.status,
  };

  const datax = await Trips.find(query);
  return res.status(200).json(datax);
});

const updateTripStatus = asyncHandler(async (req, res) => {
  try {
    const query = {
      _id: req.body.tripId,
    };

    let status_data = {
      $set: {
        tripStatus: req.body.status,
      },
    };

    const customer = await Trips.find(query).limit(1);

    const custData = await Customers.find({
      user_id: customer[0].customerId,
    }).limit(1);

    const tripData = await Trips.find({ _id: req.body.tripId });

    if (req.body.status === "Completed") {
      if (customer[0].rideType !== "return-trip") {
        if (
          tripData[0]?.referalCode !== "" &&
          tripData[0]?.referalCode !== undefined &&
          tripData[0]?.referalCode !== null
        ) {
          updateReferal(tripData);
        }
      }

      if (
        customer[0].rideType === "multi-city-trip" ||
        customer[0].rideType === "hotel-trip"
      ) {
        const allPending = customer[0]?.multicityData?.every(
          (item) => item.status === "Pending"
        );

        if (allPending && customer[0].multicityData.length > 0) {
          const currentTripData = {
            from: customer[0]?.source,
            to: customer[0]?.destination,
            pickupDate: customer[0]?.scheduledDate,
            pickupTime: customer[0]?.scheduledTime,
            status: "Completed",
            driverId: customer[0]?.driverId,
          };
          await Trips.updateOne(
            { _id: req.body.tripId },
            {
              $push: {
                multicityData: {
                  $each: [currentTripData],
                  $position: 0,
                },
              },
            }
          );
          customer[0] = await Trips.findOne({ _id: req.body.tripId });
        }

        const pendingIndex = customer[0]?.multicityData?.findIndex(
          (item) => item.status !== "Completed"
        );

        if (pendingIndex !== -1) {
          const isFinal =
            pendingIndex === customer[0]?.multicityData.length - 1;
          await Trips.updateOne(
            { _id: req.body.tripId },
            {
              $set: {
                source: customer[0]?.multicityData[pendingIndex].from,
                destination: customer[0]?.multicityData[pendingIndex]?.to,
                scheduledDate:
                  customer[0]?.multicityData[pendingIndex]?.pickupDate,
                scheduledTime:
                  customer[0]?.multicityData[pendingIndex]?.pickupTime,
                [`multicityData.${pendingIndex}.status`]: req.body.status,
                // [`multicityData.${pendingIndex}.status`]:
                //   isFinal && req.body.status === "Completed"
                //     ? "Completed"
                //     : "Ongoing",
                // [`multicityData.${pendingIndex - 1}.status`]: "Completed",
                tripStatus: "Pending",
              },
            }
          );
          const mailOptionssss = {
            from: `"All Black Limo" <${process.env.CONTACT_EMAIL}>`,
            to: custData[0].email,
            subject: "Trip Completed",
            text: TripCompleteMailTemplate(customer[0].customerName, ``, ""),
          };
          handleSendEmail(mailOptionssss);
          return res.status(200).json();
        } else {
          // await Trips.updateOne(
          //   { _id: req.body.tripId },
          //   {
          //     $set: {
          //       [`multicityData.${
          //         customer[0]?.multicityData.length - 1
          //       }.status`]: "Completed",
          //     },
          //   }
          // );
        }
      }

      if (
        customer[0].rideType === "hotel-trip" ||
        customer[0].rideType === "hotel-trip-multi-city"
      ) {
        const hotelDataaas = await HOTEL_MODEL.find({
          _id: customer[0]?.hotelId,
        });

        const commission = parseFloat(hotelDataaas[0]?.commission);

        let commissionAmount =
          (parseFloat(customer[0]?.baseRate) * commission) / 100;

        const newStaffActivity = new HOTEL_STAFF_ACTIVITY_MODEL({
          staffId: customer[0]?.staffId,
          activityType: "plus",
          activityDetails: `Trip # ${customer[0].tripNo}`,
          amount: Math.round(commissionAmount),
        });
        await newStaffActivity.save();

        const staffQuery = { _id: customer[0]?.staffId };
        const staffData = {
          $inc: {
            walletBalance: Math.round(commissionAmount),
          },
        };
        await HOTEL_STAFF_MODEL.updateOne(staffQuery, staffData);
      }

      if (customer[0].rideType === "round-trip") {
        const newTripData = new Trips({
          no: customer[0].no,
          tripNo: customer[0].tripNo,
          invoiceId: customer[0]._id,
          source: customer[0]?.destination,
          destination: customer[0]?.source,
          routeNo: customer[0]?.routeNo,
          vehicleId: customer[0]?.vehicleId,
          customerId: customer[0]?.customerId,
          customerName: customer[0]?.customerName,
          scheduledDate: customer[0]?.returnDate,
          scheduledTime: customer[0]?.returnTime,
          scheduleTime: customer[0]?.returnTime,
          shortDescription: customer[0]?.shortDescription,
          tripStatus: "Pending",
          totalAmount: parseInt(customer[0]?.totalAmount),
          totalAmount: 0,
          paymentStatus: customer[0]?.paymentStatus,
          // paymentId: session.id,
          paymentReference: "",
          paymentMode: customer[0]?.paymentMode,
          meetAndGreet: customer[0]?.meetAndGreet,
          tripOccasion: customer[0]?.tripOccasion,
          tripOccasionDetails: customer[0]?.tripOccasionDetails,
          totalKms: customer[0]?.totalKms,
          stops: JSON.stringify(customer[0]?.stops),
          rideType: "return-trip",
          totalHours: customer[0]?.totalHours,
          bagType: customer[0]?.bagType,
          flightInformation: customer[0]?.flightInformation,
          needCarSeat: customer[0]?.needCarSeat,
          additionalInfo: customer[0]?.additionalInfo,
          gratuiryTypeCash: customer[0]?.gratuiryTypeCash,
          discount: customer[0]?.discount,
          nightCharge: customer[0]?.nightCharge,
          voucherAmount: customer[0]?.voucherAmount,
          voucherCode: customer[0]?.voucherCode,
          walletBalance: customer[0]?.walletBalance,
          returnDate: customer[0]?.returnDate,
          returnTime: customer[0]?.returnTime,
          wheelChair: customer[0]?.wheelChair,

          noOfPassengers: customer[0]?.returnnoOfPassengers,
          meetAndGreet: customer[0]?.returnmeetAndGreet,
          gratuityAmount: customer[0]?.returngratuityAmount,
          noOfBags: customer[0]?.returnnoOfBags,
          checkedBagCount: customer[0]?.returncheckedBagCount,
          carryOnBagsCount: customer[0]?.returncarryOnBagsCount,
          needWheelChair: customer[0]?.returnneedWheelChair,
          seatCount: customer[0]?.returnseats,

          returnnoOfPassengers: "",
          returnmeetAndGreet: "",
          returngratuityAmount: "",
          returnnoOfBags: "",
          returncheckedBagCount: "",
          returncarryOnBagsCount: "",
          returnneedWheelChair: "",
          returnseats: [],
        });

        const newTrip = await newTripData.save();

        updateToGoogleCalendar(newTrip?._id);
      }

      const referal = await REFERAL.find({
        refered_email: custData[0].email,
      });

      // await sendEmail(custData[0].email, customer, tripData, custData);

      const driverData = await USERS.find({
        _id: customer[0]?.driverId,
      });

      const mailOptionssss = {
        from: `"All Black Limo" <${process.env.CONTACT_EMAIL}>`,
        to: custData[0].email,
        subject: "Trip Completed",
        text: TripCompleteMailTemplate(
          customer[0].customerName,
          `${driverData[0]?.firstName} ${driverData[0]?.lastName}`,
          driverData[0]?.contactNumber
        ),
      };
      handleSendEmail(mailOptionssss);
    } else if (req.body.status == "Trip Confirmed") {
      const driverData = await USERS.find({
        _id: customer[0]?.driverId,
      });
      const vehicleData = await Vehicle.find({ _id: customer[0]?.vehicleId });
      const mailOptions = {
        from: `"All Black Limo" <${process.env.CONTACT_EMAIL}>`,
        to: custData[0].email,
        subject: "Trip Confirmed",
        text: tripConfirmedMailTemplate(
          customer[0]?.tripNo,
          customer[0].customerName,
          `${driverData[0]?.firstName} ${driverData[0]?.lastName}`,
          driverData[0]?.contactNumber,
          customer[0]?.source,
          customer[0]?.scheduledDate,
          customer[0]?.scheduledTime,
          vehicleData
        ),
      };
      handleSendEmail(mailOptions);
    } else if (req.body.status == "Arrived") {
      const driverData = await USERS.find({
        _id: customer[0]?.driverId,
      });

      const mailOptionssss = {
        from: `"All Black Limo" <${process.env.CONTACT_EMAIL}>`,
        to: custData[0].email,
        subject: "Chauffeur Arrived!",
        text: driverArrrivedMailTemplate(
          customer[0].customerName,
          `${driverData[0]?.firstName} ${driverData[0]?.lastName}`,
          driverData[0]?.contactNumber
        ),
      };
      handleSendEmail(mailOptionssss);
    } else if (req.body.status == "Enroute") {
      const driverData = await USERS.find({
        _id: customer[0]?.driverId,
      });

      const mailOptionssss = {
        from: `"All Black Limo" <${process.env.CONTACT_EMAIL}>`,
        to: custData[0].email,
        subject: "Enroute Trip",
        text: enroutedMailTemplate(
          customer[0].customerName,
          `${driverData[0]?.firstName} ${driverData[0]?.lastName}`,
          driverData[0]?.contactNumber
        ),
      };
      handleSendEmail(mailOptionssss);
    } else if (req.body.status == "Onboard") {
      const driverData = await USERS.find({
        _id: customer[0]?.driverId,
      });

      const mailOptionssss = {
        from: `"All Black Limo" <${process.env.CONTACT_EMAIL}>`,
        to: custData[0].email,
        subject: "Onboard Trip",
        text: OnboardMailTemplate(
          customer[0].customerName,
          `${driverData[0]?.firstName} ${driverData[0]?.lastName}`,
          driverData[0]?.contactNumber
        ),
      };
      handleSendEmail(mailOptionssss);
    }

    await Trips.updateOne(query, status_data).then((response) => {
      return res.status(200).json({
        data: response,
      });
    });
  } catch (error) {
    return res.status(500).json(error);
  }
});

function generateHr(doc, y) {
  doc.strokeColor("#aaaaaa").lineWidth(1).moveTo(50, y).lineTo(550, y).stroke();
}

function formatDate(date) {
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const year = date.getFullYear();

  return +month + "/" + day + "/" + year;
}

function generateTableRow(
  doc,
  y,
  item,
  description,
  unitCost,
  quantity,
  lineTotal
) {
  doc
    .fontSize(10)
    .text(item, 50, y, { width: 500 })
    .text(description, 150, y)
    .text(unitCost, 280, y, { width: 90, align: "right" })
    // .text(quantity, 370, y, { width: 90, align: "right" })
    .text(lineTotal, 0, y, { align: "right" });
}

const VehiclesRateCalc = async (vahicleId, tripData, nit) => {
  const vehicleData = await Vehicle.findOne({ _id: vahicleId });

  let gratuityPrize = 0;
  let prizeData = 0;

  if (Math.ceil(tripData[0]?.totalKms) > 18) {
    const balseKmRate =
      (Math.ceil(tripData[0]?.totalKms) - vehicleData?.baseDistance) *
      vehicleData.pricePerUnitDistance;

    gratuityPrize =
      Math.ceil(
        (parseFloat(vehicleData?.basePrice) + (nit ? 20 : 0) + balseKmRate) * 20
      ) / 100;
    prizeData = parseFloat(vehicleData?.basePrice) + balseKmRate;

    return { gratuityPrize, prizeData };
  } else {
    gratuityPrize = (parseFloat(vehicleData?.basePrice) * 20) / 100;
    prizeData = parseFloat(vehicleData?.basePrice);
    return { gratuityPrize, prizeData };
  }
};

const generateInvoice = async (customer, tripData, custData) => {
  const doc = new PDFDocument();
  const pdfPath = path.join(__dirname, "invoice.pdf");

  doc.pipe(fs.createWriteStream(pdfPath));
  let nightCharge = false;
  let TimeAndAMPMData = customer[0].scheduledTime.split(" ");

  if (TimeAndAMPMData.length > 0) {
    timeData = TimeAndAMPMData[0].split(":");
    if (parseInt(timeData[0]) == 10 || parseInt(timeData[0]) == 11) {
      if (TimeAndAMPMData[1] == "PM") {
        nightCharge = true;
      } else {
        nightCharge = false;
      }
    } else if (parseInt(timeData[0]) == 12 || 1 || 2 || 3 || 4 || 5) {
      if (
        parseInt(
          timeData[0] == 5 && timeData[1] <= 45 && TimeAndAMPMData[1] == "AM"
        )
      ) {
        nightCharge = true;
      } else if (TimeAndAMPMData[1] == "AM") {
        nightCharge = true;
      } else {
        nightCharge = false;
      }
    }
  }

  // Arrived
  const totalValue = await VehiclesRateCalc(
    customer[0]?.vehicleId.toString(),
    tripData,
    nightCharge
  );
  const vehicleinfo = await Vehicle.findOne({
    _id: customer[0]?.vehicleId.toString(),
  });

  // doc.pipe(fs.createWriteStream(filePath));

  doc
    .fillColor("#444444")
    .image(`${logoimage}`, 55, 57, { width: 100 })
    .moveDown();
  doc
    .fillColor("#444444")
    .fontSize(20)
    // .text("All Black Limo", 55, 57)

    .fontSize(10)
    .text("5800 Soundview Dr A-104,", 55, 105)
    .text("Gig Harbor, WA 98335", 55, 118)
    .text("reservations@All Black Limolimo.com", 55, 131)
    .text("877-206-0780", 55, 144)

    .fontSize(10)
    // .text("Seattle", 200, 105, { align: "right" })
    // .text("US", 200, 120, { align: "right" })
    .moveDown();

  doc
    .fillColor("#000000")
    .fontSize(20)
    .text("INVOICE", 50, 180, { align: "center" });
  generateHr(doc, 200);

  const customerInformationTop = 220;

  doc
    .fontSize(10)
    .text("Invoice no:", 50, customerInformationTop)
    .font("Helvetica-Bold")
    .text(customer[0]?.tripNo, 150, customerInformationTop)
    .font("Helvetica")
    .text("Invoice Date:", 50, customerInformationTop + 15)
    .text(
      formatDate(new Date(tripData[0].created_at)),
      150,
      customerInformationTop + 15
    )

    .text("Bill to:", 300, customerInformationTop)
    .font("Helvetica-Bold")
    .text(tripData[0].customerName, 350, customerInformationTop)
    .font("Helvetica")
    .text(custData[0].email, 350, customerInformationTop + 14)
    .text(custData[0].contact_no, 350, customerInformationTop + 28)

    .moveDown();

  const invoiceTableTop = 230;

  doc
    .font("Helvetica-Bold")
    .text("#", 50, invoiceTableTop + 60)
    .text("Quantity", 75, invoiceTableTop + 60)
    .text("Description", 125, invoiceTableTop + 60)
    .text("Price", 325, invoiceTableTop + 60, { align: "right" });
  generateHr(doc, invoiceTableTop + 80);

  const destination =
    customer[0]?.rideType === "hourly-trip"
      ? ""
      : ` to ${customer[0]?.destination}`;

  const onewayTrip =
    "Transfer Ride starting at " +
    customer[0]?.scheduledDate +
    ", " +
    customer[0]?.scheduledTime +
    " from " +
    customer[0]?.source +
    destination;
  doc
    .font("Helvetica")
    .text("1", 70, invoiceTableTop + 90)
    .text("1", 95, invoiceTableTop + 90)
    .text(onewayTrip, 125, invoiceTableTop + 90, { align: "left" })
    .text("$" + parseInt(customer[0]?.totalAmount), 300, invoiceTableTop + 90, {
      align: "right",
    });
  generateHr(doc, invoiceTableTop + 180);
  const BaseRatePosition = invoiceTableTop + 200;

  const discountPrice = customer[0]?.discount
    ? parseInt(customer[0]?.discount)
    : 0;

  generateTableRow(
    doc,
    BaseRatePosition,
    "",
    "",
    "Sub Total",
    "",
    `$ ${parseInt(customer[0]?.totalAmount) + discountPrice}`
  );

  const primeTimePosition = BaseRatePosition + 20;
  generateTableRow(
    doc,
    primeTimePosition,
    "",
    "",
    "Discount",
    "",
    discountPrice
  );

  const duePosition = primeTimePosition + 25;
  doc.font("Helvetica-Bold");
  generateTableRow(
    doc,
    duePosition,
    "",
    "",
    "Grand Total",
    "",
    `$ ${customer[0]?.totalAmount}`
  );
  doc.font("Helvetica");
  doc.moveDown(1);
  doc.text("Best regards,", 50);
  doc.moveDown();
  doc.text("All Black Limo Team", 50);
  doc.moveDown(2);
  doc.font("Helvetica-Bold");
  doc.text("Terms and Conditions");
  doc.font("Helvetica");
  doc.moveDown();
  doc.text(
    "If weather or road conditions become severe and hazardous, an additional surcharge will be applied based on the severity of the conditions.",
    50
  );
  doc.moveDown(1);
  doc.text("For airport pickups, we provide a one-hour standby period.", 50);
  doc.moveDown(1);
  doc.text(
    "For regular reservations, a 30-minute standby period is included. After this period, standby charges apply: $95 for a Sedan and $115 for an SUV.",
    50
  );
  doc.moveDown(1);
  doc.text(
    "Cancellations made within three hours of the scheduled reservation will be charged the full fare.",
    50
  );
  doc.moveDown(1);
  doc.text(
    "No-shows are considered the same as cancellations and are non-refundable.",
    50
  );
  doc.moveDown(1);
  doc.text(
    "The driver reserves the right to decline a reservation if the client has not arrived within one hour of the scheduled pickup time.",
    50
  );
  doc.moveDown(1);
  doc.text(
    "Any changes made within three hours of the reservation will incur standby charges.",
    50
  );
  doc.moveDown(1);
  doc.text(
    "By making payment, the client agrees to these terms and conditions.",
    50
  );
  doc.moveDown(1);
  doc.text(
    "All Black Limo LLC is a division of Saywa Inc. All invoices, charges, and refunds will be processed under Saywa Inc. as the official billing entity. Please note that your statement or receipt may show Saywa Inc. as the merchant of record.",
    50
  );
  doc.moveDown(1);
  doc.text(
    "*Refunds:* All refunds are subject to a 10% processing fee. Credits are valid only for 90 days from the original booking date and are not eligible for refunds.",
    50
  );

  doc.end();
};

const lastFiveTrips = asyncHandler(async (req, res) => {
  try {
    const response = await Trips.find()
      .sort({ no: -1 })
      .limit(5)
      .select("tripNo source destination scheduledDate tripStatus totalAmount")
      .lean();
    return res.status(200).json(response);
  } catch (error) {}
});

const totalTripCount = asyncHandler(async (req, res) => {
  try {
    const response = await Trips.countDocuments({ tripStatus: "Completed" });
    return res.status(200).json({ count: response });
  } catch (error) {}
});

const updateStatus = async (req, res) => {
  try {
    const query = {
      _id: req.body.id,
    };

    const savedData = {
      documentStatus: req.body.status,
      reason_Rejection: req.body.reason,
    };

    const data = {
      $set: {
        documentStatus: req.body.status,
        reason_Rejection: req.body.reason,
      },
    };
    await Customers.updateOne(query, data);
    if (savedData.documentStatus === "Rejected") {
      const query = {
        _id: req.body.id,
      };

      const data = await Customers.find(query);

      sendVerificationFailedMail(data[0].email, data[0].fullName);
      return res.status(200).json([]);
    } else if (savedData.documentStatus === "Verified") {
      const query = {
        _id: req.body.id,
      };

      const data = await Customers.find(query);

      sendVerificationSuccessMail(data[0].email, data[0].fullName);
      return res.status(200).json([]);
    }
  } catch (error) {
    return res.status(400).json({
      message: error.message || "An error occurred",
    });
  }
};

function sendVerificationFailedMail(email, userName) {
  // Corrected mailOptions to use the html property directly in sendMail
  const mailOptions = {
    from: `"All Black Limo" <${process.env.NO_REPLY}>`,
    to: email,
    subject: "Agreement Verification Falied",
    text: VerificationFailedMailTemplate(userName),
  };
  handleSendEmail(mailOptions);
}
function sendVerificationSuccessMail(email, userName) {
  // Corrected mailOptions to use the html property directly in sendMail
  const mailOptions = {
    from: `"All Black Limo" <${process.env.NO_REPLY}>`,
    to: email,
    subject: "Your Document Has Been Approved",
    text: sendVerificationMailTemplate(userName),
  };

  handleSendEmail(mailOptions);
}

const sendPaymentLink = async (req, res) => {
  try {
    const data = req.body;
    const zeroPad = (num, places) => String(num).padStart(places, "0");
    const CLIENT_URL = process.env.CLIENT_URL;

    const paymentIntent = await stripe.paymentIntents.create({
      amount: parseFloat(req.body.totalAmount) * 100,
      currency: "USD",
      automatic_payment_methods: {
        enabled: true,
      },
      description: req.body.tripNo,
    });

    const mailOptions = {
      from: `"All Black Limo" <${process.env.CONTACT_EMAIL}>`,
      to: req.body.customerdata[0].email,
      subject: "Payment requested",
      text: PaymentLinkMailTemplate(
        req.body.customerdata[0].fullName,
        req.body.totalAmount,
        req.body.tripNo,
        req.body.source,
        req.body.destination,
        req.body._id,
        paymentIntent?.client_secret
      ),
    };
    handleSendEmail(mailOptions);
    return res.status(200).json([]);
  } catch (error) {}
};

const updatePaymentInfo = async (req, res) => {
  try {
    const query = {
      _id: req.body.tripId,
    };
    const data = {
      $set: {
        paymentId: req.body.clientSecret,
        paymentReference: req.body.paymentId,
      },
    };

    const tripData = await Trips.updateOne(query, data);
    return res.status(200).json(tripData);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const downloadInvoice = async (req, res) => {
  const tripId = req.body.id;

  await newInvoice({ tripId });
  const filePath = path.join(__dirname, "../invoice/invoice.pdf");
  const fileName = "invoice.pdf";
  const file = fs.createReadStream(filePath);

  setTimeout(() => {
    res.setHeader("Content-Disposition", `attachment; filename=${fileName}`);
    file.pipe(res);
  }, 2000);
};

const downloadAdminReoprt = async (req, res) => {
  try {
    const { fromDate, toDate } = req.body;

    const from = new Date(fromDate);
    const to = new Date(toDate);

    const pipeLine = [
      {
        $addFields: {
          scheduledDateObj: {
            $dateFromString: {
              dateString: "$scheduledDate",
              format: "%m-%d-%Y", // Matches "06-03-2025"
              onError: null,
              onNull: null,
            },
          },
        },
      },
      {
        $match: {
          scheduledDateObj: {
            $gte: from,
            $lte: to,
          },
        },
      },

      {
        $lookup: {
          from: "customers",
          localField: "customerId",
          foreignField: "user_id",
          as: "custData",
        },
      },

      {
        $project: {
          tripNo: 1,
          custName: { $arrayElemAt: ["$custData.fullName", 0] },
          scheduledDate: 1,
          tripDate: 1,
          tripStatus: 1,
        },
      },
    ];

    const result = await Trips.aggregate(pipeLine);

    // Create Excel Workbook
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Trip Report");

    // Header Row
    worksheet.columns = [
      { header: "Trip No", key: "tripNo", width: 15 },
      { header: "Customer", key: "custName", width: 15 },
      { header: "Scheduled Date", key: "scheduledDate", width: 20 },
      { header: "Trip Status", key: "tripStatus", width: 15 },
    ];

    worksheet.getRow(1).eachCell((cell) => {
      cell.font = { bold: true };
    });

    // Add Data Rows
    result.forEach((trip) => {
      worksheet.addRow(trip);
    });

    // Set response headers for file download
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=trip_report_${fromDate}_to_${toDate}.xlsx`
    );

    // Send file
    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    return res.status(500).error;
  }
};

const unAssignedTripsDriver = asyncHandler(async (req, res) => {
  try {
    const { status, userId } = req.body;

    const pipeLine = [
      {
        $match: {
          $and: [
            { tripStatus: status },
            // { driverId: userId }
          ],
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
    return res.status(500).json(error);
  }
});

const updateTripDate = async (req, res) => {
  try {
    const { tripId, scheduledDate, scheduledTime } = req.body;

    const query = {
      _id: tripId,
    };
    const data = {
      $set: {
        scheduledDate: scheduledDate,
        scheduledTime: scheduledTime,
      },
    };
    await Trips.updateOne(query, data);

    const singleTrip = await Trips.findOne(query);

    await deleteCalendarEvent(singleTrip.mainTripCalendarEventId);

    updateToGoogleCalendar(tripId);
    const result = await Trips.aggregate([
      {
        $match: {
          $expr: {
            $eq: [
              "$_id",
              {
                $toObjectId: tripId,
              },
            ],
          },
        },
      },
      {
        $lookup: {
          from: "vehicles",
          localField: "vehicleId",
          foreignField: "_id",
          as: "vehicles",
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
      {
        $lookup: {
          from: "hotel_staffs",
          localField: "staffId",
          foreignField: "_id",
          as: "hotelStaff",
        },
      },
      {
        $lookup: {
          from: "hotels",
          localField: "hotelId",
          foreignField: "_id",
          as: "hotelData",
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "driverId",
          foreignField: "_id",
          as: "driverData",
        },
      },
    ]);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

module.exports = {
  updateTripDate,
  newTripPayment,
  newTrip,
  getTrip,
  unAssignedTrips,
  getAllTrips,
  getSingleTrips,
  updateDriver,
  cancelTrip,
  driverTripData,
  updateDriverTripData,
  updateCompleteDriverTrip,
  verifyContent,
  tripCount,
  update_driver_state,
  getClientData,
  filteredTripData,
  updateTripStatus,
  newAdminTrip,
  lastFiveTrips,
  totalTripCount,
  updateStatus,
  sendPaymentLink,
  updatePaymentInfo,
  downloadInvoice,
  newUnAssignedTripsForAdminCard,
  newFreeTrip,
  rejectTrip,
  downloadAdminReoprt,
  unAssignedTripsDriver,
};
