const HERO_SECTION_MODEL = require("../models/HeroSection");

const getHeroSection = async (req, res) => {
  try {
    const result = await HERO_SECTION_MODEL.find();
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};
const updateHeroSection = async (req, res) => {
  try {
    const { id, image, title, description } = req.body;

    if (id != "") {
      const query = {
        _id: id,
      };
      const data = {
        image,
        title,
        description,
      };
      await HERO_SECTION_MODEL.updateOne(query, data);
    } else {
      const newHeroSection = new HERO_SECTION_MODEL({
        image,
        title,
        description,
      });
      await newHeroSection.save();
    }
    const result = await HERO_SECTION_MODEL.find();
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

module.exports = {
  getHeroSection,
  updateHeroSection,
};
