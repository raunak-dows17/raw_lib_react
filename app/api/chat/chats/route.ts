// app/api/chat/chats/route.ts
import { NextRequest, NextResponse } from "next/server";
import { chatDb } from "../../../../lib/mockChatDb";

export async function GET() {
  try {
    return NextResponse.json(chatDb.chats);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch chats" },
      { status: 500 }
    );
  }
}
