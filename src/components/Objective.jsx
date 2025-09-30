import React from 'react';
import { motion } from 'framer-motion';

const sectionVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
};

const Objective = () => {
  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <h2>Objective</h2>
      <p>
        MCA graduate and backend-focused developer skilled in Java, Spring Boot, and database-driven applications. Known for
        quickly upskilling through online resources and implementing them in real-world projects. Delivered scalable services
        during remote internships, including appointment systems and patient-support chatbots. Experienced with Git workflows,
        CI/CD basics, and API integration, with strong ability to adapt and contribute to production-ready solutions.
      </p>
    </motion.section>
  );
};

export default Objective;