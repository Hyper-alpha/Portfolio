import SectionTitle from '../components/SectionTitle';
import AnimatedCard from '../components/AnimatedCard';
import { certifications } from '../data/portfolioData';

function Certifications() {
  return (
    <section id="certifications" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="Certifications" title="Professional credentials and learning milestones" description="A curated set of certifications and learning achievements that will be updated as new milestones are earned." />

        <div className="grid gap-6 md:grid-cols-3">
          {certifications.map((item, idx) => (
            <AnimatedCard key={item.title} className="p-6" delay={idx * 0.08}>
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-sky-600 to-cyan-500" />
              <h3 className="mt-6 text-xl font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-3 text-slate-600">{item.body}</p>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
