import { GoogleGenAI, Type, Schema } from "@google/genai";
import { QuoteItem } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Dados de exemplo para fallback caso a API falhe ou não tenha chave
const MOCK_QUOTE_DATA: QuoteItem[] = [
  { category: 'Pré-Produção', description: 'Reunião de Alinhamento e Criação de Moodboard', quantity: 2, rate: 250, total: 500 },
  { category: 'Produção', description: 'Diária Fotógrafo Principal', quantity: 1, rate: 2500, total: 2500 },
  { category: 'Produção', description: 'Assistente de Iluminação (Diária)', quantity: 1, rate: 450, total: 450 },
  { category: 'Produção', description: 'Locação de Estúdio (Fundo Infinito)', quantity: 1, rate: 1200, total: 1200 },
  { category: 'Pós-Produção', description: 'Seleção e Tratamento Avançado (Skin Retouch)', quantity: 15, rate: 80, total: 1200 },
  { category: 'Licenciamento', description: 'Uso Comercial Mídia Digital (12 Meses)', quantity: 1, rate: 1500, total: 1500 },
  { category: 'Despesas', description: 'Catering (Alimentação Equipe)', quantity: 1, rate: 350, total: 350 },
];

export const generateSmartQuote = async (briefing: string): Promise<QuoteItem[]> => {
  // Se não tiver chave, retorna mock imediatamente
  if (!apiKey) {
    console.warn("No API Key provided, using mock data");
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simula delay de rede
    return MOCK_QUOTE_DATA;
  }

  const modelId = "gemini-2.5-flash";

  const schema: Schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        category: {
            type: Type.STRING,
            enum: ['Pré-Produção', 'Produção', 'Pós-Produção', 'Licenciamento', 'Despesas']
        },
        description: { type: Type.STRING },
        quantity: { type: Type.NUMBER },
        rate: { type: Type.NUMBER },
        total: { type: Type.NUMBER }
      },
      required: ['category', 'description', 'quantity', 'rate', 'total']
    }
  };

  const prompt = `
    Aja como um produtor executivo de um estúdio de fotografia.
    Crie um orçamento detalhado baseado no briefing: "${briefing}"
    
    Diretrizes:
    1. Seja específico (ex: "Locação Kit Profoto" em vez de "Luz").
    2. Categorias: Pré-Produção, Produção, Pós-Produção, Licenciamento, Despesas.
    3. Valores realistas (BRL).
    
    Retorne APENAS o JSON array.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.4, 
      }
    });

    const text = response.text;
    if (!text) return MOCK_QUOTE_DATA;
    
    // Limpeza de Markdown caso o modelo retorne ```json ... ```
    const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    
    return JSON.parse(cleanText) as QuoteItem[];
  } catch (error) {
    console.error("Error generating quote, falling back to mock:", error);
    // Em caso de erro de API, retorna o mock para não quebrar a UI do usuário
    return MOCK_QUOTE_DATA;
  }
};

export const analyzeLeadResponse = async (leadContext: string): Promise<string> => {
    if (!apiKey) return "Por favor, configure sua chave de API para gerar respostas específicas.";
    
    const modelId = "gemini-2.5-flash";
    const prompt = `Escreva um email curto para lead. Contexto: ${leadContext}. Tom: Profissional. Pt-BR.`;

    try {
        const response = await ai.models.generateContent({ model: modelId, contents: prompt });
        return response.text || "";
    } catch (e) {
        return "Erro ao gerar resposta.";
    }
}