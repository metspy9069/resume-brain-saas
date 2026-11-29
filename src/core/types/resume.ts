export interface PersonalInformation {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
}

export interface ProfessionalSummary {
  summaryText: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa: string;
}

export interface Project {
  id: string;
  name: string;
  role: string;
  description: string;
  technologies: string;
  link: string;
}

export interface Skill {
  id: string;
  name: string;
  level: string; // Beginner, Intermediate, Advanced, Expert
  category?: string; // Technical, Tools, Soft Skills, Languages
}

export interface Certification {
  id: string;
  name: string;
  issuingOrganization: string;
  issueDate: string;
  expiryDate: string;
  credentialId: string;
  credentialUrl: string;
}

export interface Language {
  id: string;
  name: string;
  proficiency: string; // Native, Fluent, Professional, Conversational, Basic
}

export interface CustomSection {
  id: string;
  title: string;
  items: string[];
}

export interface SocialLink {
  id: string;
  platform: 'LinkedIn' | 'GitHub' | 'Portfolio' | 'Twitter' | 'LeetCode' | 'Other';
  url: string;
}

export type TemplateId =
  | 'modern_classic'
  | 'executive_minimal'
  | 'tech_modern'
  | 'tech_specialist'
  | 'academic_clean'
  | 'academic_cv'
  | 'creative_professional';

export interface Resume {
  id: string;
  title: string;
  templateId: TemplateId;
  createdAt: string;
  updatedAt: string;
  personalInfo: PersonalInformation;
  summary: ProfessionalSummary;
  experiences: Experience[];
  educationList: Education[];
  projects: Project[];
  skills: Skill[];
  certifications: Certification[];
  languages: Language[];
  customSections: CustomSection[];
  socialLinks: SocialLink[];
}

/* ATS Scoring & Analysis Types */

export type AtsPriority = 'high' | 'medium' | 'low';

export interface AtsRecommendation {
  id: string;
  title: string;
  description: string;
  priority: AtsPriority;
  dimension: 'impactVerbs' | 'formatting' | 'contactCompleteness' | 'keywordDensity';
  autoFixAvailable?: boolean;
  fieldTarget?: string;
  suggestedText?: string;
}

export interface AtsDimensionScore {
  score: number; // 0 - 100
  weight: number;
  label: string;
  status: 'excellent' | 'good' | 'warning' | 'critical';
  details: string;
}

export interface AtsResult {
  overallScore: number; // 0 - 100
  grade: 'A+' | 'A' | 'B+' | 'B' | 'C' | 'Needs Improvement';
  dimensions: {
    impactVerbs: AtsDimensionScore;
    formatting: AtsDimensionScore;
    contactCompleteness: AtsDimensionScore;
    keywordDensity: AtsDimensionScore;
  };
  recommendations: AtsRecommendation[];
  detectedPowerVerbs: string[];
  metricsCount: number;
  wordCount: number;
  readingTimeMinutes: number;
}

export interface JobMatchResult {
  matchPercentage: number;
  matchingKeywords: string[];
  missingKeywords: string[];
  recommendations: string[];
}
