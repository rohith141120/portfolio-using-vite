import React from 'react';
import { motion } from 'framer-motion';

const cardVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
  hover: { scale: 1.05, transition: { duration: 0.3 } },
};

const Certifications = () => {
  return (
    <motion.section
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <h2>Certifications</h2>
      <ul className="list-disc pl-6 space-y-2">
        <motion.li className="card" variants={cardVariants} whileHover="hover">
          AWS Academy Graduate — AWS Cloud Foundations & Architecting (EC2, S3, IAM, RDS) | 2024
        </motion.li>
        <motion.li className="card" variants={cardVariants} whileHover="hover">
          KodNest — Full-Stack Java Developer Certification | 2024
        </motion.li>
      </ul>
    </motion.section>
  );
};

export default Certifications;