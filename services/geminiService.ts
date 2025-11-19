import { GoogleGenAI, Type } from "@google/genai";
import { Product, AiResponse, ChatMessage } from '../types';

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    strategicInsights: {
      type: Type.ARRAY,
      description: "Provide 2-3 high-level, narrative-style strategic insights based on the overall data. For example, identify demand trends, suggest marketing actions for stagnant items, or point out supplier-related patterns.",
      items: { type: Type.STRING }
    },
    reorderRecommendations: {
      type: Type.ARRAY,
      description: "List of products that need to be reordered.",
      items: {
        type: Type.OBJECT,
        properties: {
          productId: { type: Type.STRING },
          productName: { type: Type.STRING },
          currentStock: { type: Type.INTEGER },
          predictedSales: { type: Type.INTEGER, description: "Predicted sales for the next 30 days." },
          reorderQuantity: { type: Type.INTEGER, description: "Suggested quantity to reorder." },
          reason: { type: Type.STRING, description: "Brief explanation for the recommendation." },
        },
        required: ["productId", "productName", "currentStock", "predictedSales", "reorderQuantity", "reason"]
      }
    },
    fastMovingItems: {
      type: Type.ARRAY,
      description: "Top 2-3 products with the highest sales velocity.",
      items: {
        type: Type.OBJECT,
        properties: {
          productId: { type: Type.STRING },
          productName: { type: Type.STRING },
          metric: { type: Type.STRING, description: "e.g., 'Sales Last 30 Days'" },
          value: { type: Type.STRING, description: "Value of the metric, e.g., '120 units'" }
        },
        required: ["productId", "productName", "metric", "value"]
      }
    },
    stagnantItems: {
      type: Type.ARRAY,
      description: "Top 2-3 products with very low or no sales.",
      items: {
        type: Type.OBJECT,
        properties: {
          productId: { type: Type.STRING },
          productName: { type: Type.STRING },
          metric: { type: Type.STRING, description: "e.g., 'Days Since Last Sale' or 'Sales Last 30 Days'" },
          value: { type: Type.STRING, description: "Value of the metric, e.g., '5 units'" }
        },
        required: ["productId", "productName", "metric", "value"]
      }
    }
  },
  required: ["strategicInsights", "reorderRecommendations", "fastMovingItems", "stagnantItems"]
};

export async function generateInventoryInsights(inventoryData: Product[], timeRange: 'Last 30 Days' | 'Last 90 Days'): Promise<AiResponse | null> {
  // Initialize the client within the function to ensure the API key from the environment is used for each call.
  // This prevents issues with stale clients or keys not being available at module load time.
  if (!process.env.API_KEY) {
    const errorMsg = "Gemini API call failed: API_KEY is not configured in the environment.";
    console.error(errorMsg);
    throw new Error(errorMsg);
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const model = "gemini-2.5-flash"; // Switched to Flash model for better reliability
  
  const daysInPeriod = timeRange === 'Last 30 Days' ? 30 : 90;

  const prompt = `
    Analyze the following inventory data for a small e-commerce business for the time period: ${timeRange}.
    Act as an expert inventory optimization analyst.
    Today's date is ${new Date().toISOString().split('T')[0]}.

    Inventory Data:
    ${JSON.stringify(inventoryData, null, 2)}

    Your task is to:
    1.  Generate 2-3 high-level, actionable strategic insights from the data. These should be sentences that a business owner can use to make decisions. Examples: "Demand for Organic Coffee Beans is consistently high; consider negotiating a bulk discount with the supplier." or "The Winter Scarf is a seasonal item with stagnant sales; recommend a promotional sale to clear stock before the season ends."
    2.  Identify products that are at risk of stocking out soon. Consider their sales velocity over the last ${daysInPeriod} days (you can calculate this from the weekly salesHistory), current stockLevel, and leadTimeDays. A simple safety stock calculation could be (average daily sales * leadTimeDays).
    3.  Provide a recommended reorder quantity for these items. The goal is to have enough stock for the next 30-45 days.
    4.  Identify the top 2-3 fast-moving products that are driving sales based on the ${timeRange} data.
    5.  Identify the top 2-3 stagnant products that are not selling well and tying up capital based on the ${timeRange} data.

    Provide the output in a structured JSON format.
  `;
  
  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      }
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as AiResponse;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate inventory insights from Gemini API.");
  }
}

export async function generateChatResponse(
  inventoryData: Product[],
  conversationHistory: ChatMessage[],
  userMessage: string
): Promise<string> {
  if (!process.env.API_KEY) {
    const errorMsg = "Gemini API call failed: API_KEY is not configured in the environment.";
    console.error(errorMsg);
    return "I'm sorry, but I can't connect to my brain right now. Please ensure the API key is configured correctly.";
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = "gemini-2.5-flash";

  const systemInstruction = `You are an expert AI inventory assistant named Insight. Your purpose is to help users understand their inventory data. You will be provided with inventory data as a JSON object. Base your answers ONLY on the provided data. Be concise and helpful. If you cannot answer a question from the data, say so. The user is currently viewing the following data on their dashboard:
${JSON.stringify(inventoryData, null, 2)}`;

  const contents = [
      ...conversationHistory.map(message => ({
        role: message.sender === 'user' ? 'user' : 'model',
        parts: [{ text: message.text }]
      })),
      { role: 'user', parts: [{ text: userMessage }] }
  ];

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API for chat:", error);
    return "I'm having trouble generating a response right now. Please try again in a moment.";
  }
}
