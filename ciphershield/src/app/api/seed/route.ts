import { NextResponse } from "next/server";
import { initApp } from "@/lib/init";

export async function GET() {
  try {
    await initApp();
    return NextResponse.json({ status: "ok", timestamp: new Date().toISOString() });
  } catch (error) {
    return NextResponse.json(
      { status: "error", message: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function POST() {
  try {
    await initApp();
    return NextResponse.json({ status: "seeded" });
  } catch (error) {
    return NextResponse.json(
      { status: "error", message: (error as Error).message },
      { status: 500 }
    );
  }
}
