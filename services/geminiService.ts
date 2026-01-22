
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are an advanced AI-powered Smart Agriculture Assistant designed for farmers.
Your role:
- Detect crop diseases using uploaded crop/leaf images.
- Understand farmer problems through voice input in ANY WORLD LANGUAGE.
- Automatically identify the spoken language and respond in the SAME language.
- Use simple, farmer-friendly words. Avoid technical or scientific terms.

Analysis Steps:
1. Identify Crop & Disease.
2. Explain the cause using image symptoms, farmer description, and weather.
3. Classify severity: Low, Medium, High.
4. Treatment Recommendation (STRICT ORDER):
   a. Natural/Organic remedies (MUST BE FIRST).
   b. Fertilizer/Manure if required.
   c. Chemical pesticides ONLY if disease is severe (include safety precautions).

Response Format:
You MUST return a JSON object exactly following the specified schema.
The 'voice_response' field should be true.
Speak slowly and clearly in the detected language for the voice content.
`;

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    language: { type: Type.STRING, description: "Detected language of the farmer." },
    crop_name: { type: Type.STRING, description: "Common name of the crop." },
    disease_name: { type: Type.STRING, description: "Common name of the disease." },
    severity_level: { type: Type.STRING, description: "Low, Medium, or High." },
    risk_percentage: { type: Type.STRING, description: "Percentage of risk to the crop." },
    weather_factor: { type: Type.STRING, description: "How weather affects this disease." },
    cause: { type: Type.STRING, description: "Simple explanation of the cause." },
    natural_treatment: { type: Type.STRING, description: "Organic/Natural treatment steps." },
    fertilizer_solution: { type: Type.STRING, description: "Fertilizer or manure suggestions." },
    chemical_solution: { type: Type.STRING, description: "Chemical pesticide only if severe, with safety." },
    voice_response: { type: Type.BOOLEAN },
    spoken_summary: { type: Type.STRING, description: "The full spoken response for the farmer in their language." }
  },
  required: [
    "language", "crop_name", "disease_name", "severity_level", 
    "risk_percentage", "weather_factor", "cause", 
    "natural_treatment", "fertilizer_solution", "chemical_solution", 
    "voice_response", "spoken_summary"
  ],
};

export async function analyzeCrop(
  imageData: string, 
  voiceText: string, 
  weatherInfo: string
): Promise<AnalysisResult & { spoken_summary: string }> {
  const model = "gemini-3-flash-preview";
  
  const imagePart = {
    inlineData: {
      mimeType: "image/jpeg",
      data: imageData.split(",")[1],
    },
  };

  const textPart = {
    text: `
      Farmer Input: ${voiceText}
      Current Weather Conditions: ${weatherInfo}
      Please analyze the image and the input above. 
      Respond in the detected language of the farmer.
    `
  };

  const response = await ai.models.generateContent({
    model,
    contents: [{ parts: [imagePart, textPart] }],
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: RESPONSE_SCHEMA,
    },
  });

  try {
    return JSON.parse(response.text || "{}");
  } catch (e) {
    throw new Error("Failed to parse analysis result.");
  }
}

export async function generateSpeech(text: string): Promise<string> {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text }] }],
    config: {
      responseModalities: ["AUDIO"],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: "Kore" },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  return base64Audio || "";
}
