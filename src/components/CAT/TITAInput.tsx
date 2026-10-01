import React from 'react';

interface TITAInputProps {
  value: string;
  onChange: (val: string) => void;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
}

export default function TITAInput({
  value,
  onChange,
  disabled = false,
  placeholder = 'Enter numerical answer (e.g., 42 or 3.5)',
  className = '',
}: TITAInputProps) {
  return (
    <div className={`space-y-2.5 my-5 ${className}`}>
      <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
        TYPE YOUR NUMERICAL ANSWER
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder={placeholder}
        className="w-full sm:max-w-md bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-3.5 font-mono font-bold text-base sm:text-lg text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-xs"
      />
    </div>
  );
}
