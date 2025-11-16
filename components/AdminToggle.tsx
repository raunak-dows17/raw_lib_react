// components/AdminToggle.tsx - Simplified for desktop
"use client";
import { useState } from "react";

export default function AdminToggle() {
    const [isAdmin, setIsAdmin] = useState(false);

    return (
        <div className="flex items-center space-x-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg p-2 border border-gray-200/50 dark:border-gray-700/50">
            <span className={`text-xs font-medium px-2 py-1 rounded ${isAdmin
                ? "bg-primary text-white"
                : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                }`}>
                {isAdmin ? "Admin" : "Resident"}
            </span>
            <button
                onClick={() => setIsAdmin(!isAdmin)}
                className={`relative w-8 h-4 rounded-full transition-all duration-300 ${isAdmin ? "bg-primary" : "bg-gray-300 dark:bg-gray-600"
                    }`}
            >
                <div
                    className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all duration-300 shadow-sm ${isAdmin ? "left-4" : "left-0.5"
                        }`}
                />
            </button>
        </div>
    );
}
