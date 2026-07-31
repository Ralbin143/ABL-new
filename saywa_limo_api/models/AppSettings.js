const mongoose = require("mongoose");

const AppSettingsSchema = mongoose.Schema({
  title: {
    type: String,
    required: false,
  },
  image: {
    type: Array,
    required: false,
  },
  primaryColor: {
    type: String,
    required: false,
  },
  secondaryColor: {
    type: String,
    required: false,
  },
});

module.exports = mongoose.model("app_settings", AppSettingsSchema);
