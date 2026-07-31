const Trips = require("../../models/Trips");
const mongoose = require("mongoose");
const {
  tripConfirmedMailTemplate,
} = require("../email_templates/TripConfirmedMailTemplate");
const { handleSendEmail } = require("../gmail_controller/GmailController");
const Vehicle = require("../../models/Vehicles");
const USERS = require("../../models/Users");
const Customers = require("../../models/Customers");
const {
  driverArrrivedMailTemplate,
} = require("../email_templates/ArrivedMailTemplate");
const {
  enroutedMailTemplate,
} = require("../email_templates/EnrouteMailTemplate");
const {
  OnboardMailTemplate,
} = require("../email_templates/OnboardMailTemplate");

const getUserTrips = async (req, res) => {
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
};

const getSingleTrips = async (req, res) => {
  try {
    const { id } = req.body;

    const pipeLine = [];

    pipeLine.push({
      $match: { _id: new mongoose.Types.ObjectId(id) },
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
        from: "companies",
        localField: "companyId",
        foreignField: "_id",
        as: "companydata",
      },
    });
    pipeLine.push({
      $lookup: {
        from: "company_employees",
        localField: "companyEmployeeId",
        foreignField: "_id",
        as: "employeedata",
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
    const tripData = await Trips.aggregate(pipeLine);

    if (!tripData || !tripData.length) {
      return res.status(404).json({ message: "Trip not found" });
    }

    // Partner bookings: fabricate customerdata so existing admin trip UI works
    const trip = tripData[0];
    if ((!trip.customerdata || !trip.customerdata.length) && trip.companyId) {
      const company = trip.companydata?.[0];
      const employee = trip.employeedata?.[0];
      trip.customerdata = [
        {
          fullName: employee?.name || trip.customerName || "Partner guest",
          email: employee?.email || company?.billingEmail || company?.email || "",
          contact_no: employee?.phone || company?.phone || "",
          addressLine1: company?.address || "",
          addressLine2: "",
          addressLine3: company?.name ? `Partner: ${company.name}` : "",
          zipCode: "",
          documentStatus: "Verified",
          customerStatus: "Partner",
          partnerName: company?.name || "",
          isPartnerBooking: true,
        },
      ];
    }

    return res.status(200).json(tripData);
  } catch (error) {
    console.error("Error fetching trip:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const updateDriver = async (req, res) => {
  try {
    console.log("req.body", req.body);

    const { tripId, driverId } = req.body;
    const tripQuery = {
      _id: req.body.tripId,
    };
    const customer = await Trips.find(tripQuery).limit(1);
    const tripsList = customer[0]?.tripdata;
    const index = customer[0]?.tripdata.findIndex(
      (item) => item.status === "Pending" || item.status === "Trip Confirmed"
    );
    const currentTripItem = tripsList[index];

    const query = {
      _id: tripId,
      "tripdata._id": currentTripItem?._id,
    };

    const updateData = {
      $set: {
        driverId,
        tripStatus: "Trip Confirmed",
        "tripdata.$.status": "Trip Confirmed",
        "tripdata.$.driverId": driverId,
      },
    };

    await Trips.updateOne(query, updateData);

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
    const tripData = await Trips.aggregate(pipeLine);

    if (!tripData) {
      return res.status(404).json({ message: "Trip not found" });
    }
    return res.status(200).json(tripData);
  } catch (error) {
    console.log(error);

    return res.status(500).json({ message: "Internal server error" });
  }
};

const updateTrips = async (req, res) => {
  try {
    console.log(req.body);

    const { tripId } = req.body;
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
    // UPDATE TRIP

    if (req.body.status === "Completed") {
      const tripsList = customer[0]?.tripdata;
      const index = customer[0]?.tripdata.findIndex(
        (item) => item.status === "Onboard"
      );
      const currentTripItem = tripsList[index];

      if (tripsList.length - 1 === index) {
        status_data = {
          $set: {
            tripStatus: "Completed",
          },
        };
      } else {
        status_data = {
          $set: {
            tripStatus: "Pending",
          },
        };
      }

      await Trips.updateOne(
        {
          _id: req.body.tripId,
          "tripdata._id": currentTripItem?._id,
        },
        {
          $set: {
            "tripdata.$.status": "Completed",
          },
        }
      );
    } else if (req.body.status == "Trip Confirmed") {
      const tripsList = customer[0]?.tripdata;
      const index = customer[0]?.tripdata.findIndex(
        (item) => item.status === "Pending"
      );
      const currentTripItem = tripsList[index];

      await Trips.updateOne(
        {
          _id: req.body.tripId,
          "tripdata._id": currentTripItem?._id,
        },
        {
          $set: {
            "tripdata.$.status": req.body.status,
          },
        }
      );
      const driverData = await USERS.find({
        _id: customer[0]?.driverId,
      });
      const vehicleData = await Vehicle.find({ _id: customer[0]?.vehicleId });
      const mailOptions = {
        from: `${process.env.APP_NAME} <${process.env.CONTACT_EMAIL}>`,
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
      const tripsList = customer[0]?.tripdata;
      const index = customer[0]?.tripdata.findIndex(
        (item) => item.status === "Enroute"
      );
      const currentTripItem = tripsList[index];

      await Trips.updateOne(
        {
          _id: req.body.tripId,
          "tripdata._id": currentTripItem?._id,
        },
        {
          $set: {
            "tripdata.$.status": req.body.status,
          },
        }
      );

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
      const tripsList = customer[0]?.tripdata;
      const index = customer[0]?.tripdata.findIndex(
        (item) => item.status === "Trip Confirmed"
      );
      const currentTripItem = tripsList[index];

      await Trips.updateOne(
        {
          _id: req.body.tripId,
          "tripdata._id": currentTripItem?._id,
        },
        {
          $set: {
            "tripdata.$.status": req.body.status,
          },
        }
      );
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
      const tripsList = customer[0]?.tripdata;
      const index = customer[0]?.tripdata.findIndex(
        (item) => item.status === "Arrived"
      );
      const currentTripItem = tripsList[index];

      await Trips.updateOne(
        {
          _id: req.body.tripId,
          "tripdata._id": currentTripItem?._id,
        },
        {
          $set: {
            "tripdata.$.status": req.body.status,
          },
        }
      );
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

    await Trips.updateOne(query, status_data);
    // UPDATE TRIP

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
    const tripData = await Trips.aggregate(pipeLine);

    if (!tripData) {
      return res.status(404).json({ message: "Trip not found" });
    }
    return res.status(200).json(tripData);
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

const updateAdditionalInfo = async (req, res) => {
  try {
    const { tripId, tripItemId, additionalInfo } = req.body;
    const query = {
      _id: tripId,
      "tripdata._id": tripItemId,
    };

    const data = {
      $set: {
        "tripdata.$.shortDescription": additionalInfo,
      },
    };

    await Trips.updateOne(query, data);
    const returnData = await returnSingleTripDataData(tripId, tripItemId);
    return res.status(200).json(returnData);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const updateFlightInfo = async (req, res) => {
  try {
    const { tripId, tripItemId, flightInfo } = req.body;
    const { extractFlightIata } = require("../flights/FlightsController");
    const flightNo = extractFlightIata(flightInfo || "") || String(flightInfo || "").trim();
    const query = {
      _id: tripId,
      "tripdata._id": tripItemId,
    };

    const data = {
      $set: {
        "tripdata.$.flightInformation": flightNo,
      },
    };
    await Trips.updateOne(query, data);
    const returnData = await returnSingleTripDataData(tripId, tripItemId);
    return res.status(200).json(returnData);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const returnSingleTripDataData = async (tripId, tripItemId) => {
  try {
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
    return result;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  getSingleTrips,
  getUserTrips,
  updateDriver,
  updateTrips,
  updateAdditionalInfo,
  updateFlightInfo,
};
