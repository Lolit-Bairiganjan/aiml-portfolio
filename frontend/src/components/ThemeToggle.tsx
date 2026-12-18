"use client";

import { useState, useEffect } from "react";

export default function ThemeToggle() {
    const [mounted, setMounted] = useState(false);
    return (
        <button
            className="glass rounded-full inline-flex items-center justify-center cursor-pointer size-10"
            type="button"
        >0</button>
    );
}