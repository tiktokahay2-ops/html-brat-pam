import { NextRequest, NextResponse } from "next/server";
import { obfuscateHTML, type ObfuscationOptions } from "@/lib/obfuscate";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { html, options } = body as {
      html: string;
      options: ObfuscationOptions;
    };

    if (!html || typeof html !== "string") {
      return NextResponse.json(
        { error: "HTML content is required" },
        { status: 400 }
      );
    }

    if (html.length > 500_000) {
      return NextResponse.json(
        { error: "HTML content exceeds maximum size of 500KB" },
        { status: 400 }
      );
    }

    const result = obfuscateHTML(html, options);

    return NextResponse.json({
      obfuscated: result,
      originalSize: new TextEncoder().encode(html).length,
      obfuscatedSize: new TextEncoder().encode(result).length,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to obfuscate HTML" },
      { status: 500 }
    );
  }
}
