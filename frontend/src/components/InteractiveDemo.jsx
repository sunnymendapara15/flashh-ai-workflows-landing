import React, { useState } from 'react';
import { Send, CheckCircle2, Sparkles, ArrowRight, Zap, Database, Mail, MessageSquare, RefreshCw, Layers, ShieldCheck, Terminal, Check } from 'lucide-react';

const PRESET_PROMPTS = [
  {
    id: 'stripe-slack',
    badge: 'Finance & Alerts',
    title: 'Stripe to Slack & CRM',
    prompt: 'Whenever a Stripe customer pays over $500, post a celebratory message in #sales-wins and create a high-priority deal in HubSpot.',
    nodes: [
      { step: 'Trigger', title: 'Stripe Webhook', desc: 'New charge.succeeded > $500', icon: Zap, color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/30' },
      { step: 'AI Logic', title: 'Flashh Summarizer', desc: 'Extract customer name & LTV profile', icon: Sparkles, color: 'text-indigo-400', bg: 'bg-indigo-500/10 border-indigo-500/30' },
      { step: 'Action 1', title: 'Slack Notification', desc: 'Send rich card to #sales-wins', icon: MessageSquare, color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/30' },
      { step: 'Action 2', title: 'HubSpot Deal', desc: 'Stage: Closed-Won ($500+)', icon: Database, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/30' }
    ]
  },
  {
    id: 'email-linear',
    badge: 'Engineering & Support',
    title: 'Customer Feedback to Linear',
    prompt: 'Scan incoming Zendesk VIP tickets, categorize bugs vs feature requests with AI, and create a Linear issue with reproduction steps.',
    nodes: [
      { step: 'Trigger', title: 'Zendesk Ticket', desc: 'Status: Open & Priority: High', icon: Mail, color: 'text-rose-400', bg: 'bg-rose-500/10 border-rose-500/30' },
      { step: 'AI Logic', title: 'Semantic Classifier', desc: 'Tag as Bug / UX / Feature request', icon: Sparkles, color: 'text-indigo-400', bg: 'bg-indigo-500/10 border-indigo-500/30' },
      { step: 'Action 1', title: 'Linear Issue', desc: 'Create auto-assigned sprint task', icon: Layers, color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/30' },
      { step: 'Action 2', title: 'Email Acknowledgment', desc: 'Send AI ETA reply to customer', icon: Send, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/30' }
    ]
  },
  {
    id: 'lead-enrich',
    badge: 'Growth & Marketing',
    title: 'Lead Enrichment Pipeline',
    prompt: 'When a new lead signs up on Webflow, enrich their company info using Clearbit, calculate an ICP score, and ping the assigned account executive.',
    nodes: [
      { step: 'Trigger', title: 'Webflow Form', desc: 'New submission on /enterprise', icon: Zap, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/30' },
      { step: 'AI Logic', title: 'Clearbit + ICP Scoring', desc: 'Enrich employee count, industry & score', icon: Sparkles, color: 'text-indigo-400', bg: 'bg-indigo-500/10 border-indigo-500/30' },
      { step: 'Action 1', title: 'Salesforce Lead', desc: 'Upsert record with ICP: Tier-A', icon: Database, color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/30' },
      { step: 'Action 2', title: 'Instant Slack Alert', desc: 'Direct message to Regional AE', icon: MessageSquare, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/30' }
    ]
  }
];

export default function InteractiveDemo() {
  const [selectedPrompt, setSelectedPrompt] = useState(PRESET_PROMPTS[0]);
  const [customText, setCustomText] = useState(PRESET_PROMPTS[0].prompt);
  const [isBuilding, setIsBuilding] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(4); // default all generated

  const handleSelect = (preset) => {
    setSelectedPrompt(preset);
    setCustomText(preset.prompt);
    triggerBuildAnimation();
  };

  const triggerBuildAnimation = () => {
    setIsBuilding(true);
    setActiveStepIndex(0);

    const stepInterval = setInterval(() => {
      setActiveStepIndex((prev) => {
        if (prev >= 4) {
          clearInterval(stepInterval);
          setIsBuilding(false);
          return 4;
        }
        return prev + 1;
      });
    }, 450);
  };

  return (
    <div className="relative max-w-5xl mx-auto rounded-3xl p-1 bg-gradient-to-b from-white/15 via-white/5 to-transparent shadow-2xl shadow-indigo-950/50">
      <div className="bg-[#0b0d14] rounded-[22px] p-6 sm:p-8 border border-white/10 overflow-hidden">

        {/* Top Window Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
            </div>
            <div className="h-4 w-px bg-white/10 mx-1"></div>
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-indigo-400" />
              flashh-agent-runtime v2.4 // active
            </span>
          </div>

          {/* Prompt Presets */}
          <div className="flex flex-wrap items-center gap-2">
            {PRESET_PROMPTS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => handleSelect(preset)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedPrompt.id === preset.id
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                    : 'bg-white/5 text-slate-400 hover:text-slate-200 hover:bg-white/10'
                }`}
              >
                {preset.title}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Chat Input Box */}
        <div className="mt-6 mb-8">
          <div className="relative rounded-2xl bg-white/[0.03] border border-white/10 p-2 sm:p-3 focus-within:border-indigo-500/50 transition-colors shadow-inner">
            <div className="flex items-start sm:items-center gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 shrink-0">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <input
                type="text"
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="Describe your workflow in plain English..."
                className="w-full bg-transparent text-sm sm:text-base text-slate-100 placeholder:text-slate-500 focus:outline-none font-medium py-1"
              />
              <button
                onClick={triggerBuildAnimation}
                disabled={isBuilding}
                className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all shrink-0 shadow-md shadow-indigo-600/30 disabled:opacity-50"
              >
                {isBuilding ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Compiling...</span>
                  </>
                ) : (
                  <>
                    <span>Generate</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Real-time Generated Workflow Nodes Display */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400 px-1">
            <div className="flex items-center gap-2">
              <span>Synthesized Autonomous Workflow</span>
              <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Production-Ready</span>
            </div>
            <span>Auto-Resolved Endpoints: 4/4</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 relative">
            {selectedPrompt.nodes.map((node, index) => {
              const IconComp = node.icon;
              const isVisible = activeStepIndex >= index + 1;

              return (
                <div
                  key={index}
                  className={`relative rounded-2xl p-4 border transition-all duration-500 ${
                    isVisible
                      ? `${node.bg} opacity-100 translate-y-0 shadow-lg`
                      : 'border-white/5 bg-white/[0.01] opacity-30 translate-y-2'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono tracking-wider uppercase px-2 py-0.5 rounded bg-white/10 text-slate-300 font-semibold">
                      {node.step}
                    </span>
                    <IconComp className={`w-4 h-4 ${node.color}`} />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">{node.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{node.desc}</p>

                  {isVisible && (
                    <div className="mt-3 pt-2 border-t border-white/10 flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium">
                      <Check className="w-3 h-3" />
                      <span>Logic Verified</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom runtime telemetry */}
        <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
            <span>Zero webhook configuration required</span>
          </div>
          <div className="font-mono text-slate-400">
            Latency: <span className="text-indigo-300 font-semibold">42ms</span> | Execution: <span className="text-indigo-300 font-semibold">Instant Async</span>
          </div>
        </div>

      </div>
    </div>
  );
}