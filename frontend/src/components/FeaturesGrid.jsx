import React from 'react';
import { MessageSquareText, Cpu, ShieldCheck, Zap, GitBranch, RefreshCcw, Lock, Sparkles, Sliders, Globe } from 'lucide-react';

const FEATURES = [
  {
    icon: MessageSquareText,
    title: 'Natural Language Logic Engine',
    desc: 'Describe what you need in plain English. Flashh infers conditionals, loops, transformations, and error fallbacks automatically.',
    badge: 'Core Engine',
    colSpan: 'lg:col-span-2'
  },
  {
    icon: GitBranch,
    title: 'Multi-Branch Decision Making',
    desc: 'Smart routing based on real-time payload contents, sentiment analysis, or external database queries.',
    badge: 'AI Routing',
    colSpan: 'lg:col-span-1'
  },
  {
    icon: ShieldCheck,
    title: 'Zero-Trust Enterprise Auth',
    desc: 'One-click OAuth without exposing long-lived secret API keys. Automated token rotations and SOC2 Type II compliance.',
    badge: 'Security',
    colSpan: 'lg:col-span-1'
  },
  {
    icon: RefreshCcw,
    title: 'Self-Healing Fallbacks',
    desc: 'If an integrated service experiences a 500 error or rate limit, Flashh automatically pauses, retries with exponential backoff, or routes to backup endpoints.',
    badge: 'Autonomous',
    colSpan: 'lg:col-span-2'
  },
  {
    icon: Cpu,
    title: 'Custom Python & JS Transforms',
    desc: 'For power engineers: inject custom serverless code snippets effortlessly inside any conversational step.',
    badge: 'Developer Mode',
    colSpan: 'lg:col-span-1'
  },
  {
    icon: Globe,
    title: '500+ Instant Connectors',
    desc: 'From Slack, Gmail, HubSpot, and Stripe to PostgreSQL, Supabase, Jira, and Linear — all connected out of the box.',
    badge: 'Ecosystem',
    colSpan: 'lg:col-span-2'
  }
];

export default function FeaturesGrid() {
  return (
    <section id="features" className="py-24 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-indigo-600/10 blur-[130px] rounded-full pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Built for both Non-Tech Teams & Engineers</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Powerful enough for DevOps. <br />
            <span className="gradient-text-electric">Simple enough for everyone.</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Say goodbye to endless webhook debugging and complex drag-and-drop spaghetti nodes. Let AI handle the plumbing.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {FEATURES.map((feat, idx) => {
            const IconComp = feat.icon;
            return (
              <div
                key={idx}
                className={`glass-panel-interactive p-8 rounded-3xl relative overflow-hidden group ${feat.colSpan}`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-500/20 transition-all">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/5 border border-white/10 text-slate-300">
                    {feat.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">
                  {feat.title}
                </h3>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}