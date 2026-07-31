const VEHICLES_MODEL = require("../models/Vehicles");
const TRIPS_MODEL = require("../models/Trips");

const DashboardData = async (req, res) => {
  try {
    const mostUsedPickups = await TRIPS_MODEL.aggregate([
      { $unwind: "$tripdata" },

      {
        $match: {
          "tripdata.source": {
            $nin: ["", null, " "],
            $exists: true,
          },
        },
      },

      {
        $group: {
          _id: { $toLower: "$tripdata.source" }, // case-safe
          Trips: { $sum: 1 },
        },
      },

      {
        $project: {
          _id: 0,
          name: "$_id",
          Trips: 1,
        },
      },

      { $sort: { Trips: -1 } },
      { $limit: 5 },
    ]);

    const mostUsedDropOffs = await TRIPS_MODEL.aggregate([
      { $unwind: "$tripdata" },

      {
        $match: {
          "tripdata.destination": {
            $nin: ["", null, " "],
            $exists: true,
          },
        },
      },

      {
        $group: {
          _id: { $toLower: "$tripdata.destination" },
          Trips: { $sum: 1 },
        },
      },

      {
        $project: {
          _id: 0,
          name: "$_id",
          Trips: 1,
        },
      },

      { $sort: { Trips: -1 } },
      { $limit: 5 },
    ]);

    const mostUsedVehicles = await TRIPS_MODEL.aggregate([
      // ignore trips without vehicle + cancelled ones
      {
        $match: {
          vehicleId: { $ne: null },
          tripStatus: { $ne: "Cancelled" },
        },
      },

      // count trips per vehicle
      {
        $group: {
          _id: "$vehicleId",
          Trips: { $sum: 1 },
        },
      },

      { $sort: { Trips: -1 } },

      // join vehicles collection
      {
        $lookup: {
          from: "vehicles", // ✅ matches model name
          localField: "_id",
          foreignField: "_id",
          as: "vehicle",
        },
      },

      { $unwind: "$vehicle" },

      // final dashboard-friendly format
      {
        $project: {
          _id: 0,
          name: {
            $cond: [
              { $and: ["$vehicle.vehicleName", "$vehicle.vehicleNo"] },
              {
                $concat: ["$vehicle.vehicleName"],
              },
              { $ifNull: ["$vehicle.vehicleName", "Unknown Vehicle"] },
            ],
          },
          Trips: 1,
        },
      },
    ]);

    const mostUsedDrivers = await TRIPS_MODEL.aggregate([
      // 1️⃣ Unwind tripdata array
      { $unwind: "$tripdata" },

      // 2️⃣ Ignore trips without drivers + cancelled trips
      {
        $match: {
          "tripdata.driverId": { $ne: null },
          tripStatus: { $ne: "Cancelled" },
        },
      },

      // 3️⃣ Count trips per driver
      {
        $group: {
          _id: "$tripdata.driverId", // note: driverId inside tripdata
          value: { $sum: 1 },
        },
      },

      // 4️⃣ Sort & limit top 5
      { $sort: { Trips: -1 } },
      { $limit: 5 },

      // 5️⃣ Join with users collection
      {
        $lookup: {
          from: "users", // your drivers/users collection
          localField: "_id",
          foreignField: "_id", // assuming driverId in users._id
          as: "driver",
        },
      },

      { $unwind: "$driver" },

      // 6️⃣ Final format for dashboard
      {
        $project: {
          _id: 0,
          name: "$driver.firstName", // can also include phone: "$driver.phone"
          value: 1,
        },
      },
    ]);

    const result = {
      RegisteredUsers: 9,
      NewTrips: 11,
      CancelledTrips: 12,
      CompletedTrips: 100,
      mostFrequentPickupLocations: mostUsedPickups,
      mostFrequentDropOffLocations: mostUsedDropOffs,
      mostUsedVehicles,
      mostUsedDrivers,
    };
    return res.status(200).json(result);
  } catch (error) {
    console.log(error);

    return res.status(500).json(error);
  }
};

module.exports = { DashboardData };
