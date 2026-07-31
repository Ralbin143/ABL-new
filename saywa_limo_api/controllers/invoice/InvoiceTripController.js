const { default: mongoose } = require("mongoose");
const TRIP_MODEL = require("../../models/Trips");

const getTripInvoiceData = async (tripId) => {
  const pipeline = [];

  pipeline.push({
    $match: {
      _id: new mongoose.Types.ObjectId(tripId),
    },
  });

  pipeline.push({
    $lookup: {
      from: "customers",
      localField: "customerId",
      foreignField: "user_id",
      as: "customerData",
    },
  });

  pipeline.push({
    $lookup: {
      from: "companies",
      localField: "companyId",
      foreignField: "_id",
      as: "companyData",
    },
  });

  pipeline.push({
    $lookup: {
      from: "vehicles",
      localField: "vehicleId",
      foreignField: "_id",
      as: "vehicles",
    },
  });
  const data = await TRIP_MODEL.aggregate(pipeline).limit(1);
  return data;
};

module.exports = { getTripInvoiceData };
