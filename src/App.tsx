import React, { useState, useEffect, useMemo } from 'react';
import { Resume, TemplateId, AtsRecommendation } from './core/types/resume';
import { loadSavedResume, saveResume } from './core/services/storageService';
import { calculateAtsScore } from './core/engines/atsEngine';
import { Header } from './components/layout/Header';
import { EditorPane } from './components/editor/EditorPane';
import { PreviewPane } from './components/layout/PreviewPane';
import { AtsRadarModal } from './components/ats/AtsRadarModal';
import { JobMatcherModal } from './components/ats/JobMatcherModal';
import { Edit3, Eye } from 'lucide-react';

export function App() {
  const [resume, setResume] = useState<Resume>(loadSavedResume);
  const [isRadarOpen, setIsRadarOpen] = useState(false);
  const [isJobMatcherOpen, setIsJobMatcherOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<'editor' | 'preview'>('editor');

  // Auto-save changes to localStorage
  useEffect(() => {
    saveResume(resume);
  }, [resume]);

  // Recalculate ATS score dynamically as user edits
  const atsResult = useMemo(() => calculateAtsScore(resume), [resume]);

  const handleTemplateChange = (templateId: TemplateId) => {
    setResume((prev) => ({ ...prev, templateId }));
  };

  const handleApplyFix = (rec: AtsRecommendation) => {
    if (rec.id === 'rec-weak-words') {
      // Auto-replace weak phrasing in experience bullets
      const updatedExperiences = resume.experiences.map((exp) => {
        let desc = exp.description;
        desc = desc.replace(/\bworked on\b/gi, 'engineered');
        desc = desc.replace(/\bresponsible for\b/gi, 'orchestrated');
        desc = desc.replace(/\bhelped with\b/gi, 'collaborated to deliver');
        desc = desc.replace(/\bhandled\b/gi, 'directed');
        return { ...exp, description: desc };
      });
      setResume((prev) => ({ ...prev, experiences: updatedExperiences }));
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-950 font-sans">
      {/* Top Application Header */}
      <Header
        resume={resume}
        atsResult={atsResult}
        onOpenRadar={() => setIsRadarOpen(true)}
        onOpenJobMatcher={() => setIsJobMatcherOpen(true)}
        onUpdateResume={setResume}
      />

      {/* Mobile Tab Switcher */}
      <div className="lg:hidden flex border-b border-slate-800 bg-slate-950 px-4 py-2 shrink-0 print:hidden">
        <button
          onClick={() => setMobileTab('editor')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition ${
            mobileTab === 'editor' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Edit3 className="w-3.5 h-3.5" /> Edit Resume
        </button>
        <button
          onClick={() => setMobileTab('preview')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition ${
            mobileTab === 'preview' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Eye className="w-3.5 h-3.5" /> Live Preview
        </button>
      </div>

      {/* Main Dual-Pane Workspace */}
      <main className="flex-1 flex overflow-hidden">
        {/* Editor Pane (Left) */}
        <div className={`w-full lg:w-1/2 h-full print:hidden ${mobileTab === 'editor' ? 'block' : 'hidden lg:block'}`}>
          <EditorPane resume={resume} onChange={setResume} />
        </div>

        {/* Live Preview Pane (Right) */}
        <div className={`w-full lg:w-1/2 h-full print:w-full print:block ${mobileTab === 'preview' ? 'block' : 'hidden lg:block'}`}>
          <PreviewPane resume={resume} onSelectTemplate={handleTemplateChange} />
        </div>
      </main>

      {/* Diagnostic Radar Modal */}
      <AtsRadarModal
        isOpen={isRadarOpen}
        onClose={() => setIsRadarOpen(false)}
        atsResult={atsResult}
        onApplyFix={handleApplyFix}
      />

      {/* Job Description Keyword Matcher Modal */}
      <JobMatcherModal
        isOpen={isJobMatcherOpen}
        onClose={() => setIsJobMatcherOpen(false)}
        resume={resume}
      />
    </div>
  );
}

export default App;
