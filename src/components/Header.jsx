import React from 'react';
import { motion } from 'framer-motion';
import rohith from '../assets/rohith.jpg';


const Header = () => {
  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <img src={rohith} alt="Rohith" className="profile" />
        <div>
          <h1>Rohith Burli</h1>
          <p>rohithburli192631@gmail.com | +91 80190 65612 | Andhra Pradesh, India</p>
          <div className="links mt-2 space-x-4">
            <a href="https://linkedin.com/in/rohith-burli-473545229" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://github.com/rohith141120" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;