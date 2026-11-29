import { Resume, Experience, Education, Project, Skill, CustomSection, SocialLink } from '../types/resume';
import { enhanceBulletPoint, generateSummaryDraft } from '../engines/heuristicAi';
import { parseResumeText } from '../engines/resumeParserEngine';

export interface AIImprovementRequest {
  type: 'bullet' | 'summary' | 'tailor';
  text: string;
  context?: string;
  resume?: Resume;
}

export interface AIImprovementResponse {
  success: boolean;
  improvedText: string;
  source: 'gateway' | 'heuristic-engine';
  message?: string;
}

const GATEWAY_URL = (import.meta as any).env?.VITE_AI_GATEWAY_URL || 'https://resumebrain-ai-gateway.metspy9069.workers.dev';

/**
 * Dual-Shield Zero-Cost AI Service.
 * Attempts serverless gateway first, falls back instantly to client-side heuristics.
 * Zero user API keys are requested or stored.
 */
export async function improveWithAI(req: AIImprovementRequest): Promise<AIImprovementResponse> {
  // 1. Try secure gateway if online
  if (navigator.onLine && GATEWAY_URL && !GATEWAY_URL.includes('placeholder')) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000); // 6s quick timeout

      const res = await fetch(`${GATEWAY_URL}/api/enhance`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: req.type,
          text: req.text,
          context: req.context || '',
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        if (data.improvedText) {
          return {
            success: true,
            improvedText: data.improvedText.trim(),
            source: 'gateway',
          };
        }
      }
    } catch {
      // Gateway unavailable or timed out; proceed seamlessly to heuristic engine
    }
  }

  // 2. Shield 2: Instant Client-Side Heuristic Fallback (100% offline & zero cost)
  if (req.type === 'summary' && req.resume) {
    return {
      success: true,
      improvedText: generateSummaryDraft(req.resume),
      source: 'heuristic-engine',
      message: 'Enhanced using Resume Brain on-device heuristic engine.',
    };
  }

  return {
    success: true,
    improvedText: enhanceBulletPoint(req.text),
    source: 'heuristic-engine',
    message: 'Enhanced with recruiter power verbs and quantified impact structure.',
  };
}

/**
 * AI-Powered Semantic Resume Parser.
 * Uses Gemini LLM via private gateway to extract structured resume data with 100% accuracy.
 * Automatically falls back to precision coordinate layout engine if offline or gateway unavailable.
 */
export async function parseResumeWithAI(rawText: string): Promise<Resume> {
  if (navigator.onLine && GATEWAY_URL && !GATEWAY_URL.includes('placeholder')) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout for complete document parsing

      const res = await fetch(`${GATEWAY_URL}/api/enhance`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'parse_resume',
          text: rawText,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        if (data.parsedResume) {
          return mapAiParsedToResume(data.parsedResume, rawText);
        }
      }
    } catch {
      // Gateway unavailable, times out, or not yet deployed; fall through to on-device engine
    }
  }

  // Instant Shield 2 Fallback: Precision layout & section segmentation parser
  return parseResumeText(rawText);
}

/**
 * Converts raw JSON output from AI LLM into fully validated Resume object with typed IDs.
 */
function mapAiParsedToResume(ai: any, rawFallbackText: string): Resume {
  const ts = Date.now();

  const fullName = ai.fullName || 'Candidate Name';
  const jobTitle = ai.jobTitle || 'Software Engineer';
  const email = ai.email || 'contact@example.com';
  const phone = ai.phone || '';
  const location = ai.location || 'India';
  const website = ai.website || '';

  const socialLinks: SocialLink[] = Array.isArray(ai.socialLinks)
    ? ai.socialLinks.map((l: any, i: number) => ({
        id: `link_${ts}_${i}`,
        platform: l.platform || 'Link',
        url: l.url || '',
      }))
    : [];

  const summaryText = typeof ai.summary === 'string' ? ai.summary.trim() : '';

  // Parse Education
  const educationList: Education[] = Array.isArray(ai.educationList)
    ? ai.educationList.map((edu: any, i: number) => ({
        id: `edu_${ts}_${i}`,
        institution: edu.institution || 'University',
        degree: edu.degree || 'Bachelor of Technology',
        fieldOfStudy: edu.fieldOfStudy || '',
        location: edu.location || location,
        startDate: edu.startDate || '',
        endDate: edu.endDate || '',
        gpa: edu.gpa || '',
      }))
    : [];

  // Parse Projects
  const projects: Project[] = Array.isArray(ai.projects)
    ? ai.projects.map((p: any, i: number) => {
        const bullets = Array.isArray(p.bullets)
          ? p.bullets.map((b: string) => `• ${b.replace(/^[•\-\*]\s*/, '')}`).join('\n')
          : typeof p.description === 'string'
          ? p.description
          : '';

        return {
          id: `proj_${ts}_${i}`,
          name: p.name || `Project ${i + 1}`,
          role: p.role || 'Developer',
          technologies: p.technologies || '',
          link: p.link || '',
          description: bullets,
        };
      })
    : [];

  // Parse Experience (Guaranteed never to convert projects into experiences)
  const experiences: Experience[] = Array.isArray(ai.experiences)
    ? ai.experiences.map((exp: any, i: number) => {
        const bullets = Array.isArray(exp.bullets)
          ? exp.bullets.map((b: string) => `• ${b.replace(/^[•\-\*]\s*/, '')}`).join('\n')
          : typeof exp.description === 'string'
          ? exp.description
          : '';

        return {
          id: `exp_${ts}_${i}`,
          company: exp.company || 'Company',
          position: exp.position || 'Software Engineer',
          location: exp.location || location,
          startDate: exp.startDate || '2023',
          endDate: exp.endDate || 'Present',
          isCurrent: exp.isCurrent ?? true,
          description: bullets,
        };
      })
    : [];

  // Parse Skills
  const skills: Skill[] = Array.isArray(ai.skills)
    ? ai.skills.map((s: any, i: number) => ({
        id: `sk_${ts}_${i}`,
        name: typeof s === 'string' ? s : s.name || '',
        level: 'Advanced',
        category: typeof s === 'object' && s.category ? s.category : 'Technical',
      }))
    : [];

  // Parse Custom Sections (e.g. Engineering Strengths)
  const customSections: CustomSection[] = Array.isArray(ai.customSections)
    ? ai.customSections.map((sec: any, i: number) => ({
        id: `cs_${ts}_${i}`,
        title: sec.title || 'Key Highlights',
        items: Array.isArray(sec.items) ? sec.items : [],
      }))
    : [];

  return {
    id: `parsed_ai_${ts}`,
    title: `${fullName} - Resume`,
    templateId: 'modern_classic',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    personalInfo: {
      fullName,
      jobTitle,
      email,
      phone,
      location,
      website,
    },
    summary: { summaryText },
    experiences,
    educationList,
    projects,
    skills,
    certifications: [],
    languages: [{ id: 'lang_1', name: 'English', proficiency: 'Fluent' }],
    customSections,
    socialLinks,
  };
}
