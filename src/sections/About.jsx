import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import AnimatedCard from '../components/AnimatedCard';

function About() {
  return (
    <section id="about" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="About Me" title="Crafting intelligent experiences with vision and code" description="My journey is rooted in building products that blend AI, modern web engineering, and thoughtful design." />

        <div className="grid gap-6 lg:grid-cols-2">
          <AnimatedCard className="p-8">
            <h3 className="text-2xl font-semibold text-slate-900">Introduction</h3>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              I am a Computer Science Engineering student focused on Artificial Intelligence and Machine Learning. I enjoy solving real-world problems through AI applications, automation, and full-stack development.
            </p>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              My work is driven by curiosity, experimentation, and a passion for creating practical products that feel polished and meaningful.
            </p>
          </AnimatedCard>

          <AnimatedCard className="p-8" delay={0.1}>
            <h3 className="text-2xl font-semibold text-slate-900">Career Objective</h3>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              To build impactful AI-driven applications and modern digital experiences that simplify lives and push technology forward.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm uppercase tracking-[0.25em] text-sky-700">Passion</p>
                <p className="mt-2 text-slate-700">AI, automation, smart systems, and impactful products.</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm uppercase tracking-[0.25em] text-sky-700">Interests</p>
                <p className="mt-2 text-slate-700">Hackathons, research, problem-solving, and continuous learning.</p>
              </div>
            </div>
          </AnimatedCard>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <AnimatedCard className="p-6" delay={0.15}>
            <p className="text-sm uppercase tracking-[0.25em] text-sky-700">Education Summary</p>
            <p className="mt-3 text-xl font-semibold text-slate-900">B.E. in Computer Science (AIML)</p>
            <p className="mt-2 text-slate-600">Focused on machine learning, intelligent systems, and software engineering.</p>
          </AnimatedCard>
          <AnimatedCard className="p-6" delay={0.2}>
            <p className="text-sm uppercase tracking-[0.25em] text-sky-700">Learning Focus</p>
            <p className="mt-3 text-xl font-semibold text-slate-900">Deep learning + modern apps</p>
            <p className="mt-2 text-slate-600">Exploring AI/ML integrations with practical product delivery.</p>
          </AnimatedCard>
          <AnimatedCard className="p-6" delay={0.25}>
            <p className="text-sm uppercase tracking-[0.25em] text-sky-700">Approach</p>
            <p className="mt-3 text-xl font-semibold text-slate-900">Fast, elegant, reliable</p>
            <p className="mt-2 text-slate-600">Combining performance, UI polish, and scalable architecture.</p>
          </AnimatedCard>
        </div>
      </div>
    </section>
  );
}

export default About;
