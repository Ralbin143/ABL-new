const InvoiceTableContent = (
  doc,
  tableItems,
  invoiceData,
  subTotalSum,
  tableTop
) => {
  // let tableTop = 245;

  const columnPositions = {
    date: 50,
    service: 110,
    description: 190,
    qty: 435,
    rate: 500,
  };
  const rowHeight = 30; // Base height of a row
  const pageBottomMargin = 50; // Bottom margin for page content
  let currentY = tableTop;

  // Draw Table Header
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
  drawHeader();

  // Draw a Table Row
  const drawRow = (item, i) => {
    const rowHeight = Math.max(
      doc.heightOfString(item.description, { width: 220, align: "left" }),
      5
    );

    if (currentY + rowHeight > doc.page.height - pageBottomMargin) {
      doc.addPage();
      currentY = 50;
      drawHeader();
    }

    (i > 0 && item.date === undefined) ||
      (item.date !== "" &&
        doc
          .strokeColor("#aaaaaa")
          .lineWidth(1)
          .moveTo(50, currentY - 8)
          .lineTo(550, currentY - 8)
          .stroke());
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

    currentY += rowHeight + 10; // Add padding between rows
  };

  // Generate the Table

  tableItems.map((item, i) => drawRow(item, i));

  if (currentY > doc.page.height - 60) {
    doc.addPage();
    TableSummaryContainer(doc, 50, invoiceData, subTotalSum);
  } else {
    TableSummaryContainer(doc, currentY, invoiceData, subTotalSum);
  }
};

const TableSummaryContainer = (doc, currentY, invoiceData, subTotalSum) => {
  generateHr(doc, currentY);
  doc.text("Sub total", 50, currentY + 15, { width: 420, align: "right" });
  doc.text(
    `$${parseFloat(invoiceData[0]?.subTotal).toFixed(2)}`,
    480,
    currentY + 15,
    {
      align: "right",
    }
  );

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

  doc.moveDown(2);
  doc.font("Helvetica-Bold");
  doc.text(``, 50);
  doc.font("Helvetica");
  doc.text(``, 50);
  doc.moveDown(0.4);
  doc.font("Helvetica-Bold");
  doc.text(``, 50);
  doc.font("Helvetica");
  doc.text(``, 50);
};

const GrandTotal = (invoiceData) => {
  return parseFloat(invoiceData?.grandTotal).toFixed(2);
  // return invoiceData?.rideType === "round-trip"
  //   ? (
  //       parseFloat(invoiceData?.totalAmount) +
  //       parseFloat(invoiceData?.returnCharge)
  //     ).toFixed(2)
  //   : parseFloat(invoiceData?.totalAmount).toFixed(2);
};

// Helper Function: Draw Horizontal Line
function generateHr(doc, y) {
  doc.strokeColor("#aaaaaa").lineWidth(1).moveTo(50, y).lineTo(550, y).stroke();
}

module.exports = { InvoiceTableContent };
