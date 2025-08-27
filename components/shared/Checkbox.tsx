
import React from 'react';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({ label, id, className, ...props }) => {
  return (
    <label htmlFor={id} className="flex items-center space-x-2 cursor-pointer group">
      <input
        type="checkbox"
        id={id}
        className={`form-checkbox h-5 w-5 text-sky-500 bg-slate-700 border-slate-600 rounded focus:ring-sky-500 focus:ring-offset-slate-800 transition duration-150 ease-in-out ${className || ''}`}
        {...props}
      />
      <span className="text-slate-300 group-hover:text-sky-400 transition-colors">{label}</span>
    </label>
  );
};
    