// app/visitor/page.tsx - Enhanced responsive version
"use client";
import useSWR from "swr";
import { useState } from "react";
import Card from "../../components/Card";

const fetcher = (u: string) => fetch(u).then(r => r.json());

export default function VisitorPage() {
    const { data, mutate } = useSWR("/api/visitor", fetcher);
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [slot, setSlot] = useState("Morning");

    async function submit() {
        if (!name.trim() || !phone.trim()) return;

        await fetch("/api/visitor", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, phone, slot })
        });
        setName("");
        setPhone("");
        setSlot("Morning");
        mutate();
    }

    function printPass(visitor: any) {
        const printWindow = window.open('', '_blank');
        if (printWindow) {
            printWindow.document.write(`
                <html>
                    <head>
                        <title>Visitor Pass - ${visitor.name}</title>
                        <style>
                            body { font-family: Arial, sans-serif; padding: 20px; }
                            .pass { border: 2px solid #d4af37; padding: 20px; max-width: 400px; margin: 0 auto; }
                            .header { text-align: center; color: #d4af37; margin-bottom: 20px; }
                            .details { margin: 15px 0; }
                            .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #666; }
                        </style>
                    </head>
                    <body>
                        <div class="pass">
                            <div class="header">
                                <h1>Bony Star Residences</h1>
                                <h2>Visitor Pass</h2>
                            </div>
                            <div class="details">
                                <p><strong>Name:</strong> ${visitor.name}</p>
                                <p><strong>Phone:</strong> ${visitor.phone}</p>
                                <p><strong>Time Slot:</strong> ${visitor.slot}</p>
                                <p><strong>Date:</strong> ${new Date(visitor.date).toLocaleDateString()}</p>
                                <p><strong>Pass ID:</strong> ${visitor.id.slice(0, 8)}</p>
                            </div>
                            <div class="footer">
                                <p>Please keep this pass with you during your visit</p>
                            </div>
                        </div>
                    </body>
                </html>
            `);
            printWindow.document.close();
            printWindow.print();
        }
    }

    return (
        <div className="pt-32 lg:pt-28 space-y-6 px-4 sm:px-6 max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center space-y-2">
                <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                    Visitor Management
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-lg">
                    Generate passes for your guests and visitors
                </p>
            </div>

            {/* Generate Pass Card */}
            <Card gradient className="p-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                    Generate New Visitor Pass
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="space-y-4">
                        <input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Visitor full name"
                            className="w-full border border-gray-300 dark:border-gray-600 rounded-xl p-3 bg-white/50 dark:bg-gray-700/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                        />
                        <input
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="Phone number"
                            type="tel"
                            className="w-full border border-gray-300 dark:border-gray-600 rounded-xl p-3 bg-white/50 dark:bg-gray-700/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                        />
                    </div>
                    <div className="space-y-4">
                        <select
                            value={slot}
                            onChange={(e) => setSlot(e.target.value)}
                            className="w-full border border-gray-300 dark:border-gray-600 rounded-xl p-3 bg-white/50 dark:bg-gray-700/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                        >
                            <option>Morning (8 AM - 12 PM)</option>
                            <option>Afternoon (12 PM - 4 PM)</option>
                            <option>Evening (4 PM - 8 PM)</option>
                        </select>
                        <button
                            onClick={submit}
                            disabled={!name.trim() || !phone.trim()}
                            className="w-full bg-primary text-white py-3 rounded-xl font-medium hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                        >
                            <span>🎫</span>
                            <span>Generate Visitor Pass</span>
                        </button>
                    </div>
                </div>
            </Card>

            {/* Active Passes */}
            <Card className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                    Active Visitor Passes
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {data?.map((visitor: any, index: number) => (
                        <Card
                            key={visitor.id}
                            interactive
                            className="p-4 group hover:shadow-lg transition-all duration-500 animate-fade-in-up border-2 border-dashed border-primary/20 hover:border-primary/40"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="space-y-3">
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <h4 className="font-bold text-gray-900 dark:text-white text-lg truncate">
                                            {visitor.name}
                                        </h4>
                                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                                            {visitor.phone}
                                        </p>
                                    </div>
                                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 ml-2">
                                        <span className="text-primary text-sm">👤</span>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-500">Time Slot:</span>
                                        <span className="font-medium text-primary">{visitor.slot}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-500">Date:</span>
                                        <span className="font-medium">
                                            {new Date(visitor.date).toLocaleDateString()}
                                        </span>
                                    </div>
                                </div>

                                <button
                                    onClick={() => printPass(visitor)}
                                    className="w-full bg-primary/10 text-primary py-2 rounded-lg font-medium hover:bg-primary hover:text-white transition-all duration-300 flex items-center justify-center space-x-2 group-hover:scale-105"
                                >
                                    <span>🖨️</span>
                                    <span>Print Pass</span>
                                </button>
                            </div>
                        </Card>
                    ))}
                </div>

                {!data?.length && (
                    <div className="text-center py-8">
                        <div className="text-4xl mb-4">🎫</div>
                        <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                            No Active Passes
                        </h4>
                        <p className="text-gray-600 dark:text-gray-400">
                            Generate a visitor pass using the form above
                        </p>
                    </div>
                )}
            </Card>
        </div>
    );
}
