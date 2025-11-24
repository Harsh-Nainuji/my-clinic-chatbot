// src/utils/geminiApi.js
import { GoogleGenerativeAI } from '@google/generative-ai';
import { getLocalData, setLocalData } from './localStorage.js';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  console.warn('Gemini API key is missing. Set VITE_GEMINI_API_KEY in your environment.');
}

// Helper: Get latest context + system prompt
const getLatestSystemInstruction = () => {
  const clinicContext = getLocalData('clinicContext', '');
  const systemPrompt = getLocalData('systemPrompt', 'You are a friendly, helpful customer support assistant for Dr. Smith\'s Clinic. Always use a warm, empathetic, and professional tone.');

  return `${systemPrompt}

Use this EXACT clinic information to answer ALL questions:
${clinicContext}

If asked about opening hours, services, pricing, or appointments — answer directly from the above data. NEVER say "I don't know" or "check the website".`;
};

// Create a fresh model instance with up-to-date context
let geminiModel = null;

const getModel = () => {
  if (!geminiModel) {
    const genAI = new GoogleGenerativeAI(apiKey);
    geminiModel = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      systemInstruction: getLatestSystemInstruction(),
    });
  }
  return geminiModel;
};

// Public: Force refresh model (call from admin after edits)
export const refreshGeminiModel = () => {
  geminiModel = null; // Reset so next call rebuilds with fresh context
};

// Main generate function
export async function generateResponse(history) {
  try {
    const model = getModel(); // Always uses latest context
    const result = await model.generateContent({
      contents: history,
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 500,
      },
    });
    return result.response.text();
  } catch (error) {
    console.error('Gemini API Error:', error);
    return 'Sorry, I encountered an error. Please try again.';
  }
}