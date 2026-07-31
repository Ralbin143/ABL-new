const { getTripInvoiceData } = require("../invoice/InvoiceTripController");

const MultiCityInvoiceTableItems = async (doc, invoiceData) => {
  const tableItems = [
    {
      date: "SKDNFF",
      service: "SCSCSCDCDC",
      description: "Airline: CloudAir Flight No: CL123 From: ",
      qty: "XXXX",
      rate: "1111111",
    },
    {
      date: "SKDNFF",
      service: "SCSCSCDCDC",
      description:
        "Airline: CloudAir Flight No: CL123 From: Chennai (MAA) To: Delhi (DEL) Departure Time: 2025-07-10 07:45 AM Arrival Time: 2025-07-10 10:15 AM Terminal: 2 Gate: A4 Seat: 14A Status: On Time Airline: CloudAir Flight No: CL123 From: Chennai (MAA) To: Delhi (DEL) Departure Time: 2025-07-10 07:45 AM Arrival Time: 2025-07-10 10:15 AM Terminal: 2 Gate: A4 Seat: 14A Status: On Time Airline: CloudAir Flight No: CL123 From: Chennai (MAA) To: Delhi (DEL) Departure Time: 2025-07-10 07:45 AM Arrival Time: 2025-07-10 10:15 AM Terminal: 2 Gate: A4 Seat: 14A Status: On Time Airline: CloudAir Flight No: CL123 From: Chennai (MAA) To: Delhi (DEL) Departure Time: 2025-07-10 07:45 AM Arrival Time: 2025-07-10 10:15 AM Terminal: 2 Gate: A4 Seat: 14A Status: On Time",
      qty: "XXXX",
      rate: "1111111",
    },

    {
      date: "SKDNFF",
      service: "SCSCSCDCDC",
      description:
        "Airline: CloudAir Flight No: CL123 From: Chennai (MAA) To: Delhi (DEL) Departure Time: 2025-07-10 07:45 AM Arrival Time: 2025-07-10 10:15 AM Terminal: 2 Gate: A4 Seat: 14A Status: On Time Airline: CloudAir Flight No: CL123 From: Chennai (MAA) To: Delhi (DEL) Departure Time: 2025-07-10 07:45 AM Arrival Time: 2025-07-10 10:15 AM Terminal: 2 Gate: A4 Seat: 14A Status: On Time Airline: CloudAir Flight No: CL123 From: Chennai (MAA) To: Delhi (DEL) Departure Time: 2025-07-10 07:45 AM Arrival Time: 2025-07-10 10:15 AM Terminal: 2 Gate: A4 Seat: 14A Status: On Time Airline: CloudAir Flight No: CL123 From: Chennai (MAA) To: Delhi (DEL) Departure Time: 2025-07-10 07:45 AM Arrival Time: 2025-07-10 10:15 AM Terminal: 2 Gate: A4 Seat: 14A Status: On Time",
      qty: "XXXX",
      rate: "1111111",
    },
    {
      date: "SKDNFF",
      service: "SCSCSCDCDC",
      description:
        "Airline: CloudAir Flight No: CL123 From: Chennai (MAA) To: Delhi (DEL) Departure Time: 2025-07-10 07:45 AM Arrival Time: 2025-07-10 10:15 AM Terminal: 2 Gate: A4 Seat: 14A Status: On Time Airline: CloudAir Flight No: CL123 From: Chennai (MAA) To: Delhi (DEL) Departure Time: 2025-07-10 07:45 AM Arrival Time: 2025-07-10 10:15 AM Terminal: 2 Gate: A4 Seat: 14A Status: On Time Airline: CloudAir Flight No: CL123 From: Chennai (MAA) To: Delhi (DEL) Departure Time: 2025-07-10 07:45 AM Arrival Time: 2025-07-10 10:15 AM Terminal: 2 Gate: A4 Seat: 14A Status: On Time Airline: CloudAir Flight No: CL123 From: Chennai (MAA) To: Delhi (DEL) Departure Time: 2025-07-10 07:45 AM Arrival Time: 2025-07-10 10:15 AM Terminal: 2 Gate: A4 Seat: 14A Status: On Time",
      qty: "XXXX",
      rate: "1111111",
    },
  ];

  const tableTop = 245;
  const pageBottomMargin = 50;
  let currentY = tableTop;

  const columnPositions = {
    date: 50,
    service: 110,
    description: 190,
    qty: 435,
    rate: 500,
  };

  const drawHeader = () => {
    doc
      .font("Helvetica-Bold")
      .text("DATE", columnPositions.date, currentY)
      .text("SERVICE", columnPositions.service, currentY)
      .text("DESCRIPTION", columnPositions.description, currentY)
      //   .text("QTY", columnPositions.qty, currentY, { align: "center" })
      .text("RATE", columnPositions.rate, currentY, { align: "right" });
    generateHr(doc, currentY + 20);
    currentY += 30;
  };

  const drawRow = (item) => {
    const rowHeight = Math.max(
      doc.heightOfString(item.description, { width: 220, align: "left" }),
      30
    );

    if (currentY + rowHeight > doc.page.height - pageBottomMargin) {
      doc.addPage();
      currentY = 50;
      //   currentY = tableTop;
      drawHeader();
    }

    doc
      .font("Helvetica")
      .text(item.date, columnPositions.date, currentY, { width: 55 })
      .text(item.service, columnPositions.service, currentY, { width: 100 })
      .text(item.description, columnPositions.description, currentY, {
        width: 310,
        align: "left",
      })
      //   .text(item.qty, columnPositions.qty, currentY, { align: "center" })
      .text(item.rate, columnPositions.rate, currentY, {
        width: 50,
        align: "right",
      });

    currentY += rowHeight + 10;
  };

  drawHeader();
  tableItems.forEach((item) => drawRow(item));
  //   TableSummaryContainer(doc, currentY, invoiceData, "100");
};

const TableSummaryContainer = (doc, currentY, invoiceData, subTotalSum) => {
  generateHr(doc, currentY);
  doc.text("Sub total", 50, currentY + 15, { width: 420, align: "right" });
  doc.text(`$${subTotalSum.toFixed(2)}`, 480, currentY + 15, {
    align: "right",
  });
  doc.text("Gratuity", 50, currentY + 30, { width: 420, align: "right" });
  doc.text(gratuitySum(invoiceData[0], subTotalSum), 480, currentY + 30, {
    align: "right",
  });
  doc.text("Discount", 50, currentY + 45, { width: 420, align: "right" });
  doc.text(
    `$${parseFloat(invoiceData[0]?.discount).toFixed(2)}`,
    480,
    currentY + 45,
    { align: "right" }
  );
  doc.text("Tax", 50, currentY + 60, { width: 420, align: "right" });
  doc.text(
    `$${parseFloat(invoiceData[0]?.tax).toFixed(2)}`,
    480,
    currentY + 60,
    { align: "right" }
  );
  doc.font("Helvetica-Bold");
  doc.text("Grand total", 50, currentY + 75, { width: 420, align: "right" });
  doc.text(`$${GrandTotal(invoiceData[0])}`, 480, currentY + 75, {
    align: "right",
  });
};
function generateHr(doc, y) {
  doc.strokeColor("#aaaaaa").lineWidth(1).moveTo(50, y).lineTo(550, y).stroke();
}
module.exports = { MultiCityInvoiceTableItems };
