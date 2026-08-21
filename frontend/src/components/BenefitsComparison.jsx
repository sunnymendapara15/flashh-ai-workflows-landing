import React from 'react';
import { XCircle, CheckCircle2, Zap, AlertTriangle } from 'lucide-react';

export default function BenefitsComparison() {
  return (
    <section id="integrations" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            The Traditional Way vs. The Flashh AI Way
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Stop wasting engineering cycles on manual glue code and broken legacy connectors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">

          {/* Traditional Way */}
          <div className="rounded-3xl p-8 bg-rose-950/10 border border-rose-500/20 relative">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-rose-200">The Old Complex Way</h3>
            </div>

            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <span>Spend days reading fragmented third-party REST API documentation.</span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <span>Configure messy drag-and-drop node maps with dozens of manual edge links.</span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <span>Hardcode API keys and manually manage webhook security & signature verification.</span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <span>Silent failures during runtime without intelligent auto-retry or recovery.</span>
              </li>
            </ul>
          </div>

          {/* Flashh AI Way */}
          <div className="rounded-3xl p-8 bg-indigo-950/20 border border-indigo-500/30 relative shadow-xl shadow-indigo-950/50">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white">The Flashh AI Advantage</h3>
            </div>

            <ul className="space-y-4 text-sm text-slate-200">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Instant Text Prompting:</strong> Simply describe desired actions; AI infers schemas and payloads.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Zero-Code or Full-Code:</strong> Non-technical operators chat; developers can drop in Python/JS.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Managed Enterprise Auth:</strong> Direct OAuth flows and encrypted session brokering.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Self-Correcting Execution:</strong> Autonomous error recovery with real-time health telemetry.</span>
              </li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}