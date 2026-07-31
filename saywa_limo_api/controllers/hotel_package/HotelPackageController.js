const HOTEL_PACKAGE_MODEL = require("../../models/HotelPackage");
const mongoose = require("mongoose");

const updateHotelPackage = async (req, res) => {
  try {
    const {
      id,
      hotelId,
      packageImage,
      status,
      packageName,
      fromLocation,
      toLocation,
      vehicles,
      passengers,
      description,
      distance,
    } = req.body;

    if (id === "") {
      const newHotelPackage = new HOTEL_PACKAGE_MODEL({
        hotelId,
        packageImage,
        packageName,
        fromLocation,
        toLocation,
        vehicles,
        status,
        passengers,
        description,
        distance,
      });
      await newHotelPackage.save();
    } else {
      const query = {
        _id: id,
      };
      const data = {
        $set: {
          hotelId,
          packageImage,
          packageName,
          fromLocation,
          toLocation,
          vehicles,
          status,
          passengers,
          description,
          distance,
        },
      };
      await HOTEL_PACKAGE_MODEL.updateOne(query, data);
    }

    const query = {
      hotelId,
    };
    const result = await HOTEL_PACKAGE_MODEL.find(query);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const getHotelPackages = async (req, res) => {
  try {
    const { hotelId } = req.body;

    const query = {
      hotelId,
    };
    const result = await HOTEL_PACKAGE_MODEL.find(query);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const updateStatus = async (req, res) => {
  try {
    const { id, status, hotelId } = req.body;

    const hpquery = {
      _id: id,
    };
    const data = {
      $set: {
        status: status,
      },
    };
    await HOTEL_PACKAGE_MODEL.updateOne(hpquery, data);

    const query = {
      hotelId,
    };
    const result = await HOTEL_PACKAGE_MODEL.find(query);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const singleHotelPackage = async (req, res) => {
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
          from: "hotels",
          localField: "hotelId",
          foreignField: "_id",
          as: "hoteldata",
        },
      },
    ];

    const result = await HOTEL_PACKAGE_MODEL.aggregate(pipeLine);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

module.exports = {
  updateHotelPackage,
  getHotelPackages,
  updateStatus,
  singleHotelPackage,
};
