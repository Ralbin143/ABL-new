const DummmyTablreIncouive = (doc) => {
  // Page setup
  const margin = 50;
  const pageWidth = doc.page.width;
  const pageHeight = doc.page.height;
  const tableWidth = 200;

  // Table data
  const headers = ["Name", "Age", "Address"];
  const rows = [
    ["Alice", "25", "123 Maple Street, Springfield"],
    ["Bob", "30", "456 Oak Avenue, Smalltown"],
    [
      "Diana",
      "28",
      "Very long address that wraps across multiple lines for testing purposes",
    ],
    ["Charlie", "35", "789 Pine Road, Big City"],
  ];

  // Cell dimensions
  const columnWidths = [100, 50, tableWidth - 150]; // Adjust widths as needed
  const rowHeight = 20;
  let currentY = margin + 20;

  // Function to add a table row
  const addRow = (row) => {
    const rowStartY = currentY;
    let maxCellHeight = 0;

    row.forEach((cell, columnIndex) => {
      const cellWidth = columnWidths[columnIndex];
      const cellHeight = doc.heightOfString(cell, { width: cellWidth });

      // Draw cell content
      doc.text(
        cell,
        margin + columnWidths.slice(0, columnIndex).reduce((a, b) => a + b, 0),
        currentY,
        {
          width: cellWidth,
        }
      );

      // Update max cell height
      maxCellHeight = Math.max(maxCellHeight, cellHeight);
    });

    // Update current Y position
    currentY = rowStartY + maxCellHeight + 10; // Add padding between rows

    // Check if new page is needed
    if (currentY > pageHeight - margin) {
      doc.addPage();
      currentY = margin;
    }
  };

  // Add table headers
  headers.forEach((header, index) => {
    const headerX =
      margin + columnWidths.slice(0, index).reduce((a, b) => a + b, 0);
    doc.text(header, headerX, currentY, {
      width: columnWidths[index],
      align: "center",
    });
  });

  currentY += rowHeight;

  // Add table rows
  rows.forEach((row) => addRow(row));
};

module.exports = { DummmyTablreIncouive };
