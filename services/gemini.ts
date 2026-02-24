
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getSmartDestinationTips = async (destination: string) => {
  if (!destination) return null;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide 3 short, catchy travel tips or "vibe checks" for ${destination}. Keep each tip under 15 words. Format as a simple list.`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 150,
      }
    });
    
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};

export const getESimRecommendation = async (country: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Recommend a popular eSIM provider or typical data plan cost for a tourist in ${country}. Mention if coverage is generally good. Keep it concise.`,
    });
    return response.text;
  } catch (error) {
    return "Stay connected with Lahoun Global eSIM. Fast and reliable data in over 190 countries.";
  }
};
