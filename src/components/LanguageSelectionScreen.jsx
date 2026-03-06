import React from 'react';
import { motion } from 'framer-motion';

const LanguageSelectionScreen = ({ onSelectLanguage }) => {
    return (
        <motion.section
            className="screen active"
            id="languageSelectionScreen"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ duration: 0.3 }}
        >
            <div className="hero-container">
                <h1 className="logo-text">Syntax <span className="highlight">Gym</span></h1>
                <p className="subtitle">Build muscle memory for code syntax.</p>
            </div>

            <div className="language-cards">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="lang-card"
                    onClick={() => onSelectLanguage('javascript')}
                >
                    <i className="fa-brands fa-js"></i>
                    <span>JavaScript</span>
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="lang-card"
                    onClick={() => onSelectLanguage('python')}
                >
                    <i className="fa-brands fa-python"></i>
                    <span>Python</span>
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="lang-card"
                    onClick={() => onSelectLanguage('c')}
                >
                    <i className="fa-solid fa-c"></i>
                    <span>C</span>
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="lang-card"
                    onClick={() => onSelectLanguage('java')}
                >
                    <i className="fa-brands fa-java"></i>
                    <span>Java</span>
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="lang-card"
                    onClick={() => onSelectLanguage('cpp')}
                >
                    <i className="fa-solid fa-code"></i>
                    <span>C++</span>
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="lang-card"
                    onClick={() => onSelectLanguage('ruby')}
                >
                    <i className="fa-regular fa-gem"></i>
                    <span>Ruby</span>
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="lang-card"
                    onClick={() => onSelectLanguage('go')}
                >
                    <i className="fa-brands fa-golang"></i>
                    <span>Go</span>
                </motion.button>
            </div>
        </motion.section>
    );
};

export default LanguageSelectionScreen;
