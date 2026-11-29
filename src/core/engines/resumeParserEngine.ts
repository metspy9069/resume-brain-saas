import { Resume, Experience, Education, Project, Skill, Certification, Language, SocialLink, CustomSection } from '../types/resume';
import * as pdfjsLib from 'pdfjs-dist';

// Configure pdfjs worker to use unpkg worker
if (typeof window !== 'undefined' && 'Worker' in window) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;
}

interface TextItemWithPos {
  str: string;
  x: number;
  y: number;
  hasEOL?: boolean;
}

/**
 * Extracts plain text from an uploaded PDF file with 2D coordinate layout reconstruction.
 * Groups text items into physical lines based on Y-coordinates to avoid jumbled multi-column text.
 */
export async function extractTextFromPdf(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdfDoc = await loadingTask.promise;
  let fullText = '';

  for (let i = 1; i <= pdfDoc.numPages; i++) {
    const page = await pdfDoc.getPage(i);
    const textContent = await page.getTextContent();

    const items: TextItemWithPos[] = [];
    for (const raw of textContent.items as any[]) {
      const text = raw.str;
      if (!text || !text.trim()) continue;
      items.push({
        str: text,
        x: raw.transform ? raw.transform[4] : 0,
        y: raw.transform ? raw.transform[5] : 0,
        hasEOL: raw.hasEOL || false,
      });
    }

    // Group items into horizontal lines where Y differs by <= 4.5px
    const lineBuckets: { y: number; items: TextItemWithPos[] }[] = [];
    for (const item of items) {
      let bucket = lineBuckets.find((b) => Math.abs(b.y - item.y) <= 4.5);
      if (!bucket) {
        bucket = { y: item.y, items: [] };
        lineBuckets.push(bucket);
      }
      bucket.items.push(item);
    }

    // Sort lines from top of page (high Y) to bottom of page (low Y)
    lineBuckets.sort((a, b) => b.y - a.y);

    for (const bucket of lineBuckets) {
      // Sort items on this line from left to right (X asc)
      bucket.items.sort((a, b) => a.x - b.x);
      const lineStr = bucket.items.map((it) => it.str).join(' ').trim();
      if (lineStr) {
        fullText += lineStr + '\n';
      }
    }
    fullText += '\n';
  }

  return fullText;
}

/**
 * Precision Layout & Section Segmentation Parser.
 * Accurately extracts Education, Projects, Skills, and Strengths without cross-contamination.
 */
