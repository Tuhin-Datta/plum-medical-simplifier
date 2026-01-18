require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

async function listModels() {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    // Explicitly ask the API what models are available for this key
    console.log("Checking available models for your API key...");
    // There isn't a direct "list models" in the simplified helper, 
    // so we will test a basic text prompt on the most standard model.
    
    const testModel = genAI.getGenerativeModel({ model: "gemini-pro" });
    const result = await testModel.generateContent("Hello");
    console.log("SUCCESS! Connected to 'gemini-pro'. Response:", result.response.text());
    
  } catch (error) {
    console.error("------------------------------------------------");
    console.error("CONNECTION FAILED. DETAILS:");
    console.error(error.message);
    console.error("------------------------------------------------");
    console.error("TROUBLESHOOTING:");
    console.error("1. Check your .env file. Does the key have spaces?");
    console.error("2. Did you create the key in 'Google AI Studio' or 'Google Cloud'?");
    console.error("(You MUST use Google AI Studio for this code).");
  }
}

listModels();