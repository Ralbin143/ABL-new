const CUSTOMERS_MODEL = require("../../models/Customers");

const getWalletBalance = (io) => {
  const clients = {};

  io.on("connection", (socket) => {
    clients[socket.id] = socket;

    // Notify the client of a successful connection
    socket.emit("connected", {
      message: "Successfully connected",
    });

    let changeStream;

    try {
      // Initialize the change stream if not already created
      if (!changeStream) {
        changeStream = CUSTOMERS_MODEL.watch([], {
          fullDocument: "updateLookup",
        });

        // Listen for changes in the database
        changeStream.on("change", (change) => {
          const changedData = [change.fullDocument];

          // Broadcast updated data to all connected clients
          Object.values(clients).forEach((client) => {
            client.emit("walletBalance", changedData);
          });
        });

        // Handle errors in the change stream
        changeStream.on("error", (error) => {
          console.error("ChangeStream error:", error);
        });
      }
    } catch (error) {
      console.error("Error initializing ChangeStream:", error);
    }

    // Handle client disconnection
    socket.on("disconnect", () => {
      console.log(`Client disconnected: ${socket.id}`);
      delete clients[socket.id]; // Remove the client from the list
    });
  });
};

module.exports = {
  getWalletBalance,
};
