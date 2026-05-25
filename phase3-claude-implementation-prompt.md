Implement a first-pass Astro v1 baseline for the Storm Venture Partners property management website in this repository.

Read and follow:
- phase1/spec-draft.md
- phase2/design-package.md

Requirements:
1. Build the approved v1 pages in src/pages:
   - Home
   - Services
   - Owner / Investor Services
   - Tenant Resources
   - Maintenance Request Guidance
   - Pay Rent / Portal Access
   - FAQ
   - About
   - Contact
   - Market Coverage
2. Create shared layout/components and a premium dark/blue/white visual system.
3. Make owners/investors the primary hierarchy across nav, hero content, CTAs, and trust sections.
4. Include clear placeholder handling for tenant portal URL, maintenance destination, trust assets, and business/legal metadata not yet finalized.
5. For contact actions, route v1 around didier@stormvp.com. A robust mailto CTA baseline is acceptable if no backend form handler is created.
6. Add sensible baseline SEO metadata, organization/service-area structured data, and reusable content/config helpers if useful.
7. Keep the site static-first. Do not deploy.

Implementation guidance:
- Astro 5 + TypeScript, using the existing project scaffold.
- If Tailwind v4 setup is incomplete or slower than direct CSS for this pass, you may implement styling with global CSS as long as the result is cohesive and maintainable.
- Prefer reusable components for header, footer, section intros, CTAs, FAQ, market cards, quick-action cards, and trust strips.
- Keep tenant pages utility-first and direct.
- Mark placeholders explicitly in UI copy where production values are pending.

Done criteria:
- The site builds cleanly.
- The codebase reflects the approved IA and wireframe logic.
- Placeholder dependencies are obvious for later QA replacement.
