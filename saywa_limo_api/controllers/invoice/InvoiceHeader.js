const path = require("path");
const moment = require("moment/moment");

const invoiceHeader = (doc) => {
  const logoImage = path.join(__dirname, "logo.png");

  doc.fillColor("#444444").image(logoImage, 55, 40, { width: 100 }).moveDown();

  const invoiceHeaderHeight = 55;
  const invoiceHeaderLeft = 370;

  doc
    .fillColor("#444444")
    .fontSize(10)
    .text("5800 Soundview Dr A104,", invoiceHeaderLeft, invoiceHeaderHeight)
    .text("Gig Harbor, WA 98335", invoiceHeaderLeft, invoiceHeaderHeight + 15)
    .text(
      process.env.CONTACT_EMAIL,
      invoiceHeaderLeft,
      invoiceHeaderHeight + 30
    )
    .text("206-672-8281", invoiceHeaderLeft, invoiceHeaderHeight + 45)
    .moveDown();
  doc
    .fillColor("#000000")
    .fontSize(20)
    .text("INVOICE", 50, invoiceHeaderHeight + 75, { align: "center" });
  generateHr(doc, invoiceHeaderHeight + 100);
};

const customerDetailsHeading = (doc, invoiceData) => {
  const customerInformationTop = 165;
  const customer = invoiceData?.customerData?.[0];
  const company = invoiceData?.companyData?.[0];
  const billName =
    customer?.fullName ||
    company?.name ||
    invoiceData?.customerName ||
    "Corporate Account";
  const billLine1 = customer
    ? `${customer.addressLine1 || ""}${
        customer.addressLine1 && customer.addressLine2 ? ", " : ""
      }${customer.addressLine2 || ""}`
    : company?.address || "";
  const billLine2 = customer
    ? `${customer.addressLine3 || ""}${
        customer.addressLine3 && customer.zipCode ? ", " : ""
      }${customer.zipCode || ""}`
    : "";
  const billEmail = customer?.email || company?.billingEmail || company?.email || "";
  const billPhone = customer?.contact_no || company?.phone || "";

  doc
    .fontSize(10)
    .text("Invoice no:", 50, customerInformationTop)
    .font("Helvetica-Bold")
    .text(invoiceData?.tripNo, 150, customerInformationTop)
    .font("Helvetica")
    .text("Invoice Date:", 50, customerInformationTop + 15)
    .text(
      formatedDate(invoiceData?.createdAt),
      150,
      customerInformationTop + 15
    )

    .text("Bill to:", 300, customerInformationTop)
    .font("Helvetica-Bold")
    .text(billName, 350, customerInformationTop)
    .font("Helvetica")

    .text(billLine1, 350, customerInformationTop + 15)
    .text(billLine2, 350, customerInformationTop + 30)
    .text(billEmail, 350, customerInformationTop + 45)
    .text(billPhone, 350, customerInformationTop + 60)

    .moveDown();
};
function formatedDate(date) {
  return moment(new Date(date)).format("MMM DD, YYYY");
}

function generateHr(doc, y) {
  doc.strokeColor("#aaaaaa").lineWidth(1).moveTo(50, y).lineTo(550, y).stroke();
}
module.exports = { invoiceHeader, customerDetailsHeading };
