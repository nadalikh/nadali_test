import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
}

export default function Button({ children, className = '', ...props }: ButtonProps) {
    return (
        <button
            {...props}
            className={
                'px-4 py-2 rounded-md text-sm font-medium transition-colors bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 ' +
                className
            }
        >
            {children}
        </button>
    );
}
