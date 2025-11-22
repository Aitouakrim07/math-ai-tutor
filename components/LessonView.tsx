import React, { useEffect, useState } from 'react';
import { MathSubject, Topic } from '../types';
import { generateLesson } from '../services/gemini';
import ReactMarkdown from 'react-markdown';

interface LessonViewProps {
  subject: MathSubject;
  topic: Topic;
  onBack: () => void;
  onComplete: () => void;
}

const LessonView: React.FC<LessonViewProps> = ({ subject, topic, onBack, onComplete }) => {
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLesson = async () => {
      setLoading(true);
      const text = await generateLesson(subject, topic.title);
      setContent(text);
      setLoading(false);
    };
    loadLesson();
  }, [subject, topic]);

  return (
    <div className="flex flex-col h-full bg-slate-900 relative">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-900/50 backdrop-blur z-10 sticky top-0">
         <div className="flex items-center">
            <button onClick={onBack} className="mr-4 p-2 text-slate-400 hover:text-white bg-slate-800 rounded-full transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
            </button>
            <h2 className="text-xl font-bold text-white">{topic.title} Lesson</h2>
         </div>
         <div className="text-2xl">{topic.emoji}</div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 md:p-10">
        {loading ? (
            <div className="flex flex-col items-center justify-center h-64 space-y-4">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
                <p className="text-slate-400 animate-pulse">Generating custom lesson for you...</p>
            </div>
        ) : (
            <div className="max-w-3xl mx-auto">
                <div className="prose prose-invert prose-lg prose-headings:text-indigo-300 prose-strong:text-indigo-200 prose-a:text-indigo-400">
                    <ReactMarkdown>{content}</ReactMarkdown>
                </div>
                
                <div className="mt-12 flex justify-center pb-10">
                    <button 
                        onClick={onComplete}
                        className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-2xl shadow-lg transform transition hover:scale-105 flex items-center"
                    >
                        Complete Lesson (+50 XP)
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                    </button>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default LessonView;