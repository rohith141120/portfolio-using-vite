import React from 'react';
import { motion } from 'framer-motion';
import craveCartImage from '../assets/crave cart.jpg';
import cineImage from '../assets/cine.jpg';

const cardVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
  hover: { scale: 1.05, transition: { duration: 0.3 } },
};

const Projects = () => {
  return (
    <motion.section
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <h2>Projects</h2>
      <div className="project-grid">
        <motion.div className="card project-item" variants={cardVariants} whileHover="hover">
          <img src={craveCartImage} alt="Crave Cart" />
          <h3>Crave Cart</h3>
          <p>PHP, MySQL, JavaScript, Bootstrap</p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>This is a PHP-based food ordering website, that allows customers to browse menus and place orders online.</li>
            <li>The application uses a MySQL database to store data and HTML, CSS, Bootstrap, and JavaScript for the frontend.</li>
            <li>It features a user-friendly interface for customers and a separate dashboard for administrators to view and manage incoming orders.</li>
          </ul>
          <a href="http://cravecartplatform.rf.gd/" target="_blank" rel="noopener noreferrer">View Deployment</a>
        </motion.div>
        <motion.div className="card project-item" variants={cardVariants} whileHover="hover">
          <img src={cineImage} alt="CineCritique" />
          <h3>Cine Critique Platform</h3>
          <p>React, Firebase, Firestore, CSS</p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Developed responsive web application using React and React Router for SPA experience</li>
            <li>Implemented Firebase backend with Authentication and Firestore for real-time data storage</li>
            <li>Integrated third-party movie API for up-to-date film information and details</li>
            <li>Built personalized watchlists, custom lists, and community-driven review system</li>
            <li>Styled with Tailwind CSS and React-Bootstrap for modern, intuitive interface</li>
          </ul>
          <a href="https://cinecritique-tau.vercel.app/" target="_blank" rel="noopener noreferrer">View Deployment</a>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Projects;