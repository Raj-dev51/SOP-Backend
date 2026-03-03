const express = require("express");

const multer = require("multer");

const pdfParse = require("pdf-parse");

const chunkText = require("../utils/chunkText");

const generateEmbedding = require("../services/embeddingService");

const DocumentChunk = require("../models/DocumentChunks");

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
});


router.post("/upload", upload.single("file"), async (req, res) => {

  try {

    if (!req.file) {

      return res.status(400).json({
        message: "No file uploaded"
      });

    }

    const pdfData = await pdfParse(req.file.buffer);

    const text = pdfData.text;

    const chunks = chunkText(text);

    for (let chunk of chunks) {

      const embedding = await generateEmbedding(chunk);

      await DocumentChunk.create({

        text: chunk,

        embedding,

        documentName: req.file.originalname,

        page: 1,

      });

    }

    res.json({
      message: "PDF uploaded and stored successfully"
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Error processing PDF"
    });

  }

});


router.get("/", async (req, res) => {

  const docs = await DocumentChunk.distinct("documentName");

  res.json(docs);

});

module.exports = router;