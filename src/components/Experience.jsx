import React from 'react';
import { motion } from 'framer-motion';

const cardVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
  hover: { scale: 1.05, transition: { duration: 0.3 } },
};

const Experience = () => {
  return (
    <motion.section
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <h2>Professional Experience</h2>
      <div className="experience-grid">
        <motion.div className="card experience-item" variants={cardVariants} whileHover="hover">
          <h3>Web-Backend Developer Intern</h3>
          <p>Jarurat Care Foundation (NGO) | Jul 2025 – present</p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Built RESTful Spring Boot endpoints integrating WhatsApp Cloud API to deliver hospital search, insurance eligibility checks, and diet plan guidance</li>
            <li>Optimized Firestore access patterns and indexing to improve read/query response consistency</li>
            <li>Implemented input validation and error handling to stabilize APIs</li>
            <li>Adopted Git feature-branch and PR workflow with CI/CD basics for safe deployment practices</li>
          </ul>
        </motion.div>
        <motion.div className="card experience-item" variants={cardVariants} whileHover="hover">
          <h3>Backend Developer Intern</h3>
          <p>PearlThoughts | Jul 2025 – Aug 2025</p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Developed REST APIs in TypeScript/Next.js with normalized PostgreSQL schemas using TypeORM</li>
            <li>Built elastic slot scheduling system to reduce appointment collisions and increase booking reliability</li>
            <li>Contributed to authentication systems and version-control best practices via GitHub PRs</li>
            <li>Collaborated through code reviews and branch-based workflows to maintain code quality</li>
          </ul>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Experience;