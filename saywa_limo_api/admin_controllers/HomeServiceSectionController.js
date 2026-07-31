const HOME_SERVICE_MODEL = require("../models/HomeServices");

const updateHomeService = async (req, res) => {
  try {
    const { id, image, title, description, servicesList } = req.body;

    if (id == "") {
      const newHomeService = new HOME_SERVICE_MODEL({
        image,
        title,
        description,
        servicesList,
      });
      await newHomeService.save();
    } else {
      const query = {
        _id: id,
      };
      const data = {
        image,
        title,
        description,
        servicesList,
      };
      await HOME_SERVICE_MODEL.updateOne(query, data);
    }
    const result = await HOME_SERVICE_MODEL.find();
    return res.status(500).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};
const getHomeService = async (req, res) => {
  try {
    const result = await HOME_SERVICE_MODEL.find();
    return res.status(500).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

module.exports = { updateHomeService, getHomeService };
