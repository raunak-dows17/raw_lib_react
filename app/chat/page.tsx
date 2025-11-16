// app/chat/page.tsx - FIXED with Suspense
"use client";
import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import useSWR from "swr";
import Card from "../../components/Card";
import ChatScreen from "../../components/ChatScreen";
import { Chat } from "../../types/chat";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

// Create a client component that uses useSearchParams
function ChatContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedChat, setSelectedChat] = useState<string | null>(null);

    const { data: chats, mutate: mutateChats } = useSWR<Chat[]>("/api/chat/chats", fetcher, {
        refreshInterval: 30000,
    });

    useEffect(() => {
        const chatId = searchParams.get('chat');
        if (chatId) {
            setSelectedChat(chatId);
        }
    }, [searchParams]);

    const filteredChats = chats?.filter(chat =>
        chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        chat.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const formatTime = (timestamp: string) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now.getTime() - date.getTime();

        if (diff < 60 * 60 * 1000) {
            return Math.floor(diff / (60 * 1000)) + 'm';
        } else if (diff < 24 * 60 * 60 * 1000) {
            return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        } else {
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        }
    };

    const handleChatSelect = (chatId: string) => {
        setSelectedChat(chatId);
        router.push(`/chat?chat=${chatId}`);
    };

    return (
        <div className="pt-24 lg:pt-28 px-4 sm:px-6 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-140px)]">
                {/* Chat List Sidebar */}
                <div className="lg:col-span-1 flex flex-col space-y-4">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                        <h1 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                            Messages
                        </h1>
                        <button className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center hover:bg-primary-dark transition-colors duration-300">
                            <span className="text-lg">✏️</span>
                        </button>
                    </div>

                    {/* Search */}
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search conversations..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full border border-gray-300 dark:border-gray-600 rounded-xl p-3 pl-10 bg-white/50 dark:bg-gray-700/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                        />
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                            🔍
                        </span>
                    </div>

                    {/* Chat List */}
                    <div className="flex-1 overflow-y-auto space-y-2">
                        {filteredChats?.map((chat) => (
                            <Card
                                key={chat.id}
                                interactive
                                className={`p-4 transition-all duration-300 ${selectedChat === chat.id
                                    ? 'bg-primary/10 border-2 border-primary'
                                    : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                                    }`}
                                onClick={() => handleChatSelect(chat.id)}
                            >
                                <div className="flex items-center space-x-3">
                                    {/* Avatar */}
                                    <div className="relative">
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold text-sm">
                                            {chat.avatar}
                                        </div>
                                        {chat.isOnline && (
                                            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-900" />
                                        )}
                                    </div>

                                    {/* Chat Info */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between">
                                            <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                                                {chat.name}
                                            </h3>
                                            <span className="text-xs text-gray-500 flex-shrink-0 ml-2">
                                                {formatTime(chat.lastMessageTime)}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                                            {chat.lastMessage}
                                        </p>
                                    </div>

                                    {/* Unread Badge */}
                                    {chat.unreadCount > 0 && (
                                        <div className="w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center flex-shrink-0">
                                            {chat.unreadCount}
                                        </div>
                                    )}
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Chat Area */}
                <div className="lg:col-span-3">
                    {selectedChat ? (
                        <ChatScreen
                            chatId={selectedChat}
                            onBack={() => {
                                setSelectedChat(null);
                                router.push('/chat');
                            }}
                        />
                    ) : (
                        <Card className="h-full flex flex-col items-center justify-center text-center p-8">
                            <div className="text-6xl mb-4">💬</div>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                                Welcome to Messages
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md">
                                Select a conversation from the list to start chatting with society members, admin, or groups.
                            </p>
                            <button className="bg-primary text-white px-6 py-3 rounded-xl font-medium hover:bg-primary-dark transition-all duration-300 transform hover:scale-105">
                                Start New Conversation
                            </button>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
}

// Loading component for Suspense
function ChatLoading() {
    return (
        <div className="pt-24 lg:pt-28 px-4 sm:px-6 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-140px)]">
                <Card className="lg:col-span-1 p-6">
                    <div className="animate-pulse">
                        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
                        <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded mb-6"></div>
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex items-center space-x-3 mb-4">
                                <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
                                <div className="flex-1">
                                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
                <Card className="lg:col-span-3 flex items-center justify-center">
                    <div className="text-center">
                        <div className="text-4xl mb-4">💬</div>
                        <p className="text-gray-600 dark:text-gray-400">Loading messages...</p>
                    </div>
                </Card>
            </div>
        </div>
    );
}

// Main page component with Suspense
export default function ChatPage() {
    return (
        <Suspense fallback={<ChatLoading />}>
            <ChatContent />
        </Suspense>
    );
}
