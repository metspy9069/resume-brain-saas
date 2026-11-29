# Resume Brain Web SaaS Platform 🚀

> **Recruiter-Tested ATS Resume Builder & AI Intelligence Platform**  
> Live at: [https://resumebrain.valixis.tech](https://resumebrain.valixis.tech)  
> Powered by **VALIXIS CORE** • Hosted on GitHub Pages (`metspy9069`)

---

## 🌟 Overview

**Resume Brain** is a high-performance web SaaS platform that empowers job seekers, engineers, academics, and executives to build applicant tracking system (ATS) optimized resumes with zero friction.

### ✨ Key Features
- **7 Recruiter-Tested ATS Templates:**
  - 🎨 **Modern Classic:** Navy/indigo header accents, clean divider lines, compact skill chips.
  - 👔 **Executive Minimal:** Slate monochrome, dignified serif typography for leadership roles.
  - 💻 **Tech Modern:** Emerald accents, monospace tags, live GitHub/demo links for engineers.
  - ⚙️ **Tech Specialist:** High-density skills matrix and architecture focus for systems engineers.
  - 🎓 **Academic Clean:** Formal scholarly layout, publications list, and thesis advisor credits.
  - 📜 **Academic CV:** Comprehensive multi-page curriculum vitae for professors and researchers.
  - 🎯 **Creative Pro:** Balanced gradient header and layout for product and design leaders.
- **Instant ATS Radar Diagnostics:** Real-time 0–100 ATS scoring across 4 critical dimensions (Action Verbs, Formatting, Contact Completeness, Keyword Density) with 1-click auto-fixes.
- **Target Job Description Keyword Matcher:** Paste any job posting to calculate keyword match percentage and uncover missing skills.
- **Dual-Shield Zero-Cost AI Architecture:**
  - **Shield 1 (Private Gateway):** Cloudflare Worker serverless proxy calls Google Gemini Free Tier with zero user key exposure and strict origin and IP-hashed rate limiting.
  - **Shield 2 (Offline Heuristic Engine):** 300+ action verbs and XYZ metric formulas running 100% in-browser with zero external API calls.
  - **100% Zero-Breach Guarantee:** Zero user API keys are ever requested, taken, or stored.
- **Vector-Sharp PDF Export:** Standard browser print engine styling (`@media print`) ensures 100% vector-crisp, ATS-readable text selectability.
- **100% Offline-First Privacy:** All resume data is stored locally in your browser (`localStorage`). Zero user data leaves your device.

---

## 🛠️ Tech Stack

- **Frontend Framework:** React 19 + TypeScript + Vite 6
- **Styling:** Tailwind CSS + PostCSS + Custom Print Stylesheets
- **Icons & Motion:** Lucide React + Canvas Confetti
- **Deployment:** GitHub Actions + GitHub Pages
- **Domain:** `resumebrain.valixis.tech` with automated Let's Encrypt SSL/TLS

---

## 🌐 Custom Domain Setup

To route `resumebrain.valixis.tech` to GitHub Pages:

1. Open your domain DNS manager for `valixis.tech`.
2. Add a `CNAME` record:
   - **Type:** `CNAME`
   - **Name / Host:** `resumebrain`
   - **Target / Value:** `metspy9069.github.io`
   - **TTL:** Automatic / 1 Hour
3. GitHub Pages automatically provisions and manages an SSL certificate for full HTTPS.

---

## 🔒 Cloudflare Worker AI Gateway (`gateway/`)

The Cloudflare Worker proxy in `gateway/worker.js` enforces:
1. Strict CORS locked to `https://resumebrain.valixis.tech`.
2. Hashed IP rate limiter (5 enhancements per user per day).
3. Secure server-side `GEMINI_API_KEY` environment secret.
