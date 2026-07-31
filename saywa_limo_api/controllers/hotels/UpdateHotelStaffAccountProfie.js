const stripe = require("stripe")(process.env.STRIPE_KEY);
const basedOnboardingUrl = "https://saywalimo.com";
const TRIP_MODEL = require("../../models/Trips");
const HOTEL_STAFF_MODEL = require("../../models/HotelStaffs");
const HOTEL_STAFF_ACTIVITY_MODEL = require("../../models/HotelStaffActivities");

const updateHotelStaffAccountProfile = async (req, res) => {
  try {
    const { stripeId } = req.body;

    // const loginLink = await stripe.accounts.createLoginLink(stripeId);
    // res.send({ url: loginLink.url });

    const accountLink = await stripe.accountLinks.create({
      account: stripeId, // your account ID
      refresh_url: `${basedOnboardingUrl}/profile`,
      return_url: `${basedOnboardingUrl}/return`,
      type: "account_onboarding",
    });

    // res.redirect(accountLink.url);

    return res.status(200).json({
      onboarding: true,
      url: accountLink.url,
      message: "User needs to complete onboarding.",
    });
  } catch (error) {
    console.error("Error updating account profile:", error);
    return res.status(500).json({ ok: false, error: "Internal server error" });
  }
};

const withdrawFunds = async (req, res) => {
  try {
    const { stripeId, amount, staffId } = req.body;
    const account = await stripe.accounts.retrieve(stripeId);

    const transfer = await stripe.transfers.create({
      amount: parseInt(amount) * 100,
      currency: "usd",
      destination: stripeId, // Manager's connected account ID
      // transfer_group: "manager_weekly_payout",
    });

    await HOTEL_STAFF_MODEL.updateOne(
      { stripId: stripeId },
      {
        $inc: { walletBalance: -parseInt(amount) },
      }
    );

    const newHotelStaffActivity = new HOTEL_STAFF_ACTIVITY_MODEL({
      amount,
      staffId,
      activityDetails: "Withdrawal",
      activityType: "minus",
      status: "Done",
    });
    await newHotelStaffActivity.save();

    return res.status(200).json();
  } catch (error) {
    return res.status(500).json(error);
  }
};

module.exports = {
  updateHotelStaffAccountProfile,
  withdrawFunds,
};
