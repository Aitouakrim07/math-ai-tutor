import React, { useState } from 'react';
import { AppView, MathSubject, Topic } from './types';
import SubjectCard from './components/SubjectCard';
import Dashboard from './components/Dashboard';
import SubjectHub from './components/SubjectHub';
import LessonView from './components/LessonView';
import ExerciseView from './components/ExerciseView';
import Assistant from './components/Assistant';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);
  const [selectedSubject, setSelectedSubject] = useState<MathSubject | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  
  // State for the Assistant Drawer
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  
  // Simple gamification state
  const [xp, setXp] = useState(1250);

  const handleSubjectSelect = (subject: MathSubject) => {
    setSelectedSubject(subject);
    setCurrentView(AppView.SUBJECT_HUB);
  };

  const handleLessonSelect = (topic: Topic) => {
    setSelectedTopic(topic);
    setCurrentView(AppView.LESSON);
  };

  const handleExerciseSelect = (topic: Topic) => {
    setSelectedTopic(topic);
    setCurrentView(AppView.EXERCISE);
  };

  const handleCompleteActivity = () => {
    setXp(prev => prev + 50);
    setCurrentView(AppView.SUBJECT_HUB);
  };

  const renderContent = () => {
    switch (currentView) {
      case AppView.HOME:
        return (
          <div className="max-w-5xl mx-auto p-6 pb-24">
             <div className="flex justify-between items-center mb-12 mt-8">
                <div>
                    <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 mb-2">
                    MathMind AI
                    </h1>
                    <p className="text-slate-400 text-lg">Gamified learning path.</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="px-4 py-2 bg-slate-800 rounded-full border border-slate-700 flex items-center space-x-2">
                      <span className="text-yellow-400">⚡</span>
                      <span className="text-white font-bold">{xp} XP</span>
                  </div>
                  <button 
                    onClick={() => setCurrentView(AppView.DASHBOARD)}
                    className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors border border-slate-700"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-indigo-400">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                    </svg>
                  </button>
                </div>
             </div>

             <h2 className="text-xl text-white font-semibold mb-6">Select a Subject to Start</h2>
             
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <SubjectCard 
                   subject={MathSubject.ALGEBRA} 
                   icon={<span className="text-2xl">𝑥</span>}
                   description="Equations, inequalities, functions, and graphs."
                   onSelect={handleSubjectSelect}
                />
                <SubjectCard 
                   subject={MathSubject.GEOMETRY} 
                   icon={<span className="text-2xl">▱</span>}
                   description="Shapes, sizes, relative positions, and properties of space."
                   onSelect={handleSubjectSelect}
                />
                <SubjectCard 
                   subject={MathSubject.CALCULUS} 
                   icon={<span className="text-2xl">∫</span>}
                   description="Derivatives, integrals, limits, and infinite series."
                   onSelect={handleSubjectSelect}
                />
                <SubjectCard 
                   subject={MathSubject.STATISTICS} 
                   icon={<span className="text-2xl">📊</span>}
                   description="Data collection, analysis, interpretation, and presentation."
                   onSelect={handleSubjectSelect}
                />
                <SubjectCard 
                   subject={MathSubject.PHYSICS} 
                   icon={<span className="text-2xl">⚛️</span>}
                   description="Mathematical application in physical concepts."
                   onSelect={handleSubjectSelect}
                />
             </div>
          </div>
        );
      
      case AppView.SUBJECT_HUB:
        return selectedSubject ? (
            <SubjectHub 
                subject={selectedSubject} 
                onBack={() => setCurrentView(AppView.HOME)}
                onSelectLesson={handleLessonSelect}
                onSelectExercise={handleExerciseSelect}
            />
        ) : null;

      case AppView.LESSON:
        return selectedSubject && selectedTopic ? (
            <LessonView 
                subject={selectedSubject}
                topic={selectedTopic}
                onBack={() => setCurrentView(AppView.SUBJECT_HUB)}
                onComplete={handleCompleteActivity}
            />
        ) : null;

      case AppView.EXERCISE:
        return selectedSubject && selectedTopic ? (
            <ExerciseView
                subject={selectedSubject}
                topic={selectedTopic}
                onBack={() => setCurrentView(AppView.SUBJECT_HUB)}
                onComplete={handleCompleteActivity}
            />
        ) : null;

      case AppView.DASHBOARD:
        return <Dashboard onBack={() => setCurrentView(AppView.HOME)} />;
      
      default:
        return null;
    }
  };

  return (
    <div className="h-screen bg-slate-950 text-slate-50 font-sans selection:bg-indigo-500/30 overflow-hidden flex flex-col">
      
      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden relative">
        {renderContent()}

        {/* Floating Assistant Button (Only show if we have a subject selected, or always?) */}
        {/* Let's show it mainly when actually studying (Hub, Lesson, Exercise) to avoid clutter on Home */}
        {currentView !== AppView.HOME && currentView !== AppView.DASHBOARD && (
            <button
                onClick={() => setIsAssistantOpen(true)}
                className="fixed bottom-8 right-8 p-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full shadow-2xl shadow-indigo-500/40 transition-all transform hover:scale-110 z-30 flex items-center space-x-2"
            >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                    <path d="M4.913 2.658c2.075-.27 4.19-.408 6.337-.408 2.147 0 4.262.139 6.337.408 1.922.25 3.291 1.861 3.405 3.727a4.403 4.403 0 00-1.032-.211 50.89 50.89 0 00-8.42 0c-2.358.196-4.04 2.19-4.04 4.434v4.286a4.47 4.47 0 002.433 3.984L7.28 21.53A.75.75 0 016 21v-4.03a48.527 48.527 0 01-1.087-.128C2.905 16.58 1.5 14.833 1.5 12.862V6.638c0-1.97 1.405-3.718 3.413-3.979z" />
                    <path d="M15.75 7.5c-1.376 0-2.739.057-4.086.169C10.124 7.797 9 9.103 9 10.609v4.285c0 1.507 1.128 2.814 2.67 2.94 1.243.102 2.5.157 3.768.165l2.782 2.781a.75.75 0 001.28-.53v-2.39l.33-.026c1.542-.125 2.67-1.433 2.67-2.94v-4.286c0-1.505-1.125-2.811-2.664-2.94A49.392 49.392 0 0015.75 7.5z" />
                </svg>
                <span className="font-bold hidden md:inline">Ask Tutor</span>
            </button>
        )}
      </div>

      {/* Slide-over Assistant */}
      <Assistant 
        isOpen={isAssistantOpen} 
        onClose={() => setIsAssistantOpen(false)} 
        subject={selectedSubject || MathSubject.ALGEBRA} 
      />

    </div>
  );
};

export default App;