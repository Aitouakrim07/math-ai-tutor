import React, { useState } from 'react';
import { MathSubject } from '../types';
import ChatView from './ChatView';
import LiveView from './LiveView';

interface AssistantProps {
  isOpen: boolean;
  onClose: () => void;
  subject: MathSubject;
}

type Mode = 'CHAT' | 'LIVE';

const Assistant: React.FC<AssistantProps> = ({ isOpen, onClose, subject }) => {
  const [mode, setMode] = useState<Mode>('CHAT');

  if (!isOpen) return null;

  return (
    <>
        {/* Backdrop */}
        <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity"
            onClick={onClose}
        />
        
        {/* Drawer */}
        <div className="fixed inset-y-0 right-0 w-full md:w-[500px] bg-slate-900 border-l border-slate-700 shadow-2xl z-50 flex flex-col transform transition-transform duration-300">
            {/* Header */}
            <div className="flex items-center justify-between p-4 bg-slate-800 border-b border-slate-700">
                <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white">
                            <path d="M11.25 4.533A9.707 9.707 0 006 3.75a9.753 9.753 0 00-5.929 2.009.75.75 0 00.055 1.199c1.55.824 3.208 1.364 4.915 1.569l.15.017v4.35c0 .554-.187 1.077-.504 1.508l-.078.093-.065.065-.006.006a1.5 1.5 0 01-1.612.279l-.09-.045-.034-.016a9.744 9.744 0 006.465-1.047l.084-.053a.75.75 0 011.06.995 11.256 11.256 0 01-7.877 1.965l-.156-.015a.75.75 0 01-.658-.864 11.24 11.24 0 013.596-7.948.75.75 0 00-.532-1.278A12.74 12.74 0 000 11.498a.75.75 0 001.5.002 9.74 9.74 0 012.632-6.56V16.5c0 1.683.817 3.191 2.094 4.147a9.756 9.756 0 008.196 1.59.75.75 0 00.56-1.12 11.246 11.246 0 01-2.18-5.575l-.008-.117V5.628a.75.75 0 10-1.5 0v5.927a9.74 9.74 0 001.517 5.01 11.257 11.257 0 013.07-1.86.75.75 0 10-.664-1.348 9.758 9.758 0 00-3.247 1.79l-.085.07a1.5 1.5 0 01-2.025-2.216l.016-.013A11.257 11.257 0 0120.16 8.848a.75.75 0 00.874-1.192A12.764 12.764 0 0011.25 4.533z" />
                        </svg>
                    </div>
                    <span className="font-bold text-white">AI Tutor</span>
                </div>
                <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-700">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            {/* Mode Toggle */}
            <div className="flex p-2 bg-slate-900 border-b border-slate-800">
                <button 
                    onClick={() => setMode('CHAT')}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${mode === 'CHAT' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
                >
                    Text Chat
                </button>
                <button 
                    onClick={() => setMode('LIVE')}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${mode === 'LIVE' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
                >
                    Voice Mode
                </button>
            </div>

            {/* Content */}
            <div className="flex-1 relative overflow-hidden">
                {mode === 'CHAT' ? (
                    <ChatView subject={subject} onBack={onClose} isEmbedded={true} />
                ) : (
                    <LiveView subject={subject} onBack={onClose} isEmbedded={true} />
                )}
            </div>
        </div>
    </>
  );
};

export default Assistant;