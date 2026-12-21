"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
    const [mounted, setMounted] = useState(false);
    const {setTheme, resolvedTheme, theme} = useTheme();

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <button
                className="glass rounded-full inline-flex items-center justify-center cursor-pointer size-10"
                type="button"
                disabled
            >0</button>
        );
    }

    return (
        <button
            className="glass rounded-full inline-flex items-center justify-center cursor-pointer size-10"
            type="button"
            onClick={() => {
                if (theme === "system") {
                    setTheme("light");
                }
                else if (theme === "light") {
                    setTheme("dark");
                }
                else {
                    setTheme("system");
                }
            }}
        >
            <span className="relative size-5 pointer-events-none">
                <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className={`absolute inset-0 size-5 text-[#c678ff] motion-safe:transition-all duration-500 ease-out ${
                        theme === "dark" ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-90 scale-50"
                    }`}
                >
                    <g transform="rotate(0 12 12)">
                        <path d="M12 10.8c3.6-.5 5.4-4.5.3-8.4 4.8.4 8.2 3.8 9 8.2-1.1-1.7-2.2-2.7-2.8-2.7 1 2.4-.2 5.4-2.8 6.6 1.2-1.4.6-3.1-1.8-3.1-1.2 0-1.9-.2-1.9-.6Z" />
                    </g>
                    <g transform="rotate(120 12 12)">
                        <path d="M12 10.8c3.6-.5 5.4-4.5.3-8.4 4.8.4 8.2 3.8 9 8.2-1.1-1.7-2.2-2.7-2.8-2.7 1 2.4-.2 5.4-2.8 6.6 1.2-1.4.6-3.1-1.8-3.1-1.2 0-1.9-.2-1.9-.6Z" />
                    </g>
                    <g transform="rotate(240 12 12)">
                        <path d="M12 10.8c3.6-.5 5.4-4.5.3-8.4 4.8.4 8.2 3.8 9 8.2-1.1-1.7-2.2-2.7-2.8-2.7 1 2.4-.2 5.4-2.8 6.6 1.2-1.4.6-3.1-1.8-3.1-1.2 0-1.9-.2-1.9-.6Z" />
                    </g>
                    <circle cx="12" cy="12" r="1.4" />
                </svg>

                <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className={`absolute inset-0 size-5 text-[#65a30d] dark:text-[#84cc16] motion-safe:transition-all duration-500 ease-out ${
                        theme === "light" ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-90 scale-50"
                    }`}
                >
                    {/* Outer heart vine */}
                    <path
                        d="M10.8 8.4C9.2 6.6 5.2 7.2 4.6 11.2c-.6 4 2.5 6.8 7.4 10.5 4.9-3.7 8-6.5 7.4-10.5-.6-4-4.6-4.6-6.2-2.8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    {/* Top sprout leaf */}
                    <path d="M12 1.8c1.9 2 1.9 4.2 0 5.6-1.9-1.4-1.9-3.6 0-5.6Z" />
                    {/* Upper side leaves */}
                    <path d="M2.2 6c2.2-.1 3.3.8 3.2 2.4-1.7.4-2.8-.5-3.2-2.4Z" />
                    <path d="M21.8 6c-2.2-.1-3.3.8-3.2 2.4 1.7.4 2.8-.5 3.2-2.4Z" />
                    {/* Lower side leaves */}
                    <path d="M1.2 13.6c1.1-1 2.2-1 3 0-.8 1-1.9 1-3 0Z" />
                    <path d="M22.8 13.6c-1.1-1-2.2-1-3 0 .8 1 1.9 1 3 0Z" />
                    {/* Inner curled petals */}
                    <path d="M10.4 10.3c-2.4-.9-4.1.9-3.3 3.4-.6.2-1.1.7-1.4 1.2 1.5-.3 2.8.4 4.4 1.4-1.8-1.9-2.2-4.6.3-6Z" />
                    <path d="M13.6 10.3c2.4-.9 4.1.9 3.3 3.4.6.2 1.1.7 1.4 1.2-1.5-.3-2.8.4-4.4 1.4 1.8-1.9 2.2-4.6-.3-6Z" />
                </svg>

                <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className={`absolute inset-0 size-5 motion-safe:transition-all duration-500 ease-out ${
                        theme === "system" ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-90 scale-50"
                    }`}
                >
                    <defs>
                        <linearGradient id="system-element-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#c678ff" />
                            <stop offset="100%" stopColor="#84cc16" />
                        </linearGradient>
                    </defs>
                    <path
                        fill="url(#system-element-grad)"
                        d="M12 2c1.1 5.6 4.4 8.9 10 10-5.6 1.1-8.9 4.4-10 10-1.1-5.6-4.4-8.9-10-10 5.6-1.1 8.9-4.4 10-10Z"
                    />
                </svg>
            </span>
        </button>
    );
}