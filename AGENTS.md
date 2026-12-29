# AGENTS.md — Web Creation, SEO & Security Services Site

## 1. Project Overview & Goal
This is a fast, mobile-first **service landing page** designed to convert local small business owners arriving from **Facebook Marketplace** (and local social groups) into booked discovery calls or quote requests.

**Core Services:**
1. **Website Creation** — Fast, mobile-friendly business websites built to convert local traffic.
2. **Local SEO** — Google Business Profile optimization, on-page structure, schema markup, and local search visibility.
3. **Web Security & OWASP Hardening** — Security headers, HTTPS/TLS posture, dependency hygiene, form protection, and vulnerability remediation aligned with the OWASP Top 10.

**Target Audience:**
Non-technical local business owners (trades, clinics, salons, restaurants, tutors, independent sellers). They want clear outcomes (more calls, more trust, fewer headaches)—not jargon.

---

## 2. Tech Stack & Architecture
- **Stack:** Lightweight static HTML/CSS/JS (or Next.js static export if expanding later). Keep dependencies minimal.
- **Hosting:** Vercel or Netlify with strict HTTP security headers configured (`vercel.json` or `netlify.toml`).
- **Design System:** Clean, high-contrast, modern, trustworthy. Mobile-first layout (most Marketplace visitors browse on phones).
- **Performance Target:** Lighthouse 95+ across Performance, Accessibility, Best Practices, and SEO.

---

## 3. Tone & Copywriting Guidelines
- **Lead with outcomes, not acronyms.** Frame OWASP and technical SEO in plain English (e.g., *"Protect your site and customer inquiries from bots, spam, and common hacks"* before mentioning OWASP Top 10).
- **Keep sections scannable.** Short headlines, 1–2 sentence paragraphs, bullet points with concrete deliverables.
- **Frictionless CTAs.** Repeat one primary CTA across the page (e.g., **"Get a Free Website & Security Check"** or **"Message Me on Facebook / Request a Quote"**).
- **No fluff or fake urgency.** Avoid generic agency buzzwords ("synergy", "cutting-edge solutions") or fabricated testimonials/stats.

---

## 4. Recommended Site Structure
- **Hero:** Clear value proposition + subhead naming the 3 services + primary CTA button + secondary link to see packages/examples.
- **Who This Is For:** Quick callouts for common Marketplace pain points (no website yet, outdated slow site, invisible on Google, worried about hacked WordPress/contact forms).
- **Services Breakdown:** 3 clean cards (Website Creation, Local SEO, Web Security & OWASP) with bulleted deliverables.
- **Simple Packages / Starting Prices:** Transparent entry-level tiers (or clear "Starting at" anchors) to filter serious leads quickly.
- **How It Works:** 3-step process (1. Quick 10-min chat or free audit → 2. Build & harden → 3. Launch & handover).
- **Free Mini-Audit Lead Magnet:** Low-friction form or CTA offering a quick 3-point check (speed, SEO basics, security headers).
- **FAQ:** Address common objections (timeline, ownership, hosting costs, ongoing maintenance).
- **Contact / Footer:** Simple contact form, email/social links, privacy policy link, and copyright.

---

## 5. SEO Requirements (Dogfooding What We Sell)
Every page must include:
- Unique `<title>` and `<meta name="description">` tailored to local intent.
- Semantic HTML5 landmarks (`<header>`, `<main>`, `<section>`, `<nav>`, `<footer>`) and a single `<h1>` per page.
- Descriptive