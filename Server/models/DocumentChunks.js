const mongoose = require("mongoose");

const DocumentChunkSchema = new mongoose.Schema({

  text: String,

  embedding: [Number],

  documentName: String,

  page: Number,

});

module.exports = mongoose.model("DocumentChunk", DocumentChunkSchema);