import React from 'react';
import { Resume, TemplateId } from '../../core/types/resume';
import { ModernClassic } from './ModernClassic';
import { ExecutiveMinimal } from './ExecutiveMinimal';
import { TechModern } from './TechModern';
import { TechSpecialist } from './TechSpecialist';
import { AcademicClean } from './AcademicClean';
import { AcademicCv } from './AcademicCv';
import { CreativeProfessional } from './CreativeProfessional';

interface TemplateRendererProps {
  resume: Resume;
}

export const TemplateRenderer: React.FC<TemplateRendererProps> = ({ resume }) => {
  switch (resume.templateId) {
    case 'executive_minimal':
      return <ExecutiveMinimal resume={resume} />;
    case 'tech_modern':
      return <TechModern resume={resume} />;
    case 'tech_specialist':
      return <TechSpecialist resume={resume} />;
    case 'academic_clean':
      return <AcademicClean resume={resume} />;
    case 'academic_cv':
      return <AcademicCv resume={resume} />;
    case 'creative_professional':
      return <CreativeProfessional resume={resume} />;
    case 'modern_classic':
    default:
      return <ModernClassic resume={resume} />;
  }
};

export interface TemplateMeta {
  id: TemplateId;
  name: string;
  tagline: string;
  category: 'ATS Clean' | 'Executive' | 'Technical' | 'Academic' | 'Creative';
  badgeColor: string;
}

export const ALL_TEMPLATES: TemplateMeta[] = [
  {
    id: 'modern_classic',
    name: 'Modern Classic',
    tagline: 'Recruiter-tested indigo ATS hierarchy with categorized skill chips.',
    category: 'ATS Clean',
    badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  },
  {
    id: 'executive_minimal',
    name: 'Executive Minimal',
    tagline: 'Slate monochrome with dignified typography for director & VP roles.',
    category: 'Executive',
    badgeColor: 'bg-slate-500/10 text-slate-300 border-slate-500/20',
  },
  {
    id: 'tech_modern',
    name: 'Tech Modern',
    tagline: 'Emerald accents, monospace tags, and GitHub project pills for engineers.',
    category: 'Technical',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  },
  {
    id: 'tech_specialist',
    name: 'Tech Specialist',
    tagline: 'High-density skills matrix & architecture focus for systems architects.',
    category: 'Technical',
    badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  },
  {
    id: 'academic_clean',
    name: 'Academic Clean',
    tagline: 'Education-first research format with formal scholarly hierarchy.',
    category: 'Academic',
    badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  },
  {
    id: 'academic_cv',
    name: 'Academic CV',
    tagline: 'Comprehensive multi-page academic curriculum vitae for professors.',
    category: 'Academic',
    badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  },
  {
    id: 'creative_professional',
    name: 'Creative Pro',
    tagline: 'Gradient accent banner with visual balance for PMs & creative directors.',
    category: 'Creative',
    badgeColor: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
  },
];
