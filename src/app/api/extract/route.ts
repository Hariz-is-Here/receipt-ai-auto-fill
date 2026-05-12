import { NextRequest, NextResponse } from "next/server";
import { extractReceiptData } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const { image, mimeType } = await req.json();

    if (!image || !mimeType) {
      return NextResponse.json(
        { error: "Missing image or mimeType" },
        { status: 400 }
      );
    }

    // Remove the base64 prefix if present (e.g., "data:image/png;base64,")
    const base64Data = image.replace(/^data:image\/\w+;base64,/, "");

    const data = await extractReceiptData(base64Data, mimeType);

    return NextResponse.json(data);
  } catch (error) {
    console.error("Extraction error:", error);
    const message = error instanceof Error ? error.message : "Failed to extract data";
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
