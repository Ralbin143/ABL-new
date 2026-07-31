const {
  SendInvoiceEmailTemplate,
} = require("../email_templates/SendInvoiceEmailTemplate");
const {
  handleSendEmailAttachment,
  handleSendEmail,
} = require("../gmail_controller/GmailController");
const { newInvoice } = require("./InvoiceController");
const fs = require("fs");
const path = require("path");
const TRIP_MODEL = require("../../models/Trips");

const sendInvoiceViaEmail = async (req, res) => {
  try {
    const { tripId, customerEmail } = req.body;

    const invData = await TRIP_MODEL.find({ _id: tripId });

    if (invData[0]?.rideType === "return-trip") {
      const oldTripData = await TRIP_MODEL.find({
        tripNo: invData[0]?.tripNo,
        rideType: { $ne: "return-trip" },
      });

      await newInvoice(oldTripData[0]?._id);

      const mailOptions = {
        from: `"All Black Limo" <${process.env.CONTACT_EMAIL}>`,

        to: customerEmail,
        subject: "New Invoice",
        text: SendInvoiceEmailTemplate("SSS"),
        attachments: [
          {
            filename: "invoice.pdf",
            path: path.join(__dirname, "./invoice.pdf"),
            contentType: "application/pdf",
          },
        ],
      };

      handleSendEmailAttachment(mailOptions);
    } else {
      await newInvoice({ tripId });
      const mailOptions = {
        from: `"All Black Limo" <${process.env.CONTACT_EMAIL}>`,
        to: customerEmail,
        subject: "New Invoice",
        text: SendInvoiceEmailTemplate("SSS"),
        attachments: [
          {
            filename: "invoice.pdf",
            path: path.join(__dirname, "./invoice.pdf"),
            contentType: "application/pdf",
          },
        ],
      };
      handleSendEmailAttachment(mailOptions);
    }

    return res.status(200).json([]);
  } catch (error) {
    return res.status(500).json(error);
  }
};

module.exports = { sendInvoiceViaEmail };
