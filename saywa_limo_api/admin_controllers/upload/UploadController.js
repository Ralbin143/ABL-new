const { cloudinaryUploadImg } = require("../../utils/Cloudinary");
const fs = require("fs");

const UploadFIle = async (req, res) => {
  try {
    let imagesList = [];
    req.files.map((res) => {
      imagesList = [...imagesList, res.filename];
    });

    return res.status(200).json(imagesList);
  } catch (error) {
    return res.status(500).json(error);
  }
};

module.exports = { UploadFIle };
