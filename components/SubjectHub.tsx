import React from 'react';
import { MathSubject, SUBJECT_TOPICS, Topic } from '../types';

interface SubjectHubProps {
  subject: MathSubject;
  onBack: () => void;
  onSelectLesson: (topic: Topic) => void;
  onSelectExercise: (topic: Topic) => void;
}

const SubjectHub: React.FC<SubjectHubProps> = ({ subject, onBack, onSelectLesson, onSelectExercise }) => {
  const topics = SUBJECT_TOPICS[subject] || [];

  return (
    <div className="flex flex-col h-full bg-slate-900 p-6 overflow-y-auto">
      <div className="flex items-center mb-8">
        <button onClick={onBack} className="mr-4 p-2 text-slate-400 hover:text-white bg-slate-800 rounded-full transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </button>
        <div>
            <h2 className="text-2xl font-bold text-white">{subject} Hub</h2>
            <p className="text-slate-400">Choose a topic to master</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {topics.map((topic) => (
          <div key={topic.id} className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-lg flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">{topic.emoji}</span>
                <div className="px-3 py-1 bg-slate-700 rounded-full text-xs text-slate-300 font-medium">
                    Topic
                </div>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{topic.title}</h3>
            <p className="text-slate-400 text-sm mb-6 flex-grow">{topic.description}</p>
            
            <div className="grid grid-cols-2 gap-3 mt-auto">
                <button 
                    onClick={() => onSelectLesson(topic)}
                    className="flex items-center justify-center px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium transition-colors text-sm"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                    </svg>
                    Learn
                </button>
                <button 
                    onClick={() => onSelectExercise(topic)}
                    className="flex items-center justify-center px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-medium transition-colors text-sm"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Practice
                </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubjectHub;