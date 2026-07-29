import { motion } from 'framer-motion';

function SectionTitle({ eyebrow, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="mb-10"
    >
      <p className="text-sm uppercase tracking-[0.35em] text-sky-700">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">{title}</h2>
      <p className="mt-4 max-w-2xl text-lg text-slate-600">{description}</p>
    </motion.div>
  );
}

export default SectionTitle;
