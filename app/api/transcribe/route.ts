import { NextResponse } from "next/server";

// POST /api/transcribe
// Accepts audio blob, sends to faster-whisper, returns transcript
// Rate limited: 5 req/hour per IP via Upstash Redis
// Audio is processed in memory only — never written to disk or stored

export async function POST(request: Request) {
  // TODO: implement faster-whisper integration (Fly.io Mumbai worker)
  return NextResponse.json(
    { error: "NOT_IMPLEMENTED", message: "STT endpoint coming in Day 5-6" },
    { status: 501 }
  );
}
