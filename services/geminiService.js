import { GoogleGenAI, Modality } from "@google/genai";

export const generateDescription = async (itemName) => {
  const API_KEY = process.env.API_KEY;
  if (!API_KEY) {
    console.warn("API_KEY environment variable not set. AI features will not work.");
    return `This is a delicious ${itemName}. Made with the freshest ingredients.`;
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });

  try {
    const prompt = `Generate a compelling, brief, and appetizing menu description for an item named "${itemName}". The description should be one or two sentences long. Do not use markdown or special formatting.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const text = response.text;

    // Defensive check to prevent crash on undefined text
    if (!text) {
      console.error("Gemini API returned no text.", response);
      throw new Error("Received an empty response from the AI.");
    }
    
    // Clean up potential markdown like asterisks
    return text.trim().replace(/[*_]/g, '');

  } catch (error) {
    console.error("Error generating description with Gemini API:", error);
    throw new Error("Failed to generate AI description.");
  }
};

export const generateImage = async (itemName) => {
  const API_KEY = process.env.API_KEY;
  if (!API_KEY) {
    console.warn("API_KEY environment variable not set. AI features will not work.");
    // Return a placeholder if no API key
    return `https://picsum.photos/seed/${encodeURIComponent(itemName)}/400/300`;
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });

  try {
    const prompt = `A high-quality, appetizing photo of ${itemName}, suitable for a restaurant menu. Centered, on a clean, light background.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64ImageBytes = part.inlineData.data;
          return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
        }
      }
    }
    
    throw new Error("No image data found in response.");

  } catch (error) {
    console.error("Error generating image with Gemini API:", error);
    throw new Error("Failed to generate AI image.");
  }
};
