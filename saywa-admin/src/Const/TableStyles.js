export const TableCustomStyles = {
  header: {
    style: {
      backgroundColor: "#000",
      color: "#FFFFFF",
      fontSize: "16px",
      fontWeight: "bold",
      padding: "15px",
    },
  },
  headCells: {
    style: {
      color: "#FFFFFF",
      backgroundColor: "#000",
      textAlign: "center",
      fontSize: "16px",
      fontWeight: "bold",
      padding: "15px",
    },
  },
  rows: {
    style: {
      //   backgroundColor: "#fff", // Body row background color
      //   "&:nth-of-type(even)": {
      //     backgroundColor: "#f5f7fa", // Alternate row color
      //   },
      "&:hover": {
        backgroundColor: "#f5f7fa", // Hover effect color
      },
    },
  },
  cells: {
    style: {
      color: "#212121", // Text color for the body rows
      fontSize: "15px",
      padding: "10px",
    },
  },
};
