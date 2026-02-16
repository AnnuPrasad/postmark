
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generatePostcardMessage = async (recipientCountry: string, recipientInterests: string[]) => {
  const prompt = `Write a short, friendly, and nostalgic postcard message (around 30-50 words) to someone in ${recipientCountry}. 
  Their interests include: ${recipientInterests.join(', ')}. 
  Make it sound personal, warm, and include a small fact or greeting related to their country or interests. 
  Do not use placeholders like [Your Name].`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.8,
        topP: 0.9,
      }
    });

    return response.text || "Wish you were here! Wishing you a wonderful day filled with happy mail.";
  } catch (error) {
    console.error("Error generating message:", error);
    return "Sending you warm wishes and a piece of my world. Happy postcrossing!";
  }
};
