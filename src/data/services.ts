export interface ServiceCard {
  title: string;
  description: string;
}

/** Core owner-facing service outcomes used on Home and Services. */
export const coreServices: ServiceCard[] = [
  {
    title: 'Leasing & Tenant Placement',
    description:
      'Market-aware pricing, marketing, screening, and placement to reduce vacancy and put qualified residents in your property.',
  },
  {
    title: 'Rent Collection & Owner Reporting',
    description:
      'Reliable collections paired with clear, regular reporting so you always know how your property is performing.',
  },
  {
    title: 'Maintenance Coordination',
    description:
      'Coordinated, vetted maintenance and timely response that protect the asset and the resident experience.',
  },
  {
    title: 'Asset Protection & Compliance',
    description:
      'Disciplined operations and documentation that help safeguard your investment and keep day-to-day management on standard.',
  },
  {
    title: 'Multi-Market Coverage',
    description:
      'Consistent operating standards across San Antonio, Dallas, Austin, Tampa, and Jacksonville—one firm, every market.',
  },
];

/** Outcome pillars highlighted on the Owner / Investor Services page. */
export const ownerOutcomes: ServiceCard[] = [
  {
    title: 'Asset Protection',
    description:
      'Proactive upkeep, documentation, and oversight designed to preserve property value over the long term.',
  },
  {
    title: 'Transparent Reporting',
    description:
      'Regular performance reporting and direct communication so you can make informed decisions with confidence.',
  },
  {
    title: 'Leasing Support',
    description:
      'Pricing, marketing, and screening focused on qualified residents and minimized vacancy.',
  },
  {
    title: 'Maintenance Coordination',
    description:
      'A single point of accountability for repairs and vendor management across your portfolio.',
  },
  {
    title: 'Market Coverage',
    description:
      'The same operating discipline whether your property sits in Texas or Florida.',
  },
];

/** Steps in the owner onboarding-to-management process timeline. */
export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const ownerProcess: ProcessStep[] = [
  {
    step: '01',
    title: 'First Conversation',
    description:
      'We learn about your property, your goals, and the level of involvement you want.',
  },
  {
    step: '02',
    title: 'Property Review & Plan',
    description:
      'We assess the property and market and outline a management and pricing approach.',
  },
  {
    step: '03',
    title: 'Onboarding',
    description:
      'We handle the transition—documentation, listings or resident handoff, and systems setup.',
  },
  {
    step: '04',
    title: 'Active Management',
    description:
      'Day-to-day operations begin: leasing, collections, maintenance, and ongoing reporting.',
  },
];
