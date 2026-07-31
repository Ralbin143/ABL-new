const URL_MODEL = require("../../models/Urls");

const getAllUrlsList = async (req, res) => {
  try {
    const result = await URL_MODEL.findOne();

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const updateUrlsList = async (req, res) => {
  try {
    const { id, termsAndConditionUrl } = req.body;

    const document = await URL_MODEL.find();

    const count = document.length;
    if (count === 0) {
      const newUrl = new URL_MODEL({
        termsAndConditionUrl,
      });
      await newUrl.save();
    } else {
      const query = {
        _id: document[0]?._id,
      };
      const data = {
        $set: {
          termsAndConditionUrl,
        },
      };
      await URL_MODEL.updateOne(query, data);
    }

    const result = await URL_MODEL.findOne();
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

module.exports = { getAllUrlsList, updateUrlsList };
