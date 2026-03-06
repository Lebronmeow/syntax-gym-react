import React from 'react';
import { motion } from 'framer-motion';

const ConfigScreen = ({
    language,
    difficulty,
    setDifficulty,
    questionCount,
    setQuestionCount,
    onStart,
    onBack,
    advancedUnlocked
}) => {

    const langNames = {
        'javascript': 'JavaScript',
        'python': 'Python',
        'c': 'C',
        'java': 'Java',
        'cpp': 'C++',
        'ruby': 'Ruby',
        'go': 'Go'
    };

    return (
        <motion.section
            className="screen active"
            id="configScreen"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
        >
            <div className="hero-container">
                <h2 className="logo-text">Setup <span className="highlight">{langNames[language]}</span></h2>
                <p className="subtitle">Customize your training routine.</p>
            </div>

            <div className="config-container">
                <div className="config-group">
                    <h3>Select Difficulty</h3>
                    <div className="config-options">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`config-btn ${difficulty === 'beginner' ? 'active' : ''}`}
                            onClick={() => setDifficulty('beginner')}
                        >Beginner</motion.button>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`config-btn ${difficulty === 'intermediate' ? 'active' : ''}`}
                            onClick={() => setDifficulty('intermediate')}
                        >Intermediate</motion.button>

                        <motion.button
                            whileHover={advancedUnlocked ? { scale: 1.05 } : {}}
                            whileTap={advancedUnlocked ? { scale: 0.95 } : {}}
                            className={`config-btn ${difficulty === 'advanced' ? 'active' : ''} ${!advancedUnlocked ? 'locked' : ''}`}
                            onClick={() => advancedUnlocked && setDifficulty('advanced')}
                            disabled={!advancedUnlocked}
                        >
                            Advanced {!advancedUnlocked && <i className="fa-solid fa-lock" style={{ fontSize: '0.8em', marginLeft: '4px' }}></i>}
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`config-btn ${difficulty === 'mixed' ? 'active' : ''}`}
                            onClick={() => setDifficulty('mixed')}
                        >Mixed</motion.button>
                    </div>
                </div>

                <div className="config-group">
                    <h3>Number of Questions</h3>
                    <div className="config-options">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`config-btn ${questionCount === 5 ? 'active' : ''}`}
                            onClick={() => setQuestionCount(5)}
                        >5</motion.button>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`config-btn ${questionCount === 10 ? 'active' : ''}`}
                            onClick={() => setQuestionCount(10)}
                        >10</motion.button>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`config-btn ${questionCount === 20 ? 'active' : ''}`}
                            onClick={() => setQuestionCount(20)}
                        >20</motion.button>
                    </div>
                </div>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="primary-btn start-btn"
                    onClick={onStart}
                >
                    Start Training <i className="fa-solid fa-dumbbell"></i>
                </motion.button>
                <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onBack}
                        style={{ background: 'none', border: 'none', color: '#a1a1aa', fontSize: '0.9rem', cursor: 'pointer', textDecoration: 'underline' }}
                    >
                        <i className="fa-solid fa-arrow-left" style={{ marginRight: '6px' }}></i> Change Language
                    </motion.button>
                </div>
            </div>
        </motion.section>
    );
};

export default ConfigScreen;