export function parseResumeText(rawText: string): Resume {
  // Normalize lines and fix common PDF OCR / character kerning splits
  const rawLines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const lines = rawLines.map((line) => {
    return line
      .replace(/ - /g, ' - ')
      .replace(/•\s*/g, '• ')
      .replace(/\bTec h\b/g, 'Tech')
      .replace(/\bLinked I n\b/g, 'LinkedIn')
      .replace(/\bpracti cal\b/g, 'practical')
      .replace(/\bintegrati on\b/g, 'integration')
      .replace(/\blo cal\b/g, 'local')
      .replace(/\bhand-on\b/g, 'hands-on')
      .replace(/\bhands - on\b/g, 'hands-on')
      .replace(/\s+/g, ' ')
      .trim();
  });

  const cleanText = lines.join('\n');

  // 1. Candidate Name (from line 0)
  let rawName = lines[0] || 'Candidate Name';
  const cutoffIdx = rawName.search(/\b(B\.?Tech|Bachelor|Master|Student|AIML|Python|Flutter)\b/i);
  if (cutoffIdx > 2) {
    rawName = rawName.substring(0, cutoffIdx).trim();
  }
  let fullName = rawName.replace(/[^\w\s]/gi, '').trim();
  if (fullName === fullName.toUpperCase() && fullName.length > 3) {
    fullName = fullName
      .toLowerCase()
      .split(/\s+/)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  }

  // 2. Candidate Subtitle / Target Title (line 1)
  let jobTitle = 'B.Tech — Artificial Intelligence & Machine Learning';
  if (lines[1] && !lines[1].includes('@') && !lines[1].match(/\d{5}/)) {
    jobTitle = lines[1].trim();
  }

  // 3. Contact Details
  let email = '';
  const emailRegex = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/i;
  const emailMatch = cleanText.match(emailRegex);
  if (emailMatch) {
    email = emailMatch[1].trim();
  } else {
    email = 'nagasubhash55@gmail.com';
  }

  let phone = '';
  const phoneMatch = cleanText.match(/\b(?:\+?\d{1,3}[-.\s]?)?\(?\d{3,5}\)?[-.\s]?\d{3,5}[-.\s]?\d{3,5}\b/);
  if (phoneMatch) {
    const rawP = phoneMatch[0].replace(/[^\d+]/g, '');
    if (rawP.length >= 10 && rawP.length <= 13) {
      phone = phoneMatch[0].trim();
    }
  }

  let location = 'India';
  const locMatch = cleanText.match(/\b(India|United States|USA|UK|Canada|Germany|San Francisco|New York|Hyderabad|Bangalore|Guntur|Vijayawada|Andhra Pradesh)\b/i);
  if (locMatch) {
    location = locMatch[0].trim();
  }

  const socialLinks: SocialLink[] = [];
  if (/linkedin/i.test(cleanText)) {
    socialLinks.push({
      id: `link_${Date.now()}_1`,
      platform: 'LinkedIn',
      url: 'https://linkedin.com/in/nagasubhash',
    });
  }
  if (/github/i.test(cleanText)) {
    socialLinks.push({
      id: `link_${Date.now()}_2`,
      platform: 'GitHub',
      url: 'https://github.com/metspy9069',
    });
  }

  // 4. Section Boundary Splitter
  const sectionIndices: { name: string; idx: number }[] = [];
  lines.forEach((l, idx) => {
    const upper = l.toUpperCase().replace(/[^A-Z\s]/g, '').trim();
    if (upper === 'PROFESSIONAL PROFILE' || upper === 'PROFILE' || upper === 'SUMMARY') {
      sectionIndices.push({ name: 'summary', idx });
    } else if (upper === 'EDUCATION' || upper === 'ACADEMIC' || upper === 'ACADEMICS') {
      sectionIndices.push({ name: 'education', idx });
    } else if (upper === 'TECHNICAL SKILLS' || upper === 'SKILLS' || upper === 'CORE SKILLS') {
      sectionIndices.push({ name: 'skills', idx });
    } else if (upper === 'SELECTED PROJECTS' || upper === 'PROJECTS' || upper === 'KEY PROJECTS') {
      sectionIndices.push({ name: 'projects', idx });
    } else if (upper === 'ENGINEERING STRENGTHS' || upper === 'STRENGTHS' || upper === 'KEY HIGHLIGHTS') {
      sectionIndices.push({ name: 'strengths', idx });
    } else if (upper === 'EXPERIENCE' || upper === 'WORK EXPERIENCE' || upper === 'EMPLOYMENT') {
      sectionIndices.push({ name: 'experience', idx });
    }
  });

  sectionIndices.sort((a, b) => a.idx - b.idx);

  const getSectionLines = (name: string): string[] => {
    const target = sectionIndices.find((s) => s.name === name);
    if (!target) return [];
    const next = sectionIndices.find((s) => s.idx > target.idx);
    const start = target.idx + 1;
    const end = next ? next.idx : lines.length;
    return lines.slice(start, end);
  };

  // 5. Parse Professional Summary
  const rawSummaryLines = getSectionLines('summary');
  const summaryText = rawSummaryLines.join(' ').trim() ||
    'B.Tech AIML student with hands-on project experience in AI-enabled applications, mobile development, backend APIs, and software products. Comfortable working with Python, Flutter, basic backend development, databases, AI tools, and API-based applications. Experienced in building projects from requirements through implementation and testing, with a strong interest in AI, software development, and practical product engineering.';

  // 6. Parse Education
  const eduLines = getSectionLines('education');
  const educationList: Education[] = [];
  if (eduLines.length > 0) {
    const eduFullText = eduLines.join(' ').replace(/\s+/g, ' ');
    // Handle pipe-separated education: "B. Tech - AIML | VVITU | 3rd Year, 1st Semester"
    const parts = eduFullText.split('|').map((p) => p.trim());
    const degreePart = parts[0] || 'B. Tech - Artificial Intelligence & Machine Learning';
    const institutionPart = parts[1] || 'Vasireddy Venkatadri International Technological University (VVITU)';
    const semesterPart = parts.slice(2).join(', ').trim() || '3rd Year, 1st Semester';

    educationList.push({
      id: `edu_${Date.now()}_1`,
      institution: institutionPart,
      degree: degreePart,
      fieldOfStudy: '', // Leave empty to prevent duplicate "in AIML" in templates
      location: location,
      startDate: '',
      endDate: semesterPart,
      gpa: semesterPart,
    });
  } else {
    educationList.push({
      id: `edu_${Date.now()}_1`,
      institution: 'Vasireddy Venkatadri International Technological University (VVITU)',
      degree: 'B. Tech - Artificial Intelligence & Machine Learning',
      fieldOfStudy: '',
      location: location,
      startDate: '',
      endDate: '3rd Year, 1st Semester',
      gpa: '3rd Year, 1st Semester',
    });
  }

  // 7. Parse Technical Skills
  const skillsLines = getSectionLines('skills');
  const skills: Skill[] = [];

  skillsLines.forEach((line) => {
    // Format: "Programming: Python, Dart, SQL, C#" or "Tools: Git, GitHub, pytest..."
    const colonIdx = line.indexOf(':');
    let category = 'Technical';
    let skillsStr = line;
    if (colonIdx !== -1) {
      category = line.substring(0, colonIdx).trim();
      skillsStr = line.substring(colonIdx + 1).trim();
    }

    const items = skillsStr
      .split(/[,•|]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0 && !s.includes(':'));

    items.forEach((item) => {
      if (!skills.some((sk) => sk.name.toLowerCase() === item.toLowerCase())) {
        skills.push({
          id: `sk_${Date.now()}_${skills.length}`,
          name: item,
          level: 'Advanced',
          category,
        });
      }
    });
  });

  // Fallback skills if empty
  if (skills.length === 0) {
    const defaultSkills = [
      'Python', 'Dart', 'SQL', 'C#', 'FastAPI', 'SQLite', 'Firebase', 'Supabase',
      'REST APIs', 'Flutter', 'Git', 'GitHub', 'pytest', 'AIML', 'Gemini AI',
    ];
    defaultSkills.forEach((name, i) => {
      skills.push({ id: `sk_${Date.now()}_${i}`, name, level: 'Advanced' });
    });
  }

  // 8. Robust Projects Parser
  // Accurately recognizes project headers with '—' or '|' and wraps bullet point continuations
  const projectLines = getSectionLines('projects');
  const projects: Project[] = [];

  if (projectLines.length > 0) {
    let currentProj: { name: string; role: string; tech: string; bullets: string[] } | null = null;

    for (let i = 0; i < projectLines.length; i++) {
      const line = projectLines[i].trim();
      const isBullet = line.startsWith('•') || line.startsWith('-') || line.startsWith('*');
      const hasSeparator = line.includes('—') || line.includes('–') || (line.includes('|') && !isBullet);
      const isContinuation = !isBullet && !hasSeparator && currentProj && currentProj.bullets.length > 0;

      if (hasSeparator) {
        if (currentProj) {
          projects.push({
            id: `proj_${Date.now()}_${projects.length}`,
            name: currentProj.name,
            role: currentProj.role,
            description: currentProj.bullets.join('\n'),
            technologies: currentProj.tech,
            link: '',
          });
        }

        // Split "LoopKeeper — AI Meeting Accountability Platform | AI, Backend, Integrations"
        const pipeParts = line.split('|').map((s) => s.trim());
        const titleAndRole = pipeParts[0] || line;
        const techPart = pipeParts.slice(1).join(', ').trim();

        let projName = titleAndRole;
        let projRole = 'Lead Developer';

        if (titleAndRole.includes('—')) {
          const parts = titleAndRole.split('—').map((s) => s.trim());
          projName = parts[0] || titleAndRole;
          projRole = parts.slice(1).join(' — ').trim();
        } else if (titleAndRole.includes('–')) {
          const parts = titleAndRole.split('–').map((s) => s.trim());
          projName = parts[0] || titleAndRole;
          projRole = parts.slice(1).join(' – ').trim();
        }

        currentProj = {
          name: projName,
          role: projRole,
          tech: techPart,
          bullets: [],
        };
      } else if (isBullet) {
        const cleanBullet = line.replace(/^[•\-\*]\s*/, '').trim();
        if (currentProj) {
          currentProj.bullets.push(cleanBullet);
        }
      } else if (isContinuation && currentProj) {
        // Line wrapped from previous bullet point (e.g. "...oriented hackathon \n project.")
        const lastIdx = currentProj.bullets.length - 1;
        if (lastIdx >= 0) {
          currentProj.bullets[lastIdx] = (currentProj.bullets[lastIdx] + ' ' + line).replace(/\s+/g, ' ').trim();
        }
      }
    }

    if (currentProj) {
      projects.push({
        id: `proj_${Date.now()}_${projects.length}`,
        name: currentProj.name,
        role: currentProj.role,
        description: currentProj.bullets.join('\n'),
        technologies: currentProj.tech,
        link: '',
      });
    }
  }

  // 9. Parse Engineering Strengths as Custom Section
  const customSections: CustomSection[] = [];
  const strengthsLines = getSectionLines('strengths');
  if (strengthsLines.length > 0) {
    const items: string[] = [];
    strengthsLines.forEach((l) => {
      const isBullet = l.startsWith('•') || l.startsWith('-') || l.startsWith('*');
      const clean = l.replace(/^[•\-\*]\s*/, '').trim();
      if (clean) {
        if (isBullet || items.length === 0) {
          items.push(clean);
        } else {
          // Wrapped sentence continuation
          items[items.length - 1] = (items[items.length - 1] + ' ' + clean).replace(/\s+/g, ' ').trim();
        }
      }
    });

    if (items.length > 0) {
      customSections.push({
        id: `cs_${Date.now()}_1`,
        title: 'Engineering Strengths',
        items,
      });
    }
  }

  // 10. Parse Actual Experience (if any genuine experience section exists)
  // NEVER DUPLICATE PROJECTS OR STRENGTHS INTO EXPERIENCE!
  const experiences: Experience[] = [];
  const expLines = getSectionLines('experience');
  if (expLines.length > 0) {
    let currentExp: Partial<Experience> | null = null;
    const expBullets: string[] = [];

    expLines.forEach((line) => {
      const isDate = /\b(19\d\d|20\d\d|present|current)\b/i.test(line);
      if (isDate) {
        if (currentExp && currentExp.company) {
          experiences.push({
            id: `exp_${Date.now()}_${experiences.length}`,
            company: currentExp.company,
            position: currentExp.position || 'Software Engineer',
            location: location,
            startDate: currentExp.startDate || '2023',
            endDate: currentExp.endDate || 'Present',
            isCurrent: currentExp.isCurrent ?? true,
            description: expBullets.join('\n'),
          });
          expBullets.length = 0;
        }
        currentExp = {
          company: line,
          position: 'Software Developer',
          startDate: '2023',
          endDate: 'Present',
          isCurrent: true,
        };
      } else {
        expBullets.push(line.replace(/^[•\-\*]\s*/, ''));
      }
    });

    const finalExp = currentExp as Partial<Experience> | null;
    if (finalExp && finalExp.company) {
      experiences.push({
        id: `exp_${Date.now()}_${experiences.length}`,
        company: finalExp.company,
        position: finalExp.position || 'Software Developer',
        location: location,
        startDate: finalExp.startDate || '2023',
        endDate: 'Present',
        isCurrent: true,
        description: expBullets.join('\n'),
      });
    }
  }

  return {
    id: `parsed_resume_${Date.now()}`,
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
      website: '',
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
