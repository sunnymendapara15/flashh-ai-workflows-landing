import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: "How does Flashh AI turn plain conversation into functional workflows?",
    a: "Flashh AI utilizes an intelligent compiler that analyzes your prompt, understands the required trigger-action logic, discovers the necessary API endpoints, validates data shapes, and provisions an automated execution node with full error-handling."
  },
  {
    q: "Do I need coding experience to use Flashh AI?",
    a: "Not at all! Non-technical team members can simply describe business logic in everyday language (e.g., 'Notify sales whenever someone signs up with an enterprise email'). At the same time, software engineers can dive in to inspect generated payloads or add custom Python/JS transformations."
  },
  {
    q: "How does Flashh AI handle OAuth and credential security?",
    a: "We never store raw API keys in plain text. Flashh utilizes zero-trust OAuth 2.0 broker sessions with encrypted token vaults and AES-256 encryption. We are SOC2 Type II and GDPR compliant."
  },
  {
    q: "What happens if a connected third-party app goes down or rate-limits requests?",
    a: "Flashh incorporates autonomous self-healing execution. When an upstream API returns a rate limit (429) or server error (500), our engine automatically triggers exponential backoff retries, queues payloads safely, and alerts you if human intervention is required."
  },
  {
    q: "Can I migrate existing Zapier, Make, or n8n workflows into Flashh?",
    a: "Yes! You can paste your workflow descriptions, exported JSON, or webhook URLs directly into Flashh AI chat, and our agent will automatically translate and modernize them into native Flashh pipelines."
  }
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="py-24 bg-[#0a0c14] border-t border-white/5 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-400 font-semibold mb-2 block">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Everything you need to know about conversational automation with Flashh AI.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="glass-panel rounded-2xl border border-white/10 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-semibold text-base text-white">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-indigo-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-slate-300 text-sm leading-relaxed border-t border-white/5 pt-4">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}