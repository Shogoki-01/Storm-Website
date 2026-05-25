# Phase 1 Planning Question Pack

## 1) Recommended Site Archetype
- **Archetype: Marketing / Landing Page Site** (`knowledge/archetypes/marketing-site.md`)
- The brief is still a public-facing, premium lead-generation website for a property management company — not a product, dashboard, or internal tool. Per the repo's Phase 1 classification logic, this remains a `marketing-site`. The newly confirmed dual audience (owners/investors + tenants) changes information architecture, but not the archetype.

## 2) Initial Architecture Recommendation
Opinionated starting point for a premium, conversion-focused property-management site:

- **Framework:** Astro 5 with TypeScript. Static-first is still the right fit for a fast, SEO-conscious marketing site. Use React islands only where genuine interactivity is needed.
- **Styling:** Tailwind CSS v4 with a custom design system built on the dark blue / blue / white palette, implemented via CSS custom properties. Premium feel should come from typography, spacing, and restrained motion.
- **Content / IA:** Start with in-repo structured content or MDX. Build one main marketing site with a clear owner/investor-primary funnel and a secondary tenant utility section. Standard v1 pages should likely include Home, Services, About, Contact, plus tenant-facing utility pages/resources, while served markets are listed within the main site rather than expanded into separate city landing pages. The navigation and homepage should clearly signpost both paths, but owners/investors should get top billing in the hero, primary CTAs, and page narrative.
- **Forms / lead capture:** Keep lead capture simple: site form → server endpoint → email inbox, with honeypot spam protection and clear success/error states. Leave a clean hook for CRM or portal integrations later if needed.
- **Analytics / SEO posture:** Per-page metadata, OG images, sitemap, and organization/service-area schema are still baseline. Since the client does not want separate city pages right now, SEO should focus on a strong core services page, clear market coverage messaging, and branded trust signals rather than a city-page expansion strategy.
- **Hosting:** Vercel is still the default recommendation; Netlify is a reasonable alternative if simpler form handling is preferred.

- **Caveats — later answers could shift this:**
- The approved tenant utility page set still depends on final operational destinations such as portal URLs, maintenance routing, and any downloadable resource requirements.
- Developer-managed content is the right v1 default, but if the team later wants frequent non-technical updates, a CMS like Sanity becomes more attractive.
- If there are verified office addresses or GBP profiles per market, local SEO/schema recommendations may need to become more location-specific.

## 3) Discovery Questions to Ask Now
1. **Trust signals:** what proof can we credibly feature for owners/investors on day one — testimonials, review ratings, doors under management, years in business, investor/operator background, associations, case studies, or market stats? My default is to prioritize the strongest two or three proof points above the fold and avoid generic claims.
2. **Lead destination details:** which inbox should receive owner/investor and general contact inquiries, and should tenant inquiries use the same inbox or a separate one?
3. **Operational source links/assets:** what are the final portal URLs, maintenance request destination, utility resources, business address details, and any existing licensing/association badges we can publish?

## 4) Locked Assumptions / Approved Direction
- **Pages:** Dadier approved the recommended v1 page set: Home, Services, About, Contact, Owner/Investor Services, Tenant Resources, Maintenance Request guidance, Pay Rent / Portal Access, FAQ, and one market coverage page/section instead of separate city landing pages.
- **Audience priority:** Both owners/investors and tenants are supported, but owners/investors are the primary homepage conversion audience, with tenants routed quickly to a secondary path.
- **Content management:** In-repo structured content or MDX for v1; no CMS in v1 unless self-serve editing becomes a real need.
- **Lead capture:** Contact / quote form sends to a designated email inbox, with honeypot spam protection and no CRM dependency in v1.
- **Tenant experience:** Utility-oriented tenant pages and outbound links to existing portals/tools by default; no custom account area or tenant application flow in v1 unless later requested.
- **Brand/content creation:** Brand-supporting copy and content should be created from zero during planning/design, using the approved premium blue / dark / white direction.
- **Stack:** Astro 5 + TypeScript + Tailwind v4, deployed on Vercel, analytics via Plausible or Vercel Analytics.
- **SEO:** Full per-page metadata, sitemap, OG images, and organization/service-area structured data from day one; no separate city landing-page strategy unless the client later changes direction.
- **Language:** English-only for v1, with Spanish support treated as a likely future enhancement if the client wants it.

## 5) Newly Confirmed Answers Logged
- **Homepage priority:** Owners/investors should be prioritized first on the homepage and in the primary conversion flow.
- **Tenant scope:** The tenant side should include utility pages rather than being purely informational.
- **Content management:** Default to developer-managed updates; no CMS in v1.
- **Page set:** Dadier accepted the recommended v1 information architecture and page set.
- **Brand/content readiness:** Brand content and core copy should be created from zero.
