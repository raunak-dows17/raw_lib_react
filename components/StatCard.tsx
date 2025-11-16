// Update StatCard component to handle onClick properly
// components/StatCard.tsx - Fixed version
"use client";
import { ReactNode } from "react";
import Card from "./Card";

interface StatCardProps {
    title: string;
    value: string | number;
    icon: ReactNode;
    trend?: number;
    color?: "gold" | "green" | "blue" | "red";
    onClick?: () => void;
}

export default function StatCard({ title, value, icon, trend, color = "gold", onClick }: StatCardProps) {
    const colorClasses = {
        gold: "from-amber-400 to-orange-500",
        green: "from-emerald-400 to-green-600",
        blue: "from-blue-400 to-cyan-600",
        red: "from-rose-400 to-red-600"
    };

    return (
        <Card
            interactive
            className="min-h-[140px] lg:min-h-[160px] p-4 lg:p-6"
            onClick={onClick}
        >
            <div className="flex flex-col h-full justify-between">
                <div className="flex justify-between items-start">
                    <div className="flex-1 min-w-0">
                        <p className="text-xs lg:text-sm font-medium text-gray-600 dark:text-gray-400 mb-2 truncate">
                            {title}
                        </p>
                        <p className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white truncate">
                            {value}
                        </p>
                    </div>
                    <div className={`w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center text-white text-lg lg:text-xl flex-shrink-0 ml-3`}>
                        {icon}
                    </div>
                </div>

                {trend !== undefined && (
                    <div className={`flex items-center space-x-1 text-xs lg:text-sm mt-2 ${trend >= 0 ? "text-green-600" : "text-red-600"
                        }`}>
                        <span>{trend >= 0 ? "↗" : "↘"}</span>
                        <span className="truncate">{Math.abs(trend)}% from last month</span>
                    </div>
                )}
            </div>
        </Card>
    );
}
