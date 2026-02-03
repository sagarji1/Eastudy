const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

(async () => {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const models = await genAI.listModels();
    console.log("AVAILABLE MODELS:");
    models.forEach(m => console.log(m.name));
  } catch (err) {
    console.error("TEST FAILED:", err.message);
  }
})();
