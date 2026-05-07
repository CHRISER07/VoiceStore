import { NextResponse } from "next/server";

// POST /api/shops — Create shop + publish static site
// PATCH /api/shops/:id — Update shop fields + regenerate static HTML

export async function POST(request: Request) {
  // TODO: Supabase insert + Handlebars site generation + R2 upload
  return NextResponse.json(
    { error: "NOT_IMPLEMENTED", message: "Shop creation coming in Day 7-8" },
    { status: 501 }
  );
}
