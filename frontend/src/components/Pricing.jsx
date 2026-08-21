import React, { useState } from 'react';
import { Check, ArrowRight, Sparkles } from 'lucide-react';

const TIERS = [
  {
    name: 'Starter',
    badge: 'Free Forever',
    desc: 'For individuals and creators exploring natural language workflows.',
    priceMonthly: 0,
    priceAnnual: 0,
    features: [
      'Up to 1,000 tasks / month',
      '5 Active conversational workflows',
      'All 500+ standard connectors',
      '15-minute sync interval',
      'Community Discord support'
    ],
    cta: 'Start Free',
    popular: false
  },
  {
    name: 'Pro',
    badge: 'Most Popular',
    desc: 'For fast-growing startups and operators building mission-critical pipelines.',
    priceMonthly: 29,
    priceAnnual: 24,
    features: [
      'Up to 50,000 tasks / month',
      'Unlimited active workflows',
      'Instant real-time webhook triggers',
      'Self-healing error recovery & fallbacks',
      'Custom Python & JS code blocks',
      'Priority email & Slack support'
    ],
    cta: 'Start 14-Day Free Trial',
    popular: true
  },
  {
    name: 'Enterprise',
    badge: 'Scale & Security',
    desc: 'For organizations demanding custom SLA, on-premise connectors, and SOC2 compliance.',
    priceMonthly: 199,
    priceAnnual: 169,
    features: [
      'Unlimited tasks & high-throughput concurrency',
      'Dedicated VPC and On-premise agent execution',
      'Custom LLM fine-tuning & prompt governance',
      'SOC2 Type II, HIPAA & GDPR compliance package',
      '99.99% Uptime SLA with dedicated account manager'
    ],
    cta: 'Contact Sales',
    popular: false
  }
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header & Toggle */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-400 font-semibold mb-2 block">
            Predictable Pricing
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Simple pricing for limitless automation
          </h2>
          <p className="text-slate-400 text-base sm:text-lg mb-8">
            Start building for free. Upgrade as your automated workflows scale.
          </p>

          {/* Billing Switch */}
          <div className="inline-flex items-center gap-3 p-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <button
              onClick={() => setAnnual(false)}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                !annual ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-all ${
                annual ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Annual Billing</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {TIERS.map((tier, idx) => {
            const price = annual ? tier.priceAnnual : tier.priceMonthly;
            return (
              <div
                key={idx}
                className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 relative ${
                  tier.popular
                    ? 'bg-[#101322] border-2 border-indigo-500 shadow-2xl shadow-indigo-600/20 scale-100 lg:-translate-y-2'
                    : 'glass-panel border border-white/10 hover:border-white/20'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Most Popular</span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-white">{tier.name}</h3>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white/5 text-slate-300 border border-white/10">
                      {tier.badge}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-400 mb-6">
                    {tier.desc}
                  </p>

                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                      ${price}
                    </span>
                    <span className="text-sm text-slate-400 font-medium">
                      / month
                    </span>
                  </div>

                  <div className="h-px bg-white/10 mb-6"></div>

                  <div className="space-y-3.5 mb-8">
                    {tier.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-3 text-sm text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href="#cta"
                  className={`w-full py-3.5 rounded-xl font-semibold text-sm text-center transition-all flex items-center justify-center gap-2 ${
                    tier.popular
                      ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white shadow-lg shadow-indigo-600/30'
                      : 'bg-white/10 hover:bg-white/15 text-white'
                  }`}
                >
                  <span>{tier.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}