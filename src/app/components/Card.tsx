import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
}

export default function Card({ children, className = '' }: CardProps) {
    return (
        <div className={`p-4 rounded-lg shadow-sm border bg-[#d1d1d1] dark:bg-gray-700`}>
            {children}
        </div>
    );
}
