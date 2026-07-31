const APP_SETTINGS_MODEL = require("../../models/AppSettings");

const updateAppSettings = async (req, res) => {
  try {
    const { id, appTitle, image, primaryColor, secondaryColor } = req.body;

    if (id == "" || id === undefined) {
      const newAppSettings = new APP_SETTINGS_MODEL({
        title: appTitle,
        image,
        primaryColor,
        secondaryColor,
      });
      const s = await newAppSettings.save();
    } else {
      const query = {
        _id: id,
      };

      const data = {
        $set: {
          title: appTitle,
          image,
          primaryColor,
          secondaryColor,
        },
      };

      await APP_SETTINGS_MODEL.updateOne(query, data);
    }

    const result = await getResult();
    return res.status(200).json(result);
  } catch (error) {
    console.log(error);

    return res.status(500).json(error);
  }
};

const getAppSettingsResult = async (req, res) => {
  try {
    // const result = await getResult();
    // return res.status(200).json(result);

    const start = Date.now();
    const result = await getResult();

    const finalResult = [
      {
        primaryColor: result[0].primaryColor,
        secondaryColor: result[0].secondaryColor,
        // Add only fields you want to send
      },
    ];

    return res.status(200).json(finalResult);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const getResult = async () => {
  const result = await APP_SETTINGS_MODEL.find();
  return result;
};

module.exports = {
  getAppSettingsResult,
  updateAppSettings,
};
