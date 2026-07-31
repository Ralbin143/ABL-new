const stripe = require("stripe")(process.env.STRIPE_KEY);

const addAccountInfo = async (req, res) => {
  try {
    const connectedAccountId = "cus_S74FY6HrNrAZn9";
    await stripe.transfers.create({
      amount: 1000,
      currency: "usd",
      destination: connectedAccountId,
    });

    return res.status(200).json([]);
  } catch (error) {
    return res.status(500).json(error);
  }
};

module.exports = { addAccountInfo };
