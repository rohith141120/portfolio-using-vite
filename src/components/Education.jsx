import React from 'react';
import { motion } from 'framer-motion';

const cardVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
  hover: { scale: 1.05, transition: { duration: 0.3 } },
};

const Education = () => {
  return (
    <motion.section
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <h2>Education</h2>
      <motion.div className="card" variants={cardVariants} whileHover="hover">
        <div className="education-item">
          <h3>Master of Computer Applications (MCA)</h3>
          <p>Aditya College of Engineering and Technology | 2023 – 2025</p>
        </div>
        <div className="education-item">
          <h3>Bachelor of Science (MPCs)</h3>
          <p>Andhra Loyola College | 2019 – 2022</p>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Education;