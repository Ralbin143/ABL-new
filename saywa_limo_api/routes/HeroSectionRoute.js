const express = require("express");
const {
  updateHeroSection,
  getHeroSection,
} = require("../admin_controllers/HeroSectionController");
const router = express.Router();

router.post("/", getHeroSection);
router.post("/update", updateHeroSection);

module.exports = router;
