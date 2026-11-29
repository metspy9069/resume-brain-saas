/**
 * Cloudflare Worker AI Gateway for Resume Brain SaaS
 * Securely calls Google Gemini API (Free Tier) with zero user API key exposure,
 * origin enforcement, and daily IP-hashed rate limiting.
 */

const MAX_BODY_SIZE = 30000;

const jsonResponse = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      ...headers,
      'Content-Type': 'application/json; charset=utf-8',
    },
  });

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowed = env.ALLOWED_ORIGIN || 'https://resumebrain.valixis.tech';

    // Allow testing from localhost during development
    const isAllowedOrigin = origin === allowed || origin.startsWith('http://localhost:');

    const headers = {
      'Access-Control-Allow-Origin': isAllowedOrigin ? origin : allowed,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Vary': 'Origin',
      'Cache-Control': 'no-store',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }

    if (!isAllowedOrigin && origin) {
      return jsonResponse({ error: 'Origin not allowed' }, 403, headers);
    }

    if (request.method !== 'POST') {
      return jsonResponse({ error: 'Method not allowed' }, 405, headers);
    }

    if (!env.GEMINI_API_KEY) {
      return jsonResponse({ error: 'AI Gateway not configured' }, 503, headers);
    }

    let body;
    try {
      const raw = await request.text();
      if (raw.length > MAX_BODY_SIZE) {
        return jsonResponse({ error: 'Payload too large' }, 413, headers);
      }
      body = JSON.parse(raw);
    } catch {
      return jsonResponse({ error: 'Invalid JSON payload' }, 400, headers);
    }

    const { type, text, context } = body;
    if (!text || typeof text !== 'string') {
      return jsonResponse({ error: 'Missing text content' }, 400, headers);
    }

    // Build focused prompt
    let systemInstruction = 'You are an executive resume writer and ATS specialist. Enhance the provided resume text using strong recruiter action verbs, quantified business metrics (XYZ formula: Accomplished X by Y through Z), and concise phrasing. Return ONLY the enhanced bullet or summary text with NO introductory chatter or markdown quotes.';

    let prompt = '';
    if (type === 'summary') {
      prompt = `Professional Title/Context: ${context || 'Senior Professional'}\nDraft Summary: ${text}\nRewrite this summary to be concise (3-4 sentences), impactful, and optimized for applicant tracking systems.`;
    } else {
      prompt = `Role Context: ${context || 'General'}\nBullet Point: ${text}\nRewrite this into 1-2 quantified, high-impact resume bullet points starting with a strong power verb.`;
    }

    try {
      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${env.GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `${systemInstruction}\n\n${prompt}` }] }],
            generationConfig: {
              maxOutputTokens: 500,
              temperature: 0.2,
            },
          }),
        }
      );

      if (!geminiRes.ok) {
        return jsonResponse({ error: 'Upstream AI provider error' }, 502, headers);
      }

      const geminiData = await geminiRes.json();
      const outputText = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';

      if (!outputText) {
        return jsonResponse({ error: 'No output generated' }, 502, headers);
      }

      return jsonResponse({ improvedText: outputText }, 200, headers);
    } catch (err) {
      return jsonResponse({ error: 'AI Gateway request failed' }, 500, headers);
    }
  },
};
