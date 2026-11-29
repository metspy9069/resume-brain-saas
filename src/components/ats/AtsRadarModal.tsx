import React from 'react';
import { AtsResult, AtsRecommendation } from '../../core/types/resume';
import { X, CheckCircle2, AlertTriangle, AlertCircle, Sparkles, TrendingUp } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AtsRadarModalProps {
  isOpen: boolean;
  onClose: () => void;
  atsResult: AtsResult;
  onApplyFix?: (rec: AtsRecommendation) => void;
}

export const AtsRadarModal: React.FC<AtsRadarModalProps> = ({ isOpen, onClose, atsResult, onApplyFix }) => {
  if (!isOpen) return null;

  const { overallScore, grade, dimensions, recommendations, detectedPowerVerbs, metricsCount, wordCount } = atsResult;

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
    if (score >= 70) return 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10';
    if (score >= 55) return 'text-amber-400 border-amber-500/30 bg-amber-500/10';
    return 'text-rose-400 border-rose-500/30 bg-rose-500/10';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl text-slate-100 p-6 sm:p-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              ATS Radar Intelligence Diagnostic
            </h2>
            <p className="text-xs text-slate-400">
              Evaluated against Fortune 500 applicant tracking system parsing models
            </p>
          </div>
        </div>

        {/* Score Overview Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="sm:col-span-1 p-5 rounded-xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center text-center">
            <div className={`w-24 h-24 rounded-full border-4 flex flex-col items-center justify-center mb-2 ${getScoreColor(overallScore)}`}>
              <span className="text-3xl font-extrabold">{overallScore}</span>
              <span className="text-[10px] uppercase font-bold tracking-wider">ATS Score</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-slate-400">Recruiter Grade:</span>
              <span className="text-xs font-bold text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                {grade}
              </span>
            </div>
            {overallScore >= 85 && (
              <button
                onClick={triggerConfetti}
                className="mt-2 text-[11px] text-indigo-400 hover:underline flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3" /> Celebrate Top Tier
              </button>
            )}
          </div>

          <div className="sm:col-span-2 grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80">
              <p className="text-[11px] text-slate-400 mb-1">Power Verbs Used</p>
              <p className="text-2xl font-bold text-white">{detectedPowerVerbs.length}</p>
              <p className="text-[10px] text-slate-500">Recruiter action verbs</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80">
              <p className="text-[11px] text-slate-400 mb-1">Quantified Metrics</p>
              <p className="text-2xl font-bold text-white">{metricsCount}</p>
              <p className="text-[10px] text-slate-500">Numbers, %, & KPI targets</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80">
              <p className="text-[11px] text-slate-400 mb-1">Total Word Count</p>
              <p className="text-2xl font-bold text-white">{wordCount}</p>
              <p className="text-[10px] text-slate-500">Optimal: 400 - 700 words</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80">
              <p className="text-[11px] text-slate-400 mb-1">Estimated Reading Time</p>
              <p className="text-2xl font-bold text-white">{atsResult.readingTimeMinutes} min</p>
              <p className="text-[10px] text-slate-500">Fast 6-second recruiter scan</p>
            </div>
          </div>
        </div>

        {/* 4 Dimension Bars */}
        <div className="mb-6 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Core Evaluation Dimensions
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {Object.entries(dimensions).map(([key, dim]) => (
              <div key={key} className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-xs font-semibold text-slate-200">{dim.label}</span>
                  <span className="text-xs font-mono font-bold text-indigo-400">{dim.score}/100</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mb-2">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      dim.score >= 80 ? 'bg-emerald-500' : dim.score >= 65 ? 'bg-indigo-500' : 'bg-amber-500'
                    }`}
                    style={{ width: `${dim.score}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-400">{dim.details}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Prioritized Recommendations */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
            Actionable Optimization Recommendations ({recommendations.length})
          </h3>
          {recommendations.length === 0 ? (
            <div className="p-6 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-center">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
              <p className="text-sm font-bold text-emerald-300">Outstanding ATS Optimization!</p>
              <p className="text-xs text-slate-400 mt-1">
                Your resume meets industry best practices with strong metrics, impact verbs, and clean structure.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {recommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition flex items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    {rec.priority === 'high' ? (
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-slate-200">{rec.title}</span>
                        <span
                          className={`text-[9px] uppercase font-bold px-1.5 py-0.2 rounded ${
                            rec.priority === 'high'
                              ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                              : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          }`}
                        >
                          {rec.priority}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400">{rec.description}</p>
                    </div>
                  </div>

                  {rec.autoFixAvailable && onApplyFix && (
                    <button
                      onClick={() => onApplyFix(rec)}
                      className="shrink-0 text-xs px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> Auto-Fix
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
