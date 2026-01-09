
import { GoogleGenAI } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getFateAnalysis = async (rolls: number[], diceType: number) => {
  const ai = getAI();
  const prompt = `I just rolled a d${diceType} several times and got these results: ${rolls.join(', ')}. 
  As a mystical Dice Oracle, give me a short, witty, and flavor-text heavy analysis of my luck today. 
  Is the universe in my favor? Keep it under 60 words.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "The stars are silent, roll again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The arcane energies are fluctuating. Your fate remains obscured.";
  }
};
