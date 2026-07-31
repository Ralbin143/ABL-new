const express = require("express");
const {
  addEventSettingsItem,
  updateEventSettingsItem,
  getEventSettingsItem,
} = require("../controllers/event_settings/EventSettingsController");
const router = express.Router();

router.post("/", getEventSettingsItem);
router.post("/add", addEventSettingsItem);
router.post("/update", updateEventSettingsItem);

module.exports = router;
