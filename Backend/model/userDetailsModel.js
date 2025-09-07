const mongoose = require("mongoose");

const userDetailsSchema = new mongoose.Schema({
  name: { type: String, required: true },
  designation: { type: String, required: true },
  role: { type: String, required: true },
  status: { type: String, default: "Active" },
  mobileNumber: { type: String },
  profileImage: { type: String },
  email: { type: String },
  notes: { type: String },
});

module.exports = mongoose.model("Userdetails", userDetailsSchema);
