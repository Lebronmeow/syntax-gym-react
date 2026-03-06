import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const TopNav = ({ streak, xp, progress, isHidden, onQuit }) => {
    const [xpChanged, setXpChanged] = useState(false);
    const [streakChanged, setStreakChanged] = useState(false);

    useEffect(() => {
        if (xp > 0) {
            setXpChanged(true);
            const timer = setTimeout(() => setXpChanged(false), 500);
            return () => clearTimeout(timer);
        }
    }, [xp]);

    useEffect(() => {
        if (streak > 0) {
            setStreakChanged(true);
            const timer = setTimeout(() => setStreakChanged(false), 500);
            return () => clearTimeout(timer);
        }
    }, [streak]);

    return (
        <header className={`top-nav ${isHidden ? 'hidden' : ''}`} id="topNav">
            <div className="nav-left" style={{ display: 'flex', alignItems: 'center' }}>
                {onQuit && (
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={onQuit}
                        style={{ background: 'none', border: 'none', color: '#c4c4cc', fontSize: '1.2rem', cursor: 'pointer', marginRight: '15px', padding: '0' }}
                    >
                        <i className="fa-solid fa-xmark"></i>
                    </motion.button>
                )}
                <motion.div
                    className="streak"
                    animate={streakChanged ? { scale: [1, 1.3, 1] } : {}}
                    transition={{ duration: 0.3 }}
                >
                    <i className="fa-solid fa-fire"></i> <span>{streak}</span>
                </motion.div>
            </div>
            <div className="nav-center">
                <div className="progress-container">
                    <motion.div
                        className="progress-bar"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                    />
                </div>
            </div>
            <div className="nav-right">
                <motion.div
                    className="xp"
                    animate={xpChanged ? { scale: [1, 1.3, 1] } : {}}
                    transition={{ duration: 0.3 }}
                >
                    <i className="fa-solid fa-star"></i> <span>{xp}</span> XP
                </motion.div>
            </div>
        </header>
    );
};

export default TopNav;
