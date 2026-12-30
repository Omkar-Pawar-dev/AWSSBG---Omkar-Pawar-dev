# Architectural & UX Decisions

| ID | Decision | Rationale |
|----|----------|-----------|
| D-001 | Two-branch CI/CD (`dev` → `main` via `promote.yml`) with `scripts/push-dev.ps1` | Matches Omkar's workflow: step-by-step pushes, automated CI verification, and clean public `main` free of internal logs. |
| D-002 | Vite + React 19 + TypeScript + Tailwind CSS v4 + Framer-free CSS/IntersectionObserver motion + Lucide icons | Fast build, zero heavy runtime bloat, compositor-only CSS animations (`transform`/`opacity`) respecting `prefers-reduced-motion`, plus modern CSS Scroll-Driven Animations with IntersectionObserver fallback. |
| D-003 | Visual identity: **Dark Builder Console meets Modern Campus Energy** | Inspired strictly by the *feel* of modern developer communities (builder-first, electric motion, crisp typography) — NOT copying GDG SCOE's brand or layout. Uses AWS-inspired amber/orange (`#FF9900`) and cyan/sky (`#38BDF8`) accents on deep obsidian (`#070B14`), crisp Inter / Space Grotesk / JetBrains Mono hierarchy, subtle grid/orbital hero canvas, and warm accessible contrast. |
| D-004 | Honest stats & clearly labeled preview data | Because verified founding-chapter numbers aren't live yet, Community Stats displays founding-chapter milestone placeholders labeled clearly as *"Founding Chapter • Live counts update post-launch"*. |
| D-005 | Native `<dialog>` for Event Details, Project Details, and Join/Register modals | Built-in top-layer focus trapping, `Esc` dismissal, backdrop light-dismiss, and smooth `@starting-style` transitions with zero heavy modal dependencies. |
| D-006 | Accessible ARIA Tabs (`role="tablist"`) for Featured Events (`Upcoming` / `Past`) and Track/Project filtering | Supports keyboard navigation, animated active underline indicator, and clean mobile scrolling. |
| D-007 | GitHub Pages via `.github/workflows/deploy.yml` using `npx vite build --base=/AWSSBG---Omkar-Pawar-dev/` | Free tier with no credit card required; keeps `vite.config.ts` root-relative for local dev and alternative hosts (Vercel/Netlify). |
