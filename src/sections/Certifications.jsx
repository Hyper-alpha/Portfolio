import { useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import AnimatedCard from '../components/AnimatedCard';
import { certifications } from '../data/portfolioData';

function Certifications() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <>
      <section id="certifications" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle eyebrow="Certifications" title="Professional credentials and learning milestones" description="A curated set of certifications and learning achievements that reflect continuous growth in AI, data, and technology." />

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {certifications.map((item, idx) => (
              <AnimatedCard key={item.title} className="flex h-full flex-col overflow-hidden p-0" delay={idx * 0.08}>
                <button type="button" onClick={() => setSelectedCertificate(item)} className="block text-left">
                  <img src={item.image} alt={item.title} className="h-52 w-full object-cover border-b border-slate-200 transition duration-200 hover:scale-[1.02]" loading="lazy" />
                </button>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-sky-700">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-3 flex-1 text-slate-600">{item.body}</p>
                  <div className="mt-5 flex gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedCertificate(item)}
                      className="inline-flex flex-1 items-center justify-center rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-700 transition hover:bg-sky-100"
                    >
                      View
                    </button>
                    <a
                      href={item.download}
                      download
                      className="inline-flex flex-1 items-center justify-center rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                    >
                      Download
                    </a>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {selectedCertificate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4" onClick={() => setSelectedCertificate(null)}>
          <div className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setSelectedCertificate(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-white/90 px-3 py-1 text-sm font-medium text-slate-700 shadow"
            >
              Close
            </button>
            <img src={selectedCertificate.image} alt={selectedCertificate.title} className="max-h-[85vh] w-full object-contain" />
          </div>
        </div>
      )}
    </>
  );
}

export default Certifications;
