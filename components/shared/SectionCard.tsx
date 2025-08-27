
import React from 'react';

interface SectionCardProps {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export const SectionCard: React.FC<SectionCardProps> = ({ title, icon, children }) => {
  return (
    <div className="bg-slate-800 shadow-2xl rounded-xl p-6 md:p-8 transform hover:scale-[1.01] transition-transform duration-300 ease-out">
      <div className="flex items-center mb-6">
        {icon && <span className="mr-3 text-sky-400">{icon}</span>}
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400">
          {title}
        </h2>
      </div>
      <div className="space-y-6">
        {children}
      </div>
    </div>
  );
};
    