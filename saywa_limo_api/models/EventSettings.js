const mongoose = require("mongoose");

const EventSettingsSchema = new mongoose.Schema({
  eventName: {
    type: String,
    required: true,
  },
});
module.exports = mongoose.model("event_settings", EventSettingsSchema);
