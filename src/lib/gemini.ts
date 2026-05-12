import { GoogleGenerativeAI } from "@google/generative-ai";

const getModel = () => {
  // Trim potential whitespace/newlines from the key
  const apiKey = (process.env.NEXT_PUBLIC_GEMINI_API_KEY || "").trim();
  
  if (!apiKey) {
    throw new Error("NEXT_PUBLIC_GEMINI_API_KEY is not defined in environment variables");
  }
  
  // Debug log for key format (security safe)
  console.log(`[Gemini] Initializing with key length: ${apiKey.length}, starts with: ${apiKey.substring(0, 4)}...`);
  
  const genAI = new GoogleGenerativeAI(apiKey);
  // Use gemini-flash-latest to stay compatible with the 2026 environment
  return genAI.getGenerativeModel(
    { model: "gemini-flash-latest" }
  );
};

export interface ReceiptData {
  merchantName: string;
  date: string;
  totalAmount: number;
  currency: string;
}

export const extractReceiptData = async (imageBase64: string, mimeType: string): Promise<ReceiptData> => {
  const model = getModel();
  const prompt = `
    Extract the following details from this receipt image:
    - Merchant name
    - Date (format as YYYY-MM-DD if possible)
    - Total amount (as a number)
    - Currency (as a 3-letter code like USD, MYR, etc.)

    Return the data in the following JSON format:
    {
      "merchantName": "string",
      "date": "string",
      "totalAmount": number,
      "currency": "string"
    }

    Only return the JSON object, nothing else.
  `;

  const result = await model.generateContent([
    prompt,
    {
      inlineData: {
        data: imageBase64,
        mimeType: mimeType,
      },
    },
  ]);

  const response = await result.response;
  const text = response.text();
  
  // Clean up the response text in case the AI wraps it in markdown code blocks
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Failed to parse receipt data from AI response");
  }

  return JSON.parse(jsonMatch[0]);
};
