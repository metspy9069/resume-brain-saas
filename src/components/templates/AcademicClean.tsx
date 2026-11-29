import React from 'react';
import { Resume } from '../../core/types/resume';

interface TemplateProps {
  resume: Resume;
}

export const AcademicClean: React.FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, summary, experiences, educationList, projects, skills, certifications, languages, customSections, socialLinks } = resume;

  return (
    <div className="resume-sheet bg-white text-slate-900 font-serif p-8 sm:p-12 shadow-2xl rounded-sm max-w-[210mm] min-h-[297mm] mx-auto text-[13px] leading-relaxed print:p-0 print:shadow-none print:max-w-none print:w-full">
      {/* Header */}
      <header className="text-center mb-6 pb-2 border-b-2 border-slate-800">
        <h1 className="text-3xl font-bold text-slate-950 mb-1">{personalInfo.fullName || 'Academic Scholar'}</h1>
        <p className="text-sm italic text-slate-700 mb-2">{personalInfo.jobTitle || 'Researcher & Educator'}</p>
        <div className="flex flex-wrap justify-center gap-x-4 text-xs font-sans text-slate-600">
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.email && <span>• {personalInfo.email}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.website && <span>• <a href={personalInfo.website} target="_blank" rel="noreferrer" className="underline">{personalInfo.website.replace(/^https?:\/\//, '')}</a></span>}
        </div>
      </header>

      {/* Summary / Research Interests */}
      {summary.summaryText && (
        <section className="mb-5">
          <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-2">
            Research Interests & Overview
          </h2>
          <p className="text-slate-800 text-xs leading-relaxed">{summary.summaryText}</p>
        </section>
      )}

      {/* Education (First in Academic CVs) */}
      {educationList.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-3">
            Education
          </h2>
          <div className="space-y-3">
            {educationList.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline break-inside-avoid">
                <div>
                  <h3 className="font-bold text-slate-950 text-xs">
                    {edu.degree}
                    {edu.fieldOfStudy && !edu.degree.toLowerCase().includes(edu.fieldOfStudy.toLowerCase()) ? ` in ${edu.fieldOfStudy}` : ''}
                  </h3>
                  <p className="text-xs text-slate-800 italic">
                    {edu.institution}
                    {edu.location ? `, ${edu.location}` : ''}
                  </p>
                  {edu.gpa && (
                    <p className="text-xs text-slate-600">
                      {edu.gpa.toLowerCase().includes('year') || edu.gpa.toLowerCase().includes('sem') ? edu.gpa : `GPA: ${edu.gpa}`}
                    </p>
                  )}
                </div>
                <span className="text-xs font-sans text-slate-600 whitespace-nowrap">
                  {edu.startDate && edu.endDate ? `${edu.startDate} – ${edu.endDate}` : edu.endDate || edu.startDate}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Academic Appointments & Research Experience */}
      {experiences.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-3">
            Academic & Professional Experience
          </h2>
          <div className="space-y-4">
            {experiences.map((exp) => (
              <div key={exp.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline font-bold text-slate-950 text-xs">
                  <span>{exp.position}, <span className="font-normal italic">{exp.company}</span></span>
                  <span className="text-xs font-sans font-normal text-slate-600">{exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate}</span>
                </div>
                {exp.location && <p className="text-[11px] font-sans text-slate-500 mb-1">{exp.location}</p>}
                <div className="text-slate-800 text-xs space-y-1">
                  {exp.description.split('\n').filter(Boolean).map((b, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="font-sans text-slate-400">•</span>
                      <span>{b.replace(/^[•\-\*]\s*/, '')}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Publications / Research Projects */}
      {projects.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-2.5">
            Key Projects & Systems
          </h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id} className="break-inside-avoid text-xs text-slate-800">
                <div className="flex justify-between items-baseline mb-0.5">
                  <p className="font-bold text-slate-950">{proj.name} {proj.role && <span className="font-normal italic">({proj.role})</span>}</p>
                  {proj.link && <a href={proj.link} target="_blank" rel="noreferrer" className="text-slate-600 underline">View ↗</a>}
                </div>
                {proj.technologies && <p className="text-[11px] font-sans text-slate-500 mb-1">Technologies: {proj.technologies}</p>}
                <div className="text-slate-700 space-y-1">
                  {proj.description.split('\n').filter(Boolean).map((bullet, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="font-sans text-slate-400">•</span>
                      <span>{bullet.replace(/^[•\-\*]\s*/, '')}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Honors, Certifications, Languages */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        {skills.length > 0 && (
          <section>
            <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-2">
              Areas of Expertise
            </h2>
            <p className="text-xs font-sans text-slate-800 leading-relaxed">
              {skills.map(s => s.name).join('; ')}
            </p>
          </section>
        )}

        {certifications.length > 0 && (
          <section>
            <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-2">
              Credentials & Fellowships
            </h2>
            <ul className="text-xs text-slate-700 space-y-1">
              {certifications.map(c => (
                <li key={c.id}>
                  <span className="font-semibold">{c.name}</span> ({c.issuingOrganization})
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* Custom Sections (e.g. Engineering Strengths) */}
      {customSections && customSections.length > 0 && customSections.map((sec) => (
        <section key={sec.id} className="mb-4">
          <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-2">
            {sec.title}
          </h2>
          <div className="text-xs text-slate-700 space-y-1">
            {sec.items.map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="font-sans text-slate-400">•</span>
                <span>{item.replace(/^[•\-\*]\s*/, '')}</span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};
