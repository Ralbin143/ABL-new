const mongoose = require("mongoose");

const URL_SCHEMA = new mongoose.Schema({
  termsAndConditionUrl: {
    type: String,
    default: "",
    required: false,
  },
});

module.exports = mongoose.model("urls", URL_SCHEMA);
