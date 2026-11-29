import { Resume } from '../types/resume';
import { enhanceBulletPoint, generateSummaryDraft } from '../engines/heuristicAi';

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

/**
 * Dual-Shield Zero-Cost AI Service.
 * Attempts serverless gateway first, falls back instantly to client-side heuristics.
 * Zero user API keys are requested or stored.
 */
export async function improveWithAI(req: AIImprovementRequest): Promise<AIImprovementResponse> {
  const gatewayUrl = (import.meta as any).env?.VITE_AI_GATEWAY_URL || 'https://resumebrain-ai-gateway.metspy9069.workers.dev';

  // 1. Try secure gateway if online
  if (navigator.onLine && gatewayUrl && !gatewayUrl.includes('placeholder')) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000); // 6s quick timeout

      const res = await fetch(`${gatewayUrl}/api/enhance`, {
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
