const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function streamGemini(context, question, res) {
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
  });

  const prompt = `
Answer ONLY from the context.
If answer is not in context, say: "I don't know."

Context:
${context}

Question:
${question}
`;

  const result = await model.generateContentStream(prompt);

  for await (const chunk of result.stream) {
    res.write(`data: ${chunk.text()}\n\n`);
  }

  res.write("data: [DONE]\n\n");
  res.end();
}

module.exports = streamGemini;