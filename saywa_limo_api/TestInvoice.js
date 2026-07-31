const express = require("express");
const CUSTOMERS = require("./models/Customers");
const nodemailer = require("nodemailer");
const {
  updateToGoogleCalendar,
  deleteCalendarEvent,
} = require("./controllers/Calendar/GoogleCalendarController");
const { newInvoice } = require("./controllers/invoice/InvoiceController");
const { sendInvoiceToClient } = require("./controllers/trips/Trips");
const {
  handleSendEmail,
} = require("./controllers/gmail_controller/GmailController");

const stripe = require("stripe")(process.env.STRIPE_KEY);

const router = express.Router();

router.get("/", async (req, res) => {
  const { q } = req.query;

  console.log(q);

  // await newInvoice(q);

  const emailData = {
    from: "bookings@fluffnfolde.com",
    to: "ralbin.m.r@gmail.com",
    subject: "Welcome to All Black Limo – Your Account Has Been Created",
    text: `<div>ccccccccc<div>`,
  };
  handleSendEmail(emailData);
  // updateToGoogleCalendar(q);

  return res.send("result");
});

router.get("/delete-calendar-event", async (req, res) => {
  await deleteCalendarEvent("27rtf6g1kqmjobs5o7n4csgf20");
  return res.send(`<html>SUCCESS delete-calendar-event</html>`);
});

router.get("/regenerate-users", async (req, res) => {});

router.get("/email", async (req, res) => {
  sendEmail();
  return res.status(200).json([]);
});

async function sendEmail() {
  try {
    let info = await transporter.sendMail({
      from: '"All black limo" <reservations@allblacklimoseattle.com>', // sender address
      to: "ralbin.m.r@gmail.com", // list of receivers
      subject: "Hello from Zoho + Node.js 🚀",
      text: "This is a test email sent using Zoho SMTP and Node.js.",
      html: "<b>This is a test email</b> sent using Zoho SMTP and Node.js.",
    });
  } catch (error) {
    console.error(" Error:", error);
  }
}

// Create transporter with Zoho SMTP
let transporter = nodemailer.createTransport({
  host: "smtp.zoho.com", // Use smtp.zoho.com if you're outside India
  port: 465,
  secure: true, // true for 465, false for 587
  auth: {
    user: "reservations@allblacklimoseattle.com", // your Zoho email
    pass: "iNgjHADTxqU4", // app password from Zoho
  },
});

module.exports = router;
