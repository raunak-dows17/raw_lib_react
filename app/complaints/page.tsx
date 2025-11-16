// app/complaints/page.tsx - FIXED
"use client";
import useSWR from "swr";
import { useState } from "react";
import Card from "../../components/Card";

const fetcher = (u: string) => fetch(u).then(r => r.json());

export default function ComplaintsPage() {
    const { data, mutate } = useSWR("/api/complaints", fetcher);
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [isAdmin] = useState(false);

    async function submit() {
        if (!title.trim() || !body.trim()) return;

        await fetch("/api/complaints", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, body })
        });
        setTitle("");
        setBody("");
        mutate();
    }

    async function updateStatus(id: string, status: string) {
        await fetch("/api/complaints", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id, status })
        });
        mutate();
    }

    // FIX: Define status colors with proper typing
    const statusColors: Record<string, string> = {
        "Pending": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
        "In Progress": "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
        "Resolved": "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
    };

    return (
        <div className="pt-24 lg:pt-28 space-y-6 px-4 sm:px-6 max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center space-y-2">
                <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-primary to-red-500 bg-clip-text text-transparent">
                    Complaints & Issues
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-lg">
                    Report issues and track their resolution status
                </p>
            </div>

            {/* Create Complaint Card */}
            <Card gradient className="p-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                    Raise a New Complaint
                </h2>
                <div className="space-y-4">
                    <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Brief title of the issue..."
                        className="w-full border border-gray-300 dark:border-gray-600 rounded-xl p-3 bg-white/50 dark:bg-gray-700/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                    />
                    <textarea
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                        placeholder="Describe the issue in detail..."
                        rows={4}
                        className="w-full border border-gray-300 dark:border-gray-600 rounded-xl p-3 bg-white/50 dark:bg-gray-700/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 resize-vertical"
                    />
                    <div className="flex justify-end">
                        <button
                            onClick={submit}
                            disabled={!title.trim() || !body.trim()}
                            className="bg-primary text-white px-6 py-3 rounded-xl font-medium hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
                        >
                            Submit Complaint
                        </button>
                    </div>
                </div>
            </Card>

            {/* Complaints List */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Your Complaints
                    </h2>
                    <div className="text-sm text-gray-500">
                        {data?.filter((c: any) => c.status !== "Resolved").length || 0} pending
                    </div>
                </div>

                {data?.map((complaint: any, index: number) => (
                    <Card
                        key={complaint.id}
                        interactive={false}
                        className="group hover:shadow-lg transition-all duration-500 animate-fade-in-up border-l-4 border-l-primary"
                        style={{ animationDelay: `${index * 100}ms` }}
                    >
                        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                            <div className="flex-1 space-y-3">
                                <div className="flex items-start justify-between">
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-2 flex-1">
                                        {complaint.title}
                                    </h3>
                                    {/* FIX: Use statusColors with complaint.status */}
                                    <span className={`px-3 py-1 rounded-full text-sm font-medium ml-4 shrink-0 ${statusColors[complaint.status] || "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300"
                                        }`}>
                                        {complaint.status}
                                    </span>
                                </div>

                                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                    {complaint.body}
                                </p>

                                <div className="flex items-center space-x-4 text-sm text-gray-500">
                                    <span>
                                        Submitted: {new Date(complaint.date).toLocaleDateString()}
                                    </span>
                                    <span>
                                        {new Date(complaint.date).toLocaleTimeString()}
                                    </span>
                                </div>
                            </div>

                            {isAdmin && (
                                <div className="flex lg:flex-col gap-2 lg:gap-1 flex-shrink-0">
                                    <button
                                        onClick={() => updateStatus(complaint.id, "In Progress")}
                                        className="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-300 text-sm"
                                    >
                                        Start Progress
                                    </button>
                                    <button
                                        onClick={() => updateStatus(complaint.id, "Resolved")}
                                        className="px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors duration-300 text-sm"
                                    >
                                        Mark Resolved
                                    </button>
                                </div>
                            )}
                        </div>
                    </Card>
                ))}
            </div>

            {!data?.length && (
                <Card className="text-center py-12">
                    <div className="text-6xl mb-4">🛠️</div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        No Complaints Yet
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                        Report an issue using the form above to get started!
                    </p>
                </Card>
            )}
        </div>
    );
}
