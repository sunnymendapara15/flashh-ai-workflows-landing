import React from 'react';
import { MessageSquare, Cpu, CheckCircle2, ArrowRight } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    title: 'Describe Your Goal in Plain Words',
    desc: 'Type your automation idea naturally, e.g. "When a lead fills my form, lookup their LinkedIn on Clearbit and post to Discord."',
    icon: MessageSquare,
    badge: 'Step 1: Input'
  },
  {
    step: '02',
    title: 'Flashh Synthesizes Logic & Integrations',
    desc: 'Our engine identifies triggers, auth requirements, data transforms, and filters without requiring you to write API endpoints.',
    icon: Cpu,
    badge: 'Step 2: Synthesis'
  },
  {
    step: '03',
    title: 'One-Click Deploy & Production Monitoring',
    desc: 'Approve the generated flow, test with simulated sample payloads, and toggle live with built-in audit logs & retry policies.',
    icon: CheckCircle2,
    badge: 'Step 3: Launch'
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-[#0a0c14] border-y border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-400 font-semibold mb-2 block">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            From conversational prompt to live automation in 3 steps
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            No steep learning curve. No reading through 200 pages of API docs.
          </p>
        </div>

        {/* 3 Step Flow Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {STEPS.map((item, index) => {
            const IconComp = item.icon;
            return (
              <div key={index} className="glass-panel p-8 rounded-3xl border border-white/10 relative group hover:border-indigo-500/30 transition-all">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-4xl font-black font-mono text-white/10 group-hover:text-indigo-400/30 transition-colors">
                    {item.step}
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <IconComp className="w-6 h-6" />
                  </div>
                </div>

                <div className="text-xs font-semibold text-indigo-400 mb-2 uppercase tracking-wide">
                  {item.badge}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}