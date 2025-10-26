import { GoogleGenAI } from "@google/genai";
import { CompanyData, GeolocationPosition, SearchFilters } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const findCompanyInfo = async (
  companyName: string,
  filters: SearchFilters,
  location: GeolocationPosition | null
): Promise<CompanyData> => {

  let searchDescription = '';
  if (companyName) {
    searchDescription += ` a empresa chamada "${companyName}"`;
  }

  const activeFilters = Object.entries(filters).filter(([_, value]) => value.trim() !== '');

  if (activeFilters.length > 0) {
    if (companyName) {
      searchDescription += ' que corresponda aos seguintes critérios adicionais:';
    } else {
      searchDescription += ' uma empresa proeminente que corresponda aos seguintes critérios:';
    }
    if (filters.cnae) {
      searchDescription += ` CNAE: ${filters.cnae}.`;
    }
    if (filters.activity) {
      searchDescription += ` Área de Atuação: ${filters.activity}.`;
    }
  }

  if (!searchDescription.trim()) {
      throw new Error("Nenhum critério de busca fornecido. Por favor, digite um nome, CNAE ou área de atuação.");
  }


  const prompt = `
    Forneça um relatório detalhado e em formato markdown sobre ${searchDescription}.
    Se múltiplos resultados forem possíveis, foque no mais relevante.
    Inclua as seguintes informações públicas, se disponíveis:
    - **Nome Completo e Razão Social**
    - **CNPJ**
    - **Endereço Principal** (incluindo rua, número, bairro, cidade, estado e CEP)
    - **Informações de Contato** (telefone principal, e-mail de contato e website oficial)
    - **Sócios e Diretores** (liste os nomes dos principais sócios, diretores ou administradores)
    - **Breve Descrição da Atividade Principal** e **CNAE Principal**
    
    Seja claro, objetivo e estruture bem a resposta. Se alguma informação não for encontrada, indique claramente.
    `;

  const requestConfig = {
    tools: [{ googleMaps: {} }],
    ...(location && {
      toolConfig: {
        retrievalConfig: {
          latLng: {
            latitude: location.latitude,
            longitude: location.longitude,
          },
        },
      },
    }),
  };

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: requestConfig,
  });

  const textContent = response.text;
  const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

  if (!textContent) {
    throw new Error("A API não retornou conteúdo. A empresa pode não ser encontrada ou houve um problema na requisição.");
  }
  
  return {
    textContent,
    sources,
  };
};
