// app/announcements/page.tsx - Enhanced responsive version
"use client";
import useSWR from "swr";
import { useState } from "react";
import Card from "../../components/Card";

const fetcher = (u: string) => fetch(u).then(r => r.json());

export default function AnnouncementsPage() {
    const { data, mutate } = useSWR("/api/announcements", fetcher);
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [isAdmin] = useState(true);

    async function create() {
        if (!title.trim() || !body.trim()) return;

        await fetch("/api/announcements", {
            method: "POST",
            body: JSON.stringify({ title, body }),
            headers: { "Content-Type": "application/json" }
        });
        setTitle("");
        setBody("");
        mutate();
    }

    return (
        <div className="pt-24 lg:pt-28 space-y-6 px-4 sm:px-6 max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center space-y-2">
                <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Community Announcements
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-lg">
                    Stay updated with latest society news and updates
                </p>
            </div>

            {/* Create Announcement Card */}
            {isAdmin && (
                <Card gradient className="p-6">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                        Create New Announcement
                    </h2>
                    <div className="space-y-4">
                        <input
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Announcement title..."
                            className="w-full border border-gray-300 dark:border-gray-600 rounded-xl p-3 bg-white/50 dark:bg-gray-700/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                        />
                        <textarea
                            value={body}
                            onChange={(e) => setBody(e.target.value)}
                            placeholder="Announcement details..."
                            rows={4}
                            className="w-full border border-gray-300 dark:border-gray-600 rounded-xl p-3 bg-white/50 dark:bg-gray-700/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 resize-vertical"
                        />
                        <div className="flex justify-end">
                            <button
                                onClick={create}
                                disabled={!title.trim() || !body.trim()}
                                className="bg-primary text-white px-6 py-3 rounded-xl font-medium hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
                            >
                                Post Announcement
                            </button>
                        </div>
                    </div>
                </Card>
            )}

            {/* Announcements List */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {data?.map((announcement: any, index: number) => (
                    <Card
                        key={announcement.id}
                        interactive
                        className="group hover:shadow-xl transition-all duration-500 animate-fade-in-up"
                        style={{ animationDelay: `${index * 100}ms` }}
                    >
                        <div className="space-y-4">
                            <div className="flex items-start justify-between">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-2 flex-1">
                                    {announcement.title}
                                </h3>
                                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 ml-3">
                                    <span className="text-primary text-sm">📢</span>
                                </div>
                            </div>

                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-3">
                                {announcement.body}
                            </p>

                            <div className="flex items-center justify-between pt-4 border-t border-gray-200/50 dark:border-gray-600/50">
                                <span className="text-sm text-primary bg-primary/10 px-3 py-1 rounded-full">
                                    {new Date(announcement.date).toLocaleDateString('en-US', {
                                        month: 'short',
                                        day: 'numeric',
                                        year: 'numeric'
                                    })}
                                </span>
                                <span className="text-xs text-gray-500">
                                    {new Date(announcement.date).toLocaleTimeString('en-US', {
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </span>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {!data?.length && (
                <Card className="text-center py-12">
                    <div className="text-6xl mb-4">📢</div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        No Announcements Yet
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                        {isAdmin ? "Create the first announcement to get started!" : "Check back later for updates from your society."}
                    </p>
                </Card>
            )}
        </div>
    );
}
