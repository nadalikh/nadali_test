'use client';

import { useTheme } from 'next-themes';
import Button from './Button';
import {useEffect, useState} from "react";

export default function ThemeToggle() {
    const [darkMode, setDarkMode] = useState(false);
    useEffect(() => {
        // Check if dark mode is enabled in localStorage
        const isDark = localStorage.getItem('darkMode') === 'true';
        setDarkMode(isDark);

        // Apply the class to the document
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, []);

    const toggleDarkMode = () => {
        const newDarkMode = !darkMode;
        setDarkMode(newDarkMode);
        localStorage.setItem('darkMode', newDarkMode.toString());

        if (newDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    };

    return (
        <Button onClick={toggleDarkMode}>
            {darkMode ? '🌙' : '☀️'}
        </Button>
    );
}
