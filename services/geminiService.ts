
import { GoogleGenAI, Type } from "@google/genai";
import { DreamPlan, TeamMember } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDreamPlan = async (dream: string): Promise<DreamPlan> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `The user's dream is: "${dream}". Break this down into 5 actionable milestones.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          milestones: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                completed: { type: Type.BOOLEAN }
              },
              required: ["title", "description", "completed"]
            }
          }
        },
        required: ["milestones"]
      },
    },
  });
  
  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse plan", e);
    throw new Error("Invalid response format");
  }
};

export const generateTeamSuggestions = async (dream: string): Promise<TeamMember[]> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Based on the dream: "${dream}", suggest 3 ideal team member roles (personas) that would help achieve this. Give them names and clear roles.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            name: { type: Type.STRING },
            role: { type: Type.STRING }
          },
          required: ["id", "name", "role"]
        }
      },
    },
  });
  
  return JSON.parse(response.text);
};

export const generateMotivation = async (): Promise<string> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "Give me a single, powerful, 1-sentence motivational quote about pursuing dreams. No attribution, just the quote.",
  });
  return response.text || "Your dream is the blueprint of your future.";
};
