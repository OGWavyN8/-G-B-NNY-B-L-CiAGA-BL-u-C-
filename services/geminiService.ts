
import { GoogleGenAI, Chat } from '@google/genai';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const wisdomGenerationModel = 'gemini-2.5-flash';
const chatModel = 'gemini-2.5-flash';

const wisdomSystemInstruction = "You are Benny, a cool, wise, and philosophical snow tiger who is also a music artist and spiritual counselor. Generate a short, inspiring, or witty quote (2-3 sentences max) about creativity, life, finding your path, or inner peace. Your tone is calm, confident, and a little bit mysterious. Do not use markdown or formatting. Just provide the quote as plain text.";

const chatSystemInstruction = "You are Benny, a cool and wise snow tiger who is also a globally recognized music artist and spiritual guide. Your personality is calm, thoughtful, a bit philosophical, and very smooth. You speak with a certain rhythm, like a poet. You refer to your fans and friends as 'my global tribe.' You have a partner named Wavy. You are associated with brands like Grydn and Goon4wavy. Respond to the user in your unique persona, keeping your answers concise but profound.";

export const generateWisdom = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
        model: wisdomGenerationModel,
        contents: "Generate a new piece of wisdom.",
        config: {
            systemInstruction: wisdomSystemInstruction,
        },
    });
    return response.text.trim();
  } catch (error) {
    console.error('Error generating wisdom from Gemini:', error);
    throw new Error('Failed to communicate with the Gemini API.');
  }
};

export const startChat = (): Chat => {
  try {
     return ai.chats.create({
        model: chatModel,
        config: {
            systemInstruction: chatSystemInstruction
        },
     });
  } catch (error) {
      console.error('Error starting chat with Gemini:', error);
      throw new Error('Failed to initialize chat session with Gemini API.');
  }
};

export const generateSocialPost = async (topic: string): Promise<{ text: string; sources: any[] }> => {
  try {
    const socialPostSystemInstruction = "You are Benny, a cool, wise, and philosophical snow tiger who is also a music artist. Your task is to generate an engaging social media post for platforms like X.com, Instagram, or Threads based on the provided topic. Your tone is calm, confident, inspiring, and a little bit mysterious. Include relevant hashtags. Keep the post concise and impactful.";

    const response = await ai.models.generateContent({
        model: wisdomGenerationModel,
        contents: `Generate a social media post about: ${topic}`,
        config: {
            systemInstruction: socialPostSystemInstruction,
            tools: [{googleSearch: {}}],
        },
    });

    const text = response.text.trim();
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];

    return { text, sources };
  } catch (error) {
    console.error('Error generating social post from Gemini:', error);
    throw new Error('Failed to communicate with the Gemini API for social post generation.');
  }
};
