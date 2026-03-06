import React from 'react';
import { motion } from 'framer-motion';

const BottomNav = ({ currentScreen, onNavigate }) => {
    return (
        <nav className="bottom-nav">
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`nav-btn ${currentScreen !== 'store' ? 'active' : ''}`}
                onClick={() => onNavigate('home')}
            >
                <i className="fa-solid fa-house"></i>
                <span>Gym</span>
            </motion.button>
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`nav-btn ${currentScreen === 'store' ? 'active' : ''}`}
                onClick={() => onNavigate('store')}
            >
                <i className="fa-solid fa-shop"></i>
                <span>Store</span>
            </motion.button>
        </nav>
    );
};

export default BottomNav;
