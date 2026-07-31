const express = require("express");
const {
  getHomeService,
  updateHomeService,
} = require("../admin_controllers/HomeServiceSectionController");

const router = express.Router();

router.post("/", getHomeService);
router.post("/update", updateHomeService);

module.exports = router;
