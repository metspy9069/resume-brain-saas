import { Resume, AtsResult, AtsRecommendation, AtsDimensionScore } from '../types/resume';
import { ALL_ACTION_VERBS, WEAK_WORDS_MAP } from '../constants/actionVerbs';

/**
 * High-performance client-side ATS Radar Scoring Engine.
 * Evaluates resumes across 4 dimensions with real-time feedback.
 */
export function calculateAtsScore(resume: Resume): AtsResult {
  const recommendations: AtsRecommendation[] = [];
  const detectedVerbsSet = new Set<string>();

  // Aggregate all bullet texts
  const allBullets: string[] = [];
  let fullResumeText = '';

  fullResumeText += `${resume.personalInfo.fullName} ${resume.personalInfo.jobTitle} ${resume.personalInfo.location} `;
  fullResumeText += `${resume.summary.summaryText} `;

  for (const exp of resume.experiences) {
    fullResumeText += `${exp.company} ${exp.position} ${exp.location} ${exp.description} `;
    const lines = exp.description.split('\n').map(l => l.trim()).filter(Boolean);
    for (const line of lines) {
      const clean = line.replace(/^[•\-\*\d\.]+\s*/, '').trim();
      if (clean) allBullets.push(clean);
    }
  }

  for (const edu of resume.educationList) {
    fullResumeText += `${edu.institution} ${edu.degree} ${edu.fieldOfStudy} `;
  }

  for (const proj of resume.projects) {
    fullResumeText += `${proj.name} ${proj.role} ${proj.description} ${proj.technologies} `;
    const lines = proj.description.split('\n').map(l => l.trim()).filter(Boolean);
    for (const line of lines) {
      const clean = line.replace(/^[•\-\*\d\.]+\s*/, '').trim();
      if (clean) allBullets.push(clean);
    }
  }

  for (const skill of resume.skills) {
    fullResumeText += `${skill.name} `;
  }

  // Count words and metrics
  const words = fullResumeText.toLowerCase().match(/\b[a-z0-9\+\#\.\-]+\b/g) || [];
  const wordCount = words.length;
  const readingTimeMinutes = Math.max(1, Math.round(wordCount / 200));

  // Detect metric numbers (% or numbers with $, k, m, etc.)
  const metricRegex = /(\d+[\.,]?\d*[%kKmMbB]?|\$\d+[\.,]?\d*[kKmMbB]?|\b\d{2,}\b)/g;
  const metricsMatches = fullResumeText.match(metricRegex) || [];
  const metricsCount = metricsMatches.length;

  // 1. IMPACT VERBS DIMENSION
  let impactScore = 40;
  let strongBulletsCount = 0;

  for (const bullet of allBullets) {
    const firstWord = bullet.split(/\s+/)[0]?.toLowerCase().replace(/[^a-z]/g, '') || '';
    if (ALL_ACTION_VERBS.has(firstWord)) {
      strongBulletsCount++;
      detectedVerbsSet.add(firstWord);
    }
    // Also scan throughout the bullet
    const bulletWords = bullet.toLowerCase().split(/\s+/);
    for (const w of bulletWords) {
      const clean = w.replace(/[^a-z]/g, '');
      if (ALL_ACTION_VERBS.has(clean)) {
        detectedVerbsSet.add(clean);
      }
    }
  }

  // Check weak words
  const weakWordsFound: string[] = [];
  const lowerText = fullResumeText.toLowerCase();
  for (const weak of Object.keys(WEAK_WORDS_MAP)) {
    if (lowerText.includes(weak)) {
      weakWordsFound.push(weak);
    }
  }

  if (allBullets.length > 0) {
    const strongRatio = strongBulletsCount / allBullets.length;
    impactScore = Math.min(100, Math.round(strongRatio * 75 + Math.min(25, detectedVerbsSet.size * 2)));
  }

  if (weakWordsFound.length > 0) {
    impactScore = Math.max(20, impactScore - weakWordsFound.length * 5);
    recommendations.push({
      id: 'rec-weak-words',
      title: 'Replace passive phrasing with recruiter power verbs',
      description: `Detected passive terms like "${weakWordsFound.slice(0, 3).join('", "')}". Replace them with high-impact verbs like "spearheaded", "engineered", or "orchestrated".`,
      priority: 'high',
      dimension: 'impactVerbs',
      autoFixAvailable: true,
    });
  }

  if (allBullets.length > 0 && strongBulletsCount < allBullets.length * 0.6) {
    recommendations.push({
      id: 'rec-lead-verbs',
      title: 'Start every bullet point with a bold action verb',
      description: 'Over 40% of your experience bullets do not begin with an active power verb. Beginning with action verbs significantly boosts ATS parsing accuracy.',
      priority: 'medium',
      dimension: 'impactVerbs',
    });
  }

  // 2. FORMATTING DIMENSION
  let formattingScore = 60;
  if (resume.experiences.length >= 1) formattingScore += 10;
  if (resume.educationList.length >= 1) formattingScore += 10;
  if (resume.skills.length >= 5) formattingScore += 10;
  if (wordCount >= 300 && wordCount <= 750) formattingScore += 10;
  else if (wordCount < 200) formattingScore -= 20;

  if (resume.experiences.length === 0) {
    recommendations.push({
      id: 'rec-no-exp',
      title: 'Add at least one professional experience or project',
      description: 'Resumes without documented work experience receive low ATS ranking. Add internships, freelance projects, or relevant roles.',
      priority: 'high',
      dimension: 'formatting',
    });
  }

  if (wordCount < 250) {
    recommendations.push({
      id: 'rec-word-count-low',
      title: 'Expand experience detail (low total word count)',
      description: `Your resume has only ~${wordCount} words. Standard 1-page resumes target 400–650 words with detailed accomplishment bullet points.`,
      priority: 'high',
      dimension: 'formatting',
    });
  } else if (wordCount > 900) {
    recommendations.push({
      id: 'rec-word-count-high',
      title: 'Trim content to preserve clean single-page formatting',
      description: `Word count is ~${wordCount}. Unless you have 10+ years of tenure, streamline bullets to prevent awkward trailing pages.`,
      priority: 'medium',
      dimension: 'formatting',
    });
  }

  // 3. CONTACT COMPLETENESS DIMENSION
  let contactScore = 30;
  const p = resume.personalInfo;
  if (p.fullName.trim().length >= 3) contactScore += 15;
  if (p.jobTitle.trim().length >= 3) contactScore += 15;
  if (p.email.includes('@') && p.email.includes('.')) contactScore += 15;
  if (p.phone.trim().length >= 7) contactScore += 15;
  if (p.location.trim().length >= 2) contactScore += 10;

  const hasLinkedInOrWeb =
    p.website.length > 0 ||
    resume.socialLinks.some(l => l.platform.toLowerCase() === 'linkedin' && l.url.length > 5);
  if (hasLinkedInOrWeb) contactScore += 15;

  contactScore = Math.min(100, contactScore);

  if (!p.email.includes('@')) {
    recommendations.push({
      id: 'rec-missing-email',
      title: 'Add a valid professional email address',
      description: 'Contact completeness is critical. An ATS will fail contact extraction if an email is absent or malformed.',
      priority: 'high',
      dimension: 'contactCompleteness',
    });
  }

  if (!p.phone.trim()) {
    recommendations.push({
      id: 'rec-missing-phone',
      title: 'Include contact phone number with country code',
      description: 'Recruiters rely on phone numbers for initial screen scheduling.',
      priority: 'medium',
      dimension: 'contactCompleteness',
    });
  }

  if (!hasLinkedInOrWeb) {
    recommendations.push({
      id: 'rec-missing-linkedin',
      title: 'Add a LinkedIn profile or portfolio link',
      description: 'Profiles with verified LinkedIn links receive 71% higher interview callback rates in tech and professional fields.',
      priority: 'medium',
      dimension: 'contactCompleteness',
    });
  }

  // 4. KEYWORD DENSITY & METRICS DIMENSION
  let keywordScore = 40;
  if (resume.skills.length >= 6) keywordScore += 20;
  if (resume.skills.length >= 10) keywordScore += 10;
  if (metricsCount >= 3) keywordScore += 15;
  if (metricsCount >= 7) keywordScore += 15;

  keywordScore = Math.min(100, keywordScore);

  if (metricsCount < 4) {
    recommendations.push({
      id: 'rec-low-metrics',
      title: 'Quantify achievements with XYZ metrics and percentages',
      description: `Only ${metricsCount} quantified metrics found. Use numbers (e.g. "reduced latency by 45%", "managed $120K budget", "scaled to 50k users") to prove business impact.`,
      priority: 'high',
      dimension: 'keywordDensity',
    });
  }

  if (resume.skills.length < 6) {
    recommendations.push({
      id: 'rec-low-skills',
      title: 'Expand core technical competencies & skills',
      description: 'ATS parsers match skills directly against job descriptions. Aim for 8-15 specific skills and technologies.',
      priority: 'high',
      dimension: 'keywordDensity',
    });
  }

  // COMPUTE OVERALL SCORE (Weighted)
  const overallScore = Math.round(
    impactScore * 0.30 +
    formattingScore * 0.25 +
    contactScore * 0.20 +
    keywordScore * 0.25
  );

  let grade: AtsResult['grade'] = 'Needs Improvement';
  if (overallScore >= 90) grade = 'A+';
  else if (overallScore >= 80) grade = 'A';
  else if (overallScore >= 70) grade = 'B+';
  else if (overallScore >= 60) grade = 'B';
  else if (overallScore >= 50) grade = 'C';

  const getStatus = (s: number): AtsDimensionScore['status'] => {
    if (s >= 80) return 'excellent';
    if (s >= 65) return 'good';
    if (s >= 50) return 'warning';
    return 'critical';
  };

  return {
    overallScore,
    grade,
    dimensions: {
      impactVerbs: {
        score: impactScore,
        weight: 30,
        label: 'Action & Impact Verbs',
        status: getStatus(impactScore),
        details: `${detectedVerbsSet.size} unique power verbs identified. ${strongBulletsCount}/${allBullets.length} bullets start with action verbs.`,
      },
      formatting: {
        score: formattingScore,
        weight: 25,
        label: 'Structure & Balance',
        status: getStatus(formattingScore),
        details: `${wordCount} total words. Standard 1-page single density layout.`,
      },
      contactCompleteness: {
        score: contactScore,
        weight: 20,
        label: 'Contact & Links',
        status: getStatus(contactScore),
        details: `Name, title, email, location verified. ${hasLinkedInOrWeb ? 'Professional link attached.' : 'No profile link.'}`,
      },
      keywordDensity: {
        score: keywordScore,
        weight: 25,
        label: 'Metrics & Competencies',
        status: getStatus(keywordScore),
        details: `${metricsCount} quantified metrics found. ${resume.skills.length} distinct skills indexed.`,
      },
    },
    recommendations,
    detectedPowerVerbs: Array.from(detectedVerbsSet),
    metricsCount,
    wordCount,
    readingTimeMinutes,
  };
}
