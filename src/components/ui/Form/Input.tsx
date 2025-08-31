import React from 'react';
import clsx from 'clsx';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input: React.FC<InputProps> = ({ error, className, ...props }) => {
  return (
    <input
      className={clsx(
        'w-full px-3 py-2 border rounded-lg shadow-sm transition-colors',
        'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
        'dark:bg-gray-700 dark:border-gray-600 dark:text-white',
        error
          ? 'border-red-300 focus:ring-red-500'
          : 'border-gray-300 dark:border-gray-600',
        className
      )}
      {...props}
    />
  );
};