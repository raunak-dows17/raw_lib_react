// app/api/chat/chats/[id]/route.ts - FIXED
import { NextRequest, NextResponse } from "next/server";
import { chatDb } from "../../../../../lib/mockChatDb";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params; // AWAIT the params
    const chat = chatDb.chats.find((c) => c.id === id);
    if (!chat) {
      return NextResponse.json({ error: "Chat not found" }, { status: 404 });
    }
    return NextResponse.json(chat);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch chat" },
      { status: 500 }
    );
  }
}
