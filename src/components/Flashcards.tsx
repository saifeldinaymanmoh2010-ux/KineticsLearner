import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { flashcardsData } from '../data';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';

export const Flashcards: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % flashcardsData.length);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + flashcardsData.length) % flashcardsData.length);
    }, 150);
  };

  const currentCard = flashcardsData[currentIndex];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-2xl mx-auto py-12 px-4 flex flex-col items-center min-h-[70vh]"
    >
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-2">Flashcards</h1>
        <p className="text-slate-500">
          Card {currentIndex + 1} of {flashcardsData.length}
        </p>
      </div>

      {/* Flashcard Container */}
      <div className="relative w-full max-w-md h-64 perspective-1000">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex + (isFlipped ? '-flipped' : '')}
            initial={{ rotateX: isFlipped ? -90 : 90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            exit={{ rotateX: isFlipped ? 90 : -90, opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsFlipped(!isFlipped)}
            className={`w-full h-full cursor-pointer relative preserve-3d shadow-lg rounded-3xl p-8 flex items-center justify-center text-center border-2 
              ${isFlipped ? 'bg-blue-50 border-blue-200 text-blue-900' : 'bg-white border-slate-100 text-slate-800'}
            `}
          >
            <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
               <div className="absolute top-4 right-4 text-xs font-semibold tracking-wider uppercase opacity-40">
                 {isFlipped ? 'Answer' : 'Question'}
               </div>
            </div>
            <p className={`text-xl font-medium leading-relaxed ${isFlipped ? 'text-blue-900' : 'text-slate-800'}`}>
              {isFlipped ? currentCard.answer : currentCard.question}
            </p>
            <div className="absolute bottom-4 text-sm text-slate-400 flex items-center gap-2">
              <RotateCcw className="w-4 h-4" /> Click to flip
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-6 mt-10">
        <button 
          onClick={handlePrev}
          className="p-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
          title="Previous Card"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
           <motion.div 
             className="h-full bg-blue-500"
             animate={{ width: `${((currentIndex + 1) / flashcardsData.length) * 100}%` }}
             transition={{ duration: 0.3 }}
           />
        </div>
        <button 
          onClick={handleNext}
          className="p-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
          title="Next Card"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </motion.div>
  );
};
