const express = require("express");
const {
  sendInvoiceViaEmail,
} = require("../controllers/invoice/SendInvoiceViaEmailController");
const router = express.Router();

router.post("/", sendInvoiceViaEmail);

module.exports = router;
