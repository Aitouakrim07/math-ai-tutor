import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { QuizQuestion } from "../types";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

const MODEL_ID = 'gemini-2.5-flash'; 
// Using flash for speed in interactive elements, pro for deep reasoning if needed.

export const generateMathResponse = async (
  prompt: string,
  subject: string,
  history: string[] = [] 
): Promise<string> => {
  const ai = getClient();
  const modelId = 'gemini-3-pro-preview'; // Use Pro for the chat assistant

  const systemInstruction = `You are an expert Math Tutor specializing in ${subject}. 
  Your goal is to help the student understand concepts. 
  Keep the tone encouraging, fun, and educational.
  If using mathematical formulas, write them clearly (e.g., "x^2 + y^2 = z^2").
  Markdown is supported.`;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingBudget: 1024 }, 
        maxOutputTokens: 2048, 
      },
    });

    return response.text || "I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting right now.";
  }
};

export const generateLesson = async (subject: string, topic: string): Promise<string> => {
  const ai = getClient();
  const prompt = `Create a fun, engaging, and easy-to-understand math lesson about "${topic}" for a student learning ${subject}.
  
  Structure:
  1. **Hook**: A real-world analogy or fun fact.
  2. **Core Concept**: Explanation of the math in simple terms.
  3. **Example**: A step-by-step walkthrough of a problem.
  4. **Pro Tip**: A quick trick or thing to remember.
  
  Use emojis, bold text, and clear formatting.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash', // Flash is fast enough for lesson generation
      contents: prompt,
    });
    return response.text || "Failed to load lesson.";
  } catch (e) {
    console.error(e);
    return "Error loading lesson content.";
  }
};

export const generateQuiz = async (subject: string, topic: string): Promise<QuizQuestion[]> => {
  const ai = getClient();
  const prompt = `Generate 3 multiple-choice math questions about "${topic}" in ${subject}.
  They should be beginner to intermediate level.`;

  const schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        id: { type: Type.STRING },
        question: { type: Type.STRING },
        options: { type: Type.ARRAY, items: { type: Type.STRING } },
        correctAnswer: { type: Type.STRING },
        explanation: { type: Type.STRING }
      },
      required: ["id", "question", "options", "correctAnswer", "explanation"]
    }
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      }
    });
    
    if (response.text) {
      return JSON.parse(response.text) as QuizQuestion[];
    }
    return [];
  } catch (e) {
    console.error(e);
    return [];
  }
};