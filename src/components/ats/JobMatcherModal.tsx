import React, { useState } from 'react';
import { Resume, JobMatchResult } from '../../core/types/resume';
import { matchJobDescription } from '../../core/engines/jobMatcher';
import { X, Target, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';

interface JobMatcherModalProps {
  isOpen: boolean;
  onClose: () => void;
  resume: Resume;
}

export const JobMatcherModal: React.FC<JobMatcherModalProps> = ({ isOpen, onClose, resume }) => {
  const [jobText, setJobText] = useState('');
  const [result, setResult] = useState<JobMatchResult | null>(null);

  if (!isOpen) return null;

  const handleAnalyze = () => {
    if (!jobText.trim()) return;
    const match = matchJobDescription(resume, jobText);
    setResult(match);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl text-slate-100 p-6 sm:p-8">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-white">Target Job Description Matcher</h2>
            <p className="text-xs text-slate-400">
              Paste the job posting to identify missing ATS keywords and alignment percentage
            </p>
          </div>
        </div>

        {/* Textarea */}
        <div className="mb-4">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
            Job Description / Requirements
          </label>
          <textarea
            value={jobText}
            onChange={(e) => setJobText(e.target.value)}
            placeholder="Paste job title, responsibilities, and required qualifications here..."
            className="w-full h-32 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 resize-none font-sans"
          />
        </div>

        <button
          onClick={handleAnalyze}
          disabled={!jobText.trim()}
          className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-medium text-xs transition flex items-center justify-center gap-2 mb-6"
        >
          Run Target Keyword Match <ArrowRight className="w-4 h-4" />
        </button>

        {/* Results */}
        {result && (
          <div className="space-y-4 pt-4 border-t border-slate-800 animate-in fade-in">
            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-950 border border-slate-800">
              <div>
                <p className="text-xs text-slate-400">Keyword Match Relevance</p>
                <p className="text-2xl font-bold text-white mt-0.5">{result.matchPercentage}%</p>
              </div>
              <div
                className={`px-3 py-1 rounded-full text-xs font-bold border ${
                  result.matchPercentage >= 70
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                    : result.matchPercentage >= 50
                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                    : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                }`}
              >
                {result.matchPercentage >= 70 ? 'High Match' : result.matchPercentage >= 50 ? 'Moderate Match' : 'Keyword Gap'}
              </div>
            </div>

            {/* Missing Keywords */}
            {result.missingKeywords.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-rose-400 flex items-center gap-1.5 mb-2">
                  <AlertCircle className="w-3.5 h-3.5" /> High-Priority Missing Keywords
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {result.missingKeywords.slice(0, 16).map((kw, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-rose-500/10 text-rose-300 border border-rose-500/20"
                    >
                      + {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Matching Keywords */}
            {result.matchingKeywords.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5 mb-2">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Matched In Your Resume
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {result.matchingKeywords.slice(0, 16).map((kw, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                    >
                      ✓ {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Recommendations */}
            <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-1">
              {result.recommendations.map((rec, idx) => (
                <p key={idx}>• {rec}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
