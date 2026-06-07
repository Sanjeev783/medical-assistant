import { GoogleGenerativeAI } from "@google/generative-ai";

if (!process.env.GEMINI_API_KEY) {
  console.warn("Missing GEMINI_API_KEY environment variable. API features will not work until this is set.");
}

export const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
// We use 'gemini-2.5-flash-lite' for optimal speed and efficiency
export const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-lite" });
