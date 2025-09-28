# [PROJECT_NAME] Constitution
<!-- Example: Spec Constitution, TaskFlow Constitution, etc. -->

## Core Principles

### I. Static-Only Delivery
<!-- Example: I. Library-First -->
All user-facing pages are served as static assets (HTML, CSS, JS, images, fonts). No server-side rendering or runtime application servers. Any dynamic behavior is client-side only via JavaScript and third-party APIs when strictly necessary.
<!-- Example: Every feature starts as a standalone library; Libraries must be self-contained, independently testable, documented; Clear purpose required - no organizational-only libraries -->

### II. Simplicity & Minimal Dependencies
<!-- Example: II. CLI Interface -->
Prefer vanilla HTML5, CSS3, and minimal JavaScript. Avoid frameworks and build tooling unless there is a clear, documented benefit (size, maintainability, accessibility). Any dependency must be pinned and justified.
<!-- Example: Every library exposes functionality via CLI; Text in/out protocol: stdin/args → stdout, errors → stderr; Support JSON + human-readable formats -->

### III. Accessibility (NON-NEGOTIABLE)
<!-- Example: III. Test-First (NON-NEGOTIABLE) -->
Meet WCAG 2.1 AA where applicable: semantic HTML, proper labels, color contrast, keyboard navigability, and focus management. Accessibility checks are part of CI and release criteria.
<!-- Example: TDD mandatory: Tests written → User approved → Tests fail → Then implement; Red-Green-Refactor cycle strictly enforced -->

### IV. Performance & Quality Budget
<!-- Example: IV. Integration Testing -->
Initial page load (on a mid-tier device/network) targets Lighthouse Perf ≥ 90, Accessibility ≥ 90, Best Practices ≥ 90, SEO ≥ 90. Total uncompressed JS ≤ 150KB unless explicitly waived.
<!-- Example: Focus areas requiring integration tests: New library contract tests, Contract changes, Inter-service communication, Shared schemas -->

### V. Versioning & Breaking Changes
<!-- Example: V. Observability, VI. Versioning & Breaking Changes, VII. Simplicity -->
Use semantic versioning for public-facing artifacts (e.g., assets and documented URLs). Breaking URL or contract changes require a major version bump and a documented migration path.
<!-- Example: Text I/O ensures debuggability; Structured logging required; Or: MAJOR.MINOR.BUILD format; Or: Start simple, YAGNI principles -->

## Additional Constraints
<!-- Example: Additional Constraints, Security Requirements, Performance Standards, etc. -->

Tech Stack:
- HTML5, CSS3, and optional vanilla JS.
- Optional build step permitted for bundling/minification; output must be static in `dist/`.

Hosting & Delivery:
- Deployed on a static host or CDN (e.g., Netlify, GitHub Pages, Cloudflare Pages, S3+CloudFront).
- All routes must be resolvable via static hosting rules (fallback to `index.html` for SPA-style routing when used).

Security & Privacy:
- No secrets committed to the repo. Client-side keys must be restricted and scoped.
- No third-party scripts without review. Apply CSP where feasible.

Project Layout (recommended):
- `index.html`, `assets/` (images, fonts), `styles/`, `scripts/`, optional `src/` → built to `dist/`.
<!-- Example: Technology stack requirements, compliance standards, deployment policies, etc. -->

## Development Workflow
<!-- Example: Development Workflow, Review Process, Quality Gates, etc. -->

Quality Gates:
- Automated checks: HTML/CSS validation, ESLint (if JS), and Lighthouse CI thresholds per Core Principles.
- One reviewer approval required for changes to `index.html` or global styles.

Build & Deploy:
- If a build exists, `npm run build` outputs to `dist/` with hashed filenames for cache busting.
- Deploys are atomic; previous version remains available for rollback.
<!-- Example: Code review requirements, testing gates, deployment approval process, etc. -->

## Governance
<!-- Example: Constitution supersedes all other practices; Amendments require documentation, approval, migration plan -->

This constitution supersedes ad-hoc practices for the static web app. Amendments require a PR updating this file, rationale in the PR description, reviewer approval, and a corresponding version bump in the footer. All PRs must verify compliance with Core Principles and Quality Gates.
<!-- Example: All PRs/reviews must verify compliance; Complexity must be justified; Use [GUIDANCE_FILE] for runtime development guidance -->

**Version**: 1.0.0 | **Ratified**: 2025-09-29 | **Last Amended**: 2025-09-29
<!-- Example: Version: 2.1.1 | Ratified: 2025-06-13 | Last Amended: 2025-07-16 -->