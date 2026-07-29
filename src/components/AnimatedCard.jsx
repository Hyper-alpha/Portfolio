import { motion } from 'framer-motion';

function AnimatedCard({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -8, scale: 1.02, rotate: -1 }}
      className={`glass-card border border-sky-100 ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default AnimatedCard;
