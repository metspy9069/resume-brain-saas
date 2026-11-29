import React, { useState, useRef } from 'react';
import { AtsResult, Resume } from '../../core/types/resume';
import { exportResumeToPdf } from '../../core/services/pdfService';
import { exportResumeToJson, resetToSampleResume } from '../../core/services/storageService';
import {
  Download,
  Target,
  Sparkles,
  RotateCcw,
  FileJson,
  Upload,
  MoreVertical,
} from 'lucide-react';

interface HeaderProps {
  resume: Resume;
  atsResult: AtsResult;
  onOpenRadar: () => void;
  onOpenJobMatcher: () => void;
  onUpdateResume: (resume: Resume) => void;
}

export const Header: React.FC<HeaderProps> = ({
  resume,
  atsResult,
  onOpenRadar,
  onOpenJobMatcher,
  onUpdateResume,
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExportPdf = () => {
    exportResumeToPdf(resume.personalInfo.fullName || 'Resume');
  };

  const handleExportJson = () => {
    exportResumeToJson(resume);
    setShowMenu(false);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed && parsed.personalInfo) {
          onUpdateResume(parsed);
        }
      } catch (err) {
        alert('Invalid JSON file format.');
      }
    };
    reader.readAsText(file);
    setShowMenu(false);
  };

  const handleResetSample = () => {
    if (confirm('Reset current resume to the default executive sample profile?')) {
      const sample = resetToSampleResume();
      onUpdateResume(sample);
      setShowMenu(false);
    }
  };

  const score = atsResult.overallScore;
  const getBadgeStyle = () => {
    if (score >= 85) return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
    if (score >= 70) return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30';
    if (score >= 55) return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
    return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
  };

  return (
    <header className="h-14 px-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between z-30 shrink-0 print:hidden">
      {/* Brand Logo & Title */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2a7 7 0 0 0-7 7c0 2.5 1.2 4.7 3 6v2a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2c1.8-1.3 3-3.5 3-6a7 7 0 0 0-7-7z" />
            <path d="M9 18h6" />
            <path d="M10 22h4" />
          </svg>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-sm tracking-tight text-white">Resume Brain</span>
            <span className="text-[9px] uppercase tracking-wider font-bold px-1.5 py-0.2 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              VALIXIS CORE
            </span>
          </div>
          <p className="text-[10px] text-slate-500 hidden sm:block">
            AI Resume Intelligence & Recruiter Radar
          </p>
        </div>
      </div>

      {/* Action Center */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* ATS Score Live Gauge Button */}
        <button
          onClick={onOpenRadar}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold transition hover:scale-[1.02] shadow-sm ${getBadgeStyle()}`}
          title="Click to view ATS diagnostic radar"
        >
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>ATS Score: {score}/100</span>
          <span className="text-[10px] opacity-80">({atsResult.grade})</span>
        </button>

        {/* Job Matcher Modal Trigger */}
        <button
          onClick={onOpenJobMatcher}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-medium text-slate-200 border border-slate-800 transition"
        >
          <Target className="w-3.5 h-3.5 text-emerald-400" />
          <span className="hidden sm:inline">Job Match</span>
        </button>

        {/* Export PDF Primary CTA */}
        <button
          onClick={handleExportPdf}
          className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white transition shadow-md shadow-indigo-600/25"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export PDF</span>
        </button>

        {/* More Actions Menu */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition border border-transparent hover:border-slate-700"
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          {showMenu && (
            <div className="absolute top-full right-0 mt-2 w-48 p-1.5 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl z-40 space-y-1 animate-in fade-in">
              <button
                onClick={handleExportJson}
                className="w-full text-left px-3 py-2 rounded-lg text-xs text-slate-300 hover:bg-slate-800 hover:text-white transition flex items-center gap-2"
              >
                <FileJson className="w-4 h-4 text-indigo-400" /> Export JSON Backup
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full text-left px-3 py-2 rounded-lg text-xs text-slate-300 hover:bg-slate-800 hover:text-white transition flex items-center gap-2"
              >
                <Upload className="w-4 h-4 text-emerald-400" /> Import JSON Backup
              </button>
              <div className="border-t border-slate-800 my-1" />
              <button
                onClick={handleResetSample}
                className="w-full text-left px-3 py-2 rounded-lg text-xs text-rose-400 hover:bg-rose-500/10 transition flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4 text-rose-400" /> Reset to Starter
              </button>
            </div>
          )}
        </div>

        {/* Hidden File Input for Import */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={handleImportJson}
          className="hidden"
        />
      </div>
    </header>
  );
};
