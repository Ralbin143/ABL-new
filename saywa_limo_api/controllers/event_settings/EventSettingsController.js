const EVENT_SETTINGS_MODEL = require("../../models/EventSettings");

const getEventSettingsItem = async (req, res) => {
  try {
    const result = await returnItems();
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};
const addEventSettingsItem = async (req, res) => {
  try {
    const { eventName } = req.body;

    const newEventSetting = new EVENT_SETTINGS_MODEL({
      eventName,
    });

    await newEventSetting.save();

    const result = await returnItems();
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const updateEventSettingsItem = async (req, res) => {
  try {
    const { id, eventName } = req.body;
    const query = { _id: id };
    const update = { eventName: eventName };

    await EVENT_SETTINGS_MODEL.updateOne(query, update);

    const result = await returnItems();
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const returnItems = async () => {
  const result = await EVENT_SETTINGS_MODEL.find();
  return result;
};

module.exports = {
  getEventSettingsItem,
  addEventSettingsItem,
  updateEventSettingsItem,
};
