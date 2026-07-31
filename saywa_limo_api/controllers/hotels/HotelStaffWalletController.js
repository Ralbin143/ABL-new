const HOTEL_STAFF_ACTIVITY_MODEL = require("../../models/HotelStaffActivities");
const HOTEL_STAFF_MODEL = require("../../models/HotelStaffs");

const getWalletDetails = async (req, res) => {
  try {
    const { id } = req.body;
    const staffDetails = await HOTEL_STAFF_MODEL.find({ _id: id });
    const transactions = await HOTEL_STAFF_ACTIVITY_MODEL.find({
      staffId: id,
    }).sort({ timestamp: -1 });
    const data = {
      staffDetails: staffDetails,
      transactions: transactions,
    };
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json(error);
  }
};

module.exports = { getWalletDetails };
