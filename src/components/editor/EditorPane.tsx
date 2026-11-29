import React, { useState } from 'react';
import { Resume, Experience, Education, Project, Skill, Certification, Language } from '../../core/types/resume';
import { improveWithAI } from '../../core/services/aiService';
import { AiBulletModal } from './AiBulletModal';
import {
  User,
  Briefcase,
  GraduationCap,
  Wrench,
  FolderGit2,
  Award,
  Sparkles,
  Plus,
  Trash2,
} from 'lucide-react';

interface EditorPaneProps {
  resume: Resume;
  onChange: (updated: Resume) => void;
}

export const EditorPane: React.FC<EditorPaneProps> = ({ resume, onChange }) => {
  const [activeTab, setActiveTab] = useState<'info' | 'summary' | 'exp' | 'edu' | 'skills' | 'proj' | 'certs'>('info');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [newSkillText, setNewSkillText] = useState('');
  const [bulletModal, setBulletModal] = useState<{
    isOpen: boolean;
    expIndex: number;
    originalText: string;
    context: string;
  }>({
    isOpen: false,
    expIndex: 0,
    originalText: '',
    context: '',
  });

  const openBulletModal = (idx: number) => {
    const exp = resume.experiences[idx];
    if (!exp || !exp.description.trim()) return;
    setBulletModal({
      isOpen: true,
      expIndex: idx,
      originalText: exp.description,
      context: `${exp.position} at ${exp.company}`,
    });
  };

  const handleApplyBulletImprovement = (newText: string) => {
    const updated = [...resume.experiences];
    if (updated[bulletModal.expIndex]) {
      updated[bulletModal.expIndex] = {
        ...updated[bulletModal.expIndex],
        description: newText,
      };
      onChange({ ...resume, experiences: updated });
    }
  };

  const updatePersonalInfo = (field: keyof typeof resume.personalInfo, value: string) => {
    onChange({
      ...resume,
      personalInfo: { ...resume.personalInfo, [field]: value },
    });
  };

  const updateSummary = (text: string) => {
    onChange({
      ...resume,
      summary: { summaryText: text },
    });
  };

  const handleAiPolishSummary = async () => {
    if (!resume.summary.summaryText.trim()) return;
    setIsAiLoading(true);
    try {
      const res = await improveWithAI({
        type: 'summary',
        text: resume.summary.summaryText,
        context: resume.personalInfo.jobTitle,
        resume,
      });
      if (res.success && res.improvedText) {
        updateSummary(res.improvedText);
      }
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleAiPolishBullet = async (expIndex: number) => {
    const exp = resume.experiences[expIndex];
    if (!exp || !exp.description.trim()) return;
    setIsAiLoading(true);
    try {
      const lines = exp.description.split('\n');
      const polishedLines = await Promise.all(
        lines.map(async (l) => {
          if (!l.trim()) return l;
          const res = await improveWithAI({
            type: 'bullet',
            text: l,
            context: `${exp.position} at ${exp.company}`,
          });
          return res.improvedText || l;
        })
      );
      const updatedExperiences = [...resume.experiences];
      updatedExperiences[expIndex] = {
        ...exp,
        description: polishedLines.join('\n'),
      };
      onChange({ ...resume, experiences: updatedExperiences });
    } finally {
      setIsAiLoading(false);
    }
  };

  // Experience handlers
  const addExperience = () => {
    const newExp: Experience = {
      id: `exp_${Date.now()}`,
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      isCurrent: true,
      description: '• Spearheaded initiatives resulting in measurable business outcomes.',
    };
    onChange({ ...resume, experiences: [newExp, ...resume.experiences] });
  };

  const updateExperience = (index: number, updated: Partial<Experience>) => {
    const list = [...resume.experiences];
    list[index] = { ...list[index], ...updated };
    onChange({ ...resume, experiences: list });
  };

  const removeExperience = (index: number) => {
    const list = resume.experiences.filter((_, i) => i !== index);
    onChange({ ...resume, experiences: list });
  };

  // Education handlers
  const addEducation = () => {
    const newEdu: Education = {
      id: `edu_${Date.now()}`,
      institution: '',
      degree: '',
      fieldOfStudy: '',
      location: '',
      startDate: '',
      endDate: '',
      gpa: '',
    };
    onChange({ ...resume, educationList: [...resume.educationList, newEdu] });
  };

  const updateEducation = (index: number, updated: Partial<Education>) => {
    const list = [...resume.educationList];
    list[index] = { ...list[index], ...updated };
    onChange({ ...resume, educationList: list });
  };

  const removeEducation = (index: number) => {
    const list = resume.educationList.filter((_, i) => i !== index);
    onChange({ ...resume, educationList: list });
  };

  // Projects handlers
  const addProject = () => {
    const newProj: Project = {
      id: `proj_${Date.now()}`,
      name: '',
      role: '',
      description: '',
      technologies: '',
      link: '',
    };
    onChange({ ...resume, projects: [...resume.projects, newProj] });
  };

  const updateProject = (index: number, updated: Partial<Project>) => {
    const list = [...resume.projects];
    list[index] = { ...list[index], ...updated };
    onChange({ ...resume, projects: list });
  };

  const removeProject = (index: number) => {
    const list = resume.projects.filter((_, i) => i !== index);
    onChange({ ...resume, projects: list });
  };

  // Skills handlers
  const addSkill = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed || resume.skills.some((s) => s.name.toLowerCase() === trimmed.toLowerCase())) return;
    const newSkill: Skill = {
      id: `sk_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`,
      name: trimmed,
      level: 'Advanced',
    };
    onChange({ ...resume, skills: [...resume.skills, newSkill] });
    setNewSkillText('');
  };

  const removeSkill = (id: string) => {
    onChange({ ...resume, skills: resume.skills.filter((s) => s.id !== id) });
  };

  // Certifications & Languages
  const addCertification = () => {
    const newCert: Certification = {
      id: `cert_${Date.now()}`,
      name: '',
      issuingOrganization: '',
      issueDate: '',
      expiryDate: '',
      credentialId: '',
      credentialUrl: '',
    };
    onChange({ ...resume, certifications: [...resume.certifications, newCert] });
  };

  const updateCertification = (index: number, updated: Partial<Certification>) => {
    const list = [...resume.certifications];
    list[index] = { ...list[index], ...updated };
    onChange({ ...resume, certifications: list });
  };

  const removeCertification = (index: number) => {
    onChange({ ...resume, certifications: resume.certifications.filter((_, i) => i !== index) });
  };

  const addLanguage = () => {
    const newLang: Language = {
      id: `lang_${Date.now()}`,
      name: '',
      proficiency: 'Professional',
    };
    onChange({ ...resume, languages: [...resume.languages, newLang] });
  };

  const removeLanguage = (id: string) => {
    onChange({ ...resume, languages: resume.languages.filter((l) => l.id !== id) });
  };

  interface NavItem {
    id: 'info' | 'summary' | 'exp' | 'skills' | 'edu' | 'proj' | 'certs';
    label: string;
    icon: any;
    count?: number;
  }

  const navItems: NavItem[] = [
    { id: 'info', label: 'Contact', icon: User },
    { id: 'summary', label: 'Summary', icon: Sparkles },
    { id: 'exp', label: 'Experience', icon: Briefcase, count: resume.experiences.length },
    { id: 'skills', label: 'Skills', icon: Wrench, count: resume.skills.length },
    { id: 'edu', label: 'Education', icon: GraduationCap, count: resume.educationList.length },
    { id: 'proj', label: 'Projects', icon: FolderGit2, count: resume.projects.length },
    { id: 'certs', label: 'Certs & More', icon: Award },
  ];

  return (
    <div className="flex flex-col h-full bg-slate-900 border-r border-slate-800 text-slate-100">
      {/* Navigation Bar */}
      <div className="flex items-center overflow-x-auto no-scrollbar border-b border-slate-800 bg-slate-950/40 px-3 py-2 gap-1 shrink-0">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
              {item.count !== undefined && item.count > 0 && (
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${isActive ? 'bg-indigo-800 text-indigo-100' : 'bg-slate-800 text-slate-300'}`}>
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Editor Content Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
        {/* Contact Info Tab */}
        {activeTab === 'info' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-1">Personal Contact Details</h2>
              <p className="text-xs text-slate-400">Accurate contact information is essential for ATS candidate parsing</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Full Legal Name</label>
                <input
                  type="text"
                  value={resume.personalInfo.fullName}
                  onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
                  placeholder="e.g. Alex Vance"
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Target Job Title</label>
                <input
                  type="text"
                  value={resume.personalInfo.jobTitle}
                  onChange={(e) => updatePersonalInfo('jobTitle', e.target.value)}
                  placeholder="e.g. Senior Software Architect"
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
                <input
                  type="email"
                  value={resume.personalInfo.email}
                  onChange={(e) => updatePersonalInfo('email', e.target.value)}
                  placeholder="e.g. alex@example.com"
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={resume.personalInfo.phone}
                  onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                  placeholder="e.g. +1 (555) 019-2834"
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Location (City, State/Country)</label>
                <input
                  type="text"
                  value={resume.personalInfo.location}
                  onChange={(e) => updatePersonalInfo('location', e.target.value)}
                  placeholder="e.g. San Francisco, CA"
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Portfolio / Website</label>
                <input
                  type="url"
                  value={resume.personalInfo.website}
                  onChange={(e) => updatePersonalInfo('website', e.target.value)}
                  placeholder="e.g. https://alexvance.dev"
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* Summary Tab */}
        {activeTab === 'summary' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-1">Professional Executive Summary</h2>
                <p className="text-xs text-slate-400">A concise 3-4 sentence hook summarizing your career impact and core strengths</p>
              </div>

              <button
                onClick={handleAiPolishSummary}
                disabled={isAiLoading || !resume.summary.summaryText.trim()}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-xs font-semibold text-white transition flex items-center gap-1.5 shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {isAiLoading ? 'Polishing...' : 'Polish with AI'}
              </button>
            </div>

            <textarea
              value={resume.summary.summaryText}
              onChange={(e) => updateSummary(e.target.value)}
              rows={6}
              placeholder="e.g. Results-driven systems engineer with 8+ years of experience leading cross-functional teams..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 leading-relaxed font-sans"
            />
          </div>
        )}

        {/* Work Experience Tab */}
        {activeTab === 'exp' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-1">Professional Experience</h2>
                <p className="text-xs text-slate-400">List in reverse chronological order with action-driven bullet points</p>
              </div>
              <button
                onClick={addExperience}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" /> Add Role
              </button>
            </div>

            <div className="space-y-4">
              {resume.experiences.map((exp, idx) => (
                <div key={exp.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                    <span className="text-xs font-bold text-indigo-400">Position #{idx + 1}</span>
                    <button
                      onClick={() => removeExperience(idx)}
                      className="p-1 text-slate-400 hover:text-rose-400 rounded transition"
                      title="Delete experience"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Company</label>
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => updateExperience(idx, { company: e.target.value })}
                        placeholder="Company name"
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Position / Title</label>
                      <input
                        type="text"
                        value={exp.position}
                        onChange={(e) => updateExperience(idx, { position: e.target.value })}
                        placeholder="e.g. Lead Engineer"
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Start Date</label>
                      <input
                        type="text"
                        value={exp.startDate}
                        onChange={(e) => updateExperience(idx, { startDate: e.target.value })}
                        placeholder="e.g. 2021"
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">End Date</label>
                      <input
                        type="text"
                        disabled={exp.isCurrent}
                        value={exp.isCurrent ? 'Present' : exp.endDate}
                        onChange={(e) => updateExperience(idx, { endDate: e.target.value })}
                        placeholder="e.g. 2024"
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 disabled:opacity-50"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id={`current_${exp.id}`}
                      checked={exp.isCurrent}
                      onChange={(e) => updateExperience(idx, { isCurrent: e.target.checked })}
                      className="rounded bg-slate-900 border-slate-700 text-indigo-600 focus:ring-0"
                    />
                    <label htmlFor={`current_${exp.id}`} className="text-xs text-slate-400 cursor-pointer">
                      I currently work in this role
                    </label>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-[11px] font-medium text-slate-400">
                        Bullet Points (One per line)
                      </label>
                      <button
                        onClick={() => openBulletModal(idx)}
                        disabled={!exp.description.trim()}
                        className="text-[11px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition"
                      >
                        <Sparkles className="w-3 h-3" /> Enhance with Power Verbs
                      </button>
                    </div>
                    <textarea
                      value={exp.description}
                      onChange={(e) => updateExperience(idx, { description: e.target.value })}
                      rows={4}
                      placeholder="• Spearheaded development of..."
                      className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 font-sans"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills Tab */}
        {activeTab === 'skills' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-1">Core Competencies & Skills</h2>
              <p className="text-xs text-slate-400">Target 8-15 core skills that match your industry keywords</p>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={newSkillText}
                onChange={(e) => setNewSkillText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addSkill(newSkillText);
                  }
                }}
                placeholder="Type a skill and press Enter (e.g. React, Docker, Python)..."
                className="flex-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
              />
              <button
                onClick={() => addSkill(newSkillText)}
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition"
              >
                Add
              </button>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {resume.skills.map((skill) => (
                <span
                  key={skill.id}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs bg-slate-950 border border-slate-800 text-slate-200 group"
                >
                  {skill.name}
                  <button
                    onClick={() => removeSkill(skill.id)}
                    className="text-slate-500 hover:text-rose-400 transition"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Education Tab */}
        {activeTab === 'edu' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-1">Education & Degrees</h2>
                <p className="text-xs text-slate-400">List universities, colleges, and degrees</p>
              </div>
              <button
                onClick={addEducation}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" /> Add Degree
              </button>
            </div>

            <div className="space-y-4">
              {resume.educationList.map((edu, idx) => (
                <div key={edu.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                    <span className="text-xs font-bold text-indigo-400">Degree #{idx + 1}</span>
                    <button
                      onClick={() => removeEducation(idx)}
                      className="p-1 text-slate-400 hover:text-rose-400 rounded transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Institution</label>
                      <input
                        type="text"
                        value={edu.institution}
                        onChange={(e) => updateEducation(idx, { institution: e.target.value })}
                        placeholder="e.g. UC Berkeley"
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Degree Type</label>
                      <input
                        type="text"
                        value={edu.degree}
                        onChange={(e) => updateEducation(idx, { degree: e.target.value })}
                        placeholder="e.g. Bachelor of Science"
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Field of Study</label>
                      <input
                        type="text"
                        value={edu.fieldOfStudy}
                        onChange={(e) => updateEducation(idx, { fieldOfStudy: e.target.value })}
                        placeholder="e.g. Computer Science"
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Graduation Year / Period</label>
                      <input
                        type="text"
                        value={edu.endDate}
                        onChange={(e) => updateEducation(idx, { endDate: e.target.value })}
                        placeholder="e.g. 2022"
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects Tab */}
        {activeTab === 'proj' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-1">Key Projects & Open Source</h2>
                <p className="text-xs text-slate-400">Showcase technical mastery and measurable outcomes</p>
              </div>
              <button
                onClick={addProject}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" /> Add Project
              </button>
            </div>

            <div className="space-y-4">
              {resume.projects.map((proj, idx) => (
                <div key={proj.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                    <span className="text-xs font-bold text-indigo-400">Project #{idx + 1}</span>
                    <button
                      onClick={() => removeProject(idx)}
                      className="p-1 text-slate-400 hover:text-rose-400 rounded transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Project Name</label>
                      <input
                        type="text"
                        value={proj.name}
                        onChange={(e) => updateProject(idx, { name: e.target.value })}
                        placeholder="e.g. ResilientFlow KV"
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Role</label>
                      <input
                        type="text"
                        value={proj.role}
                        onChange={(e) => updateProject(idx, { role: e.target.value })}
                        placeholder="e.g. Creator / Lead"
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Technologies Used</label>
                      <input
                        type="text"
                        value={proj.technologies}
                        onChange={(e) => updateProject(idx, { technologies: e.target.value })}
                        placeholder="e.g. Go, Raft, Docker, gRPC"
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Project / Demo Link</label>
                      <input
                        type="url"
                        value={proj.link}
                        onChange={(e) => updateProject(idx, { link: e.target.value })}
                        placeholder="e.g. https://github.com/..."
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">
                      Key Highlights & Impact (Bullets, one per line)
                    </label>
                    <textarea
                      value={proj.description}
                      onChange={(e) => updateProject(idx, { description: e.target.value })}
                      rows={4}
                      placeholder="• Spearheaded architecture...&#10;• Built high-performance API endpoints..."
                      className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 leading-relaxed font-sans"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications & Additional Sections Tab */}
        {activeTab === 'certs' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            {/* Custom Sections (e.g. Engineering Strengths) */}
            {resume.customSections && resume.customSections.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-bold text-white uppercase tracking-wider">Custom Sections & Strengths</h2>
                </div>
                <div className="space-y-4">
                  {resume.customSections.map((sec, secIdx) => (
                    <div key={sec.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                        <input
                          type="text"
                          value={sec.title}
                          onChange={(e) => {
                            const updated = [...resume.customSections];
                            updated[secIdx] = { ...sec, title: e.target.value };
                            onChange({ ...resume, customSections: updated });
                          }}
                          className="bg-transparent font-bold text-xs text-indigo-400 focus:outline-none border-b border-indigo-500/40 pb-0.5"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">
                          Key Strengths / Bullet Points (One per line)
                        </label>
                        <textarea
                          value={sec.items.join('\n')}
                          onChange={(e) => {
                            const updated = [...resume.customSections];
                            updated[secIdx] = { ...sec, items: e.target.value.split('\n').filter(Boolean) };
                            onChange({ ...resume, customSections: updated });
                          }}
                          rows={4}
                          className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 leading-relaxed font-sans"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-bold text-white uppercase tracking-wider">Certifications & Licenses</h2>
                <button
                  onClick={addCertification}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Cert
                </button>
              </div>

              <div className="space-y-3">
                {resume.certifications.map((c, idx) => (
                  <div key={c.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-3">
                    <input
                      type="text"
                      value={c.name}
                      onChange={(e) => updateCertification(idx, { name: e.target.value })}
                      placeholder="Certification name"
                      className="flex-1 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                    />
                    <input
                      type="text"
                      value={c.issuingOrganization}
                      onChange={(e) => updateCertification(idx, { issuingOrganization: e.target.value })}
                      placeholder="Issuing Org (e.g. AWS)"
                      className="w-36 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                    />
                    <button
                      onClick={() => removeCertification(idx)}
                      className="text-slate-400 hover:text-rose-400 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-bold text-white uppercase tracking-wider">Languages</h2>
                <button
                  onClick={addLanguage}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Language
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {resume.languages.map((l) => (
                  <span
                    key={l.id}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200"
                  >
                    <span>{l.name} ({l.proficiency})</span>
                    <button onClick={() => removeLanguage(l.id)} className="text-slate-500 hover:text-rose-400">×</button>
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <AiBulletModal
        isOpen={bulletModal.isOpen}
        onClose={() => setBulletModal((prev) => ({ ...prev, isOpen: false }))}
        originalText={bulletModal.originalText}
        context={bulletModal.context}
        onApply={handleApplyBulletImprovement}
      />
    </div>
  );
};
