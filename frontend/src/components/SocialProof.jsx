import React from 'react';
import { ShieldCheck, TrendingUp, Zap, Users, CheckCircle } from 'lucide-react';

const LOGOS = [
  { name: 'Stripe', style: 'tracking-tight font-black text-xl' },
  { name: 'Linear', style: 'tracking-widest font-semibold uppercase text-lg' },
  { name: 'Notion', style: 'font-serif font-bold text-xl' },
  { name: 'GitHub', style: 'font-mono font-bold text-lg' },
  { name: 'Slack', style: 'tracking-tight font-bold text-xl' },
  { name: 'Vercel', style: 'tracking-wider font-light uppercase text-lg' }
];

const METRICS = [
  { value: '14M+', label: 'Automated tasks executed', change: '+240% YoY' },
  { value: '30s', label: 'Average workflow build time', change: 'from 4 hours' },
  { value: '99.98%', label: 'Pipeline reliability SLA', change: 'Zero dropped events' },
  { value: '500+', label: 'Native app integrations', change: 'OAuth ready' }
];

export default function SocialProof() {
  return (
    <section className="py-16 border-y border-white/5 bg-[#0a0c13]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Brand Logos */}
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-500 mb-8">
          Trusted by high-growth startups & modern engineering teams worldwide
        </p>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 items-center justify-center opacity-60 hover:opacity-90 transition-opacity mb-16">
          {LOGOS.map((logo, index) => (
            <div key={index} className="flex items-center justify-center text-slate-400 hover:text-white transition-colors">
              <span className={logo.style}>{logo.name}</span>
            </div>
          ))}
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {METRICS.map((metric, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-xl group-hover:bg-indigo-500/10 transition-colors"></div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-1">
                {metric.value}
              </div>
              <div className="text-sm font-medium text-slate-300 mb-2">
                {metric.label}
              </div>
              <div className="text-xs text-indigo-400 font-semibold flex items-center gap-1">
                <span>{metric.change}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}