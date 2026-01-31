import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getVerseInsight = async (verse: string): Promise<string> => {
  if (!apiKey) {
    return "Veuillez configurer votre clé API pour recevoir des méditations personnalisées.";
  }

  try {
    // Utilisation de gemini-3-flash-preview pour les tâches textuelles rapides
    const model = 'gemini-3-flash-preview';
    const prompt = `Agis comme un guide spirituel bienveillant et éclairé. 
    Explique brièvement (en moins de 80 mots) la signification spirituelle et pratique de ce verset biblique pour un croyant aujourd'hui. 
    Sois inspirant et concret.
    
    Verset: "${verse}"`;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "Une erreur est survenue lors de la méditation.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Le service de méditation est momentanément indisponible.";
  }
};

export const generateDailyQuiz = async (): Promise<QuizQuestion[]> => {
  if (!apiKey) return [];

  try {
    // Génération structurée de JSON pour le quiz
    const model = 'gemini-3-flash-preview';
    const response = await ai.models.generateContent({
      model: model,
      contents: "Génère 5 questions de culture biblique intéressantes (niveau intermédiaire). Varie les thèmes (Ancien Testament, Évangiles, Personnages).",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.INTEGER },
              question: { type: Type.STRING },
              options: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              correctAnswer: { 
                type: Type.INTEGER,
                description: "L'index de la bonne réponse dans le tableau options (0, 1, 2 ou 3)" 
              }
            },
            required: ["id", "question", "options", "correctAnswer"]
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as QuizQuestion[];
    }
    return [];
  } catch (error) {
    console.error("Erreur génération quiz:", error);
    return [];
  }
};