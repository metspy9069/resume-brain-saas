/**
 * PDF Service for high-precision vector resume export.
 * Utilizes standard browser print engine with targeted print media styles
 * to guarantee 100% text selectability and ATS machine-readability.
 */
export function exportResumeToPdf(resumeTitle: string = 'Resume'): void {
  const originalTitle = document.title;
  const cleanTitle = `${resumeTitle.replace(/[^a-zA-Z0-9_\- ]/g, '').trim()} - Resume Brain`;

  try {
    document.title = cleanTitle;
    window.print();
  } finally {
    setTimeout(() => {
      document.title = originalTitle;
    }, 1000);
  }
}
