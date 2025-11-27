import React, { forwardRef } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, className = '', ...props }, ref) => {
        return (
            <label className={`block text-sm ${className}`}>
                {label && (
                    <span className="mb-1 block text-slate-700 dark:text-slate-200">
            {label}
          </span>
                )}
                <input
                    ref={ref}
                    {...props}
                    className="w-full px-3 py-2 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
                {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
            </label>
        );
    }
);

Input.displayName = 'Input';
export default Input;
