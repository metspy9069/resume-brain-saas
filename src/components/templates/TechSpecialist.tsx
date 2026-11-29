import React from 'react';
import { Resume } from '../../core/types/resume';

interface TemplateProps {
  resume: Resume;
}

export const TechSpecialist: React.FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, summary, experiences, educationList, projects, skills, certifications, languages, customSections, socialLinks } = resume;

  // Group skills by category if present
  const groupedSkills = skills.reduce((acc, skill) => {
    const cat = skill.category || 'Core Technologies';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill.name);
    return acc;
  }, {} as Record<string, string[]>);

  return (
    <div className="resume-sheet bg-white text-slate-900 font-sans p-6 sm:p-10 shadow-2xl rounded-sm max-w-[210mm] min-h-[297mm] mx-auto text-[12px] leading-snug print:p-0 print:shadow-none print:max-w-none print:w-full">
      {/* Header */}
      <header className="border-b-2 border-slate-900 pb-2 mb-4">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
          <h1 className="text-2xl font-black text-slate-950 uppercase tracking-tight">{personalInfo.fullName || 'Your Name'}</h1>
          <p className="text-xs font-mono font-bold text-slate-700">{personalInfo.jobTitle || 'Systems Engineer'}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 text-[11px] text-slate-600 mt-1">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>| {personalInfo.phone}</span>}
          {personalInfo.location && <span>| {personalInfo.location}</span>}
          {personalInfo.website && (
            <span>| <a href={personalInfo.website} target="_blank" rel="noreferrer" className="text-blue-700 underline">{personalInfo.website.replace(/^https?:\/\//, '')}</a></span>
          )}
          {socialLinks.map((l) => (
            <span key={l.id}>| <a href={l.url} target="_blank" rel="noreferrer" className="text-blue-700 underline">{l.platform}</a></span>
          ))}
        </div>
      </header>

      {/* Summary */}
      {summary.summaryText && (
        <section className="mb-3.5">
          <p className="text-slate-800 text-[11.5px] leading-normal">{summary.summaryText}</p>
        </section>
      )}

      {/* Technical Skills Matrix */}
      {skills.length > 0 && (
        <section className="mb-3.5 border border-slate-300 rounded p-2 bg-slate-50/50">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 mb-1 border-b border-slate-200 pb-0.5">
            Technical Skills Matrix
          </h2>
          <div className="space-y-1 text-[11px]">
            {Object.entries(groupedSkills).map(([cat, list]) => (
              <div key={cat} className="flex">
                <span className="font-bold text-slate-900 w-32 shrink-0">{cat}:</span>
                <span className="text-slate-700 font-mono text-[10.5px]">{list.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {experiences.length > 0 && (
        <section className="mb-3.5">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-0.5 mb-2">
            Work Experience
          </h2>
          <div className="space-y-3">
            {experiences.map((exp) => (
              <div key={exp.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline font-bold text-xs text-slate-950">
                  <span>{exp.position} — <span className="text-slate-700 font-medium">{exp.company}</span></span>
                  <span className="font-mono text-[10.5px] text-slate-500">{exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate}</span>
                </div>
                {exp.location && <p className="text-[10px] text-slate-500 mb-1">{exp.location}</p>}
                <ul className="list-disc list-outside ml-3.5 text-slate-800 text-[11.5px] space-y-0.5">
                  {exp.description.split('\n').filter(Boolean).map((b, i) => (
                    <li key={i}>{b.replace(/^[•\-\*]\s*/, '')}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-3.5">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-0.5 mb-2">
            Projects & Systems Implementations
          </h2>
          <div className="space-y-2.5">
            {projects.map((proj) => (
              <div key={proj.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline mb-0.5">
                  <span className="font-bold text-xs text-slate-950">
                    {proj.name} {proj.role && <span className="font-normal text-slate-600">({proj.role})</span>}
                  </span>
                  {proj.link && <a href={proj.link} target="_blank" rel="noreferrer" className="text-[10.5px] font-mono text-blue-700 underline">Code/Demo ↗</a>}
                </div>
                {proj.technologies && <p className="text-[10px] font-mono text-slate-600 mb-1">{proj.technologies}</p>}
                <div className="text-[11.5px] text-slate-800 space-y-0.5">
                  {proj.description.split('\n').filter(Boolean).map((bullet, idx) => (
                    <div key={idx} className="flex items-start gap-1">
                      <span className="text-slate-500 font-bold">•</span>
                      <span>{bullet.replace(/^[•\-\*]\s*/, '')}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education & Certs */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        {educationList.length > 0 && (
          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-0.5 mb-1.5">
              Education
            </h2>
            {educationList.map((edu) => (
              <div key={edu.id} className="text-[11px] space-y-0.5">
                <p className="font-bold text-slate-950">
                  {edu.degree}
                  {edu.fieldOfStudy && !edu.degree.toLowerCase().includes(edu.fieldOfStudy.toLowerCase()) ? ` in ${edu.fieldOfStudy}` : ''}
                </p>
                <p className="text-slate-600">
                  {edu.institution}
                  {edu.location ? ` • ${edu.location}` : ''}
                </p>
                <p className="text-[10px] font-mono text-slate-500">
                  {edu.startDate && edu.endDate ? `${edu.startDate} – ${edu.endDate}` : edu.endDate || edu.startDate}
                </p>
              </div>
            ))}
          </section>
        )}

        {certifications.length > 0 && (
          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-0.5 mb-1.5">
              Certifications
            </h2>
            <ul className="text-[11px] text-slate-800 space-y-0.5">
              {certifications.map((c) => (
                <li key={c.id}>
                  <span className="font-semibold text-slate-950">{c.name}</span> — {c.issuingOrganization}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* Custom Sections (e.g. Engineering Strengths) */}
      {customSections && customSections.length > 0 && customSections.map((sec) => (
        <section key={sec.id} className="mb-2">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-0.5 mb-1">
            {sec.title}
          </h2>
          <div className="text-[11px] text-slate-800 space-y-0.5">
            {sec.items.map((item, i) => (
              <div key={i} className="flex items-start gap-1">
                <span className="text-slate-500 font-bold">•</span>
                <span>{item.replace(/^[•\-\*]\s*/, '')}</span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};
