const express = require("express");
const router = express.Router();
const { createAdmin, loginAction } = require("../controller/auth.controller");

router.get("/create_admin_user", createAdmin);
router.post("/login", loginAction);

module.exports = router;
