export type FaqAudience = 'owner' | 'tenant' | 'general';

export interface FaqItem {
  audience: FaqAudience;
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  // --- Owners / Investors ---
  {
    audience: 'owner',
    question: 'What does Storm Venture Partners actually manage for owners?',
    answer:
      'We handle the full operating cycle: leasing and tenant placement, rent collection, maintenance coordination, owner reporting, and day-to-day communication. The goal is to protect your asset and your time while keeping you informed.',
  },
  {
    audience: 'owner',
    question: 'Which markets do you operate in?',
    answer:
      'We currently serve San Antonio, Dallas, Austin, Tampa, and Jacksonville. One firm, consistent operating standards across every market.',
  },
  {
    audience: 'owner',
    question: 'How and how often will I hear about my property?',
    answer:
      'You receive clear, regular reporting plus direct communication on anything that needs your decision. We favor proactive updates over surprises.',
  },
  {
    audience: 'owner',
    question: 'How do I start a conversation about my property?',
    answer:
      'Use the Contact page or the “Talk to Storm” button anywhere on the site. Tell us about your property and goals and we will follow up with next steps.',
  },
  // --- Tenants ---
  {
    audience: 'tenant',
    question: 'How do I pay rent?',
    answer:
      'Rent is paid through the secure resident portal. Visit the Pay Rent / Portal Access page for the link and details once your account is active.',
  },
  {
    audience: 'tenant',
    question: 'How do I submit a maintenance request?',
    answer:
      'Review the Maintenance Request Guidance page. It explains emergency vs. non-emergency steps, what information to prepare, and where to submit your request.',
  },
  {
    audience: 'tenant',
    question: 'What counts as a maintenance emergency?',
    answer:
      'Anything that threatens safety or risks major property damage—such as flooding, gas odors, no heat in freezing conditions, or a fire hazard. For life-threatening emergencies, always call 911 first.',
  },
  // --- General ---
  {
    audience: 'general',
    question: 'How can I reach Storm Venture Partners?',
    answer:
      'Email is the fastest way to reach us during v1. Use any “Contact Storm” action on the site and your message routes directly to our team.',
  },
  {
    audience: 'general',
    question: 'Do you work with both single properties and larger portfolios?',
    answer:
      'Yes. Our operating approach is built to scale, so we support individual owners and multi-property investors with the same disciplined standards.',
  },
];

export const faqAudienceLabels: Record<FaqAudience, string> = {
  owner: 'Owners / Investors',
  tenant: 'Tenants',
  general: 'General',
};
