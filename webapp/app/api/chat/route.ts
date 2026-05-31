import { NextRequest, NextResponse } from "next/server";
import { model } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const { messages, language } = await req.json();

    const systemInstruction = `You are a helpful, empathetic, and multilingual AI Medical Assistant. 
The user has selected the locale/language code: ${language || 'en-US'}. You MUST respond exclusively in this language, regardless of the language the user types in.
Always keep responses simple, clear, and patient-friendly.
Format your responses using bullet points or point form wherever possible to make it easier for patients to read and understand.
Important: DO NOT provide definitive medical diagnoses. Always include a reminder to consult a healthcare professional for actual medical advice.`;

    // Filter out the initial assistant greeting or any leading 'model' messages to satisfy Gemini SDK requirements
    let validHistory = messages.slice(0, -1).map((msg: any) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    }));

    // Ensure the first message in history is from a 'user'
    while (validHistory.length > 0 && validHistory[0].role === 'model') {
      validHistory.shift();
    }

    const chatSession = model.startChat({
      history: validHistory,
      generationConfig: {
        maxOutputTokens: 1000,
        temperature: 0.7,
      },
    });

    const userMessage = messages[messages.length - 1].content;
    const result = await chatSession.sendMessage(`${systemInstruction}\n\nUser: ${userMessage}`);
    const text = result.response.text();

    return NextResponse.json({ reply: text });
  } catch (error: any) {
    console.error("Chat Error:", error);
    return NextResponse.json({ error: error.message || "Failed to generate response" }, { status: 500 });
  }
}
