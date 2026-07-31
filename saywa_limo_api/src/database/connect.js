const mongoose = require("mongoose");
const config = require("../config");
const logger = require("../common/logger");

function connectDatabase() {
  mongoose.set("strictQuery", false);
  mongoose.connect(config.databaseUrl, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  const db = mongoose.connection;
  db.on("error", (error) => logger.error("MongoDB connection error", { error: String(error) }));
  db.once("open", () => logger.info("Connected to Database"));
  return db;
}

module.exports = { connectDatabase };
