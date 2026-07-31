const CUSTOMER_MODEL = require("../../models/Customers");

const addFcm = async (req, res) => {
  try {
    const { uid, fcm } = req.body;
    const query = { _id: uid };
    const data = { $set: { fcm: fcm } };
    await CUSTOMER_MODEL.updateOne(query, data);
    return res.status(200).json([]);
  } catch (error) {
    return res.status(500).json({
      message: error,
    });
  }
};

const sentPasswordResetLink = async (req, res) => {
  try {
    const { email } = req.body;
  } catch (error) {
    return res.status(500).json({
      message: error,
    });
  }
};

module.exports = {
  addFcm,
  sentPasswordResetLink,
};
