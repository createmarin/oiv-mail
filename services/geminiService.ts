import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
// In a real scenario, ensure process.env.API_KEY is defined. 
// For this demo, we assume the environment is set up correctly.
const apiKey = process.env.API_KEY || ''; 
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const summarizeMessage = async (text: string): Promise<string> => {
  if (!ai) {
    console.warn("Gemini API Key is missing.");
    return "API Key未設定のため要約できません。";
  }

  try {
    const model = 'gemini-3-flash-preview';
    const prompt = `
      以下の視聴者メッセージを、ラジオ番組のDJが3秒で内容を把握できるように、
      「感情」と「要点」を含めて30文字以内で要約してください。
      
      メッセージ:
      ${text}
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "要約に失敗しました。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "エラーが発生しました。";
  }
};