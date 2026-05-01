import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { quizData } from '../data';
import { CheckCircle2, XCircle, RotateCcw, Target, Zap } from 'lucide-react';

export const Quiz: React.FC = () => {
  const [quizStarted, setQuizStarted] = useState(false);
  const [isPracticeMode, setIsPracticeMode] = useState(false);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const question = quizData[currentQuestion];

  const handleSelect = (idx: number) => {
    if (isAnswerChecked) return;
    setSelectedAnswer(idx);

    if (isPracticeMode) {
      setIsAnswerChecked(true);
      if (idx === question.correct) {
        setScore(prev => prev + 1);
      }
    }
  };

  const handleCheck = () => {
    if (selectedAnswer === null) return;
    
    setIsAnswerChecked(true);
    if (selectedAnswer === question.correct) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswerChecked(false);
    } else {
      setIsFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setIsAnswerChecked(false);
    setScore(0);
    setIsFinished(false);
    setQuizStarted(false);
  };

  if (!quizStarted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl mx-auto py-16 px-6 text-center"
      >
        <div className="w-20 h-20 mx-auto mb-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
           <Target className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Knowledge Check</h2>
        <p className="text-lg text-slate-600 mb-10">
          Ready to test your understanding of kinematics? Choose how you want to play.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <button
            onClick={() => {
              setIsPracticeMode(false);
              setQuizStarted(true);
            }}
            className="flex flex-col items-center p-6 bg-white border-2 border-slate-200 rounded-2xl hover:border-blue-500 hover:shadow-lg transition-all text-left group"
          >
            <div className="w-12 h-12 bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors rounded-full flex items-center justify-center mb-4">
              <span className="font-bold text-xl">1</span>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Standard Quiz</h3>
            <p className="text-sm text-slate-500 text-center">Score is tracked. Select an answer and check when ready.</p>
          </button>

          <button
            onClick={() => {
              setIsPracticeMode(true);
              setQuizStarted(true);
            }}
            className="flex flex-col items-center p-6 bg-white border-2 border-slate-200 rounded-2xl hover:border-emerald-500 hover:shadow-lg transition-all text-left group"
          >
             <div className="w-12 h-12 bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors rounded-full flex items-center justify-center mb-4">
               <Zap className="w-6 h-6" />
             </div>
             <h3 className="text-xl font-bold text-slate-800 mb-2">Practice Mode</h3>
             <p className="text-sm text-slate-500 text-center">No score pressure. Get immediate feedback.</p>
          </button>
        </div>
      </motion.div>
    );
  }

  if (isFinished) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md mx-auto py-16 px-6 text-center"
      >
        <div className={`w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center ${isPracticeMode ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'}`}>
          {isPracticeMode ? (
            <Zap className="w-12 h-12" />
          ) : (
            <span className="text-4xl font-bold">{Math.round((score / quizData.length) * 100)}%</span>
          )}
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-4">
          {isPracticeMode ? "Practice Complete!" : "Quiz Complete!"}
        </h2>
        <p className="text-lg text-slate-600 mb-8">
          {isPracticeMode 
            ? "Great job reviewing the concepts without the pressure of a score."
            : `You scored ${score} out of ${quizData.length}.`
          }
        </p>
        <button
          onClick={resetQuiz}
          className={`inline-flex items-center gap-2 px-6 py-3 text-white font-medium rounded-xl transition-colors ${
            isPracticeMode 
              ? 'bg-emerald-600 hover:bg-emerald-700 focus:ring-4 focus:ring-emerald-100'
              : 'bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-100'
          }`}
        >
          <RotateCcw className="w-5 h-5" /> Back to Menu
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-2xl mx-auto py-12 px-4"
    >
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-2">
            {isPracticeMode ? 'Practice Mode' : 'Knowledge Check'}
          </h1>
          <p className="text-slate-500">Question {currentQuestion + 1} of {quizData.length}</p>
        </div>
        {!isPracticeMode ? (
          <div className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
            Score: {score}
          </div>
        ) : (
          <div className="text-sm font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full flex items-center gap-1">
            <Zap className="w-4 h-4" /> Practice
          </div>
        )}
      </div>

      <div className="w-full h-2 bg-slate-100 rounded-full mb-10 overflow-hidden">
        <motion.div 
          className={`h-full ${isPracticeMode ? 'bg-emerald-500' : 'bg-blue-500'}`}
          animate={{ width: `${((currentQuestion) / quizData.length) * 100}%` }}
        />
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
        <h2 className="text-xl sm:text-2xl font-semibold text-slate-800 mb-8">
          {question.question}
        </h2>

        <div className="space-y-3">
          {question.options.map((opt, idx) => {
            let stateStyle = "bg-white border-slate-200 hover:shadow-md text-slate-700 " + (isPracticeMode ? "hover:border-emerald-400" : "hover:border-blue-400");
            
            if (isAnswerChecked) {
              if (idx === question.correct) {
                stateStyle = "bg-emerald-50 border-emerald-500 text-emerald-800 z-10 relative";
              } else if (idx === selectedAnswer) {
                stateStyle = "bg-red-50 border-red-500 text-red-800 z-10 relative";
              } else {
                stateStyle = "bg-white border-slate-200 opacity-50 text-slate-500";
              }
            } else if (selectedAnswer === idx) {
              stateStyle = isPracticeMode 
                ? "bg-emerald-50 border-emerald-500 text-emerald-800 ring-1 ring-emerald-500" 
                : "bg-blue-50 border-blue-500 text-blue-800 ring-1 ring-blue-500";
            }

            return (
              <button
                key={idx}
                disabled={isAnswerChecked}
                onClick={() => handleSelect(idx)}
                className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all flex items-center justify-between ${stateStyle} disabled:cursor-not-allowed`}
              >
                <span className="font-medium text-base relative z-10">{opt}</span>
                {isAnswerChecked && idx === question.correct && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 relative z-10" />
                )}
                {isAnswerChecked && idx === selectedAnswer && idx !== question.correct && (
                  <XCircle className="w-5 h-5 text-red-500 relative z-10" />
                )}
              </button>
            );
          })}
        </div>

        <AnimatePresence>
          {isAnswerChecked && (question as any).explanation && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              className="overflow-hidden"
            >
              <div className={`p-4 sm:p-5 border rounded-xl text-sm sm:text-base leading-relaxed ${
                isPracticeMode 
                  ? 'bg-emerald-50 border-emerald-100 text-emerald-900' 
                  : 'bg-blue-50 border-blue-100 text-blue-900'
              }`}>
                <span className="font-semibold block mb-1">Explanation:</span>
                {(question as any).explanation}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-10 flex justify-end min-h-[48px]">
          <AnimatePresence mode="wait">
            {!isAnswerChecked && !isPracticeMode && (
              <motion.button
                key="check"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onClick={handleCheck}
                disabled={selectedAnswer === null}
                className="px-8 py-3 bg-slate-900 text-white font-medium rounded-xl hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Check Answer
              </motion.button>
            )}
            
            {isAnswerChecked && (
              <motion.button
                key="next"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onClick={handleNext}
                className={`px-8 py-3 text-white font-medium rounded-xl transition-all flex items-center gap-2 ${
                  isPracticeMode ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                Next Question
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

