import React from 'react';
import { ArrowRight, Play, Sparkles, ShieldCheck, Zap, Bot, Layers, CheckCircle2 } from 'lucide-react';
import InteractiveDemo from './InteractiveDemo';

export default function Hero() {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden">
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[900px] h-[450px] bg-indigo-600/15 blur-[140px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-1/3 w-[350px] h-[350px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-purple-600/10 blur-[130px] rounded-full pointer-events-none -z-10" />

      {/* Ambient Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293d15_1px,transparent_1px),linear-gradient(to_bottom,#1f293d15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs sm:text-sm font-medium mb-8 backdrop-blur-md shadow-inner shadow-indigo-500/10 hover:border-indigo-500/40 transition-colors cursor-pointer">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-semibold text-white">Flashh AI 2.0:</span>
          <span>Natural Language Workflow Engine</span>
          <ArrowRight className="w-3.5 h-3.5 text-indigo-400 ml-0.5" />
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-5xl mx-auto leading-[1.12] mb-6">
          Describe your idea. <br className="hidden sm:inline" />
          <span className="gradient-text-electric">Flashh AI builds the workflow.</span>
        </h1>

        {/* Subtitle targeting tech and non-tech audience */}
        <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed font-normal">
          No complex coding or messy node spiders required. Simply chat with Flashh to connect apps, trigger automations, filter data, and run multi-step pipelines in seconds.
        </p>

        {/* CTA Button Group */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href="#cta"
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-base text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 shadow-xl shadow-indigo-600/30 hover:shadow-indigo-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
          >
            <span>Start Building for Free</span>
            <ArrowRight className="w-5 h-5" />
          </a>

          <a
            href="#demo"
            className="w-full sm:w-auto px-7 py-4 rounded-xl font-medium text-base text-slate-200 glass-panel hover:text-white hover:bg-white/[0.08] border border-white/10 transition-all flex items-center justify-center gap-2.5"
          >
            <Play className="w-4 h-4 fill-cyan-400 text-cyan-400" />
            <span>Try Live Simulator</span>
          </a>
        </div>

        {/* Micro Credibility Badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm text-slate-400 font-medium mb-16">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>500+ App integrations</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>SOC2 Type II & GDPR Ready</span>
          </div>
        </div>

        {/* Live Interactive Product Simulator */}
        <div id="demo" className="mt-4">
          <InteractiveDemo />
        </div>

      </div>
    </section>
  );
}