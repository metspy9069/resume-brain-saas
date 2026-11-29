import React from 'react';
import { Resume } from '../../core/types/resume';

interface TemplateProps {
  resume: Resume;
}

export const ModernClassic: React.FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, summary, experiences, educationList, projects, skills, certifications, languages, customSections, socialLinks } = resume;

  return (
    <div className="resume-sheet bg-white text-slate-900 font-sans p-8 sm:p-12 shadow-2xl rounded-sm max-w-[210mm] min-h-[297mm] mx-auto text-[13px] leading-relaxed print:p-0 print:shadow-none print:max-w-none print:w-full">
      {/* Header */}
      <header className="border-b-2 border-indigo-600 pb-4 mb-5">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-1">{personalInfo.fullName || 'Your Name'}</h1>
        <p className="text-base font-semibold text-indigo-700 tracking-wide mb-2">{personalInfo.jobTitle || 'Your Professional Title'}</p>
        
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
          {personalInfo.email && (
            <span className="flex items-center gap-1 font-medium text-slate-700">
              <span className="text-indigo-600">✉</span> {personalInfo.email}
            </span>
          )}
          {personalInfo.phone && (
            <span className="flex items-center gap-1">
              <span className="text-indigo-600">☎</span> {personalInfo.phone}
            </span>
          )}
          {personalInfo.location && (
            <span className="flex items-center gap-1">
              <span className="text-indigo-600">📍</span> {personalInfo.location}
            </span>
          )}
          {personalInfo.website && (
            <a href={personalInfo.website} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline">
              {personalInfo.website.replace(/^https?:\/\//, '')}
            </a>
          )}
          {socialLinks.map((link) => (
            <a key={link.id} href={link.url} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline">
              {link.platform}: {link.url.replace(/^https?:\/\/(www\.)?/, '')}
            </a>
          ))}
        </div>
      </header>

      {/* Summary */}
      {summary.summaryText && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-900 border-b border-slate-200 pb-1 mb-2">
            Professional Summary
          </h2>
          <p className="text-slate-700 leading-normal">{summary.summaryText}</p>
        </section>
      )}

      {/* Experience */}
      {experiences.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-900 border-b border-slate-200 pb-1 mb-3">
            Experience
          </h2>
          <div className="space-y-4">
            {experiences.map((exp) => (
              <div key={exp.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline mb-0.5">
                  <h3 className="font-bold text-slate-900 text-[14px]">{exp.position}</h3>
                  <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                    {exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-indigo-700 font-medium mb-1.5">
                  <span>{exp.company}</span>
                  {exp.location && <span className="text-slate-500">{exp.location}</span>}
                </div>
                <div className="text-slate-700 text-xs space-y-1">
                  {exp.description.split('\n').filter(Boolean).map((bullet, idx) => (
                    <div key={idx} className="flex items-start gap-1.5">
                      <span className="text-indigo-600 leading-none mt-1">•</span>
                      <span>{bullet.replace(/^[•\-\*]\s*/, '')}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-900 border-b border-slate-200 pb-1 mb-2.5">
            Core Competencies & Skills
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {skills.map((skill) => (
              <span
                key={skill.id}
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800 border border-slate-200"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-900 border-b border-slate-200 pb-1 mb-3">
            Key Projects
          </h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline mb-0.5">
                  <h3 className="font-bold text-slate-900 text-xs">
                    {proj.name} {proj.role && <span className="text-slate-500 font-normal">| {proj.role}</span>}
                  </h3>
                  {proj.link && (
                    <a href={proj.link} target="_blank" rel="noreferrer" className="text-xs text-indigo-600 hover:underline">
                      View Project ↗
                    </a>
                  )}
                </div>
                {proj.technologies && (
                  <p className="text-[11px] font-mono text-indigo-700 mb-1">{proj.technologies}</p>
                )}
                <div className="text-slate-700 text-xs space-y-1">
                  {proj.description.split('\n').filter(Boolean).map((bullet, idx) => (
                    <div key={idx} className="flex items-start gap-1.5">
                      <span className="text-indigo-600 leading-none mt-1">•</span>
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
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-900 border-b border-slate-200 pb-1 mb-2.5">
            Education
          </h2>
          <div className="space-y-2">
            {educationList.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline break-inside-avoid">
                <div>
                  <h3 className="font-bold text-slate-900 text-xs">
                    {edu.degree}
                    {edu.fieldOfStudy && !edu.degree.toLowerCase().includes(edu.fieldOfStudy.toLowerCase())
                      ? ` in ${edu.fieldOfStudy}`
                      : ''}
                  </h3>
                  <p className="text-xs text-slate-600">
                    {edu.institution}
                    {edu.location ? ` • ${edu.location}` : ''}
                  </p>
                  {edu.gpa && (
                    <p className="text-[11px] text-slate-500">
                      {edu.gpa.toLowerCase().includes('year') || edu.gpa.toLowerCase().includes('sem')
                        ? edu.gpa
                        : `GPA: ${edu.gpa}`}
                    </p>
                  )}
                </div>
                <span className="text-xs text-slate-500 font-medium whitespace-nowrap">
                  {edu.startDate && edu.endDate ? `${edu.startDate} – ${edu.endDate}` : edu.endDate || edu.startDate}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications & Languages */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {certifications.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-900 border-b border-slate-200 pb-1 mb-2">
              Certifications
            </h2>
            <ul className="space-y-1 text-xs text-slate-700">
              {certifications.map((cert) => (
                <li key={cert.id} className="flex justify-between">
                  <span className="font-medium text-slate-900">{cert.name}</span>
                  <span className="text-slate-500">{cert.issuingOrganization}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {languages.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-900 border-b border-slate-200 pb-1 mb-2">
              Languages
            </h2>
            <div className="flex flex-wrap gap-2 text-xs text-slate-700">
              {languages.map((lang) => (
                <span key={lang.id} className="font-medium text-slate-800">
                  {lang.name} <span className="text-slate-500 font-normal">({lang.proficiency})</span>
                </span>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Custom Sections */}
      {customSections.map((sec) => (
        <section key={sec.id} className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-900 border-b border-slate-200 pb-1 mb-2">
            {sec.title}
          </h2>
          <ul className="list-disc list-inside text-xs text-slate-700 space-y-1">
            {sec.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
};
