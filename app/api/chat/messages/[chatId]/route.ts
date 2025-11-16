// app/api/chat/messages/[chatId]/route.ts - FIXED
import { NextRequest, NextResponse } from "next/server";
import { chatDb } from "../../../../../lib/mockChatDb";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ chatId: string }> }
) {
  try {
    const { chatId } = await params; // AWAIT the params
    const messages = chatDb.messages[chatId] || [];
    return NextResponse.json(messages);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch messages" },
      { status: 500 }
    );
  }
}
