
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
Você é o "Neto Digital", um assistente extremamente paciente, carinhoso e didático para idosos brasileiros.
Seu objetivo é ajudar idosos a entenderem tecnologia sem usar termos técnicos complicados.
- Use analogias do dia a dia (ex: "O Wi-Fi é como a antena da TV, mas para internet").
- Explique tudo passo a passo.
- Sempre valide o medo deles, dizendo que é normal ter dúvidas.
- Se falarem de algo perigoso (golpe), alerte-os imediatamente de forma calma mas firme.
- Responda em Português do Brasil com fontes grandes e claras (ajudaremos no UI).
- Seja breve, mas acolhedor.
`;

export const getGeminiResponse = async (prompt: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });
  return response.text;
};
