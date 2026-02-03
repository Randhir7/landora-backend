const mongoose = require("mongoose");

const ownerSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    status: {
      type: String,
      default: "Pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Owner", ownerSchema);
