require("dotenv").config();
const https = require("http");
const config = require("./config");
const logger = require("./common/logger");
const { connectDatabase } = require("./database/connect");
const { ensureIndexes } = require("./database/indexes");
const { createApp } = require("./app/createApp");

const db = connectDatabase();
db.once("open", () => {
  ensureIndexes();
});

const app = createApp();
const server = https.createServer(app);

const io = require("socket.io")(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

const WALLET_SOCKET = require("../sockets/user/WalletSocket");
const wallets_io = io.of("/wallet");
WALLET_SOCKET.getWalletBalance(wallets_io);

server.listen(config.port, () => {
  logger.info(`Server running on PORT - ${config.port}`);
});

module.exports = { app, server };
