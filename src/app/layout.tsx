import './globals.css';
import React from "react";
import ThemeToggle from "@/app/components/ThemeToggle";

export const metadata = {
    title: 'Nadali Khalili',
    description: 'Mini project',
};

export default function RootLayout({children}: { children: React.ReactNode }) {
    return (
        <html lang="en">
        <body className={'dark:bg-[#1a202c] dark:text-white'}>
        <ThemeToggle />
        {children}
        </body>
        </html>
    );
}
