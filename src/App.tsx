import React, { useState } from 'react';
import { Notes } from './components/Notes';
import { Flashcards } from './components/Flashcards';
import { Quiz } from './components/Quiz';
import { BookOpen, Layers, CheckSquare } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

type Tab = 'notes' | 'flashcards' | 'quiz';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('notes');

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-800">
              Kinematics<span className="text-blue-600">Learner</span>
            </span>
          </div>

          <nav className="flex space-x-1 sm:space-x-2">
            {[
              { id: 'notes', label: 'Notes', icon: BookOpen },
              { id: 'flashcards', label: 'Flashcards', icon: Layers },
              { id: 'quiz', label: 'Quiz', icon: CheckSquare },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as Tab)}
                  className={`relative px-3 sm:px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-colors ${
                    isActive 
                      ? 'text-blue-700 bg-blue-50' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                  {isActive && (
                    <motion.div 
                      layoutId="activeTabIndicator"
                      className="absolute inset-0 border-2 border-blue-500 rounded-full pointer-events-none"
                      initial={false}
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 mt-6">
        <AnimatePresence mode="wait">
          {activeTab === 'notes' && <Notes key="notes" />}
          {activeTab === 'flashcards' && <Flashcards key="flashcards" />}
          {activeTab === 'quiz' && <Quiz key="quiz" />}
        </AnimatePresence>
      </main>
    </div>
  );
}
