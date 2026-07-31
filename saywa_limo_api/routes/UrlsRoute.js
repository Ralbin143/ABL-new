const express = require("express");
const {
  getAllUrlsList,
  updateUrlsList,
} = require("../admin_controllers/urls/UrlsController");
const router = express.Router();

router.get("/", getAllUrlsList);
router.post("/", updateUrlsList);

module.exports = router;
