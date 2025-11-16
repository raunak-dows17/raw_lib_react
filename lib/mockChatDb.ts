/* eslint-disable @typescript-eslint/no-explicit-any */
// lib/mockChatDb.ts
import { v4 as uuidv4 } from "uuid";
import { Message, Chat, User } from "../types/chat";

// Mock data for chats and messages
const mockUsers: User[] = [
  {
    id: "1",
    name: "Raj Sharma",
    avatar: "RS",
    isOnline: true,
    lastSeen: new Date().toISOString(),
    role: "resident",
  },
  {
    id: "2",
    name: "Society Admin",
    avatar: "SA",
    isOnline: true,
    lastSeen: new Date().toISOString(),
    role: "admin",
  },
  {
    id: "3",
    name: "Security Desk",
    avatar: "🔒",
    isOnline: true,
    lastSeen: new Date().toISOString(),
    role: "admin",
  },
  {
    id: "4",
    name: "Maintenance Team",
    avatar: "🛠️",
    isOnline: false,
    lastSeen: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    role: "committee",
  },
  {
    id: "5",
    name: "Neighbor Group",
    avatar: "👨‍👩‍👧‍👦",
    isOnline: true,
    lastSeen: new Date().toISOString(),
    role: "resident",
  },
  {
    id: "6",
    name: "Mrs. Gupta (A-301)",
    avatar: "MG",
    isOnline: false,
    lastSeen: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    role: "resident",
  },
];

const mockChats: Chat[] = [
  {
    id: "1",
    name: "Society Admin",
    avatar: "SA",
    lastMessage: "Maintenance scheduled for tomorrow 10 AM",
    lastMessageTime: new Date().toISOString(),
    unreadCount: 2,
    isGroup: false,
    participants: ["1", "2"],
    isOnline: true,
  },
  {
    id: "2",
    name: "Security Desk",
    avatar: "🔒",
    lastMessage: "Your visitor pass has been approved",
    lastMessageTime: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    unreadCount: 0,
    isGroup: false,
    participants: ["1", "3"],
    isOnline: true,
  },
  {
    id: "3",
    name: "Maintenance Team",
    avatar: "🛠️",
    lastMessage: "We will fix the elevator by EOD",
    lastMessageTime: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    unreadCount: 1,
    isGroup: false,
    participants: ["1", "4"],
    isOnline: false,
  },
  {
    id: "4",
    name: "Neighbor Group",
    avatar: "👨‍👩‍👧‍👦",
    lastMessage: "Who is available for the meeting tomorrow?",
    lastMessageTime: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    unreadCount: 5,
    isGroup: true,
    participants: ["1", "5", "6"],
    isOnline: true,
  },
];

const mockMessages: { [chatId: string]: Message[] } = {
  "1": [
    {
      id: uuidv4(),
      senderId: "2",
      senderName: "Society Admin",
      senderAvatar: "SA",
      content: "Hello Raj, welcome to Bony Star!",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      type: "text",
      status: "read",
    },
    {
      id: uuidv4(),
      senderId: "1",
      senderName: "You",
      senderAvatar: "RS",
      content: "Thank you! Happy to be here.",
      timestamp: new Date(Date.now() - 23 * 60 * 60 * 1000).toISOString(),
      type: "text",
      status: "read",
    },
    {
      id: uuidv4(),
      senderId: "2",
      senderName: "Society Admin",
      senderAvatar: "SA",
      content: "Maintenance scheduled for tomorrow 10 AM. Please store water.",
      timestamp: new Date().toISOString(),
      type: "text",
      status: "delivered",
    },
  ],
  "2": [
    {
      id: uuidv4(),
      senderId: "3",
      senderName: "Security Desk",
      senderAvatar: "🔒",
      content: "Your visitor pass for Mr. Sharma has been approved",
      timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
      type: "text",
      status: "read",
    },
  ],
  "3": [
    {
      id: uuidv4(),
      senderId: "4",
      senderName: "Maintenance Team",
      senderAvatar: "🛠️",
      content: "We will fix the elevator by EOD today",
      timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
      type: "text",
      status: "delivered",
    },
  ],
  "4": [
    {
      id: uuidv4(),
      senderId: "5",
      senderName: "Neighbor Group",
      senderAvatar: "👨‍👩‍👧‍👦",
      content: "Meeting this weekend to discuss parking issues",
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
      type: "text",
      status: "read",
    },
    {
      id: uuidv4(),
      senderId: "6",
      senderName: "Mrs. Gupta",
      senderAvatar: "MG",
      content: "I can bring snacks for the meeting",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      type: "text",
      status: "read",
    },
    {
      id: uuidv4(),
      senderId: "1",
      senderName: "You",
      senderAvatar: "RS",
      content: "I will join the meeting. What time?",
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
      type: "text",
      status: "read",
    },
    {
      id: uuidv4(),
      senderId: "5",
      senderName: "Neighbor Group",
      senderAvatar: "👨‍👩‍👧‍👦",
      content: "Who is available for the meeting tomorrow?",
      timestamp: new Date().toISOString(),
      type: "text",
      status: "delivered",
    },
  ],
};

// Mock database
if (!(global as any).MOCK_CHAT_DB) {
  (global as any).MOCK_CHAT_DB = {
    chats: mockChats,
    messages: mockMessages,
    users: mockUsers,
    currentUser: mockUsers[0], // Raj Sharma
  };
}

export const chatDb = (global as any).MOCK_CHAT_DB as {
  chats: Chat[];
  messages: { [chatId: string]: Message[] };
  users: User[];
  currentUser: User;
};
