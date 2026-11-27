
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    console.warn("Warning: GEMINI_API_KEY is not configured.");
}

const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

const MODEL_NAME = "gemini-2.5-flash";

/**
 * Generate text using Gemini AI.
 * @param {string} prompt
 * @returns {Promise<string>}
 */
export const generateAIResponse = async (prompt) => {
    try {
        if (!ai) {
            throw new Error("Gemini API key is missing. Configure GEMINI_API_KEY.");
        }

        if (!prompt || typeof prompt !== "string") {
            throw new Error("A valid prompt is required.");
        }

        const response = await ai.models.generateContent({
            model: MODEL_NAME,
            contents: prompt,
        });

        return response.text || "";
    } catch (error) {
        console.error("Gemini AI Error:", error.message);
        throw new Error(`AI generation failed: ${error.message}`);
    }
};

/**
 * Generate structured JSON output using Gemini AI.
 * @param {string} prompt
 * @returns {Promise<object>}
 */
export const generateJSONResponse = async (prompt) => {
    try {
        if (!ai) {
            throw new Error("Gemini API key is missing.");
        }

        const response = await ai.models.generateContent({
            model: MODEL_NAME,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
            },
        });

        const result = response.text;

        if (!result) {
            throw new Error("Gemini returned an empty response.");
        }

        return JSON.parse(result);
    } catch (error) {
        console.error("Gemini JSON Error:", error.message);
        throw new Error(`AI JSON generation failed: ${error.message}`);
    }
};

export default generateAIResponse;
