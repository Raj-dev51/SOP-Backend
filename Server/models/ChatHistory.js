const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema({
  messages: [
    {
      role: String,
      content: String,
      timestamp: { type: Date, default: Date.now }
    }
  ]
});

module.exports = mongoose.model("ChatHistory", chatSchema);