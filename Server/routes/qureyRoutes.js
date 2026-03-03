const express = require("express");

const generateEmbedding = require("../services/embeddingService");

const DocumentChunk = require("../models/DocumentChunks");

const router = express.Router();

router.get("/stream", async (req, res) => {

  const question = req.query.question;

  const embedding = await generateEmbedding(question);

  const chunks = await DocumentChunk.find();

  res.json({
    answer: "Embedding created successfully",
    chunks: chunks.length
  });

});

module.exports = router;