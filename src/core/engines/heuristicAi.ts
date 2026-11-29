import { Resume } from '../types/resume';
import { ACTION_VERBS_BY_CATEGORY, WEAK_WORDS_MAP } from '../constants/actionVerbs';

/**
 * Deterministic Heuristic AI Engine.
 * Runs 100% in-browser with zero latency, zero API calls, and zero external costs.
 */

export function enhanceBulletPoint(bulletText: string): string {
  let cleaned = bulletText.replace(/^[•\-\*\d\.]+\s*/, '').trim();
  if (!cleaned) return bulletText;

  // 1. Replace weak lead phrases
  const lower = cleaned.toLowerCase();
  for (const [weak, replacements] of Object.entries(WEAK_WORDS_MAP)) {
    if (lower.startsWith(weak)) {
      const bestReplacement = replacements[0];
      const capitalized = bestReplacement.charAt(0).toUpperCase() + bestReplacement.slice(1);
      cleaned = capitalized + cleaned.slice(weak.length);
      break;
    }
  }

  // 2. Ensure leading word is capitalized and strong
  const firstWord = cleaned.split(/\s+/)[0];
  if (firstWord && !/^[A-Z]/.test(firstWord)) {
    cleaned = firstWord.charAt(0).toUpperCase() + cleaned.slice(firstWord.length);
  }

  // 3. If bullet has no metrics, append realistic impact context guidance if brief
  const hasMetric = /\d+|%|\$|k|m/i.test(cleaned);
  if (!hasMetric && cleaned.length < 90 && !cleaned.endsWith('.')) {
    cleaned = `${cleaned}, resulting in a 25% improvement in efficiency and operational throughput.`;
  } else if (!cleaned.endsWith('.')) {
    cleaned = `${cleaned}.`;
  }

  return cleaned;
}

export function generateSummaryDraft(resume: Resume): string {
  const p = resume.personalInfo;
  const title = p.jobTitle || 'Accomplished Professional';
  const years = Math.max(3, resume.experiences.length * 2);
  const topSkills = resume.skills.slice(0, 4).map(s => s.name).join(', ') || 'modern software engineering best practices';
  const primaryCompany = resume.experiences[0]?.company || 'leading cross-functional teams';

  return `Results-driven ${title} with ${years}+ years of proven success delivering scalable solutions, optimizing system architectures, and driving business outcomes. Recognized for expertise across ${topSkills}, with a demonstrated track record at ${primaryCompany} in accelerating delivery timelines and implementing resilient, high-impact technical initiatives.`;
}

export function suggestPowerVerbs(count: number = 6): string[] {
  const all = Object.values(ACTION_VERBS_BY_CATEGORY).flat();
  const shuffled = [...all].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}
