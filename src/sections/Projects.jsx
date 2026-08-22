import SectionTitle from '../components/SectionTitle';
import AnimatedCard from '../components/AnimatedCard';
import { projects } from '../data/portfolioData';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

function Projects() {
  return (
    <section id="projects" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="Projects" title="Selected work that blends product thinking with technical depth" description="Each project reflects a focused challenge, thoughtful execution, and a strong eye for modern user experience." />

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, idx) => (
            <AnimatedCard key={project.title} className="overflow-hidden border-sky-100" delay={idx * 0.08}>
              <img src={project.image} alt={project.title} className="h-56 w-full object-cover" loading="lazy" />
              <div className="p-6">
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={tech} className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-sm text-sky-700">{tech}</span>
                  ))}
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-slate-900">{project.title}</h3>
                <p className="mt-3 text-slate-600">{project.description}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-gradient-to-r from-sky-600 to-cyan-500" />{feature}</li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-100">
                    <FaGithub /> GitHub
                  </a>
                  {project.demo && project.demo !== '#' && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-600 to-cyan-500 px-4 py-2 text-sm font-medium text-white transition hover:opacity-90">
                      <FaExternalLinkAlt /> Streamlit App
                    </a>
                  )}
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
