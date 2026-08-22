import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { FaArrowUp, FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import LogoSVG from './components/LogoSVG';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Achievements from './sections/Achievements';
import Certifications from './sections/Certifications';
import Education from './sections/Education';
import TechStack from './sections/TechStack';
import Contact from './sections/Contact';

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'techstack', label: 'Tech Stack' },
  { id: 'contact', label: 'Contact' },
];

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 500);
      const sectionsInView = sections.map((section) => {
        const element = document.getElementById(section.id);
        if (!element) return { id: section.id, offset: -1 };
        const rect = element.getBoundingClientRect();
        return { id: section.id, offset: rect.top };
      });

      const current = sectionsInView
        .filter((item) => item.offset <= 180)
        .sort((a, b) => b.offset - a.offset)[0];
      if (current) setActiveSection(current.id);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <motion.div className="fixed top-0 left-0 h-1 w-full origin-left bg-gradient-to-r from-sky-600 via-blue-600 to-cyan-500 z-50" style={{ scaleX }} />

      <header className="sticky top-0 z-40 border-b border-sky-600/30 bg-gradient-to-r from-sky-700 via-blue-700 to-cyan-600 text-white shadow-lg shadow-sky-900/20 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
          <motion.button onClick={() => scrollToSection('home')} whileHover={{ scale: 1.08 }} className="transition">
            <LogoSVG />
          </motion.button>
          <div className="hidden gap-6 md:flex">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`text-sm font-medium transition ${activeSection === section.id ? 'text-cyan-100' : 'text-sky-100 hover:text-white'}`}
              >
                {section.label}
              </button>
            ))}
          </div>
        </nav>
      </header>

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Certifications />
        <Education />
        <TechStack />
        <Contact />
      </main>

      <footer className="border-t border-slate-200 bg-slate-50 px-4 py-12 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-lg font-semibold text-slate-900">Nitesh Gupta</p>
            <p className="mt-2 text-sm text-slate-600">AI Engineer | Full Stack Developer | AIML Student</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-slate-600">
            <a href="#about" className="transition hover:text-sky-700">About</a>
            <a href="#projects" className="transition hover:text-sky-700">Projects</a>
            <a href="#contact" className="transition hover:text-sky-700">Contact</a>
          </div>
          <div className="flex gap-4 text-xl text-slate-600">
            <a href="https://github.com/Hyper-alpha" target="_blank" rel="noopener noreferrer" className="transition hover:text-sky-700" aria-label="GitHub"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/nitesh-gupta-cje/" target="_blank" rel="noopener noreferrer" className="transition hover:text-sky-700" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="mailto:niteshguptacje@gmail.com" className="transition hover:text-sky-700" aria-label="Email"><FaEnvelope /></a>
          </div>
        </div>
      </footer>

      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 rounded-full bg-gradient-to-r from-sky-600 to-cyan-500 p-4 text-white shadow-lg"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: showScrollTop ? 1 : 0, scale: showScrollTop ? 1 : 0.8 }}
        transition={{ duration: 0.3 }}
        aria-label="Back to top"
      >
        <FaArrowUp />
      </motion.button>
    </div>
  );
}

export default App;
