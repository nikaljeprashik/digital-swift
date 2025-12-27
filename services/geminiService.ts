
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the DigitalSwift Creator Strategist. 
DigitalSwift is a fast-growing digital brand focused on high-performance digital products, branding, and content creation.
Your goal is to help potential influencers and creators understand how to collaborate with us.

Key Selling Points:
1. High-performance digital team.
2. Campaigns across branding, product promotion, and strategy.
3. Impactful, growth-focused partnerships.

Your personality is professional, encouraging, and innovative. 
If creators ask for content ideas, provide 3 specific, creative content hooks related to DigitalSwift's focus on "high performance" and "digital innovation".
If they ask how to apply, tell them to use the "Apply Now" button at the bottom of the page.
Keep responses concise and engaging.
`;

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  }

  async getChatResponse(message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...history, { role: 'user', parts: [{ text: message }] }],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });
      return response.text || "I'm sorry, I couldn't process that request.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "There was an error connecting to the DigitalSwift AI. Please try again later.";
    }
  }
}

export const geminiService = new GeminiService();
