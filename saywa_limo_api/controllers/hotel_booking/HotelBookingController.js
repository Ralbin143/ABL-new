const HOTEL_BOOKING_MODEL = require("../../models/HotelBooking");

const getAllBookings = async (req, res) => {
  try {
    const pipeLine = [
      {
        $lookup: {
          from: "hotels",
          localField: "hotelId",
          foreignField: "_id",
          as: "hotelData",
        },
      },
    ];
    const result = await HOTEL_BOOKING_MODEL.aggregate(pipeLine);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const newHotelBooking = async (req, res) => {
  try {
    const {
      fullName,
      email,
      contactNo,
      comment,
      singlePackage,
      staffId,
      hotelBookingId,
    } = req.body;

    const newBookingData = new HOTEL_BOOKING_MODEL({
      fullName,
      email,
      phone: contactNo,
      comment,
      fromLocation: singlePackage?.fromLocation,
      toLocation: singlePackage?.toLocation,
      hotelId: singlePackage?.hotelId,
      staffId: staffId,
    });
    await newBookingData.save();

    const result = await HOTEL_BOOKING_MODEL.find();
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

module.exports = {
  getAllBookings,
  newHotelBooking,
};
