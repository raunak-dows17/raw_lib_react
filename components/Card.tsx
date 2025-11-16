// components/Card.tsx - UPDATED with style prop
"use client";
import { ReactNode, CSSProperties } from "react";

interface CardProps {
    children: ReactNode;
    className?: string;
    interactive?: boolean;
    gradient?: boolean;
    onClick?: () => void;
    style?: CSSProperties;
}

export default function Card({
    children,
    className = "",
    interactive = true,
    gradient = false,
    onClick,
    style
}: CardProps) {
    return (
        <div
            className={`
                relative overflow-hidden rounded-2xl transition-all duration-500 group
                ${gradient
                    ? "bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20"
                    : "bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50"
                }
                ${interactive
                    ? "hover:shadow-2xl hover:scale-105 cursor-pointer hover:border-primary/40"
                    : "shadow-lg"
                }
                ${onClick ? "cursor-pointer" : ""}
                ${className}
            `}
            onClick={onClick}
            style={style}
            role={onClick ? "button" : undefined}
            tabIndex={onClick ? 0 : undefined}
            onKeyDown={(e) => {
                if (onClick && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    onClick();
                }
            }}
        >
            {/* Animated background effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Content */}
            <div className="relative z-10 p-6">
                {children}
            </div>
        </div>
    );
}
