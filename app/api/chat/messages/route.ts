// app/api/chat/messages/route.ts
import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { chatDb } from "../../../../lib/mockChatDb";

export async function POST(request: NextRequest) {
  try {
    const { chatId, content, type = "text" } = await request.json();

    if (!chatId || !content) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const newMessage = {
      id: uuidv4(),
      senderId: chatDb.currentUser.id,
      senderName: "You",
      senderAvatar: chatDb.currentUser.avatar,
      content,
      timestamp: new Date().toISOString(),
      type,
      status: "sent" as const,
    };

    // Add message to chat
    if (!chatDb.messages[chatId]) {
      chatDb.messages[chatId] = [];
    }
    chatDb.messages[chatId].push(newMessage);

    // Update chat last message
    const chat = chatDb.chats.find((c) => c.id === chatId);
    if (chat) {
      chat.lastMessage = content;
      chat.lastMessageTime = new Date().toISOString();
      // Reset unread count for the sender
      if (chat.unreadCount > 0) {
        chat.unreadCount = 0;
      }
    }

    return NextResponse.json(newMessage);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    );
  }
}
