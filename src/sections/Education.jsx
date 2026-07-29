import SectionTitle from '../components/SectionTitle';
import AnimatedCard from '../components/AnimatedCard';
import { education } from '../data/portfolioData';

function Education() {
  return (
    <section id="education" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="Education" title="Building a strong academic foundation for emerging technology" description="Academic growth, technical depth, and a constant drive to learn shape the way I approach projects today." />

        <div className="grid gap-6 md:grid-cols-3">
          {education.map((item, idx) => (
            <AnimatedCard key={item.title} className="p-6" delay={idx * 0.08}>
              <p className="text-sm uppercase tracking-[0.3em] text-sky-700">{item.title}</p>
              <h3 className="mt-3 text-xl font-semibold text-slate-900">{item.subtitle}</h3>
              <p className="mt-4 text-slate-600">{item.detail}</p>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
