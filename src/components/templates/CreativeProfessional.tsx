import React from 'react';
import { Resume } from '../../core/types/resume';

interface TemplateProps {
  resume: Resume;
}

export const CreativeProfessional: React.FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, summary, experiences, educationList, projects, skills, certifications, languages, customSections, socialLinks } = resume;

  return (
    <div className="resume-sheet bg-white text-slate-900 font-sans p-8 sm:p-12 shadow-2xl rounded-sm max-w-[210mm] min-h-[297mm] mx-auto text-[13px] leading-relaxed print:p-0 print:shadow-none print:max-w-none print:w-full">
      {/* Header Banner */}
      <header className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white p-6 rounded-md mb-6 print:bg-none print:text-slate-900 print:p-0 print:border-b-2 print:border-slate-900">
        <h1 className="text-3xl font-extrabold tracking-tight mb-1">{personalInfo.fullName || 'Your Name'}</h1>
        <p className="text-sm font-medium text-indigo-300 tracking-wide mb-3 print:text-indigo-800">{personalInfo.jobTitle || 'Creative Lead & Strategist'}</p>
        
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300 print:text-slate-700">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.location && <span>• {personalInfo.location}</span>}
          {personalInfo.website && (
            <span>• <a href={personalInfo.website} target="_blank" rel="noreferrer" className="text-indigo-200 print:text-indigo-700 underline">{personalInfo.website.replace(/^https?:\/\//, '')}</a></span>
          )}
          {socialLinks.map((l) => (
            <span key={l.id}>• <a href={l.url} target="_blank" rel="noreferrer" className="text-indigo-200 print:text-indigo-700 underline">{l.platform}</a></span>
          ))}
        </div>
      </header>

      {/* Summary */}
      {summary.summaryText && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 border-b border-indigo-100 pb-1 mb-2">
            Profile Overview
          </h2>
          <p className="text-slate-700 leading-relaxed text-xs">{summary.summaryText}</p>
        </section>
      )}

      {/* Experience */}
      {experiences.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 border-b border-indigo-100 pb-1 mb-3">
            Career History
          </h2>
          <div className="space-y-4">
            {experiences.map((exp) => (
              <div key={exp.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline mb-0.5">
                  <h3 className="font-bold text-slate-900 text-sm">{exp.position}</h3>
                  <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded print:bg-none print:px-0">
                    {exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-slate-600 mb-1.5 font-medium">
                  <span>{exp.company}</span>
                  {exp.location && <span>{exp.location}</span>}
                </div>
                <div className="text-slate-700 text-xs space-y-1">
                  {exp.description.split('\n').filter(Boolean).map((bullet, idx) => (
                    <div key={idx} className="flex items-start gap-1.5">
                      <span className="text-indigo-500">•</span>
                      <span>{bullet.replace(/^[•\-\*]\s*/, '')}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Key Projects */}
      {projects.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 border-b border-indigo-100 pb-1 mb-3">
            Selected Highlights & Case Studies
          </h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline mb-0.5">
                  <h3 className="font-bold text-slate-900 text-xs">
                    {proj.name} {proj.role && <span className="font-normal text-slate-500">— {proj.role}</span>}
                  </h3>
                  {proj.link && <a href={proj.link} target="_blank" rel="noreferrer" className="text-xs text-indigo-600 underline">View ↗</a>}
                </div>
                {proj.technologies && <p className="text-[11px] text-indigo-700 font-medium mb-1">Tools: {proj.technologies}</p>}
                <div className="text-slate-700 text-xs space-y-1">
                  {proj.description.split('\n').filter(Boolean).map((bullet, idx) => (
                    <div key={idx} className="flex items-start gap-1.5">
                      <span className="text-indigo-500">•</span>
                      <span>{bullet.replace(/^[•\-\*]\s*/, '')}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills & Education */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        {skills.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 border-b border-indigo-100 pb-1 mb-2">
              Core Skills
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span key={skill.id} className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-medium border border-slate-200/60">
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        )}

        {educationList.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 border-b border-indigo-100 pb-1 mb-2">
              Education
            </h2>
            {educationList.map((edu) => (
              <div key={edu.id} className="text-xs space-y-0.5">
                <p className="font-bold text-slate-900">
                  {edu.degree}
                  {edu.fieldOfStudy && !edu.degree.toLowerCase().includes(edu.fieldOfStudy.toLowerCase()) ? ` in ${edu.fieldOfStudy}` : ''}
                </p>
                <p className="text-slate-600">
                  {edu.institution}
                  {edu.location ? ` • ${edu.location}` : ''}
                </p>
                <p className="text-[11px] text-slate-500 font-medium">
                  {edu.startDate && edu.endDate ? `${edu.startDate} – ${edu.endDate}` : edu.endDate || edu.startDate}
                </p>
              </div>
            ))}
          </section>
        )}
      </div>

      {/* Custom Sections (e.g. Engineering Strengths) */}
      {customSections && customSections.length > 0 && customSections.map((sec) => (
        <section key={sec.id} className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 border-b border-indigo-100 pb-1 mb-2">
            {sec.title}
          </h2>
          <div className="text-slate-700 text-xs space-y-1">
            {sec.items.map((item, i) => (
              <div key={i} className="flex items-start gap-1.5">
                <span className="text-indigo-500">•</span>
                <span>{item.replace(/^[•\-\*]\s*/, '')}</span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};
