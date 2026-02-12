import { GoogleGenAI, Type } from "@google/genai";
import { ShipmentFormData, ShipmentStatus } from "../types";

export const parseShipmentText = async (text: string): Promise<Partial<ShipmentFormData>[]> => {
  if (!process.env.API_KEY) {
    console.error("API Key is missing");
    throw new Error("API Key is missing. Please configure it.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    You are a logistics data entry assistant. 
    Analyze the following text which describes shipment details (likely from a chat log or email).
    Extract the product name, estimated date (ETA), quantity, weights (Net/Gross), current location, container number.
    
    If the text implies the goods are still in China or moving, set status to 'In Transit'. 
    If they are at the destination (Uluchat), set status to 'Arrived'.
    
    Return a JSON Array.
    
    Text to analyze: "${text}"
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Product name" },
              eta: { type: Type.STRING, description: "Date in YYYY-MM-DD format" },
              quantity: { type: Type.NUMBER },
              netWeight: { type: Type.NUMBER },
              grossWeight: { type: Type.NUMBER },
              currentLocation: { type: Type.STRING },
              containerNumber: { type: Type.STRING },
              status: { type: Type.STRING, enum: [ShipmentStatus.PLANNED, ShipmentStatus.IN_TRANSIT, ShipmentStatus.ARRIVED] }
            }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    return [];
  } catch (error) {
    console.error("Gemini Parsing Error:", error);
    throw error;
  }
};
