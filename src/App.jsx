import React, { useState } from 'react';
import './index.css';
import { mockData } from './data';
import confetti from 'canvas-confetti';
import { AnimatePresence } from 'framer-motion';

// Components
import TopNav from './components/TopNav';
import BottomNav from './components/BottomNav';
import LanguageSelectionScreen from './components/LanguageSelectionScreen';
import ConfigScreen from './components/ConfigScreen';
import ExerciseScreen from './components/ExerciseScreen';
import StoreScreen from './components/StoreScreen';

const App = () => {
  // Global App State
  const [currentScreen, setCurrentScreen] = useState('language'); // 'language' | 'config' | 'exercise' | 'store'
  const [previousMainScreen, setPreviousMainScreen] = useState('language'); // For bottom nav restoration

  // Gamification State
  const [streak, setStreak] = useState(0);
  const [xp, setXp] = useState(0);
  const [advancedUnlocked, setAdvancedUnlocked] = useState(false);

  // Config State
  const [language, setLanguage] = useState(null);
  const [difficulty, setDifficulty] = useState('intermediate');
  const [questionCount, setQuestionCount] = useState(10);

  // Exercise State
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Navigation Handlers
  const handleSelectLanguage = (lang) => {
    setLanguage(lang);
    setCurrentScreen('config');
    setPreviousMainScreen('config');
  };

  const handleStartSession = () => {
    let allQuestions = mockData[language] || [];

    if (difficulty !== 'mixed') {
      allQuestions = allQuestions.filter(q => q.difficulty === difficulty);
    }

    allQuestions = allQuestions.sort(() => Math.random() - 0.5);
    let selectedQuestions = allQuestions.slice(0, questionCount);

    if (selectedQuestions.length === 0) {
      alert(`No questions found for difficulty: ${difficulty}. Starting mixed instead.`);
      selectedQuestions = (mockData[language] || []).sort(() => Math.random() - 0.5).slice(0, questionCount);
    }

    setQuestions(selectedQuestions);
    setCurrentQuestionIndex(0);
    setIsAnswerSubmitted(false);
    setCurrentScreen('exercise');
    setPreviousMainScreen('exercise');
  };

  const handleBottomNav = (target) => {
    if (target === 'store') {
      setCurrentScreen('store');
    } else if (target === 'home') {
      setCurrentScreen(previousMainScreen);
    }
  };

  // Store Handlers
  const buyAdvanced = (cost) => {
    if (xp >= cost && !advancedUnlocked) {
      setXp(prev => prev - cost);
      setAdvancedUnlocked(true);
    } else if (xp < cost) {
      alert("Not enough XP!");
    }
  };

  // Exercise Handlers
  const handleAnswerSubmit = (userAnswer) => {
    if (isAnswerSubmitted) return;

    const questionData = questions[currentQuestionIndex];
    const correct = userAnswer === questionData.answer;

    setIsCorrect(correct);
    setIsAnswerSubmitted(true);

    if (correct) {
      setStreak(prev => prev + 1);
      setXp(prev => prev + 10 + ((streak + 1) * 2));
      if (window.confetti) {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      }
    } else {
      setStreak(0);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex + 1 < questions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
      setIsAnswerSubmitted(false);
      setIsCorrect(false);
    } else {
      alert("Lesson Complete! Returning to menu.");
      setCurrentScreen('language');
      setPreviousMainScreen('language');
      setLanguage(null);
      setQuestions([]);
      setCurrentQuestionIndex(0);
      setIsAnswerSubmitted(false);
      setStreak(0);
    }
  };

  const handleBackToLanguage = () => {
    if (window.confirm("Are you sure you want to exit and return to language selection?")) {
      setCurrentScreen('language');
      setPreviousMainScreen('language');
      setLanguage(null);
      setQuestions([]);
      setCurrentQuestionIndex(0);
      setIsAnswerSubmitted(false);
    }
  };

  const progress = questions.length > 0 ? (currentQuestionIndex / questions.length) * 100 : 0;
  const hideTopNav = currentScreen === 'language' || currentScreen === 'config' || currentScreen === 'store';

  return (
    <div id="app" className="mobile-container">
      <TopNav
        streak={streak}
        xp={xp}
        progress={progress}
        isHidden={hideTopNav}
        onQuit={currentScreen === 'exercise' ? handleBackToLanguage : null}
      />

      <main className="main-content">
        <AnimatePresence mode="wait">
          {currentScreen === 'language' && (
            <LanguageSelectionScreen
              key="language"
              onSelectLanguage={handleSelectLanguage}
            />
          )}

          {currentScreen === 'config' && (
            <ConfigScreen
              key="config"
              language={language}
              difficulty={difficulty}
              setDifficulty={setDifficulty}
              questionCount={questionCount}
              setQuestionCount={setQuestionCount}
              advancedUnlocked={advancedUnlocked}
              onStart={handleStartSession}
              onBack={handleBackToLanguage}
            />
          )}

          {currentScreen === 'exercise' && (
            <ExerciseScreen
              key="exercise"
              questionData={questions[currentQuestionIndex]}
              isAnswerSubmitted={isAnswerSubmitted}
              isCorrect={isCorrect}
              onAnswerSubmit={handleAnswerSubmit}
              onNextQuestion={handleNextQuestion}
              onQuit={handleBackToLanguage}
            />
          )}

          {currentScreen === 'store' && (
            <StoreScreen
              key="store"
              xpBalance={xp}
              advancedUnlocked={advancedUnlocked}
              buyAdvanced={buyAdvanced}
            />
          )}
        </AnimatePresence>
      </main>

      {currentScreen !== 'language' && (
        <BottomNav
          currentScreen={currentScreen}
          onNavigate={handleBottomNav}
        />
      )}
    </div>
  );
};

export default App;
