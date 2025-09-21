const mongoose = require("mongoose");

const UrlSchema = new mongoose.Schema({
  shortCode: {
    type: String,
    required: true,
    unique: true
  },
  longUrl: {
    type: String,
    required: true
  },
  clicks: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  expiresAt: {
    type: Date, // optional (only if you want expiry feature)
  }
  });

module.exports = mongoose.model("Url", UrlSchema);
