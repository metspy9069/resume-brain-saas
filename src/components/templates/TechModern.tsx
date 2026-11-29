import React from 'react';
import { Resume } from '../../core/types/resume';

interface TemplateProps {
  resume: Resume;
}

export const TechModern: React.FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, summary, experiences, educationList, projects, skills, certifications, languages, customSections, socialLinks } = resume;

  return (
    <div className="resume-sheet bg-white text-slate-900 font-sans p-8 sm:p-12 shadow-2xl rounded-sm max-w-[210mm] min-h-[297mm] mx-auto text-[13px] leading-relaxed print:p-0 print:shadow-none print:max-w-none print:w-full">
      {/* Header */}
      <header className="border-l-4 border-emerald-500 pl-4 mb-6">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">{personalInfo.fullName || 'Your Name'}</h1>
        <p className="text-sm font-mono font-semibold text-emerald-600 mb-2">{personalInfo.jobTitle || 'Software Engineer'}</p>
        
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.location && <span>• {personalInfo.location}</span>}
          {personalInfo.website && (
            <span>• <a href={personalInfo.website} target="_blank" rel="noreferrer" className="text-emerald-600 hover:underline">{personalInfo.website.replace(/^https?:\/\//, '')}</a></span>
          )}
          {socialLinks.map((link) => (
            <span key={link.id}>• <a href={link.url} target="_blank" rel="noreferrer" className="text-emerald-600 hover:underline">{link.platform}: {link.url.replace(/^https?:\/\/(www\.)?/, '')}</a></span>
          ))}
        </div>
      </header>

      {/* Summary */}
      {summary.summaryText && (
        <section className="mb-5 bg-slate-50 border border-slate-200/60 rounded-md p-3">
          <h2 className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-800 mb-1">
            // About & Core Focus
          </h2>
          <p className="text-slate-700 text-xs leading-normal">{summary.summaryText}</p>
        </section>
      )}

      {/* Skills Matrix */}
      {skills.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-200 pb-1 mb-2.5">
            Technical Arsenal
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {skills.map((skill) => (
              <span
                key={skill.id}
                className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono bg-emerald-50 text-emerald-800 border border-emerald-200"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {experiences.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-200 pb-1 mb-3">
            Engineering Experience
          </h2>
          <div className="space-y-4">
            {experiences.map((exp) => (
              <div key={exp.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-slate-900 text-sm">
                    {exp.position} <span className="text-emerald-600 font-semibold">@ {exp.company}</span>
                  </h3>
                  <span className="text-xs font-mono text-slate-500">
                    {exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate}
                  </span>
                </div>
                {exp.location && <p className="text-[11px] text-slate-500 mb-1.5">{exp.location}</p>}
                <div className="text-slate-700 text-xs space-y-1">
                  {exp.description.split('\n').filter(Boolean).map((bullet, idx) => (
                    <div key={idx} className="flex items-start gap-1.5">
                      <span className="text-emerald-500 font-mono">❯</span>
                      <span>{bullet.replace(/^[•\-\*]\s*/, '')}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-200 pb-1 mb-3">
            Featured Projects & Systems Implementations
          </h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id} className="border border-slate-100 rounded p-3 bg-white break-inside-avoid shadow-sm">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-slate-900 text-xs">
                    {proj.name} {proj.role && <span className="text-slate-500 font-normal">({proj.role})</span>}
                  </h3>
                  {proj.link && (
                    <a href={proj.link} target="_blank" rel="noreferrer" className="text-xs font-mono text-emerald-600 hover:underline">
                      GitHub/Demo ↗
                    </a>
                  )}
                </div>
                {proj.technologies && (
                  <p className="text-[11px] font-mono text-slate-600 mb-1.5">{proj.technologies}</p>
                )}
                <div className="text-xs text-slate-700 space-y-1">
                  {proj.description.split('\n').filter(Boolean).map((bullet, idx) => (
                    <div key={idx} className="flex items-start gap-1.5">
                      <span className="text-emerald-600 leading-none mt-1 font-bold">›</span>
                      <span>{bullet.replace(/^[•\-\*›]\s*/, '')}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education & Certs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        {educationList.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-200 pb-1 mb-2">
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
                <p className="text-[11px] font-mono text-slate-500">
                  {edu.startDate && edu.endDate ? `${edu.startDate} – ${edu.endDate}` : edu.endDate || edu.startDate}
                </p>
              </div>
            ))}
          </section>
        )}

        {certifications.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-200 pb-1 mb-2">
              Certifications
            </h2>
            <ul className="text-xs text-slate-700 space-y-1">
              {certifications.map((c) => (
                <li key={c.id}>
                  <span className="font-semibold text-slate-900">{c.name}</span> ({c.issuingOrganization})
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* Custom Sections (e.g. Engineering Strengths) */}
      {customSections && customSections.length > 0 && customSections.map((sec) => (
        <section key={sec.id} className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-200 pb-1 mb-2">
            {sec.title}
          </h2>
          <div className="text-xs text-slate-700 space-y-1">
            {sec.items.map((item, i) => (
              <div key={i} className="flex items-start gap-1.5">
                <span className="text-emerald-600 leading-none mt-1 font-bold">›</span>
                <span>{item.replace(/^[•\-\*›]\s*/, '')}</span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};
