import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';

const ExerciseScreen = ({
    questionData,
    onAnswerSubmit,
    onNextQuestion,
    isAnswerSubmitted,
    isCorrect,
    isHidden
}) => {
    const [inputValue, setInputValue] = useState('');
    const inputRef = useRef(null);

    // Auto focus input on mount if typing mode
    useEffect(() => {
        if (!isHidden && questionData?.type === 'typing' && inputRef.current && !isAnswerSubmitted) {
            inputRef.current.focus();
        }
    }, [questionData, isHidden, isAnswerSubmitted]);

    // Reset input value when a new question loads
    useEffect(() => {
        setInputValue('');
    }, [questionData]);

    // Handle form submit for typing
    const handleTypingSubmit = (e) => {
        e.preventDefault();
        if (inputValue.trim() !== '' && !isAnswerSubmitted) {
            onAnswerSubmit(inputValue.trim());
        }
    };

    if (!questionData) return null;

    // Split code snippet for Rendering
    const codeParts = questionData.code.split('_____');

    // UI Helpers
    const mascotEmoji = !isAnswerSubmitted ? '🤔' : (isCorrect ? '🤩' : '😵‍💫');

    // Mascot variants
    const mascotVariants = {
        idle: { y: [0, -10, 0], transition: { repeat: Infinity, duration: 2 } },
        cheer: { y: [0, -20, 0], scale: [1, 1.2, 1], transition: { duration: 0.5 } },
        sad: { x: [-10, 10, -10, 10, 0], transition: { duration: 0.5 } }
    };

    let currentMascotAnim = "idle";
    if (isAnswerSubmitted) {
        currentMascotAnim = isCorrect ? "cheer" : "sad";
    }

    const feedbackTypeClass = isCorrect ? 'success' : 'error';

    return (
        <motion.section
            className="screen active"
            id="exerciseScreen"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
        >
            <div className="exercise-container">
                {/* Code Snippet Area */}
                <div className={`code-editor ${isAnswerSubmitted && isCorrect ? 'success-anim' : ''} ${isAnswerSubmitted && !isCorrect ? 'shake' : ''}`}>
                    <pre><code className="code-display">
                        {codeParts.map((part, index) => (
                            <React.Fragment key={index}>
                                {part}
                                {index < codeParts.length - 1 && (
                                    <motion.span
                                        animate={!isAnswerSubmitted ? { opacity: [1, 0.5, 1] } : {}}
                                        transition={{ repeat: Infinity, duration: 1.5 }}
                                        className={`code-blank ${isAnswerSubmitted ? (isCorrect ? 'correct' : 'incorrect') : ''}`}
                                    >
                                        {isAnswerSubmitted ? questionData.answer : '____'}
                                    </motion.span>
                                )}
                            </React.Fragment>
                        ))}
                    </code></pre>
                </div>

                {/* Feedback Area */}
                <AnimatePresence>
                    {isAnswerSubmitted && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`feedback-area ${feedbackTypeClass}`}
                        >
                            <div className="mascot-container" style={{ position: 'relative' }}>
                                <motion.span
                                    variants={mascotVariants}
                                    animate={currentMascotAnim}
                                    className="mascot-emoji"
                                    style={{ display: 'inline-block' }}
                                >
                                    {mascotEmoji}
                                </motion.span>

                                {/* Floating XP Text */}
                                <AnimatePresence>
                                    {isCorrect && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 0 }}
                                            animate={{ opacity: 1, y: -40 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 1 }}
                                            style={{
                                                position: 'absolute',
                                                top: '-20px',
                                                left: '50%',
                                                transform: 'translateX(-50%)',
                                                color: '#facc15',
                                                fontWeight: 'bold',
                                                fontSize: '1.2rem',
                                                textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                                                whiteSpace: 'nowrap'
                                            }}
                                        >
                                            + XP!
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                            </div>
                            <div className="feedback-content">
                                <div className="feedback-message">
                                    {isCorrect ? (
                                        <><i className="fa-solid fa-circle-check"></i> Great job!</>
                                    ) : (
                                        <><i className="fa-solid fa-circle-xmark"></i> Not quite.</>
                                    )}
                                </div>
                                <div className="feedback-explanation">
                                    {!isCorrect && (
                                        <><strong>Correct Answer:</strong> <code>{questionData.answer}</code><br /></>
                                    )}
                                    {questionData.explanation}
                                </div>
                            </div>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="primary-btn next-btn"
                                onClick={onNextQuestion}
                            >
                                Next <i className="fa-solid fa-arrow-right"></i>
                            </motion.button>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Controls Area */}
                {!isAnswerSubmitted && (
                    <div className="controls-area">
                        <h3 className="instruction-text">{questionData.text}</h3>

                        {questionData.type === 'choice' && (
                            <div className="choices-container">
                                {questionData.options.map((opt, i) => (
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        key={i}
                                        className="choice-btn"
                                        onClick={() => onAnswerSubmit(opt)}
                                    >
                                        {opt}
                                    </motion.button>
                                ))}
                            </div>
                        )}

                        {questionData.type === 'typing' && (
                            <form className="typing-container" onSubmit={handleTypingSubmit}>
                                <input
                                    type="text"
                                    className="typing-input"
                                    placeholder="Type missing code..."
                                    autoComplete="off"
                                    spellCheck="false"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    ref={inputRef}
                                />
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    type="submit"
                                    className="primary-btn"
                                >
                                    Submit
                                </motion.button>
                            </form>
                        )}
                    </div>
                )}
            </div>
        </motion.section>
    );
};

export default ExerciseScreen;
