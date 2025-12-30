
import { GoogleGenAI } from "@google/genai";

/**
 * Função para interagir com o modelo Gemini para conversões inteligentes.
 * Instancia o cliente dentro da função para garantir o uso da API_KEY atualizada.
 */
export const askSmartConverter = async (query: string) => {
  try {
    // A chave de API deve vir exclusivamente de process.env.API_KEY.
    // Instanciar logo antes da chamada evita problemas de 'stale closures' ou 
    // falta de chave durante o carregamento inicial do módulo.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction: "Você é um assistente especialista em conversões do site LCSTools. Responda de forma extremamente curta, direta e amigável em português brasileiro. Foco total em números, unidades e fatos de conversão. Se não for uma pergunta sobre conversão ou cálculos, peça educadamente para focar no tema do site.",
        temperature: 0.7,
      }
    });

    if (!response.text) {
      throw new Error("O modelo retornou uma resposta vazia.");
    }

    return response.text;
  } catch (error: any) {
    console.error("Erro ao chamar Gemini:", error);

    // Se a entidade não for encontrada (erro comum de chave de API/projeto no ambiente de publicação)
    if (error.message?.includes("Requested entity was not found")) {
      // Tenta abrir o seletor de chave se disponível no ambiente
      if (typeof window !== 'undefined' && (window as any).aistudio) {
        (window as any).aistudio.openSelectKey();
        return "Por favor, selecione uma chave de API válida no seletor para ativar a IA.";
      }
    }

    return "Desculpe, tive um problema ao processar sua conversão via IA. Por favor, tente usar as ferramentas manuais abaixo ou verifique sua conexão.";
  }
};
