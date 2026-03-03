const DocumentChunk = require("../models/DocumentChunks");

async function retrieveChunks(queryEmbedding) {

  const results = await DocumentChunk.aggregate([
    {
      $vectorSearch: {
        index: "vector_index",
        path: "embedding",
        queryVector: queryEmbedding,
        numCandidates: 100,
        limit: 5,
      }
    }
  ]);

  return results;
}

module.exports = retrieveChunks;