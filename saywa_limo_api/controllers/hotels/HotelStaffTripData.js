const { default: mongoose } = require("mongoose");
const TRIPS_MODEL = require("../../models/Trips");

const getMyTrips = async (req, res) => {
  try {
    const { staffId, status } = req.body;
    let pipeLine = [];
    if (status === "Upcoming") {
      pipeLine = [
        {
          $match: {
            staffId: new mongoose.Types.ObjectId(staffId),
            tripStatus: { $nin: ["Completed", "Cancelled"] },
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
      ];
    } else if (status === "Past") {
      pipeLine = [
        {
          $match: {
            staffId: new mongoose.Types.ObjectId(staffId),
            tripStatus: "Completed",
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
      ];
    } else if (status === "Cancelled") {
      pipeLine = [
        {
          $match: {
            staffId: new mongoose.Types.ObjectId(staffId),
            tripStatus: "Cancelled",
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
      ];
    }

    const result = await TRIPS_MODEL.aggregate(pipeLine);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

module.exports = {
  getMyTrips,
};
