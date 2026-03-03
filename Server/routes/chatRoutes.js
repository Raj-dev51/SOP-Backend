const express = require("express");
const ChatHistory = require("../models/ChatHistory");

const router = express.Router();

// 📌 Save Message
router.post("/save", async (req, res) => {
  try {
    const { role, content } = req.body;

    let chat = await ChatHistory.findOne();

    if (!chat) {
      chat = new ChatHistory({ messages: [] });
    }

    chat.messages.push({ role, content });

    await chat.save();

    res.json({ message: "Message saved" });
  } catch (error) {
    res.status(500).json({ message: "Save failed" });
  }
});

// 📌 Get Chat History
router.get("/", async (req, res) => {
  try {
    const chat = await ChatHistory.findOne();

    if (!chat) {
      return res.json({ messages: [] });
    }

    res.json({ messages: chat.messages });
  } catch (error) {
    res.status(500).json({ message: "Fetch failed" });
  }
});

// 📌 Clear Chat History
router.delete("/", async (req, res) => {
  try {
    await ChatHistory.deleteMany();
    res.json({ message: "Chat history cleared" });
  } catch (error) {
    res.status(500).json({ message: "Clear failed" });
  }
});

module.exports = router;