// components/Header.tsx - FIXED DESKTOP VERSION
"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import AdminToggle from "./AdminToggle";
import { Icons } from "./Icons";

export default function Header() {
    const path = usePathname();
    const router = useRouter();
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [mobileMenuOpen]);

    const navItems = [
        { name: "Dashboard", path: "/", icon: "📊" },
        { name: "Announcements", path: "/announcements", icon: "📢" },
        { name: "Complaints", path: "/complaints", icon: "🛠️" },
        { name: "Payments", path: "/payments", icon: "💳" },
        { name: "Visitor", path: "/visitor", icon: "👤" },
        { name: "Messages", path: "/chat", icon: "💬" },
    ];

    return (
        <>
            <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
                ? "bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg"
                : "bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-b border-gray-200/50 dark:border-gray-700/50"
                }`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    {/* Desktop Header - Clean Layout */}
                    <div className="hidden lg:flex items-center justify-between h-16">
                        {/* Logo - Left */}
                        <div
                            className="flex items-center space-x-3 cursor-pointer group flex-shrink-0"
                            onClick={() => router.push("/")}
                        >
                            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                                <span className="text-white font-bold text-sm">BS</span>
                            </div>
                            <div>
                                <h1 className="font-bold text-lg bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                                    Bony Star
                                </h1>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    Premium Residences
                                </p>
                            </div>
                        </div>

                        {/* Navigation - Center */}
                        <nav className="flex items-center space-x-1 px-4">
                            {navItems.map((item) => (
                                <Link
                                    key={item.path}
                                    href={item.path}
                                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 group min-w-[80px] justify-center ${path === item.path
                                        ? "bg-primary text-white shadow-lg"
                                        : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-primary"
                                        }`}
                                >
                                    <span className="text-lg">{item.icon}</span>
                                    <span className="text-sm font-medium">{item.name}</span>
                                </Link>
                            ))}
                        </nav>

                        {/* Actions - Right */}
                        <div className="flex items-center space-x-3 flex-shrink-0">
                            {/* Admin Toggle - Compact */}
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

                            {/* User Profile - Compact */}
                            <div className="flex items-center space-x-3">
                                <div className="text-right hidden xl:block">
                                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                                        Raunak Pandey
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                        Flat 702
                                    </p>
                                </div>
                                <div className="w-8 h-8 bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center text-white font-semibold text-sm cursor-pointer hover:scale-105 transition-transform duration-300">
                                    RP
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Mobile Header - Perfect as is */}
                    <div className="lg:hidden">
                        <div className="flex items-center justify-between h-16">
                            {/* Logo */}
                            <div
                                className="flex items-center space-x-3 cursor-pointer group flex-shrink-0"
                                onClick={() => router.push("/")}
                            >
                                <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                                    <span className="text-white font-bold text-lg">BS</span>
                                </div>
                                <div className="hidden sm:block">
                                    <h1 className="font-bold text-lg bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                                        Bony Star
                                    </h1>
                                    <p className="text-xs text-gray-600 dark:text-gray-400">
                                        Premium Residences
                                    </p>
                                </div>
                            </div>

                            {/* Mobile menu button */}
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="w-10 h-10 flex flex-col items-center justify-center space-y-1.5 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300"
                                aria-label="Toggle menu"
                            >
                                <span className={`w-6 h-0.5 bg-gray-600 dark:bg-gray-300 transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                                    }`} />
                                <span className={`w-6 h-0.5 bg-gray-600 dark:bg-gray-300 transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : 'opacity-100'
                                    }`} />
                                <span className={`w-6 h-0.5 bg-gray-600 dark:bg-gray-300 transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                                    }`} />
                            </button>
                        </div>

                        {/* Mobile Navigation - Bottom Bar */}
                        <nav className="flex items-center justify-around border-t border-gray-200 dark:border-gray-700 py-2">
                            {navItems.slice(0, 3).map((item) => (
                                <Link
                                    key={item.path}
                                    href={item.path}
                                    className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-all duration-200 min-w-[60px] ${path === item.path
                                        ? "text-primary bg-primary/10"
                                        : "text-gray-600 dark:text-gray-400 hover:text-primary"
                                        }`}
                                >
                                    <span className="text-xl">{item.icon}</span>
                                    <span className="text-xs font-medium">{item.name.split(' ')[0]}</span>
                                </Link>
                            ))}
                            <button
                                onClick={() => setMobileMenuOpen(true)}
                                className="flex flex-col items-center space-y-1 p-2 rounded-lg transition-all duration-200 text-gray-600 dark:text-gray-400 hover:text-primary min-w-[60px]"
                            >
                                <span className="text-xl">⋯</span>
                                <span className="text-xs font-medium">More</span>
                            </button>
                        </nav>
                    </div>
                </div>
            </header>

            {/* Mobile Full-Screen Menu */}
            <div className={`lg:hidden fixed inset-0 z-50 transition-all duration-300 ease-in-out ${mobileMenuOpen
                ? 'opacity-100 visible'
                : 'opacity-0 invisible'
                }`}>
                {/* Backdrop */}
                <div
                    className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                    onClick={() => setMobileMenuOpen(false)}
                />

                {/* Menu Panel */}
                <div className={`absolute top-0 right-0 h-full w-80 max-w-full bg-white dark:bg-gray-900 shadow-2xl transition-transform duration-300 ease-in-out ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}>
                    {/* Header */}
                    <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                        <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-dark rounded-2xl flex items-center justify-center shadow-lg">
                                <span className="text-white font-bold text-lg">BS</span>
                            </div>
                            <div>
                                <h1 className="font-bold text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                                    Bony Star
                                </h1>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Premium Residences
                                </p>
                            </div>
                        </div>

                        {/* Admin Toggle - Mobile */}
                        <div className="mt-6">
                            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                                <span className="text-sm font-medium text-gray-900 dark:text-white">
                                    {isAdmin ? "Admin Mode" : "Resident Mode"}
                                </span>
                                <button
                                    onClick={() => setIsAdmin(!isAdmin)}
                                    className={`relative w-12 h-6 rounded-full transition-all duration-300 ${isAdmin ? "bg-primary" : "bg-gray-300 dark:bg-gray-600"
                                        }`}
                                >
                                    <div
                                        className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${isAdmin ? "left-7" : "left-1"
                                            }`}
                                    />
                                </button>
                            </div>
                        </div>

                        {/* User Info */}
                        <div className="flex items-center space-x-3 mt-6 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                            <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center text-white font-semibold">
                                RP
                            </div>
                            <div>
                                <p className="font-medium text-gray-900 dark:text-white">
                                    Raunak Pandey
                                </p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Flat 702, Tower B
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Items */}
                    <nav className="p-6 space-y-2 flex-1 overflow-y-auto">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                href={item.path}
                                className={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 group ${path === item.path
                                    ? "bg-primary text-white shadow-lg"
                                    : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-primary"
                                    }`}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                <span className="text-2xl">{item.icon}</span>
                                <span className="font-medium text-lg">{item.name}</span>
                                {path === item.path && (
                                    <span className="ml-auto w-2 h-2 bg-white rounded-full" />
                                )}
                            </Link>
                        ))}
                    </nav>

                    {/* Footer Actions */}
                    <div className="p-6 border-t border-gray-200 dark:border-gray-700">
                        <div className="space-y-3">
                            <button className="w-full flex items-center justify-center space-x-2 p-3 bg-gray-100 dark:bg-gray-800 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300">
                                <span>⚙️</span>
                                <span>Settings</span>
                            </button>
                            <button className="w-full flex items-center justify-center space-x-2 p-3 bg-red-50 dark:bg-red-900/20 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors duration-300">
                                <span>🚪</span>
                                <span>Sign Out</span>
                            </button>
                        </div>
                    </div>

                    {/* Close Button */}
                    <button
                        onClick={() => setMobileMenuOpen(false)}
                        className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300"
                        aria-label="Close menu"
                    >
                        <span className="text-2xl">×</span>
                    </button>
                </div>
            </div>

            {/* Add proper spacing for fixed header */}
            <style jsx global>{`
        main {
          padding-top: 88px; /* Mobile header height */
        }
        @media (min-width: 1024px) {
          main {
            padding-top: 64px; /* Desktop header height */
          }
        }
      `}</style>
        </>
    );
}
