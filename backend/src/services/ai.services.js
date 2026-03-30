import { GoogleGenerativeAI } from '@google/generative-ai';


export const generatePlanner = async (prompt) => {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    const model = genAI.getGenerativeModel({
        model: "gemini-3-flash-preview",
    });

    try {
        const result = await model.generateContent(prompt);
        const text = result.response.text();

        const jsonStart = text.indexOf("{");
        const jsonEnd = text.lastIndexOf("}") + 1;

        if (jsonStart === -1 || jsonEnd === -1) {
            throw new Error("Invalid JSON from AI");
        }

        const cleanJson = text.slice(jsonStart, jsonEnd);

        return JSON.parse(cleanJson);
    } catch (error) {
        console.log(error);
    }
}