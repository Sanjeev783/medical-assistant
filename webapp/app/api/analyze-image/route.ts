import { NextRequest, NextResponse } from "next/server";
import { model } from "@/lib/gemini";

function fileToGenerativePart(buffer: Buffer, mimeType: string) {
  return {
    inlineData: {
      data: buffer.toString("base64"),
      mimeType
    },
  };
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const imagePart = fileToGenerativePart(buffer, file.type);

    const prompt = `Analyze this medical image (non-diagnostic).
Detect any obvious text via OCR if applicable and include it in your analysis.
Respond in clear, simple language using bullet points or point form for easier readability. Format EXACTLY as:

Description:
* <brief point describing what the image shows>
* <additional description point>

Explanation:
* <simple explanation point of the visible features>
* <additional explanation point>

Extracted Text (if any):
* <any text read from the image>

Remember to add a disclaimer that this is an AI assessment and not a professional medical diagnosis.`;

    const result = await model.generateContent([prompt, imagePart]);
    const responseText = result.response.text();

    return NextResponse.json({ result: responseText });
  } catch (error: any) {
    console.error("Image Analysis Error:", error);
    return NextResponse.json({ error: error.message || "Failed to analyze image" }, { status: 500 });
  }
}
