import { motion } from 'framer-motion';
import { FaDownload, FaProjectDiagram, FaEnvelope } from 'react-icons/fa';

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-sky-100 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-100 blur-3xl" />
        <motion.div
          className="absolute inset-0"
          animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
          transition={{ duration: 10, repeat: Infinity, repeatType: 'mirror' }}
          style={{ backgroundImage: 'radial-gradient(circle, rgba(14,165,233,0.08) 1px, transparent 1px)', backgroundSize: '26px 26px' }}
        />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-sky-700">AI Engineer • Full Stack Developer • AIML Student</p>
          <h1 className="text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl lg:text-7xl">
            Hi, I&apos;m <span className="gradient-text">Nitesh Gupta</span>
          </h1>
          <div className="mt-6 text-2xl text-slate-700 sm:text-3xl">
            <span className="text-slate-900">Building </span>
            <span className="gradient-text">AI-powered applications</span>
            <span className="text-slate-900"> and modern web solutions.</span>
          </div>
          <p className="mt-6 max-w-2xl text-lg text-slate-600">
            I am a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning. I enjoy building AI applications, full-stack platforms, automation tools, and solving real-world problems with technology.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <motion.a whileHover={{ y: -4, scale: 1.03 }} whileTap={{ scale: 0.97 }} href="/resume.pdf" download className="flex items-center gap-3 rounded-full border border-sky-200 bg-sky-50 px-6 py-3 text-sm font-medium text-sky-700 transition hover:bg-sky-100">
              <FaDownload /> Download Resume
            </motion.a>
            <motion.a whileHover={{ y: -4, scale: 1.03 }} whileTap={{ scale: 0.97 }} href="#projects" className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-6 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100">
              <FaProjectDiagram /> View Projects
            </motion.a>
            <motion.a whileHover={{ y: -4, scale: 1.03 }} whileTap={{ scale: 0.97 }} href="#contact" className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
              <FaEnvelope /> Contact Me
            </motion.a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-sky-200/70 to-cyan-200/70 blur-3xl" />
          <div className="glass-card relative overflow-hidden border border-sky-300 bg-sky-50/80 p-3 shadow-[0_0_0_1px_rgba(59,130,246,0.15)]">
            <div className="aspect-[4/5] overflow-hidden rounded-[1.5rem] border-4 border-sky-600 bg-gradient-to-br from-slate-100 via-slate-200 to-slate-300">
              <img src="/images/image.png" alt="Nitesh Gupta" className="h-full w-full object-cover" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
