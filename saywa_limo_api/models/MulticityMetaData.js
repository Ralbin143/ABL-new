const mongoose = require("mongoose");

const MulticityMetaDataSchema = new mongoose.Schema({
  tripId: {
    type: String,
    ref: "Trip",
    required: true,
  },
  cities: {
    type: Array,
    required: false,
  },
});

module.exports = mongoose.model("multicitymetadata", MulticityMetaDataSchema);
