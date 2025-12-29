import { GoogleGenAI } from "@google/genai";
import { ANALYSIS_PROMPT } from "../constants";
import { AnalysisResult } from "../types";

// Helper to convert File to Base64
const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64Data = reader.result as string;
      // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64Content = base64Data.split(',')[1];
      resolve({
        inlineData: {
          data: base64Content,
          mimeType: file.type
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const analyzeVisualContent = async (file: File): Promise<AnalysisResult> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key is missing. Please set process.env.API_KEY.");
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // Use gemini-2.5-flash-latest for fast multimodal processing
    const model = 'gemini-2.5-flash-latest'; 
    
    const mediaPart = await fileToGenerativePart(file);

    const result = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [mediaPart, { text: ANALYSIS_PROMPT }]
      },
      config: {
        responseMimeType: "application/json",
      }
    });

    const responseText = result.text;
    
    if (!responseText) {
      throw new Error("No response from Gemini");
    }

    const parsedResult = JSON.parse(responseText) as AnalysisResult;
    return parsedResult;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    // Fallback for demo purposes if API fails or key is invalid
    return {
      mood: "Unknown",
      energy: "Medium",
      scene: "General",
      keywords: ["Error analyzing"],
      description: "Could not analyze content. Please check API key."
    };
  }
};
