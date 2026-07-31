const { default: mongoose } = require("mongoose");
const HOTEL_STAFFS_MODEL = require("../../models/HotelStaffs");
const TRIPS = require("../../models/Trips");

const getUserList = async (req, res) => {
  try {
    const { id } = req.body;

    const pipeLine = [
      {
        $match: {
          hotelId: new mongoose.Types.ObjectId(id),
        },
      },
      {
        $lookup: {
          from: "trips",
          let: { staffId: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$staffId", "$$staffId"] },
                    {
                      $not: {
                        $in: ["$tripStatus", ["Completed", "Cancelled"]],
                      },
                    },
                  ],
                },
              },
            },
          ],
          as: "completedTrips",
        },
      },
      {
        $addFields: {
          incompletedTripCount: { $size: "$completedTrips" },
        },
      },
    ];

    const result = await HOTEL_STAFFS_MODEL.aggregate(pipeLine);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const getSingleUserList = async (req, res) => {
  try {
    const { id } = req.body;

    const pipeLine = [
      {
        $match: {
          _id: new mongoose.Types.ObjectId(id),
        },
      },
      {
        $lookup: {
          from: "trips",
          let: { staffId: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$staffId", "$$staffId"] },
                    {
                      $not: {
                        $in: ["$tripStatus", ["Completed", "Cancelled"]],
                      },
                    },
                  ],
                },
              },
            },
          ],
          as: "completedTrips",
        },
      },
      {
        $addFields: {
          incompletedTripCount: { $size: "$completedTrips" },
        },
      },
    ];

    const result = await HOTEL_STAFFS_MODEL.aggregate(pipeLine);

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const staffAuthentication = async (req, res) => {
  try {
    const { userId, password } = req.body;

    const result = await HOTEL_STAFFS_MODEL.find({
      contactNo: userId,
      password,
    });

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const getUserData = async (req, res) => {
  try {
    const { id } = req.body;

    const result = await HOTEL_STAFFS_MODEL.find({
      _id: id,
    });

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const updateUserData = async (req, res) => {
  try {
    const { id, userName, address, accountNo } = req.body;

    const query = { _id: id };
    const data = { $set: { userName, address, accountNo } };

    await HOTEL_STAFFS_MODEL.updateOne(query, data);

    const result = await HOTEL_STAFFS_MODEL.find({
      _id: id,
    });

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const dashboardItemsOfHotelStaff = async (req, res) => {
  try {
    const { staffId } = req.body;

    const result = await TRIPS.countDocuments({ staffId });
    const staffData = await HOTEL_STAFFS_MODEL.find({
      _id: staffId,
    });

    const data = {
      pendingTrips: result,
      walletBalance: staffData[0]?.walletBalance,
    };

    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const searchStaffDetails = async (req, res) => {
  try {
    const { searchKey, hotelId } = req.body;
    const query = {
      userName: { $regex: searchKey, $options: "i" },
      hotelId,
    };
    const result = await HOTEL_STAFFS_MODEL.find(query);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

module.exports = {
  getUserList,
  getSingleUserList,
  staffAuthentication,
  getUserData,
  updateUserData,
  dashboardItemsOfHotelStaff,
  searchStaffDetails,
};
