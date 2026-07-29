import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import AnimatedCard from '../components/AnimatedCard';
import { skills } from '../data/portfolioData';

function Skills() {
  return (
    <section id="skills" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="Skills" title="A modern toolkit for building smart digital products" description="I blend front-end craftsmanship, backend engineering, and AI/ML capability into cohesive, production-minded solutions." />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((group, idx) => (
            <AnimatedCard key={group.category} className="p-6" delay={idx * 0.08}>
              <h3 className="text-xl font-semibold text-slate-900">{group.category}</h3>
              <div className="mt-6 space-y-4">
                {group.items.map((item) => (
                  <div key={item.name}>
                    <div className="mb-2 flex items-center justify-between text-sm text-slate-700">
                      <span>{item.name}</span>
                      <span>{item.level}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.level}%` }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.8 }}
                        className="h-2 rounded-full bg-gradient-to-r from-sky-600 to-cyan-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
