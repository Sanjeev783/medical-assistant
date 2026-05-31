import { NextRequest, NextResponse } from "next/server";
import { model } from "@/lib/gemini";
import pdfParse from "pdf-parse";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    let prompt = "";
    let contentParts: any[] = [];

    if (file.type === "application/pdf") {
      const pdfData = await pdfParse(buffer);
      const textContent = pdfData.text;
      if (!textContent.trim()) {
        return NextResponse.json({ error: "No text found in the document." }, { status: 400 });
      }
      prompt = `You are an AI medical assistant. Analyze the following medical text. Detect its language and respond in the same language. 
Please format your response using bullet points or point form for readability. Format EXACTLY as:

Summary:
* <short summary point 1>
* <short summary point 2>

Key Findings:
* <finding point 1>
* <finding point 2>

Explanation:
* <simple explanation point 1>
* <simple explanation point 2>

Remember to highlight any abnormal values clearly and remind the user to consult a doctor.

Text to analyze:
${textContent.substring(0, 30000)}`;
      contentParts = [prompt];
    } else if (file.type === "text/plain") {
      const textContent = buffer.toString("utf-8");
      if (!textContent.trim()) {
        return NextResponse.json({ error: "No text found in the document." }, { status: 400 });
      }
      prompt = `You are an AI medical assistant. Analyze the following medical text. Detect its language and respond in the same language. 
Please format your response using bullet points or point form for readability. Format EXACTLY as:

Summary:
* <short summary point 1>
* <short summary point 2>

Key Findings:
* <finding point 1>
* <finding point 2>

Explanation:
* <simple explanation point 1>
* <simple explanation point 2>

Remember to highlight any abnormal values clearly and remind the user to consult a doctor.

Text to analyze:
${textContent.substring(0, 30000)}`;
      contentParts = [prompt];
    } else if (file.type.startsWith("image/")) {
      const imagePart = {
        inlineData: {
          data: buffer.toString("base64"),
          mimeType: file.type
        }
      };
      prompt = `You are an AI medical assistant. Analyze the following medical report image. Detect its language and respond in the same language. 
Please format your response using bullet points or point form for readability. Format EXACTLY as:

Summary:
* <short summary point 1>
* <short summary point 2>

Key Findings:
* <finding point 1>
* <finding point 2>

Explanation:
* <simple explanation point 1>
* <simple explanation point 2>

Remember to highlight any abnormal values clearly and remind the user to consult a doctor.`;
      contentParts = [prompt, imagePart];
    } else {
      return NextResponse.json({ error: "Unsupported file type. Use PDF, TXT, or Image." }, { status: 400 });
    }

    const result = await model.generateContent(contentParts);
    const responseText = result.response.text();

    return NextResponse.json({ result: responseText });
  } catch (error: any) {
    console.error("Report Analysis Error:", error);
    return NextResponse.json({ error: error.message || "Failed to analyze report" }, { status: 500 });
  }
}
