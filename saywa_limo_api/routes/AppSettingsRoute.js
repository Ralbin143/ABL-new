const express = require("express");
const {
  getAppSettingsResult,
  updateAppSettings,
} = require("../controllers/app_settings/AppSettingsController");
const router = express.Router();

router.post("/update", updateAppSettings);
router.get("/", getAppSettingsResult);

module.exports = router;
