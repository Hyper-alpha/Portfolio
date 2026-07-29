import SectionTitle from '../components/SectionTitle';
import AnimatedCard from '../components/AnimatedCard';

function GitHubStats() {
  return (
    <section id="stats" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="GitHub Statistics" title="A visual snapshot of activity and technical focus" description="Placeholders are included so you can replace them with live data once your GitHub profile is ready." />

        <div className="grid gap-6 lg:grid-cols-2">
          <AnimatedCard className="p-8">
            <h3 className="text-xl font-semibold text-slate-900">GitHub Contributions</h3>
            <div className="mt-6 flex h-44 items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 text-slate-600">Placeholder chart</div>
          </AnimatedCard>
          <AnimatedCard className="p-8" delay={0.08}>
            <h3 className="text-xl font-semibold text-slate-900">Most Used Languages</h3>
            <div className="mt-6 flex h-44 items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 text-slate-600">Placeholder language graph</div>
          </AnimatedCard>
          <AnimatedCard className="p-8" delay={0.12}>
            <h3 className="text-xl font-semibold text-slate-900">GitHub Stats</h3>
            <div className="mt-6 flex h-44 items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 text-slate-600">Placeholder stats card</div>
          </AnimatedCard>
          <AnimatedCard className="p-8" delay={0.16}>
            <h3 className="text-xl font-semibold text-slate-900">Recent Activity</h3>
            <div className="mt-6 flex h-44 items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 text-slate-600">Placeholder activity feed</div>
          </AnimatedCard>
        </div>
      </div>
    </section>
  );
}

export default GitHubStats;
