import React from 'react';
import { MathSubject } from '../types';

interface SubjectCardProps {
  subject: MathSubject;
  icon: React.ReactNode;
  description: string;
  onSelect: (subject: MathSubject) => void;
}

const SubjectCard: React.FC<SubjectCardProps> = ({ subject, icon, description, onSelect }) => {
  return (
    <button
      onClick={() => onSelect(subject)}
      className="group relative flex flex-col items-start p-6 bg-slate-800 border border-slate-700 rounded-2xl hover:bg-slate-700 hover:border-indigo-500 transition-all duration-300 shadow-lg hover:shadow-indigo-500/20 text-left w-full"
    >
      <div className="p-3 bg-slate-900 rounded-lg text-indigo-400 mb-4 group-hover:text-indigo-300 transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{subject}</h3>
      <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300">
        {description}
      </p>
      <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1 text-indigo-400">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
        </svg>
      </div>
    </button>
  );
};

export default SubjectCard;