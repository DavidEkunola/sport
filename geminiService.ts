
import { GoogleGenAI, Type } from "@google/genai";
import { MatchSelection, OptimizationStrategy } from "./types";

// Always initialize GoogleGenAI with a named parameter using process.env.API_KEY directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function optimizeBetSlip(
  selections: MatchSelection[],
  strategy: OptimizationStrategy
): Promise<MatchSelection[]> {
  const prompt = `
    You are an expert sports betting analyst. 
    Below is a list of current football match selections from a betting slip.
    Your task is to EDIT this list based on the "${strategy}" strategy.
    
    Strategy Guide:
    - Safe (Bankers): Change selections to highly probable outcomes (e.g., lower odds like 1.15-1.30, Double Chance, or Over 1.5).
    - Balanced: Keep a mix of good value and reliability.
    - High Value: Look for selections with higher odds (e.g., 1.80+) that represent significant value based on historical stats.

    Rules:
    1. You must keep the number of matches between ${Math.max(1, selections.length - 2)} and ${selections.length + 2}.
    2. You can modify the 'market', 'selection', and 'odds' fields.
    3. Ensure the 'homeTeam' and 'awayTeam' names stay consistent with real teams.
    4. Provide updated realistic odds for the new selections.

    Current Slip:
    ${JSON.stringify(selections)}

    Return the final edited slip in JSON format following the MatchSelection interface.
  `;

  try {
    // Upgraded model to gemini-3-pro-preview for complex reasoning tasks.
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              homeTeam: { type: Type.STRING },
              awayTeam: { type: Type.STRING },
              league: { type: Type.STRING },
              market: { type: Type.STRING },
              selection: { type: Type.STRING },
              odds: { type: Type.NUMBER },
              startTime: { type: Type.STRING },
            },
            required: ["id", "homeTeam", "awayTeam", "league", "market", "selection", "odds", "startTime"],
          },
        },
      },
    });

    // Access the extracted string output directly from the .text property.
    const text = response.text;
    if (!text) {
      throw new Error("No response text received from the model.");
    }

    return JSON.parse(text);
  } catch (error) {
    console.error("AI Optimization failed:", error);
    throw error;
  }
}
