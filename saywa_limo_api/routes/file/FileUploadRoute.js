const express = require("express");
const {
  UploadFIle,
} = require("../../admin_controllers/upload/UploadController.js");
const { uploadPhoto } = require("../../middlewares/FileUpload.js");
const router = express.Router();

router.post("/", uploadPhoto.array("image", 10), UploadFIle);

module.exports = router;
