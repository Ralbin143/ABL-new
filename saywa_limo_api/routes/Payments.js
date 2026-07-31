const express = require("express");
const paymentsService = require("../src/modules/payments/service/payments.service");
const logger = require("../src/common/logger");

const router = express.Router();

// Stripe needs the verified raw body from app-level express.json verify
router.post("/webhook", async (req, res) => {
  try {
    const rawBody = req.rawBody || (Buffer.isBuffer(req.body) ? req.body.toString("utf8") : req.body);
    const signature = req.headers["stripe-signature"];
    const result = await paymentsService.handleStripeWebhook({
      rawBody,
      signature,
    });
    if (result.raw) {
      return res.status(result.status).send(result.body);
    }
    return res.status(result.status).json(result.body);
  } catch (error) {
    logger.error("Payment webhook handler failed", { error: String(error.message || error) });
    return res.status(500).json({ ok: false, message: "Webhook processing failed" });
  }
});

module.exports = router;
