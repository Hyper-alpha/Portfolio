import SectionTitle from '../components/SectionTitle';
import AnimatedCard from '../components/AnimatedCard';
import { techStack } from '../data/portfolioData';

function TechStack() {
  return (
    <section id="techstack" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="Tech Stack" title="A polished stack for modern product development" description="A flexible and scalable toolkit suited to AI products, web applications, and developer experiences." />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {techStack.map((item, idx) => (
            <AnimatedCard key={item} className="p-5 text-center" delay={idx * 0.04}>
              <div className="text-lg font-semibold text-slate-900">{item}</div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechStack;
