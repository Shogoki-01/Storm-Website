/**
 * Central site configuration for Storm Venture Partners.
 *
 * NOTE ON PLACEHOLDERS:
 * Values marked with `PLACEHOLDER` are pending final production inputs and
 * must be replaced before launch. The `placeholders` map below documents every
 * unresolved dependency in one place so QA can audit and swap them quickly.
 * See `isPlaceholder()` in `src/data/helpers.ts` for the UI-side detection.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface Market {
  name: string;
  region: string;
  blurb: string;
}

export const site = {
  companyName: 'Storm Venture Partners',
  shortName: 'Storm',
  tagline: 'Investor-aware property management across five high-growth markets.',
  description:
    'Storm Venture Partners is a property management partner built for owners and investors—disciplined operations, clear reporting, and full-service leasing and maintenance across San Antonio, Dallas, Austin, Tampa, and Jacksonville.',

  // --- Contact routing (v1) ---
  // All inquiry actions route to this inbox for launch.
  contactEmail: 'didier@stormvp.com',

  // --- Pending production values (PLACEHOLDER) ---
  phone: 'PLACEHOLDER_PHONE', // e.g. (555) 555-5555
  address: {
    line1: 'PLACEHOLDER_ADDRESS_LINE_1',
    line2: '',
    city: 'PLACEHOLDER_CITY',
    state: 'TX',
    zip: 'PLACEHOLDER_ZIP',
  },
  portalUrl: 'PLACEHOLDER_PORTAL_URL', // resident rent / account portal
  maintenanceUrl: 'PLACEHOLDER_MAINTENANCE_URL', // maintenance request destination

  // --- CTAs / labels ---
  primaryCtaLabel: 'Talk to Storm',
  tenantPortalLabel: 'Tenant Portal',

  // --- SEO / domain ---
  url: 'https://www.stormvp.com',
  locale: 'en_US',
  ogImage: '/og-image.png', // PLACEHOLDER asset — replace with branded OG image
} as const;

/**
 * Markets served. v1 keeps these on one Market Coverage page rather than
 * separate city landing pages (reserved for a later phase).
 */
export const markets: Market[] = [
  {
    name: 'San Antonio',
    region: 'South Texas',
    blurb:
      'Steady rental demand and a broad single- and multi-family base make San Antonio a core operating market for owner portfolios.',
  },
  {
    name: 'Dallas',
    region: 'North Texas / DFW',
    blurb:
      'A deep, fast-moving metro where disciplined leasing and responsive management protect investor returns at scale.',
  },
  {
    name: 'Austin',
    region: 'Central Texas',
    blurb:
      'A competitive, high-expectation market where operational quality and tenant experience directly drive retention.',
  },
  {
    name: 'Tampa',
    region: 'West Florida',
    blurb:
      'Strong in-migration and rental demand reward owners who pair the right pricing with consistent, well-run operations.',
  },
  {
    name: 'Jacksonville',
    region: 'Northeast Florida',
    blurb:
      'An expanding market with attractive yields, supported by attentive management and clear owner reporting.',
  },
];

/** Primary header navigation — owner/investor-first ordering. */
export const primaryNav: NavItem[] = [
  { label: 'Services', href: '/services' },
  { label: 'Owner / Investor', href: '/owner-investor-services' },
  { label: 'Tenant Resources', href: '/tenant-resources' },
  { label: 'Market Coverage', href: '/market-coverage' },
  { label: 'About', href: '/about' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

/** Footer navigation — expanded utility set. */
export const footerNav: { heading: string; items: NavItem[] }[] = [
  {
    heading: 'For Owners',
    items: [
      { label: 'Services', href: '/services' },
      { label: 'Owner / Investor Services', href: '/owner-investor-services' },
      { label: 'Market Coverage', href: '/market-coverage' },
      { label: 'About', href: '/about' },
    ],
  },
  {
    heading: 'For Tenants',
    items: [
      { label: 'Tenant Resources', href: '/tenant-resources' },
      { label: 'Maintenance Request Guidance', href: '/maintenance-request-guidance' },
      { label: 'Pay Rent / Portal Access', href: '/pay-rent' },
    ],
  },
  {
    heading: 'Company',
    items: [
      { label: 'FAQ', href: '/faq' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];
