import React, { useState } from 'react';
import { Resume, TemplateId } from '../../core/types/resume';
import { TemplateRenderer, ALL_TEMPLATES } from '../templates/TemplateRenderer';
import { ZoomIn, ZoomOut, RotateCcw, Palette } from 'lucide-react';

interface PreviewPaneProps {
  resume: Resume;
  onSelectTemplate: (templateId: TemplateId) => void;
}

export const PreviewPane: React.FC<PreviewPaneProps> = ({ resume, onSelectTemplate }) => {
  const [zoom, setZoom] = useState(90);
  const [showTemplatePicker, setShowTemplatePicker] = useState(false);

  const handleZoomIn = () => setZoom((prev) => Math.min(130, prev + 10));
  const handleZoomOut = () => setZoom((prev) => Math.max(60, prev - 10));
  const handleZoomReset = () => setZoom(90);

  const activeTemplate = ALL_TEMPLATES.find((t) => t.id === resume.templateId) || ALL_TEMPLATES[0];

  return (
    <div className="flex flex-col h-full bg-slate-950 overflow-hidden relative">
      {/* Top Floating Controls Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 shrink-0 z-20">
        {/* Template Selector Trigger */}
        <div className="relative">
          <button
            onClick={() => setShowTemplatePicker(!showTemplatePicker)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-100 transition border border-slate-700"
          >
            <Palette className="w-3.5 h-3.5 text-indigo-400" />
            <span>Template: <strong className="text-white">{activeTemplate.name}</strong></span>
          </button>

          {/* Template Dropdown */}
          {showTemplatePicker && (
            <div className="absolute top-full left-0 mt-2 w-72 p-2 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl z-30 space-y-1 animate-in fade-in">
              <p className="text-[10px] uppercase font-bold text-slate-400 px-2 py-1">Select ATS Layout</p>
              {ALL_TEMPLATES.map((tmpl) => (
                <button
                  key={tmpl.id}
                  onClick={() => {
                    onSelectTemplate(tmpl.id);
                    setShowTemplatePicker(false);
                  }}
                  className={`w-full text-left p-2 rounded-lg text-xs transition flex flex-col ${
                    resume.templateId === tmpl.id
                      ? 'bg-indigo-600 text-white font-medium'
                      : 'hover:bg-slate-800 text-slate-300'
                  }`}
                >
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="font-semibold">{tmpl.name}</span>
                    <span className={`text-[9px] px-1.5 py-0.2 rounded border ${tmpl.badgeColor}`}>
                      {tmpl.category}
                    </span>
                  </div>
                  <span className={`text-[10px] leading-tight ${resume.templateId === tmpl.id ? 'text-indigo-100' : 'text-slate-500'}`}>
                    {tmpl.tagline}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-1 bg-slate-800/80 rounded-lg p-0.5 border border-slate-700 text-slate-300">
          <button
            onClick={handleZoomOut}
            className="p-1 hover:text-white rounded hover:bg-slate-700 transition"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-[11px] font-mono px-2">{zoom}%</span>
          <button
            onClick={handleZoomIn}
            className="p-1 hover:text-white rounded hover:bg-slate-700 transition"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleZoomReset}
            className="p-1 hover:text-white rounded hover:bg-slate-700 transition text-[10px]"
            title="Reset Zoom"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* A4 Live Canvas Viewport */}
      <div className="flex-1 overflow-auto p-4 sm:p-8 flex justify-center items-start print:p-0 print:m-0 print:overflow-visible">
        <div
          className="transition-transform origin-top print:transform-none"
          style={{ transform: `scale(${zoom / 100})` }}
        >
          <TemplateRenderer resume={resume} />
        </div>
      </div>
    </div>
  );
};
