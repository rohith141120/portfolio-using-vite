import React from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import Objective from './components/Objective';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';

const sectionVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, staggerChildren: 0.2 } },
};

function App() {
  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Header />
      <motion.main
        className="max-w-4xl mx-auto p-6 space-y-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <Objective />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
      </motion.main>
      <motion.footer
        className="bg-gray-800 text-white text-center py-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
      >
        <p>&copy; 2025 Rohith Burli. All rights reserved.</p>
      </motion.footer>
    </div>
  );
}

export default App;