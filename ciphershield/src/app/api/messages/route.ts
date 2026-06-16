import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getMessages, markMessagesAsRead } from "@/actions/message.actions";
import { rateLimit } from "@/lib/security";

export async function GET(request: NextRequest) {
  const limit = rateLimit("messages-api", 120, 60000);
  if (!limit.success) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const otherUserId = request.nextUrl.searchParams.get("userId") || undefined;
  const messages = await getMessages(otherUserId);

  if (otherUserId) {
    await markMessagesAsRead(otherUserId);
  }

  return NextResponse.json({ messages });
}
