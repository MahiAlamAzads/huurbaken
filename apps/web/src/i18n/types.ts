export interface Dictionary {
  locale: 'nl' | 'en';
  htmlLang: string;
  meta: {
    siteName: string;
    defaultTitle: string;
    defaultDescription: string;
    pages: {
      home: { title: string; description: string };
      whatWeBuy: { title: string; description: string };
      process: { title: string; description: string };
      about: { title: string; description: string };
      contact: { title: string; description: string };
      brand: { title: string; description: string };
      assistant: { title: string; description: string };
    };
  };
  a11y: {
    skipToContent: string;
    primaryNav: string;
    footerNav: string;
    languageSwitcher: string;
    openMenu: string;
    closeMenu: string;
  };
  nav: {
    home: string;
    whatWeBuy: string;
    process: string;
    about: string;
    contact: string;
    assistant: string;
    cta: string;
    phoneLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    highlights: string[];
    imageAlt: string;
    imageCaption: string;
    trustPill: string;
  };
  metrics: {
    items: Array<{ value: string; label: string; detail: string }>;
    disclaimer: string;
  };
  form: {
    badge: string;
    heading: string;
    subheading: string;
    step1Title: string;
    step2Title: string;
    stepIndicator: string;
    propertyTypeLabel: string;
    propertyTypes: Array<{ value: 'apartment' | 'single_family' | 'multi_family' | 'mixed_use' | 'portfolio'; label: string; hint: string }>;
    cityLabel: string;
    cityPlaceholder: string;
    cityHint: string;
    postalCodeLabel: string;
    postalCodePlaceholder: string;
    postalCodeHint: string;
    unitsLabel: string;
    unitsOptions: Array<{ value: '1' | '2-5' | '6-15' | '16-40' | '40+'; label: string }>;
    rentLabel: string;
    rentOptions: Array<{ value: 'under_25k' | '25k_75k' | '75k_200k' | 'over_200k' | 'unknown'; label: string }>;
    timeframeLabel: string;
    timeframeOptions: Array<{ value: 'asap' | '3_months' | '6_months' | 'exploring'; label: string }>;
    ownerNameLabel: string;
    ownerNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    contactTimeLabel: string;
    contactTimeOptions: Array<{ value: 'morning' | 'afternoon' | 'evening' | 'anytime'; label: string }>;
    notesLabel: string;
    notesPlaceholder: string;
    consentLabel: string;
    nextButton: string;
    backButton: string;
    submitButton: string;
    submittingButton: string;
    reassurance: string[];
    errors: {
      cityRequired: string;
      ownerNameRequired: string;
      emailInvalid: string;
      phoneInvalid: string;
      consentRequired: string;
      serverFallback: string;
    };
    success: {
      badge: string;
      heading: string;
      referenceLabel: string;
      deskLabel: string;
      responseLabel: string;
      responseValue: string;
      whatNextTitle: string;
      whatNextSteps: string[];
      newInquiryButton: string;
    };
  };
  whatWeBuy: {
    eyebrow: string;
    heading: string;
    subheading: string;
    ctaLink: string;
    categories: Array<{
      id: 'apartment' | 'single_family' | 'multi_family' | 'mixed_use';
      title: string;
      germanTerm: string;
      description: string;
      bullets: string[];
      range: string;
    }>;
    criteriaTitle: string;
    criteriaCaption: string;
    criteriaRows: Array<{ criterion: string; standard: string; note: string }>;
  };
  process: {
    eyebrow: string;
    heading: string;
    subheading: string;
    steps: Array<{
      number: string;
      duration: string;
      title: string;
      description: string;
    }>;
    tenantProtectionTitle: string;
    tenantProtectionBody: string;
    tenantProtectionPoints: string[];
    documentsTitle: string;
    documentsIntro: string;
    documentsList: string[];
  };
  comparison: {
    eyebrow: string;
    heading: string;
    subheading: string;
    caption: string;
    colFeature: string;
    colHuurbaken: string;
    colTraditional: string;
    rows: Array<{ feature: string; huurbaken: string; traditional: string }>;
  };
  regions: {
    eyebrow: string;
    heading: string;
    subheading: string;
    areas: Array<{ name: string; cities: string; focus: string }>;
    imageAlt: string;
  };
  stories: {
    eyebrow: string;
    heading: string;
    disclaimer: string;
    items: Array<{
      quote: string;
      owner: string;
      asset: string;
      timeline: string;
    }>;
  };
  faq: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: Array<{ q: string; a: string }>;
  };
  about: {
    eyebrow: string;
    heading: string;
    lead: string;
    storyTitle: string;
    storyParagraphs: string[];
    pillars: Array<{ title: string; description: string }>;
    teamTitle: string;
    teamNote: string;
    team: Array<{ name: string; role: string; languages: string; bio: string }>;
    officeTitle: string;
    officeAddress: string[];
    officeHours: string;
    officeDeskNote: string;
  };
  lookup: {
    heading: string;
    description: string;
    inputLabel: string;
    inputPlaceholder: string;
    sampleHint: string;
    button: string;
    searching: string;
    notFound: string;
    statusLabels: Record<
      | 'received'
      | 'under_review'
      | 'indicative_offer_ready'
      | 'inspection_scheduled'
      | 'notary_closing'
      | 'archived',
      string
    >;
    fields: {
      reference: string;
      status: string;
      location: string;
      desk: string;
      submitted: string;
    };
  };
  finalCta: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    primaryButton: string;
    secondaryButton: string;
  };
  brandPage: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    logosTitle: string;
    colorsTitle: string;
    typographyTitle: string;
    downloadSvg: string;
  };
  assistant: {
    eyebrow: string;
    heading: string;
    subheading: string;
    badge: string;
    welcome: string;
    inputLabel: string;
    inputPlaceholder: string;
    sendButton: string;
    thinking: string;
    starterLabel: string;
    starterPrompts: string[];
    toolsLabel: string;
    unitsLabel: string;
    yieldLabel: string;
    rentPerYearLabel: string;
    energyLabel: string;
    inquirePropertyCta: string;
    valuationTitle: string;
    valuationMultiplier: string;
    valuationCta: string;
    widgetOpenLabel: string;
    widgetCloseLabel: string;
    widgetTitle: string;
    widgetSubtitle: string;
    fullPageLink: string;
    errorFallback: string;
    capabilities: Array<{ title: string; description: string }>;
  };
  footer: {
    tagline: string;
    companyHeading: string;
    acquisitionsHeading: string;
    contactHeading: string;
    brandLink: string;
    testNotice: string;
    copyright: string;
    address: string;
    phone: string;
    email: string;
  };
}
