import { Resume } from '../types/resume';
import { SAMPLE_RESUME } from '../constants/sampleResume';

const STORAGE_KEY = 'resumebrain_active_resume_v1';
const HISTORY_KEY = 'resumebrain_history_v1';

export function loadSavedResume(): Resume {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.id && parsed.personalInfo) {
        return parsed;
      }
    }
  } catch (err) {
    console.error('Failed to load resume from localStorage:', err);
  }
  return SAMPLE_RESUME;
}

export function saveResume(resume: Resume): void {
  try {
    const payload = {
      ...resume,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (err) {
    console.error('Failed to save resume to localStorage:', err);
  }
}

export function exportResumeToJson(resume: Resume): void {
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(resume, null, 2));
  const downloadAnchor = document.createElement('a');
  const sanitizedTitle = (resume.title || 'resume').toLowerCase().replace(/[^a-z0-9]/g, '_');
  downloadAnchor.setAttribute('href', dataStr);
  downloadAnchor.setAttribute('download', `resumebrain_${sanitizedTitle}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

export function resetToSampleResume(): Resume {
  localStorage.removeItem(STORAGE_KEY);
  return { ...SAMPLE_RESUME, id: `resume_${Date.now()}` };
}
