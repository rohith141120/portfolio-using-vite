import React from 'react';
import { motion } from 'framer-motion';
import { FaJava, FaPython, FaDatabase, FaNodeJs, FaReact, FaHtml5, FaCss3Alt, FaBootstrap } from 'react-icons/fa';

const sectionVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
};

const skillData = [
  { category: 'Programming Languages', skills: ['Java', 'Python', 'SQL'], icons: [FaJava, FaPython, FaDatabase] },
  { category: 'Backend Technologies', skills: ['Spring Boot', 'Node.js', 'REST API Development'], icons: [FaJava, FaNodeJs, FaDatabase] },
  { category: 'Frontend Technologies', skills: ['React.js', 'HTML5', 'CSS3', 'Bootstrap'], icons: [FaReact, FaHtml5, FaCss3Alt, FaBootstrap] },
  { category: 'Databases', skills: ['MySQL', 'PostgreSQL', 'Firebase Firestore'], icons: [FaDatabase, FaDatabase, FaDatabase] },
];

const Skills = () => {
  return (
    <motion.section
      className="skills-section"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <h2>Technical Skills</h2>
      <div className="skills-grid">
        {skillData.map((group, index) => (
          <motion.div key={index} className="skills-card" variants={sectionVariants} whileHover="hover">
            <h3>{group.category}</h3>
            <ul className="skills-list">
              {group.skills.map((skill, i) => {
                const Icon = group.icons[i];
                return (
                  <li key={i} className="skill-item">
                    <Icon className="skill-icon" />
                    {skill}
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Skills;