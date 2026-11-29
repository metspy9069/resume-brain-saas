import { Resume } from '../types/resume';

export const SAMPLE_RESUME: Resume = {
  id: 'sample-resume-01',
  title: 'Executive Software Engineer',
  templateId: 'modern_classic',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  personalInfo: {
    fullName: 'Alex Vance',
    jobTitle: 'Senior Full Stack & Systems Architect',
    email: 'alex.vance@example.com',
    phone: '+1 (555) 234-5678',
    location: 'San Francisco, CA',
    website: 'https://alexvance.dev',
  },
  summary: {
    summaryText:
      'High-impact Senior Systems Architect and Full Stack Engineer with 7+ years of experience architecting resilient cloud infrastructure, distributed microservices, and reactive web applications. Proven track record of scaling high-throughput APIs serving 50M+ monthly requests while reducing latency by 42% and cloud costs by $180K/year.',
  },
  experiences: [
    {
      id: 'exp-1',
      company: 'Apex Cloud Solutions',
      position: 'Lead Platform Architect',
      location: 'San Francisco, CA',
      startDate: '2022',
      endDate: 'Present',
      isCurrent: true,
      description:
        '• Spearheaded the architectural migration of legacy monolith to Kubernetes-based microservices, slashing deployment cycle times by 68%.\n• Engineered high-performance event-driven data streaming pipeline processing 12M events daily with sub-50ms latency using Go, Kafka, and Redis.\n• Mentored a team of 9 distributed engineers across 3 time zones, establishing CI/CD test automation benchmarks that cut production rollback rates to zero.\n• Orchestrated SOC-2 Type II audit compliance and automated zero-trust security posture across all multi-region VPC deployments.',
    },
    {
      id: 'exp-2',
      company: 'Strata Dynamics',
      position: 'Senior Software Engineer',
      location: 'San Jose, CA',
      startDate: '2019',
      endDate: '2022',
      isCurrent: false,
      description:
        '• Architected core customer analytics dashboard with React, TypeScript, and WebSockets, delivering real-time metric visualizations to 80K+ DAU.\n• Refactored core SQL queries and added intelligent edge caching, improving P99 API response times from 1.2s to 180ms.\n• Implemented automated multi-tenant billing infrastructure supporting Stripe recurring subscriptions and enterprise invoicing.',
    },
    {
      id: 'exp-3',
      company: 'Veloce Labs',
      position: 'Software Engineer',
      location: 'Palo Alto, CA',
      startDate: '2017',
      endDate: '2019',
      isCurrent: false,
      description:
        '• Developed RESTful and GraphQL APIs in Node.js and PostgreSQL backing mobile iOS and Android applications.\n• Automated unit and integration testing pipelines with Docker and GitHub Actions, achieving 92% code coverage.',
    },
  ],
  educationList: [
    {
      id: 'edu-1',
      institution: 'University of California, Berkeley',
      degree: 'Bachelor of Science in Computer Science',
      fieldOfStudy: 'Distributed Systems & Software Engineering',
      location: 'Berkeley, CA',
      startDate: '2013',
      endDate: '2017',
      gpa: '3.88 / 4.0',
    },
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'ResilientFlow KV',
      role: 'Creator & Maintainer',
      description:
        'Open-source distributed in-memory key-value store with Raft consensus protocol, supporting snapshot compaction and ACID transactions. 2.4k+ GitHub stars.',
      technologies: 'Go, Raft, gRPC, Docker, Prometheus',
      link: 'https://github.com/example/resilientflow',
    },
    {
      id: 'proj-2',
      name: 'VectorPulse AI Gateway',
      role: 'Lead Developer',
      description:
        'Lightweight serverless proxy providing rate-limiting, semantic caching, and dynamic model fallback across multiple LLM providers.',
      technologies: 'TypeScript, Cloudflare Workers, Redis, OpenAI, Gemini',
      link: 'https://github.com/example/vectorpulse',
    },
  ],
  skills: [
    { id: 'sk-1', name: 'TypeScript / JavaScript', level: 'Expert', category: 'Languages' },
    { id: 'sk-2', name: 'Go / Golang', level: 'Expert', category: 'Languages' },
    { id: 'sk-3', name: 'Python', level: 'Advanced', category: 'Languages' },
    { id: 'sk-4', name: 'React & Next.js', level: 'Expert', category: 'Frontend' },
    { id: 'sk-5', name: 'Node.js & Express', level: 'Expert', category: 'Backend' },
    { id: 'sk-6', name: 'Kubernetes & Docker', level: 'Advanced', category: 'DevOps' },
    { id: 'sk-7', name: 'AWS & Cloudflare', level: 'Expert', category: 'Cloud' },
    { id: 'sk-8', name: 'PostgreSQL & Redis', level: 'Expert', category: 'Databases' },
    { id: 'sk-9', name: 'Kafka & Event Streaming', level: 'Advanced', category: 'Architecture' },
    { id: 'sk-10', name: 'GraphQL & RESTful APIs', level: 'Expert', category: 'Backend' },
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'AWS Certified Solutions Architect - Professional',
      issuingOrganization: 'Amazon Web Services',
      issueDate: '2023',
      expiryDate: '2026',
      credentialId: 'AWS-PSA-98214',
      credentialUrl: 'https://aws.amazon.com/verification',
    },
    {
      id: 'cert-2',
      name: 'Certified Kubernetes Administrator (CKA)',
      issuingOrganization: 'Linux Foundation / CNCF',
      issueDate: '2022',
      expiryDate: '2025',
      credentialId: 'CKA-88201',
      credentialUrl: 'https://cncf.io/verify',
    },
  ],
  languages: [
    { id: 'lang-1', name: 'English', proficiency: 'Native' },
    { id: 'lang-2', name: 'Spanish', proficiency: 'Professional' },
  ],
  customSections: [],
  socialLinks: [
    { id: 'soc-1', platform: 'LinkedIn', url: 'https://linkedin.com/in/alexvance' },
    { id: 'soc-2', platform: 'GitHub', url: 'https://github.com/alexvance' },
    { id: 'soc-3', platform: 'Portfolio', url: 'https://alexvance.dev' },
  ],
};
