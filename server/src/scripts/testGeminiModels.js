const { generateMCQs } = require('../services/geminiService');
require('dotenv').config();

const testModels = async () => {
    const text = `
    Artificial Intelligence (AI) is the simulation of human intelligence processes by machines, especially computer systems. 
    These processes include learning (the acquisition of information and rules for using the information), 
    reasoning (using rules to reach approximate or definite conclusions), and self-correction. 
    Particular applications of AI include expert systems, speech recognition, and machine vision.
    `;

    console.log("🚀 Starting Gemini Model Verification...");

    try {
        const mcqs = await generateMCQs(text, "Easy", 3);
        console.log("\n✅ MCQs Generated Successfully:");
        console.log(JSON.stringify(mcqs, null, 2));
    } catch (error) {
        console.error("\n❌ Verification Failed:", error.message);
    }
};

testModels();
