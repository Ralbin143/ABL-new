const { default: mongoose } = require("mongoose");
const HOTELS_MODEL = require("../../models/HotelService");
const HotelStaffs = require("../../models/HotelStaffs");
const HOTEL_PACKAGE_MODEL = require("../../models/HotelPackage");
const TRIPS_MODEL = require("../../models/Trips");
const HOTEL_STAFF_ACTIVITIES = require("../../models/HotelStaffActivities");
const stripe = require("stripe")(process.env.STRIPE_KEY);

const addOrModifyHotel = async (req, res) => {
  try {
    const { id, image, packageName, commission, address, discount } = req.body;

    if (id === "") {
      const newHotel = new HOTELS_MODEL({
        image,
        packageName,
        commission,
        address,
        discount,
      });
      await newHotel.save();
      const result = await returnData();
      return res.status(200).json(result);
    } else {
      const query = { _id: id };
      const dataa = {
        $set: { image, packageName, commission, address, discount },
      };
      await HOTELS_MODEL.updateOne(query, dataa);

      const result = await returnSingleHotelData(id);

      return res.status(200).json(result);
    }
  } catch (error) {
    return res.status(500).json(error);
  }
};

const getHotelData = async (req, res) => {
  try {
    const result = await returnData();
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const getSingleHotelData = async (req, res) => {
  try {
    const { id } = req.body;
    const result = await returnSingleHotelData(id);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const getSingleHotelHotelData = async (req, res) => {
  try {
    const { id } = req.body;

    const pipeLine = [
      { $match: { _id: new mongoose.Types.ObjectId(id) } },
      {
        $lookup: {
          from: "hotel_staffs",
          localField: "_id",
          foreignField: "hotelId",
          as: "Staffs",
        },
      },
    ];
    const result = await HOTELS_MODEL.aggregate(pipeLine);
    const countOfTrips = await TRIPS_MODEL.countDocuments({ hotelId: id });
    const sumOfPackages = await HOTEL_PACKAGE_MODEL.countDocuments({
      hotelId: id,
    });
    result[0].noOfTrips = countOfTrips;
    result[0].totalPackages = sumOfPackages;
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const addStaff = async (req, res) => {
  try {
    const {
      staffId,
      id,
      image,
      userName,
      contactNo,
      Email,
      designation,
      Password,
    } = req.body;

    if (staffId === "") {
      const account = await stripe.accounts.create({
        type: "express",
        country: "US",
        email: Email,
        capabilities: {
          transfers: { requested: true },
        },
      });

      const newHotelStaff = new HotelStaffs({
        hotelId: id,
        stripId: account.id,
        image,
        userName,
        contactNo,
        email: Email,
        designation,
        password: Password,
      });
      await newHotelStaff.save();
    } else {
      const dqiery = { _id: staffId };
      const ddata = {
        $set: {
          hotelId: id,
          image,
          userName,
          contactNo,
          email: Email,
          designation,
          password: Password,
        },
      };
      await HotelStaffs.updateOne(dqiery, ddata);
    }

    const result = await returnSingleHotelData(id);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const returnSingleHotelData = async (id) => {
  const pipeLine = [
    { $match: { _id: new mongoose.Types.ObjectId(id) } },
    {
      $lookup: {
        from: "hotel_staffs",
        localField: "_id",
        foreignField: "hotelId",
        as: "Staffs",
      },
    },
  ];

  const result = await HOTELS_MODEL.aggregate(pipeLine);
  return result;
};

const returnData = async () => {
  return await HOTELS_MODEL.find();
};

const login = async (req, res) => {
  try {
    const { userName, password } = req.body;

    console.log(req.body);

    const result = await HotelStaffs.findOne({
      contactNo: userName,
      password: password,
      designation: "Admin",
    });

    if (result) {
      return res.status(200).json(result);
    } else {
      return res.status(400).json([]);
    }
  } catch (error) {
    return res.status(500).json(error);
  }
};

const addHotelStaff = async (req, res) => {
  try {
    const {
      staffId,
      id,
      image,
      userName,
      contactNo,
      Email,
      designation,
      Password,
    } = req.body;

    if (staffId === "") {
      const account = await stripe.accounts.create({
        type: "express", // or 'custom'
        country: "US",
        email: Email,
        capabilities: {
          transfers: { requested: true },
        },
      });

      const newHotelStaff = new HotelStaffs({
        hotelId: id,
        stripId: account.id,
        image,
        userName,
        contactNo,
        email: Email,
        designation,
        password: Password,
      });
      await newHotelStaff.save();
    } else {
      const dqiery = { _id: staffId };
      const ddata = {
        $set: {
          hotelId: id,
          image,
          userName,
          contactNo,
          email: Email,
          designation,
          password: Password,
        },
      };
      await HotelStaffs.updateOne(dqiery, ddata);
    }

    const result = await HotelStaffs.find({ hotelId: id });
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const last5Trips = async (req, res) => {
  try {
    const { id } = req.body;

    const pipeline = [
      {
        $match: {
          rideType: "hotel-trip",
          hotelId: new mongoose.Types.ObjectId(id),
        },
      },
      {
        $sort: {
          created_at: -1, // or use another field like "tripDate" if exists
        },
      },
      {
        $limit: 5,
      },
      {
        $lookup: {
          from: "hotel_staffs",
          localField: "staffId", // assuming trips have a staffId field
          foreignField: "_id",
          as: "hotel_staff",
        },
      },
    ];

    const result = await TRIPS_MODEL.aggregate(pipeline);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const transactions = async (req, res) => {
  try {
    const { id } = req.body;
    const result = await HOTEL_STAFF_ACTIVITIES.find({ staffId: id }).sort({
      timestamp: -1,
    });
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const staffTrips = async (req, res) => {
  try {
    const { id } = req.body;
    const result = await TRIPS_MODEL.find({
      staffId: id,
      rideType: "hotel-trip",
    });
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const transferAmountToStaffs = async (req, res) => {
  try {
    const { staffId, amount } = req.body;

    await HotelStaffs.updateOne(
      { _id: staffId },
      { $inc: { walletBalance: -amount } }
    );

    const newHoteStaffActivity = new HOTEL_STAFF_ACTIVITIES({
      staffId,
      activityType: "minus",
      activityDetails: "Withdrawal",
      amount,
    });
    await newHoteStaffActivity.save();

    const result = await TRIPS_MODEL.find({
      staffId: staffId,
      rideType: "hotel-trip",
    });
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

module.exports = {
  addOrModifyHotel,
  getHotelData,
  getSingleHotelData,
  addStaff,
  login,
  getSingleHotelHotelData,
  addHotelStaff,
  last5Trips,
  transactions,
  staffTrips,
  transferAmountToStaffs,
};
