const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const compressText = (text) => {
  return text
    .replace(/\s+/g, " ")
    .replace(/For example,.*?(\.|$)/gi, "")
    .replace(/e\.g\.,.*?(\.|$)/gi, "")
    .replace(/Page \d+/gi, "")
    .trim();
};

const generateMCQs = async (text, difficulty, numQuestions = 5) => {
  try {
    const models = ["gemini-2.0-flash", "gemini-2.5-flash", "gemini-flash-latest"];
    let finalResult = null;
    let usedModel = "";

    for (const modelName of models) {
      try {
        console.log(`🔄 Trying model: ${modelName}`);
        const model = genAI.getGenerativeModel({ model: modelName });

        const difficultyPrompt = {
          Easy: "Definition-based",
          Medium: "Conceptual",
          Hard: "Scenario-based"
        }[difficulty] || "Conceptual";

        const prompt = `
    Generate ${numQuestions} multiple-choice questions.
    
    Question Style: ${difficultyPrompt}
    
    Rules:
    - Use ONLY the provided content
    - MCQs only
    - No explanations
    - No extra text
    - Output strict JSON array only
    
    Content:
    ${text}
    
    Return format:
    [
      {
        "question": "",
        "options": ["A","B","C","D"],
        "answer": "B"
      }
    ]
    `;

        const result = await model.generateContent(prompt);
        finalResult = result;
        usedModel = modelName;
        console.log(`✅ Successfully used model: ${modelName}`);
        break; // Stop if successful
      } catch (error) {
        console.warn(`⚠️ Failed with model: ${modelName}. Error: ${error.message}`);
        continue; // Try next model
      }
    }

    if (!finalResult) {
      throw new Error("All models failed to generate content.");
    }

    const responseText = finalResult.response.text();

    const cleanJson = responseText
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    const mcqs = JSON.parse(cleanJson);

    if (!Array.isArray(mcqs)) {
      throw new Error("Output is not an array");
    }

    return mcqs;

  } catch (err) {
    console.error("Gemini API Error:", err.message);
    throw new Error("Failed to generate MCQs");
  }
};

module.exports = { compressText, generateMCQs };
