import { NextResponse } from "next/server";

// POST /api/extract
// Accepts transcript string, calls Groq API (Llama 3.1 8B), returns structured shop JSON
// Fallback: Gemini Flash if Groq rate limit hit

export async function POST(request: Request) {
  // TODO: implement Groq API extraction with structured prompt
  return NextResponse.json(
    { error: "NOT_IMPLEMENTED", message: "AI extraction endpoint coming in Day 5-6" },
    { status: 501 }
  );
}
