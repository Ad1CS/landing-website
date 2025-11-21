import { GoogleGenAI } from "@google/genai";

// Initialize the client securely
// Note: In a real production build for a public landing page, 
// API calls should be proxied through a backend to hide the key.
// For this demo/SPA, we use the environment variable directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const sendMessageToGemini = async (
  message: string,
  history: { role: 'user' | 'model'; parts: { text: string }[] }[]
): Promise<string> => {
  try {
    const modelId = 'gemini-2.5-flash';
    
    const chat = ai.chats.create({
      model: modelId,
      config: {
        systemInstruction: `Вы - опытный консультант логистической компании "LogiTrans". 
        Ваша цель - помогать клиентам с вопросами о грузоперевозках, таможенном оформлении, упаковке и сроках.
        Отвечайте вежливо, профессионально и кратко (не более 3-4 предложений, если не требуется детальный список).
        Если клиент спрашивает точную цену, скажите, что цена зависит от многих факторов, и предложите воспользоваться формой расчета на сайте.
        Вы говорите на русском языке.`,
      },
      history: history,
    });

    const result = await chat.sendMessage({ message });
    return result.text || "Извините, я не могу сейчас ответить. Попробуйте позже.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Произошла ошибка соединения. Пожалуйста, свяжитесь с нами по телефону.";
  }
};