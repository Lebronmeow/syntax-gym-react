import React from 'react';
import { motion } from 'framer-motion';

const StoreScreen = ({ xpBalance, advancedUnlocked, buyAdvanced }) => {
    return (
        <motion.section
            className="screen active"
            id="storeScreen"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.3 }}
        >
            <div className="hero-container">
                <h2 className="logo-text">XP <span className="highlight">Store</span></h2>
                <p className="subtitle">Spend your hard-earned XP to unlock perks.</p>
                <div className="store-xp-display">Balance: <span>{xpBalance}</span> XP <i className="fa-solid fa-star" style={{ color: 'var(--xp-star)' }}></i></div>
            </div>

            <div className="store-items">
                <motion.div
                    whileHover={{ y: -5 }}
                    className={`store-item ${advancedUnlocked ? 'purchased' : ''}`}
                >
                    <div className="item-icon"><i className="fa-solid fa-brain"></i></div>
                    <div className="item-details">
                        <h3>Advanced Difficulty</h3>
                        <p>Unlock brain-melting advanced-level questions for all languages.</p>
                    </div>
                    <motion.button
                        whileHover={!advancedUnlocked ? { scale: 1.05 } : {}}
                        whileTap={!advancedUnlocked ? { scale: 0.95 } : {}}
                        className="store-buy-btn"
                        onClick={() => buyAdvanced(500)}
                        disabled={advancedUnlocked}
                    >
                        {advancedUnlocked ? 'Purchased' : '500 XP'}
                    </motion.button>
                </motion.div>
            </div>
        </motion.section>
    );
};

export default StoreScreen;
