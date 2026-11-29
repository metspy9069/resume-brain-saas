import React, { useState } from 'react';
import { Sparkles, X, Check, ArrowRight, RotateCcw } from 'lucide-react';
import { improveWithAI } from '../../core/services/aiService';

interface AiBulletModalProps {
  isOpen: boolean;
  onClose: () => void;
  originalText: string;
  context: string;
  onApply: (newText: string) => void;
}

export const AiBulletModal: React.FC<AiBulletModalProps> = ({
  isOpen,
  onClose,
  originalText,
  context,
  onApply,
}) => {
  const [improvedText, setImprovedText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [source, setSource] = useState<string>('');

  React.useEffect(() => {
    if (isOpen && originalText) {
      handleEnhance();
    }
  }, [isOpen, originalText]);

  const handleEnhance = async () => {
    setIsLoading(true);
    try {
      const res = await improveWithAI({
        type: 'bullet',
        text: originalText,
        context,
      });
      if (res.success) {
        setImprovedText(res.improvedText);
        setSource(res.source === 'gateway' ? 'Cloudflare AI Gateway (Gemini 2.0)' : 'Recruiter Heuristic Engine');
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="relative w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl text-slate-100 p-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2.5 mb-4">
          <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">AI Impact Bullet Enhancer</h3>
            <p className="text-xs text-slate-400">XYZ Formula: Accomplished [X] as measured by [Y] by doing [Z]</p>
          </div>
        </div>

        {/* Before & After Comparison Cards */}
        <div className="space-y-3 mb-6">
          {/* Before */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-1">Original Phrasing</p>
            <p className="text-xs text-slate-400 line-through decoration-rose-500/60 leading-relaxed font-sans">
              {originalText || 'No text provided'}
            </p>
          </div>

          <div className="flex justify-center -my-1">
            <ArrowRight className="w-4 h-4 text-indigo-400 rotate-90" />
          </div>

          {/* After */}
          <div className="p-3.5 rounded-xl bg-indigo-950/30 border border-indigo-500/30">
            <div className="flex justify-between items-center mb-1">
              <p className="text-[10px] uppercase font-bold text-indigo-400 tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-cyan-400" /> AI Quantified Enhancement
              </p>
              {source && (
                <span className="text-[9px] text-slate-400 font-mono">
                  via {source}
                </span>
              )}
            </div>

            {isLoading ? (
              <div className="py-4 flex items-center justify-center gap-2 text-xs text-indigo-300">
                <div className="w-3.5 h-3.5 rounded-full border-2 border-indigo-400 border-t-transparent animate-spin" />
                <span>Optimizing with recruiter power verbs & metrics...</span>
              </div>
            ) : (
              <textarea
                value={improvedText}
                onChange={(e) => setImprovedText(e.target.value)}
                rows={3}
                className="w-full bg-transparent text-xs text-slate-100 focus:outline-none resize-none leading-relaxed font-sans"
              />
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-800">
          <button
            onClick={handleEnhance}
            disabled={isLoading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Regenerate</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                if (improvedText.trim()) {
                  onApply(improvedText.trim());
                  onClose();
                }
              }}
              disabled={isLoading || !improvedText.trim()}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-xs font-bold text-white transition shadow-md shadow-indigo-600/30"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Apply Improvement</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
