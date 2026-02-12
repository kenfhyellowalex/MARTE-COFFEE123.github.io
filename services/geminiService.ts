import { GoogleGenAI, Type, FunctionDeclaration, Tool } from "@google/genai";
import { MOCK_PRODUCTS } from "../constants";
import { Product } from "../types";

// Helper to search products locally (simulating a DB search tool)
const searchProducts = (query: string): Product[] => {
  const lowerQuery = query.toLowerCase();
  return MOCK_PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(lowerQuery) || 
    p.description.toLowerCase().includes(lowerQuery) ||
    p.section.toLowerCase().includes(lowerQuery)
  ).slice(0, 3); // Return top 3 matches
};

const recommendProductsTool: FunctionDeclaration = {
  name: 'recommendProducts',
  description: 'Search the catalog for products based on user preferences or cravings.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      keyword: {
        type: Type.STRING,
        description: 'The main keyword to search for (e.g., "coffee", "spicy", "breakfast").'
      }
    },
    required: ['keyword']
  }
};

let chatSession: any = null;

export const initializeChat = async () => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const tools: Tool[] = [{ functionDeclarations: [recommendProductsTool] }];
    
    chatSession = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `You are "Omni", a helpful, cheerful, and sophisticated AI concierge for a multi-purpose venue containing a Coffee Shop, a Fine Dining Restaurant, and a Minimart.
        
        Your goal is to help users decide what to order. 
        - If they ask for food, check the Restaurant or Coffee shop.
        - If they need groceries, check the Minimart.
        - If they seem undecided, ask about their mood.
        
        When you recommend items, use the 'recommendProducts' tool to find real items from our catalog.
        Keep responses concise and friendly.`,
        tools: tools
      }
    });
  } catch (error) {
    console.error("Failed to initialize Gemini chat:", error);
  }
};

export const sendMessageToGemini = async (message: string): Promise<{ text: string, products?: Product[] }> => {
  if (!chatSession) {
    await initializeChat();
  }

  try {
    const result = await chatSession.sendMessage({ message });
    
    let textResponse = result.text || "I'm having a little trouble thinking right now.";
    let suggestedProducts: Product[] = [];

    // Check for function calls
    const calls = result.functionCalls;
    if (calls && calls.length > 0) {
      const functionResponses = [];
      
      for (const call of calls) {
        if (call.name === 'recommendProducts') {
          const keyword = call.args['keyword'] as string;
          const products = searchProducts(keyword);
          suggestedProducts = [...suggestedProducts, ...products];
          
          functionResponses.push({
            id: call.id,
            name: call.name,
            response: { result: `Found ${products.length} items.` }
          });
        }
      }

      // Send function response back to model to get final natural language answer
      if (functionResponses.length > 0) {
        const finalResult = await chatSession.sendToolResponse({ functionResponses });
        textResponse = finalResult.text || textResponse;
      }
    }

    return { text: textResponse, products: suggestedProducts };
  } catch (error) {
    console.error("Gemini Error:", error);
    return { text: "Sorry, I'm currently offline. Please try again later." };
  }
};