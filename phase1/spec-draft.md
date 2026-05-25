# Storm Venture Partners Property Management Website
## Phase 1 Spec Draft for Approval

### 1. Project Goal
Create a premium, conversion-focused property management website for Storm Venture Partners that primarily attracts owners and investors while still serving current and prospective tenants with clear utility access. The v1 site should establish credibility, communicate service coverage across target markets, and route leads into a simple email-based intake flow.

### 2. Primary Audiences
1. **Owners / Investors** — the primary conversion audience. They should immediately understand Storm Venture Partners' value, market coverage, and next step to inquire.
2. **Tenants** — a secondary but important audience. They need fast access to utility pages, portal links, maintenance guidance, and answers to common questions.

### 3. Positioning
Storm Venture Partners should be presented as a professional, high-trust property management partner with an investor-aware mindset. The site should feel operationally capable, premium, and disciplined rather than generic or overly residential-broker styled.

### 4. Brand Direction
- **Visual direction:** premium blue / dark / white
- **Tone:** confident, clear, professional, low-hype
- **Content status:** brand-supporting copy and content will be created from zero for v1
- **Imagery direction:** premium property, market, and operations imagery; use polished stock or locally relevant placeholders until branded photography exists

### 5. Information Architecture / Page List
Approved v1 page set:
- **Home** — owner/investor-first homepage with clear tenant utility routing
- **Services** — overview of property management offering
- **Owner / Investor Services** — deeper detail for the primary lead audience
- **Tenant Resources** — central tenant hub
- **Maintenance Request Guidance** — instructions and routing
- **Pay Rent / Portal Access** — outbound portal access page
- **FAQ** — high-friction questions for owners and tenants
- **About** — company story, operating approach, team credibility
- **Contact** — general inquiry and lead capture
- **Market Coverage** — one main page or section covering San Antonio, Dallas, Austin, Tampa, and Jacksonville

### 6. Homepage Priorities
The homepage should:
- lead with owner/investor value proposition and conversion CTA
- establish trust quickly through proof, market coverage, and operational credibility
- provide a clear secondary path for tenants near the top of the page
- avoid splitting focus equally between both audiences

### 7. Content Strategy
- Write all core copy from zero based on the approved positioning and page architecture.
- Prioritize copy clarity over volume; every page should support either credibility, conversion, or tenant utility.
- Use modular content blocks so trust signals, market references, and service details can be expanded later without a CMS.
- Keep tenant pages utility-oriented and operationally direct rather than marketing-heavy.
- Build a copy foundation that can later support testimonials, market-specific proof, and expanded local SEO pages.

### 8. Recommended Stack
- **Framework:** Astro 5 with TypeScript
- **Styling:** Tailwind CSS v4 with custom design tokens via CSS variables
- **Content management:** in-repo structured content or MDX
- **Interactive needs:** React islands only if needed for isolated components
- **Hosting:** Vercel
- **Analytics:** Plausible or Vercel Analytics

### 9. Lead Flow
- Primary forms route to a designated email inbox
- Use a lightweight server endpoint or platform-native handling for submissions
- Add honeypot spam protection and clear success/error states
- Tenant utility pages can route users outward to the existing rent portal or maintenance destination rather than recreating those systems in-site

### 10. SEO and Local-Market Approach
- Focus v1 SEO on a strong core services architecture rather than separate city landing pages
- Include unique messaging around the served markets: San Antonio, Dallas, Austin, Tampa, and Jacksonville
- Implement per-page metadata, Open Graph tags, sitemap, robots controls, and canonical handling
- Add organization and service-area structured data
- Reserve market-specific landing pages for a later phase if performance data supports expansion

### 11. Trust-Signal Strategy
Recommended v1 trust signals:
- concise company positioning and operating approach
- market coverage clarity
- owner/investor-specific service framing
- team/operator credibility, if available
- testimonials, review signals, years in business, doors under management, certifications, or associations as soon as verified

If stronger proof assets are not yet available, the design should still create trust through specificity, clarity, and a polished operational presentation rather than generic claims.

### 12. Launch Scope
Included in Phase 1 / v1 planning scope:
- approved page architecture
- copy and brand direction created from zero
- owner/investor-first conversion strategy
- tenant utility section
- email-based lead routing
- single-site market coverage approach
- no CMS in v1

Explicitly out of scope for v1 unless later approved:
- separate city landing pages
- custom tenant portal or account system
- CRM integration
- multilingual support
- self-serve CMS editing

### 13. Risks / Open Questions
These do not block the Phase 1 spec, but they must be resolved before final implementation:
- final inbox destination(s) for lead forms
- final rent portal URL and maintenance request destination
- available trust assets: testimonials, stats, badges, associations, reviews, or bios
- official business address details and any location-specific schema inputs
- whether any legal, fair-housing, or compliance copy must be included

### 14. Recommendation for Phase 2 Design
Proceed to Phase 2 with a premium visual design system and copy-first page wireframes based on this approved IA. Phase 2 should focus on:
- homepage hero and conversion hierarchy
- owner/investor landing experience
- tenant utility navigation pattern
- trust-signal modules
- responsive layout system
- brand expression through typography, spacing, color, and restrained motion

## Approval Summary
This recommendation is to move forward with a single premium marketing site that prioritizes owners and investors, supports tenants through a utility-oriented secondary path, uses a static-first Astro stack, and launches without a CMS or separate city pages. If approved, Phase 2 should begin with wireframes and design exploration based on this structure.