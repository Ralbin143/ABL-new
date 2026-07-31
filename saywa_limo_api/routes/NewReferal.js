const express = require("express");
const routes = express.Router();
const RFERAL_SCHEMA = require("../models/Referals");
const voucher_codes = require("voucher-code-generator");
const CUSTOMER = require("../models/Customers");
const {
  handleSendEmail,
} = require("../controllers/gmail_controller/GmailController");
const {
  newReferalMailTemplate,
} = require("../controllers/email_templates/NewReferalMailTemplate");

routes.post("/new-referal", async (req, res) => {
  try {
    const voucher = voucher_codes.generate({
      length: 8,
    });

    if (req.body.clientEmail === req.body.email) {
      return res.status(500).json("can't refer yourself");
    }

    const query = {
      // user_id: req.body.cid,
      refered_email: req.body.email,
    };

    const custName = await CUSTOMER.find({ user_id: req.body.cid });

    var custFullName = custName[0].fullName;

    const result = await RFERAL_SCHEMA.find(query);
    if (result.length === 0) {
      const newReferal = new RFERAL_SCHEMA({
        user_id: req.body.cid,
        refered_email: req.body.email,
        referal_code: voucher[0],
        amount: 25,
      });
      sendReferalMail(req.body.email, voucher[0], custFullName);
      await newReferal.save();
    }

    return res.status(200).json();
  } catch (error) {
    return res.status(500).json(error);
  }
});

const sendReferalMail = async (email, voucher_code, custFullName) => {
  const mailOptions = {
    from: `"All Black Limo" <${process.env.CONTACT_EMAIL}>`,
    to: email,
    subject: "Invitation to Join All Black Limo",
    text: newReferalMailTemplate(custFullName, voucher_code),
  };

  handleSendEmail(mailOptions);
};

routes.post("/get-offers", async (req, res) => {
  try {
    const result = [];
    const query = { user_id: req.body.cid };

    const customerData = await CUSTOMER.find(query);
    const referalQuery = {
      refered_email: customerData[0]?.email,
      status: "not-used",
    };
    const vouchers = await RFERAL_SCHEMA.find(referalQuery);

    return res.status(200).json([customerData[0], vouchers]);
  } catch (error) {
    return res.status(500).json(error);
  }
});

routes.post("/check-referal-code", async (req, res) => {
  try {
    const { voucherCode } = req.body;

    const query = {
      referal_code: voucherCode,
      status: "not-used",
    };
    const result = await RFERAL_SCHEMA.find(query);

    if (result.length == 0) {
      return res.status(200).json({ result: "Invalid referal code" });
    } else {
      return res.status(200).json({ result: "Available" });
    }
  } catch (error) {
    return res.status(500).json(error);
  }
});

module.exports = routes;
