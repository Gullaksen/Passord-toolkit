
import React from 'react';

interface SliderProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  value: number;
}

export const Slider: React.FC<SliderProps> = ({ label, id, value, className, ...props }) => {
  return (
    <div className="w-full">
      <label htmlFor={id} className="flex justify-between text-sm font-medium text-slate-300 mb-1">
        <span>{label}</span>
        <span className="text-sky-400 font-semibold">{value}</span>
      </label>
      <input
        type="range"
        id={id}
        value={value}
        className={`w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-500 ${className || ''}`}
        {...props}
      />
    </div>
  );
};
    