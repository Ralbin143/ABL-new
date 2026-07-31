const fs = require("fs");
const PDFDocument = require("pdfkit");
const path = require("path");
const moment = require("moment/moment");
const {
  invoiceHeader,
  customerDetailsHeading,
} = require("../invoice/InvoiceHeader");
const { getTripInvoiceData } = require("../invoice/InvoiceTripController");
const { MultiCityInvoiceTableItems } = require("./MultiCityInvoiceTableItems");

const multiCityInvoice = async (tripId) => {
  const invoiceData = await getTripInvoiceData(tripId);
  const doc = new PDFDocument();
  const pdfPath = path.join(__dirname, "invoice.pdf");
  doc.pipe(fs.createWriteStream(pdfPath));

  invoiceHeader(doc);
  customerDetailsHeading(doc, invoiceData[0]);

  MultiCityInvoiceTableItems(doc, invoiceData[0]);
  doc.end();
  return;
};

module.exports = { multiCityInvoice };
