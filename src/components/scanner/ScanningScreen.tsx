import React, { useEffect, useState } from 'react';
import { Resume } from '../../core/types/resume';
import { Logo } from '../common/Logo';
import { CheckCircle2, ShieldCheck, Cpu } from 'lucide-react';

interface ScanningScreenProps {
  fileName?: string;
  onScanFinished: () => void;
}

const SCAN_STEPS = [
  { label: 'Reading document structure & layout layers...', time: 600 },
  { label: 'Extracting candidate identity, verified contact & links...', time: 1300 },
  { label: 'Mapping career chronology, company roles & bullet points...', time: 2100 },
  { label: 'Indexing 600+ technical skills & core competencies...', time: 2800 },
  { label: 'Executing ATS Radar diagnostic & quantified metric audit...', time: 3400 },
  { label: 'Optimization complete! Launching live editing workspace...', time: 3900 },
];

export const ScanningScreen: React.FC<ScanningScreenProps> = ({ fileName, onScanFinished }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 4000;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      const stepIdx = SCAN_STEPS.findIndex((s, i) => {
        const nextTime = SCAN_STEPS[i + 1]?.time || duration;
        return elapsed >= s.time && elapsed < nextTime;
      });

      if (stepIdx !== -1) {
        setCurrentStepIndex(stepIdx);
      }

      if (elapsed >= duration) {
        clearInterval(interval);
        setTimeout(onScanFinished, 300);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [onScanFinished]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-slate-100 p-6 overflow-hidden">
      {/* Background Decorative Ambient Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-[90px] pointer-events-none" />

      {/* Header Logo */}
      <div className="mb-10 animate-in fade-in duration-300">
        <Logo size="lg" />
      </div>

      {/* Futuristic Radar Scanner Hub */}
      <div className="relative w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center mb-8">
        {/* Pulsing Concentric Radar Rings */}
        <div className="absolute inset-0 rounded-full border border-indigo-500/20 animate-ping duration-1000" />
        <div className="absolute inset-4 rounded-full border border-indigo-500/30 animate-pulse duration-700" />
        <div className="absolute inset-8 rounded-full border border-cyan-500/40" />

        {/* Rotating Radar Sweep Line */}
        <div
          className="absolute inset-2 rounded-full border-t-2 border-r-2 border-cyan-400 opacity-80 animate-spin"
          style={{ animationDuration: '2s' }}
        />

        {/* Center Tech Icon */}
        <div className="relative z-10 w-24 h-24 rounded-2xl bg-slate-900/90 border border-indigo-500/50 backdrop-blur-md flex flex-col items-center justify-center shadow-xl shadow-indigo-500/20">
          <Cpu className="w-8 h-8 text-cyan-400 animate-pulse mb-1" />
          <span className="text-xl font-extrabold text-white font-mono">{progress}%</span>
          <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Scanning</span>
        </div>
      </div>

      {/* Status Details */}
      <div className="w-full max-w-md text-center space-y-3 mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-medium text-indigo-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span>Scanning Document: <strong>{fileName || 'resume_document.pdf'}</strong></span>
        </div>

        {/* Active Stage Label */}
        <p className="text-sm font-semibold text-white h-6 transition-all duration-200">
          {SCAN_STEPS[currentStepIndex]?.label}
        </p>

        {/* Progress Bar */}
        <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800 p-[1px]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-indigo-400 to-cyan-400 transition-all duration-100 shadow-sm shadow-cyan-400/50"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Step Indicators Checklist */}
      <div className="w-full max-w-md space-y-1.5 text-xs text-slate-400">
        {SCAN_STEPS.slice(0, 4).map((step, idx) => {
          const isDone = currentStepIndex > idx;
          const isCurrent = currentStepIndex === idx;
          return (
            <div
              key={idx}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition ${
                isDone
                  ? 'bg-emerald-500/5 border-emerald-500/20 text-slate-300'
                  : isCurrent
                  ? 'bg-indigo-500/10 border-indigo-500/30 text-white font-medium'
                  : 'bg-transparent border-transparent text-slate-600'
              }`}
            >
              {isDone ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              ) : isCurrent ? (
                <div className="w-3.5 h-3.5 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin shrink-0" />
              ) : (
                <div className="w-3.5 h-3.5 rounded-full border border-slate-700 shrink-0" />
              )}
              <span className="truncate">{step.label}</span>
            </div>
          );
        })}
      </div>

      {/* Privacy Footer Badge */}
      <div className="mt-8 flex items-center gap-1.5 text-[11px] text-slate-500">
        <ShieldCheck className="w-4 h-4 text-emerald-400" />
        <span>100% On-Device Processing. Your resume never leaves your browser.</span>
      </div>
    </div>
  );
};
