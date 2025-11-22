import React, { useEffect, useState } from 'react';
import { MathSubject, QuizQuestion, Topic } from '../types';
import { generateQuiz } from '../services/gemini';

interface ExerciseViewProps {
  subject: MathSubject;
  topic: Topic;
  onBack: () => void;
  onComplete: () => void;
}

const ExerciseView: React.FC<ExerciseViewProps> = ({ subject, topic, onBack, onComplete }) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isChecked, setIsChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const loadQuiz = async () => {
      setLoading(true);
      const quiz = await generateQuiz(subject, topic.title);
      setQuestions(quiz);
      setLoading(false);
    };
    loadQuiz();
  }, [subject, topic]);

  const handleOptionSelect = (option: string) => {
    if (isChecked) return;
    setSelectedOption(option);
  };

  const handleCheck = () => {
    if (!selectedOption) return;
    setIsChecked(true);
    if (selectedOption === questions[currentIndex].correctAnswer) {
        setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setSelectedOption(null);
        setIsChecked(false);
    } else {
        setIsFinished(true);
    }
  };

  if (loading) {
    return (
        <div className="flex flex-col h-full bg-slate-900 items-center justify-center">
             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
             <p className="text-slate-400 mt-4 animate-pulse">Preparing your challenges...</p>
        </div>
    );
  }

  if (questions.length === 0) {
      return (
          <div className="flex flex-col h-full bg-slate-900 items-center justify-center p-6">
              <p className="text-slate-300 mb-4">Couldn't generate questions right now.</p>
              <button onClick={onBack} className="text-indigo-400 hover:underline">Go Back</button>
          </div>
      );
  }

  if (isFinished) {
      return (
          <div className="flex flex-col h-full bg-slate-900 items-center justify-center p-6 text-center">
              <div className="mb-6 text-6xl">🎉</div>
              <h2 className="text-3xl font-bold text-white mb-2">Exercise Complete!</h2>
              <p className="text-slate-400 mb-8 text-lg">You scored {score} out of {questions.length}</p>
              
              <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 w-full max-w-md mb-8">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-slate-400">XP Earned</span>
                    <span className="text-emerald-400 font-bold">+{score * 20} XP</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-slate-400">Accuracy</span>
                    <span className="text-indigo-400 font-bold">{Math.round((score / questions.length) * 100)}%</span>
                </div>
              </div>

              <button 
                onClick={onComplete}
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-colors"
              >
                  Continue
              </button>
          </div>
      );
  }

  const currentQ = questions[currentIndex];
  const isCorrect = selectedOption === currentQ.correctAnswer;

  return (
    <div className="flex flex-col h-full bg-slate-900 max-w-3xl mx-auto w-full">
       <div className="flex items-center justify-between p-6">
            <button onClick={onBack} className="text-slate-400 hover:text-white">Quit</button>
            <div className="text-slate-400 text-sm">Question {currentIndex + 1} of {questions.length}</div>
       </div>

       <div className="flex-1 overflow-y-auto p-6">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-white leading-relaxed">{currentQ.question}</h2>
            </div>

            <div className="space-y-3">
                {currentQ.options.map((option, idx) => {
                    let optionClass = "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 font-medium text-lg ";
                    
                    if (isChecked) {
                        if (option === currentQ.correctAnswer) {
                            optionClass += "border-emerald-500 bg-emerald-500/10 text-emerald-400";
                        } else if (option === selectedOption) {
                            optionClass += "border-red-500 bg-red-500/10 text-red-400";
                        } else {
                            optionClass += "border-slate-700 bg-slate-800 text-slate-500 opacity-50";
                        }
                    } else {
                        if (selectedOption === option) {
                            optionClass += "border-indigo-500 bg-indigo-500/10 text-indigo-300";
                        } else {
                            optionClass += "border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-600 hover:bg-slate-750";
                        }
                    }

                    return (
                        <button 
                            key={idx}
                            onClick={() => handleOptionSelect(option)}
                            disabled={isChecked}
                            className={optionClass}
                        >
                            {option}
                        </button>
                    );
                })}
            </div>

            {isChecked && (
                <div className={`mt-6 p-4 rounded-xl ${isCorrect ? 'bg-emerald-900/20 border border-emerald-800' : 'bg-red-900/20 border border-red-800'}`}>
                    <h4 className={`font-bold mb-1 ${isCorrect ? 'text-emerald-400' : 'text-red-400'}`}>
                        {isCorrect ? 'Correct!' : 'Incorrect'}
                    </h4>
                    <p className="text-slate-300 text-sm">{currentQ.explanation}</p>
                </div>
            )}
       </div>

       <div className="p-6 border-t border-slate-800">
            {!isChecked ? (
                <button 
                    onClick={handleCheck}
                    disabled={!selectedOption}
                    className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-xl font-bold text-lg transition-all"
                >
                    Check Answer
                </button>
            ) : (
                <button 
                    onClick={handleNext}
                    className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-lg transition-all"
                >
                    {currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                </button>
            )}
       </div>
    </div>
  );
};

export default ExerciseView;