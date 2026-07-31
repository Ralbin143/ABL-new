const fs = require("fs");
const PDFDocument = require("pdfkit");
const path = require("path");
const { getTripInvoiceData } = require("./InvoiceTripController");
const moment = require("moment/moment");
const { invoiceHeader, customerDetailsHeading } = require("./InvoiceHeader");
const { InvoiceTableContent } = require("./InvoiceTableContent");
const URL_MODEL = require("../../models/Urls");

const newInvoice = async ({ tripId }) => {
  const invoiceData = await getTripInvoiceData(tripId);
  const termsUrl = await URL_MODEL.findOne();

  let tableItems = [];

  const gratuityAmountFunction = (element) => {
    const baseRate = Math.ceil(element?.baseRate);
    const primeTime = element?.primeTime ? element?.primeTimeCost : 0;
    const meetAndGreet = element?.meetAndGreet ? element?.meetAndGreetCost : 0;
    const carSeatCost = element?.additionalSeats.reduce((sum, item) => {
      return sum + item.count * item.seatCost;
    }, 0);

    const sum = baseRate + primeTime + meetAndGreet + carSeatCost;
    const gratuityPercentage = parseFloat(element?.gratuity) / 100;
    const gratuity = sum * gratuityPercentage;
    return Math.ceil(gratuity);
  };

  invoiceData[0]?.tripdata.forEach((element) => {
    tableItems.push({
      date: element?.scheduledDate,
      service: invoiceData[0]?.rideType
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" "),
      description: `Pickup Time : ${element?.scheduledTime}\nPickup : ${
        element?.source
      }\nDropoff : ${element?.destination}\nFlight Info : ${
        element?.flightInformation || ""
      }\nDescription : ${element?.shortDescription || ""}`,
      rate: `$${Math.ceil(parseFloat(element?.baseRate)).toFixed(2)}`,
    });
    tableItems.push({
      date: "",
      service: `Additional Info`,
      description: `Prime Time`,
      rate: `$${
        element?.primeTime ? parseFloat(element?.primeTimeCost).toFixed(2) : 0
      }`,
    });
    tableItems.push({
      date: "",
      service: ``,
      description: `Meet & Greet`,
      rate: `$${
        element?.meetAndGreet
          ? parseFloat(element?.meetAndGreetCost).toFixed(2)
          : 0
      }`,
    });
    element?.additionalSeats.map((res, i) => {
      tableItems.push({
        date: "",
        service: i === 0 ? `Car Seat` : "",
        description: `${element?.additionalSeats?.map(
          (res, i) => `${res?.type} x ${res?.count}\n`,
        )}`,
        rate: `$${Math.ceil(
          parseFloat(res?.count) * parseFloat(res?.seatCost),
        ).toFixed(2)}`,
      });
    });

    element?.stops.map((res, i) => {
      tableItems.push({
        date: "",
        service: i === 0 ? `Stops` : "",
        description: `${i + 1}. ${res?.content} 
        `,
        rate: `$${Math.ceil(parseFloat(res?.amount)).toFixed(2)}`,
      });
    });

    tableItems.push({
      date: "",
      service: ``,
      description: `Gratuity (${element?.gratuity}%)`,
      rate: `$${gratuityAmountFunction(element).toFixed(2)}`,
    });
  });

  const doc = new PDFDocument({ margin: 50, size: "A4", bufferPages: true });
  const pdfPath = path.join(__dirname, "invoice.pdf");

  doc.pipe(fs.createWriteStream(pdfPath));

  let tableTop = 245;

  invoiceHeader(doc);
  customerDetailsHeading(doc, invoiceData[0]);
  InvoiceTableContent(
    doc,
    tableItems,
    invoiceData,
    0,
    // subTotalSum(invoiceData[0]),
    tableTop,
  );

  doc.moveDown(1);

  doc.font("Helvetica-Bold");

  doc.fillColor("blue");
  doc
    .text("Terms and Conditions", {
      link: termsUrl?.termsAndConditionUrl,
      underline: true,
    })
    .fillColor("blue");
  doc.fillColor("black");
  // doc.text("Terms and Conditions", 50);
  doc.font("Helvetica");
  doc.moveDown();
  doc.text(
    "If weather or road conditions become severe and hazardous, an additional surcharge will be applied based on the severity of the conditions.",
    50,
  );
  doc.moveDown(0.4);
  doc.text("For airport pickups, we provide a one-hour standby period.", 50);
  doc.moveDown(0.4);
  doc.text(
    "For regular reservations, a 30-minute standby period is included. After this period, standby charges apply: $95 for a Sedan and $115 for an SUV.",
    50,
  );
  doc.moveDown(0.4);
  doc.text(
    "Cancellations made within three hours of the scheduled reservation will be charged the full fare.",
    50,
  );
  doc.moveDown(0.4);
  doc.text(
    "No-shows are considered the same as cancellations and are non-refundable.",
    50,
  );
  doc.moveDown(0.4);
  doc.text(
    "The driver reserves the right to decline a reservation if the client has not arrived within one hour of the scheduled pickup time.",
    50,
  );
  doc.moveDown(0.4);
  doc.text(
    "Any changes made within three hours of the reservation will incur standby charges.",
    50,
  );
  doc.moveDown(0.4);
  doc.text(
    "By making payment, the client agrees to these terms and conditions.",
    50,
  );
  doc.moveDown(0.4);
  doc.text(
    "All Black Limo LLC is a division of Saywa Inc. All invoices, charges, and refunds will be processed under All Black Limo. as the official billing entity. Please note that your statement or receipt may show All Black Limo. as the merchant of record.",
    50,
  );

  doc.moveDown(0.4);
  doc.text(
    "*Refunds:* All refunds are subject to a 10% processing fee. Credits are valid only for 90 days from the original booking date and are not eligible for refunds.",
    50,
  );

  doc.moveDown(0.4);
  doc.text("The credit card will be charged under All Black Limo.", 50);
  doc.moveDown(0.4);
  doc.text(
    "What is service charge? Dispatching, insurance, toll, fuel, vehicle upkeep, credit card processing, or administrative costs.",
    50,
  );

  const pageNumber = doc.page
    ? doc.bufferedPageRange().start + doc.bufferedPageRange().count
    : 0;

  if (pageNumber !== 0) {
    doc.moveDown(2);
    doc
      .fontSize(12)
      .fillColor("gray")
      .text("----------- [END] -----------", { align: "center" });
  }

  doc.end();
  return;
};

function generateHr(doc, y) {
  doc.strokeColor("#aaaaaa").lineWidth(1).moveTo(50, y).lineTo(550, y).stroke();
}

function formatedDate(date) {
  return moment(new Date(date)).format("MMM DD, YYYY");
}
module.exports = { newInvoice };
