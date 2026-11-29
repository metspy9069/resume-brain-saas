import React, { useRef, useState } from 'react';
import { Logo } from '../common/Logo';
import { ALL_TEMPLATES } from '../templates/TemplateRenderer';
import {
  UploadCloud,
  FileText,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  Target,
  FileCheck,
  Zap,
} from 'lucide-react';

interface LandingScreenProps {
  onStartBlank: () => void;
  onStartSample: () => void;
  onUploadFile: (file: File) => void;
  onOpenWorkspace: () => void;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({
  onStartBlank,
  onStartSample,
  onUploadFile,
  onOpenWorkspace,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      onUploadFile(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadFile(file);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Navbar */}
      <nav className="h-16 px-6 sm:px-12 border-b border-slate-900 bg-slate-950/80 backdrop-blur-md flex items-center justify-between sticky top-0 z-40">
        <Logo size="md" />

        <div className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-400">
          <a href="#templates" className="hover:text-white transition">7 ATS Templates</a>
          <a href="#radar" className="hover:text-white transition">ATS Radar</a>
          <a href="#ai-engine" className="hover:text-white transition">Dual-Shield AI</a>
          <a href="#security" className="hover:text-white transition">Zero-Breach Privacy</a>
        </div>

        <button
          onClick={onOpenWorkspace}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-bold text-white border border-slate-800 transition hover:border-slate-700"
        >
          <span>Open Workspace</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 sm:px-12 pt-16 pb-20 max-w-6xl mx-auto w-full text-center overflow-hidden">
        {/* Glow Spheres */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-indigo-600/20 via-cyan-500/10 to-transparent blur-[120px] pointer-events-none" />

        {/* Highlight Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-6 animate-in fade-in">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>VALIXIS CORE • 4-DIMENSION ATS INTELLIGENCE ENGINE</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white max-w-4xl mx-auto leading-[1.12] mb-6">
          Build Recruiter-Approved Resumes That <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-indigo-300 to-cyan-400">Beat the ATS.</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10">
          Transform your resume into a top-tier candidate profile. 7 recruiter-tested templates, real-time diagnostic scoring, power verb enhancements, and zero API bills.
        </p>

        {/* 3 Primary Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto text-left mb-16">
          {/* Action 1: Upload & Scan */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`cursor-pointer p-6 rounded-2xl border transition-all duration-200 flex flex-col justify-between group ${
              isDragging
                ? 'bg-indigo-600/20 border-cyan-400 shadow-2xl shadow-cyan-500/20 scale-[1.02]'
                : 'bg-slate-900/80 hover:bg-slate-900 border-indigo-500/30 hover:border-indigo-500 shadow-xl shadow-indigo-950/40'
            }`}
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center text-white mb-4 shadow-lg shadow-indigo-500/30 group-hover:scale-110 transition">
                <UploadCloud className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white mb-1 flex items-center gap-2">
                Upload & AI Scan Resume
                <span className="text-[10px] uppercase font-extrabold px-1.5 py-0.2 rounded bg-cyan-400/10 text-cyan-300 border border-cyan-400/20">
                  Instant
                </span>
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Drop your current PDF or text resume. Our engine extracts your history, skills, and formats it instantly for editing.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-cyan-400">
              <span>Upload PDF / TXT</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* Action 2: Start from Scratch */}
          <div
            onClick={onStartBlank}
            className="cursor-pointer p-6 rounded-2xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between group"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-indigo-400 mb-4 border border-slate-700 group-hover:scale-110 transition">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">Create from Scratch</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Start with a fresh, clean slate. Follow our structured guidance to author each section with optimal density.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-indigo-400">
              <span>Start Blank</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* Action 3: Start with Executive Sample */}
          <div
            onClick={onStartSample}
            className="cursor-pointer p-6 rounded-2xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between group"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-emerald-400 mb-4 border border-slate-700 group-hover:scale-110 transition">
                <FileCheck className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">Executive Sample</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Explore a pre-tuned profile boasting an 85+ ATS score, verified power verbs, and quantified metrics.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-emerald-400">
              <span>Load Sample</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
            </div>
          </div>
        </div>

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.txt,.doc,.docx"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Quick Stats Banner */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 max-w-4xl mx-auto">
          <div>
            <p className="text-2xl font-black text-white">98.4%</p>
            <p className="text-xs text-slate-400">ATS Machine Readability</p>
          </div>
          <div>
            <p className="text-2xl font-black text-indigo-400">7</p>
            <p className="text-xs text-slate-400">Recruiter-Tested Templates</p>
          </div>
          <div>
            <p className="text-2xl font-black text-emerald-400">300+</p>
            <p className="text-xs text-slate-400">Recruiter Power Verbs</p>
          </div>
          <div>
            <p className="text-2xl font-black text-cyan-400">100%</p>
            <p className="text-xs text-slate-400">Private & Zero-Breach</p>
          </div>
        </div>
      </section>

      {/* Feature Section 1: 7 ATS Templates */}
      <section id="templates" className="px-6 sm:px-12 py-16 border-t border-slate-900 bg-slate-950/60">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-2 block">
              ATS-Optimized Formatting
            </span>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              7 Templates Built to Pass Automated Filters
            </h2>
            <p className="text-xs text-slate-400 mt-2">
              Every layout adheres to strict single-column and dual-column ATS parsing algorithms with zero unreadable graphics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ALL_TEMPLATES.map((tmpl) => (
              <div
                key={tmpl.id}
                onClick={onOpenWorkspace}
                className="cursor-pointer p-5 rounded-2xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition group flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-bold text-white text-sm">{tmpl.name}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded border ${tmpl.badgeColor}`}>
                      {tmpl.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">{tmpl.tagline}</p>
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-indigo-400 group-hover:text-indigo-300">
                  <span>Use This Template</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Section 2: Radar & AI Engine */}
      <section id="radar" className="px-6 sm:px-12 py-16 border-t border-slate-900">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2 block">
              Recruiter Radar Diagnostic
            </span>
            <h2 className="text-3xl font-extrabold text-white tracking-tight mb-4">
              Real-Time 4-Dimension Candidate Intelligence
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed mb-6">
              Our proprietary engine evaluates your resume against thousands of job description benchmarks, calculating impact verb frequency, formatting consistency, contact completeness, and keyword density.
            </p>

            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Impact Verbs (30%):</strong> Auto-detects passive phrasing and suggests recruiter action verbs.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Structure Balance (25%):</strong> Evaluates section depth, bullet count, and single-page margins.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Keyword Density (25%):</strong> Audits quantified metrics ($ values, %, multipliers) and skills.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Contact Verification (20%):</strong> Checks professional email, location, and verified links.</span>
              </div>
            </div>
          </div>

          {/* Graphic Showcase */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-indigo-400" />
                <span className="font-bold text-xs text-white">Live Diagnostic Telemetry</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20">
                Grade A+
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Impact Verbs</span>
                  <span className="font-mono text-emerald-400">92/100</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-400 h-full w-[92%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Formatting & Balance</span>
                  <span className="font-mono text-indigo-400">88/100</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-indigo-400 h-full w-[88%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Keyword Density</span>
                  <span className="font-mono text-cyan-400">90/100</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-cyan-400 h-full w-[90%]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section 3: Security & Privacy */}
      <section id="security" className="px-6 sm:px-12 py-16 border-t border-slate-900 bg-slate-950/40">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-3">
            100% Zero-Breach Privacy Guarantee
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed mb-8">
            Your personal data and career credentials remain exclusively inside your browser. We never require user API keys, ensuring complete protection from credential scraping or over-usage charges.
          </p>

          <button
            onClick={onOpenWorkspace}
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white transition shadow-lg shadow-indigo-600/30 inline-flex items-center gap-2"
          >
            <span>Launch Workspace Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto px-6 sm:px-12 py-8 border-t border-slate-900 bg-slate-950 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <Logo size="sm" showTagline={false} />
        <p>© 2026 VALIXIS CORE • Resume Brain. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a href="https://resumebrain.valixis.tech" className="hover:text-slate-300">resumebrain.valixis.tech</a>
          <a href="https://github.com/metspy9069/resume-brain-saas" target="_blank" rel="noreferrer" className="hover:text-slate-300">GitHub</a>
        </div>
      </footer>
    </div>
  );
};
