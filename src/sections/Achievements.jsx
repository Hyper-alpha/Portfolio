import SectionTitle from '../components/SectionTitle';
import AnimatedCard from '../components/AnimatedCard';
import { achievements } from '../data/portfolioData';

function Achievements() {
  return (
    <section id="achievements" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="Achievements" title="Recognition across innovation and technical challenge" description="A few milestones that reflect curiosity, persistence, and a real appetite for competition." />

        <div className="relative border-l border-slate-200 pl-8">
          {achievements.map((item, idx) => (
            <AnimatedCard key={item.subtitle} className="relative mb-6 p-6" delay={idx * 0.08}>
              <div className="absolute -left-[2.1rem] top-7 h-4 w-4 rounded-full border-4 border-white bg-sky-600" />
              <p className="text-sm uppercase tracking-[0.3em] text-sky-700">{item.title}</p>
              <h3 className="mt-2 text-xl font-semibold text-slate-900">{item.subtitle}</h3>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
