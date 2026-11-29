import { Resume, JobMatchResult } from '../types/resume';

const STOP_WORDS = new Set([
  'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 'aren\'t', 'as', 'at',
  'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by', 'can\'t', 'cannot', 'could',
  'couldn\'t', 'did', 'didn\'t', 'do', 'does', 'doesn\'t', 'doing', 'don\'t', 'down', 'during', 'each', 'few', 'for',
  'from', 'further', 'had', 'hadn\'t', 'has', 'hasn\'t', 'have', 'haven\'t', 'having', 'he', 'he\'d', 'he\'ll', 'he\'s',
  'her', 'here', 'here\'s', 'hers', 'herself', 'him', 'himself', 'his', 'how', 'how\'s', 'i', 'i\'d', 'i\'ll', 'i\'m',
  'i\'ve', 'if', 'in', 'into', 'is', 'isn\'t', 'it', 'it\'s', 'its', 'itself', 'let\'s', 'me', 'more', 'most', 'mustn\'t',
  'my', 'myself', 'no', 'nor', 'not', 'of', 'off', 'on', 'once', 'only', 'or', 'other', 'ought', 'our', 'ours',
  'ourselves', 'out', 'over', 'own', 'same', 'shan\'t', 'she', 'she\'d', 'she\'ll', 'she\'s', 'should', 'shouldn\'t',
  'so', 'some', 'such', 'than', 'that', 'that\'s', 'the', 'their', 'theirs', 'them', 'themselves', 'then', 'there',
  'there\'s', 'these', 'they', 'they\'d', 'they\'ll', 'they\'re', 'they\'ve', 'this', 'those', 'through', 'to', 'too',
  'under', 'until', 'up', 'very', 'was', 'wasn\'t', 'we', 'we\'d', 'we\'ll', 'we\'re', 'we\'ve', 'were', 'weren\'t',
  'what', 'what\'s', 'when', 'when\'s', 'where', 'where\'s', 'which', 'while', 'who', 'who\'s', 'whom', 'why', 'why\'s',
  'with', 'won\'t', 'would', 'wouldn\'t', 'you', 'you\'d', 'you\'ll', 'you\'re', 'you\'ve', 'your', 'yours', 'yourself',
  'yourselves', 'experience', 'work', 'working', 'ability', 'skills', 'responsibilities', 'requirements', 'required',
  'preferred', 'plus', 'including', 'candidate', 'role', 'team', 'company', 'join', 'years', 'strong', 'knowledge',
]);

export function matchJobDescription(resume: Resume, jobDescription: string): JobMatchResult {
  if (!jobDescription.trim()) {
    return {
      matchPercentage: 0,
      matchingKeywords: [],
      missingKeywords: [],
      recommendations: ['Paste a job description to calculate keyword match and ATS alignment.'],
    };
  }

  // Aggregate full resume text
  let resumeText = `${resume.personalInfo.fullName} ${resume.personalInfo.jobTitle} ${resume.summary.summaryText} `;
  for (const exp of resume.experiences) {
    resumeText += `${exp.company} ${exp.position} ${exp.description} `;
  }
  for (const skill of resume.skills) {
    resumeText += `${skill.name} `;
  }
  for (const proj of resume.projects) {
    resumeText += `${proj.name} ${proj.description} ${proj.technologies} `;
  }

  const resumeWords = new Set(
    (resumeText.toLowerCase().match(/\b[a-z0-9\+\#\.\-]{2,}\b/g) || []).filter(w => !STOP_WORDS.has(w))
  );

  const jobWords = (jobDescription.toLowerCase().match(/\b[a-z0-9\+\#\.\-]{2,}\b/g) || [])
    .filter(w => !STOP_WORDS.has(w) && !/^\d+$/.test(w));

  // Count word frequencies in job description to prioritize essential terms
  const freqMap: Record<string, number> = {};
  for (const w of jobWords) {
    freqMap[w] = (freqMap[w] || 0) + 1;
  }

  const uniqueJobWords = Object.keys(freqMap).sort((a, b) => freqMap[b] - freqMap[a]);
  const targetKeywords = uniqueJobWords.slice(0, 30); // Top 30 core requirements

  const matching: string[] = [];
  const missing: string[] = [];

  for (const kw of targetKeywords) {
    if (resumeWords.has(kw) || resumeText.toLowerCase().includes(kw)) {
      matching.push(kw);
    } else {
      missing.push(kw);
    }
  }

  const matchPercentage = targetKeywords.length > 0
    ? Math.round((matching.length / targetKeywords.length) * 100)
    : 0;

  const recommendations: string[] = [];
  if (missing.length > 0) {
    recommendations.push(
      `Incorporate key target skills: ${missing.slice(0, 5).join(', ')} into your Skills or Experience bullet points.`
    );
  }
  if (matchPercentage < 65) {
    recommendations.push(
      'Target match is currently below 65%. Tailor your summary and most recent experience to directly mirror the job requirements.'
    );
  } else {
    recommendations.push(
      'Strong keyword alignment! Your profile demonstrates high ATS relevance for this specific position.'
    );
  }

  return {
    matchPercentage,
    matchingKeywords: matching,
    missingKeywords: missing,
    recommendations,
  };
}
