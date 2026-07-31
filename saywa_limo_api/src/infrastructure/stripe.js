const config = require("../config");
const Stripe = require("stripe");

let stripeClient = null;

function getStripe() {
  if (!stripeClient) {
    stripeClient = Stripe(config.stripeKey || process.env.STRIPE_KEY);
  }
  return stripeClient;
}

function constructWebhookEvent(rawBody, signature) {
  const stripe = getStripe();
  const secret = config.stripeWebhook || process.env.STRIPE_WEBHOOK;
  return stripe.webhooks.constructEvent(rawBody, signature, secret);
}

module.exports = {
  getStripe,
  constructWebhookEvent,
};
