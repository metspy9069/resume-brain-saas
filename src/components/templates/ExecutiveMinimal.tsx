import React from 'react';
import { Resume } from '../../core/types/resume';

interface TemplateProps {
  resume: Resume;
}

export const ExecutiveMinimal: React.FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, summary, experiences, educationList, projects, skills, certifications, languages, customSections, socialLinks } = resume;

  return (
    <div className="resume-sheet bg-white text-slate-900 font-serif p-8 sm:p-12 shadow-2xl rounded-sm max-w-[210mm] min-h-[297mm] mx-auto text-[13px] leading-relaxed print:p-0 print:shadow-none print:max-w-none print:w-full">
      {/* Header */}
      <header className="text-center border-b border-slate-900 pb-4 mb-6">
        <h1 className="text-3xl font-bold tracking-normal uppercase text-slate-950 mb-1">{personalInfo.fullName || 'Your Name'}</h1>
        <p className="text-sm font-sans tracking-widest uppercase text-slate-600 mb-3">{personalInfo.jobTitle || 'Executive Title'}</p>
        
        <div className="flex flex-wrap justify-center items-center gap-x-4 text-xs font-sans text-slate-600">
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.email && <span>• {personalInfo.email}</span>}
          {personalInfo.website && (
            <span>• <a href={personalInfo.website} target="_blank" rel="noreferrer" className="text-slate-900 underline">{personalInfo.website.replace(/^https?:\/\//, '')}</a></span>
          )}
          {socialLinks.map((link) => (
            <span key={link.id}>• <a href={link.url} target="_blank" rel="noreferrer" className="text-slate-900 underline">{link.platform}</a></span>
          ))}
        </div>
      </header>

      {/* Summary */}
      {summary.summaryText && (
        <section className="mb-5">
          <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-2">
            Executive Summary
          </h2>
          <p className="text-slate-800 font-serif text-[13px] leading-relaxed">{summary.summaryText}</p>
        </section>
      )}

      {/* Experience */}
      {experiences.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-3">
            Professional Experience
          </h2>
          <div className="space-y-4">
            {experiences.map((exp) => (
              <div key={exp.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline mb-0.5">
                  <h3 className="font-bold text-slate-950 text-sm">{exp.company}</h3>
                  <span className="text-xs font-sans text-slate-600">
                    {exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate}
                  </span>
                </div>
                <div className="flex justify-between text-xs font-sans italic text-slate-700 mb-1.5">
                  <span>{exp.position}</span>
                  {exp.location && <span>{exp.location}</span>}
                </div>
                <div className="text-slate-800 text-xs font-serif space-y-1">
                  {exp.description.split('\n').filter(Boolean).map((bullet, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="text-slate-400 font-sans">•</span>
                      <span>{bullet.replace(/^[•\-\*]\s*/, '')}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {educationList.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-2.5">
            Education
          </h2>
          <div className="space-y-2">
            {educationList.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline break-inside-avoid">
                <div>
                  <h3 className="font-bold text-slate-950 text-xs">{edu.institution}</h3>
                  <p className="text-xs font-sans italic text-slate-700">
                    {edu.degree}
                    {edu.fieldOfStudy && !edu.degree.toLowerCase().includes(edu.fieldOfStudy.toLowerCase()) ? ` in ${edu.fieldOfStudy}` : ''}
                  </p>
                  {edu.gpa && (
                    <p className="text-[11px] font-sans text-slate-500">
                      {edu.gpa.toLowerCase().includes('year') || edu.gpa.toLowerCase().includes('sem') ? edu.gpa : `GPA: ${edu.gpa}`}
                    </p>
                  )}
                </div>
                <span className="text-xs font-sans text-slate-600">
                  {edu.startDate && edu.endDate ? `${edu.startDate} – ${edu.endDate}` : edu.endDate || edu.startDate}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-2">
            Executive Competencies & Areas of Expertise
          </h2>
          <p className="text-xs font-sans text-slate-800 leading-relaxed">
            {skills.map((s) => s.name).join('  •  ')}
          </p>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-2.5">
            Key Initiatives & Projects
          </h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline mb-0.5">
                  <h3 className="font-bold text-slate-950 text-xs">{proj.name} {proj.role && <span className="font-normal italic">({proj.role})</span>}</h3>
                  {proj.link && <a href={proj.link} target="_blank" rel="noreferrer" className="text-xs font-sans text-slate-600 underline">Link ↗</a>}
                </div>
                {proj.technologies && <p className="text-[11px] font-sans text-slate-600 mb-1">{proj.technologies}</p>}
                <div className="text-xs font-serif text-slate-800 space-y-1">
                  {proj.description.split('\n').filter(Boolean).map((bullet, idx) => (
                    <div key={idx} className="flex items-start gap-1.5">
                      <span className="text-slate-500">•</span>
                      <span>{bullet.replace(/^[•\-\*]\s*/, '')}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications & Languages */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        {certifications.length > 0 && (
          <section>
            <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-2">
              Credentials
            </h2>
            <ul className="text-xs font-sans text-slate-700 space-y-1">
              {certifications.map((c) => (
                <li key={c.id}>
                  <span className="font-medium text-slate-900">{c.name}</span> — {c.issuingOrganization}
                </li>
              ))}
            </ul>
          </section>
        )}

        {languages.length > 0 && (
          <section>
            <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-2">
              Languages
            </h2>
            <p className="text-xs font-sans text-slate-700">
              {languages.map((l) => `${l.name} (${l.proficiency})`).join(', ')}
            </p>
          </section>
        )}
      </div>

      {/* Custom Sections (e.g. Engineering Strengths) */}
      {customSections && customSections.length > 0 && customSections.map((sec) => (
        <section key={sec.id} className="mb-4">
          <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-2">
            {sec.title}
          </h2>
          <div className="text-xs font-serif text-slate-800 space-y-1">
            {sec.items.map((item, i) => (
              <div key={i} className="flex items-start gap-1.5">
                <span className="text-slate-500">•</span>
                <span>{item.replace(/^[•\-\*]\s*/, '')}</span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};
