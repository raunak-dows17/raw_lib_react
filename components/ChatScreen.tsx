// components/ChatScreen.tsx
"use client";
import { useState, useRef, useEffect } from "react";
import useSWR from "swr";
import Card from "./Card";
import { Message, Chat } from "../types/chat";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

interface ChatScreenProps {
    chatId: string;
    onBack: () => void;
}

export default function ChatScreen({ chatId, onBack }: ChatScreenProps) {
    const [newMessage, setNewMessage] = useState("");
    const [isSending, setIsSending] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const { data: chat } = useSWR<Chat>(`/api/chat/chats/${chatId}`, fetcher);
    const { data: messages, mutate: mutateMessages } = useSWR<Message[]>(
        `/api/chat/messages/${chatId}`,
        fetcher,
        { refreshInterval: 5000 } // Refresh every 5 seconds for new messages
    );

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sendMessage = async () => {
        if (!newMessage.trim() || isSending) return;

        setIsSending(true);
        try {
            await fetch("/api/chat/messages", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    chatId,
                    content: newMessage,
                    type: "text"
                })
            });
            setNewMessage("");
            mutateMessages();
        } catch (error) {
            console.error("Failed to send message:", error);
        } finally {
            setIsSending(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const formatMessageTime = (timestamp: string) => {
        return new Date(timestamp).toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    if (!chat) {
        return (
            <Card className="h-full flex items-center justify-center">
                <div className="text-center">
                    <div className="text-4xl mb-4">💬</div>
                    <p className="text-gray-600 dark:text-gray-400">Loading chat...</p>
                </div>
            </Card>
        );
    }

    return (
        <Card className="h-full flex flex-col">
            {/* Chat Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-3">
                    <button
                        onClick={onBack}
                        className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300"
                    >
                        <span className="text-lg">←</span>
                    </button>
                    <div className="relative">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold">
                            {chat.avatar}
                        </div>
                        {chat.isOnline && (
                            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-900" />
                        )}
                    </div>
                    <div>
                        <h2 className="font-bold text-gray-900 dark:text-white">
                            {chat.name}
                        </h2>
                        <p className="text-sm text-gray-500">
                            {chat.isOnline ? "Online" : `Last seen ${new Date(chat.lastMessageTime).toLocaleTimeString()}`}
                        </p>
                    </div>
                </div>
                <div className="flex items-center space-x-2">
                    <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300">
                        <span className="text-lg">📞</span>
                    </button>
                    <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300">
                        <span className="text-lg">⋮</span>
                    </button>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages?.map((message) => (
                    <div
                        key={message.id}
                        className={`flex ${message.senderId === "1" ? "justify-end" : "justify-start"}`}
                    >
                        <div
                            className={`max-w-xs lg:max-w-md rounded-2xl p-4 ${message.senderId === "1"
                                ? "bg-primary text-white rounded-br-none"
                                : "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-bl-none"
                                }`}
                        >
                            {message.senderId !== "1" && (
                                <div className="flex items-center space-x-2 mb-1">
                                    <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                                        {message.senderName}
                                    </span>
                                </div>
                            )}
                            <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                            <div
                                className={`text-xs mt-2 ${message.senderId === "1"
                                    ? "text-blue-100"
                                    : "text-gray-500"
                                    }`}
                            >
                                {formatMessageTime(message.timestamp)}
                                {message.senderId === "1" && (
                                    <span className="ml-2">
                                        {message.status === "read" ? "✓✓" : message.status === "delivered" ? "✓✓" : "✓"}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-3">
                    <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300">
                        <span className="text-lg">➕</span>
                    </button>
                    <div className="flex-1 relative">
                        <textarea
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            onKeyDown={handleKeyPress}
                            placeholder="Type a message..."
                            rows={1}
                            className="w-full border border-gray-300 dark:border-gray-600 rounded-xl p-3 pr-12 bg-white/50 dark:bg-gray-700/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 resize-none max-h-32"
                        />
                    </div>
                    <button
                        onClick={sendMessage}
                        disabled={!newMessage.trim() || isSending}
                        className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                    >
                        {isSending ? (
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                            <span className="text-lg">↑</span>
                        )}
                    </button>
                </div>
            </div>
        </Card>
    );
}
