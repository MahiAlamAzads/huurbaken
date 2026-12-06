import type { Dictionary } from '../types';

export const enDictionary: Dictionary = {
  locale: 'en',
  htmlLang: 'en',
  meta: {
    siteName: 'Huurbaken',
    defaultTitle: 'Huurbaken | Direct Buyer of Rented Properties in Germany',
    defaultDescription:
      'Huurbaken buys rented homes, apartments, and multi-family buildings in Germany directly from owners. Zero brokerage fees, discreet off-market process, indicative offer within 48 hours.',
    pages: {
      home: {
        title: 'Sell Your Rented Property in Germany Directly | Huurbaken',
        description:
          'Sell your rented home or apartment building in Germany directly to Huurbaken. 0% broker commission, existing tenant leases protected, non-binding offer in 48 hours.',
      },
      whatWeBuy: {
        title: 'Acquisition Profile — What We Buy | Huurbaken',
        description:
          'Explore the rented apartments, single-family homes, Mehrfamilienhäuser, and mixed-use buildings Huurbaken acquires across Germany.',
      },
      process: {
        title: 'How It Works — From Inquiry to German Notary | Huurbaken',
        description:
          'Four clear, discreet steps to sell your tenanted German property without public listings or brokerage commissions.',
      },
      about: {
        title: 'About Huurbaken | Huurbaken Immobilien GmbH',
        description:
          'Meet Huurbaken Immobilien GmbH in Düsseldorf — a direct principal buyer of rented German residential real estate serving local, Dutch, and international owners.',
      },
      contact: {
        title: 'Request a Non-Binding Offer & Contact | Huurbaken',
        description:
          'Leave your property details and receive a personal callback and indicative valuation from our German acquisition desk within 48 hours.',
      },
      brand: {
        title: 'Brand Identity & Assets | Huurbaken',
        description:
          'Official SVG logos, favicon, architectural color palette, and Google Sans typography for Huurbaken Immobilien GmbH.',
      },
      assistant: {
        title: 'AI House Finder & Advisor (Gemini + LangChain) | Huurbaken',
        description:
          'Chat with the Huurbaken AI Property Advisor powered by Gemini AI, LangChain, and tool calling to find German rented houses, estimate offers, and track inquiries.',
      },
    },
  },
  a11y: {
    skipToContent: 'Skip to main content',
    primaryNav: 'Primary',
    footerNav: 'Footer',
    languageSwitcher: 'Language selection',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },
  nav: {
    home: 'Home',
    whatWeBuy: 'What We Buy',
    process: 'How It Works',
    about: 'About',
    contact: 'Contact',
    assistant: 'AI House Finder',
    cta: 'Request Offer',
    phoneLabel: '+49 211 000 4820',
  },
  hero: {
    eyebrow: 'Direct Principal Buyer in Germany · Düsseldorf',
    title: 'Sell your rented property in Germany — directly, discreetly, and with certainty.',
    subtitle:
      'Huurbaken buys tenanted homes, apartments, and multi-family buildings straight from their owners. No brokers, no public portals, and full protection for your existing tenants.',
    primaryCta: 'Request a non-binding offer',
    secondaryCta: 'See how it works',
    highlights: [
      '0% broker commission — we purchase with committed equity',
      'Indicative offer and personal callback within 48 hours',
      'Existing tenant leases continue undisturbed under German law',
    ],
    imageAlt: 'Tenanted brick multi-family apartment building with balconies overlooking water in Germany',
    imageCaption: 'Representative acquisition profile: stabilized multi-family residential building',
    trustPill: 'Direct Buyer · Off-Market · Zero Seller Fees',
  },
  metrics: {
    items: [
      {
        value: '48 hrs',
        label: 'Initial indicative response',
        detail: 'Personal callback from a dedicated acquisition advisor',
      },
      {
        value: '0%',
        label: 'Broker commission',
        detail: 'Direct principal purchase with zero intermediary fees',
      },
      {
        value: '€150k – €12M',
        label: 'Ticket size per asset',
        detail: 'From single rented flats to entire residential blocks',
      },
      {
        value: '120+',
        label: 'Properties acquired*',
        detail: 'Active across NRW, Rhine-Main, Northern & Southern Germany',
      },
    ],
    disclaimer:
      '* Illustrative test metrics for Huurbaken Immobilien GmbH demonstration purposes.',
  },
  form: {
    badge: 'Non-binding & confidential',
    heading: 'Leave your details for a direct, non-binding offer',
    subheading:
      'Share the essentials of your rented property in Germany in two minutes. Our acquisition desk will contact you personally within 48 hours — in English or Dutch.',
    step1Title: '1. Property details',
    step2Title: '2. Your contact details',
    stepIndicator: 'Step',
    propertyTypeLabel: 'Type of rented property',
    propertyTypes: [
      { value: 'apartment', label: 'Rented apartment', hint: 'Eigentumswohnung' },
      { value: 'single_family', label: 'Rented single-family home', hint: 'Einfamilienhaus' },
      { value: 'multi_family', label: 'Multi-family building', hint: 'Mehrfamilienhaus' },
      { value: 'mixed_use', label: 'Residential & retail building', hint: 'Wohn- & Geschäftshaus' },
      { value: 'portfolio', label: 'Portfolio (multiple properties)', hint: 'Bestandsportfolio' },
    ],
    cityLabel: 'City or region in Germany',
    cityPlaceholder: 'e.g. Düsseldorf, Cologne, Essen, Munich or Berlin',
    cityHint: 'Enter the German municipality or region where the property is located.',
    postalCodeLabel: 'Postal code (PLZ, optional)',
    postalCodePlaceholder: 'e.g. 40213',
    postalCodeHint: 'Optional — helps our team assess the micro-location faster.',
    unitsLabel: 'Number of rented units',
    unitsOptions: [
      { value: '1', label: '1 unit' },
      { value: '2-5', label: '2 – 5 units' },
      { value: '6-15', label: '6 – 15 units' },
      { value: '16-40', label: '16 – 40 units' },
      { value: '40+', label: '40+ units' },
    ],
    rentLabel: 'Estimated annual net rent (Kaltmiete, optional)',
    rentOptions: [
      { value: 'unknown', label: 'Not to hand / happy to discuss on a call' },
      { value: 'under_25k', label: 'Up to €25,000 per year' },
      { value: '25k_75k', label: '€25,000 – €75,000 per year' },
      { value: '75k_200k', label: '€75,000 – €200,000 per year' },
      { value: 'over_200k', label: 'Above €200,000 per year' },
    ],
    timeframeLabel: 'Preferred sale horizon',
    timeframeOptions: [
      { value: 'asap', label: 'As soon as possible' },
      { value: '3_months', label: 'Within 3 months' },
      { value: '6_months', label: 'Within 6 months' },
      { value: 'exploring', label: 'Exploring options without obligation' },
    ],
    ownerNameLabel: 'Full name',
    ownerNamePlaceholder: 'e.g. Hendrik van der Berg',
    emailLabel: 'Email address',
    emailPlaceholder: 'name@example.com',
    phoneLabel: 'Phone number',
    phonePlaceholder: '+49 170 000 0000 or +31 6 ...',
    contactTimeLabel: 'Best time to reach you',
    contactTimeOptions: [
      { value: 'anytime', label: 'Any time (weekdays 09:00–18:00 CET)' },
      { value: 'morning', label: 'Morning (09:00 – 12:00 CET)' },
      { value: 'afternoon', label: 'Afternoon (12:00 – 17:00 CET)' },
      { value: 'evening', label: 'Early evening (17:00 – 19:30 CET)' },
    ],
    notesLabel: 'Additional notes (optional)',
    notesPlaceholder:
      'e.g. year built, renovation status, energy rating, or any timing preferences...',
    consentLabel:
      'I agree that Huurbaken may confidentially process my details to contact me regarding a non-binding property valuation (demo environment).',
    nextButton: 'Continue to contact details',
    backButton: 'Back',
    submitButton: 'Request non-binding offer',
    submittingButton: 'Submitting inquiry...',
    reassurance: [
      '100% non-binding — zero obligation to sell',
      'Strictly confidential — no public listings',
      'Direct contact with our in-house acquisition team',
    ],
    errors: {
      cityRequired: 'Please enter the German city or region where the property is located.',
      ownerNameRequired: 'Please enter your full name.',
      emailInvalid: 'Please enter a valid email address.',
      phoneInvalid: 'Please enter a reachable phone number (at least 6 digits).',
      consentRequired: 'Please confirm that our team may contact you.',
      serverFallback:
        'We could not submit your inquiry right now. Please try again in a few seconds.',
    },
    success: {
      badge: 'Inquiry confirmed',
      heading: 'Thank you — we have received your property details.',
      referenceLabel: 'Your reference number',
      deskLabel: 'Assigned acquisition desk',
      responseLabel: 'Expected response time',
      responseValue: 'Within 48 hours',
      whatNextTitle: 'What happens next?',
      whatNextSteps: [
        'An acquisition specialist reviews your location and rental profile against current German market comparables.',
        'We call or email you at your preferred time for a brief, confidential conversation.',
        'You receive a clear indicative price range — completely free and without obligation.',
      ],
      newInquiryButton: 'Submit another property',
    },
  },
  whatWeBuy: {
    eyebrow: 'Acquisition Profile',
    heading: 'The rented German properties we acquire',
    subheading:
      'We purchase tenanted residential assets in established locations — from well-maintained buildings to properties requiring energy upgrades or modernization.',
    ctaLink: 'View full acquisition criteria',
    categories: [
      {
        id: 'apartment',
        title: 'Rented Apartments',
        germanTerm: 'Eigentumswohnungen',
        description:
          'Individual tenanted condominiums or multi-unit packages within a German homeowners’ association (WEG), including long-standing leases below current market rent.',
        bullets: [
          'German cities and commuter towns with 30,000+ residents',
          'Long-term leases and legacy rent levels welcomed',
          'No staging, clearing, or cosmetic work required',
        ],
        range: 'From €150,000',
      },
      {
        id: 'single_family',
        title: 'Rented Homes',
        germanTerm: 'Einfamilien- & Zweifamilienhäuser',
        description:
          'Tenanted terraced houses, semi-detached homes, and detached residences — frequently acquired from private landlords and estates.',
        bullets: [
          'Streamlined guidance for cross-border owners (NL / UK / International)',
          'Acquired strictly in current as-is condition',
          'Full continuity for sitting tenants',
        ],
        range: '€180,000 – €1.2M',
      },
      {
        id: 'multi_family',
        title: 'Multi-Family Buildings',
        germanTerm: 'Mehrfamilienhäuser',
        description:
          'Our core focus: entire tenanted apartment blocks ranging from 4 to 80 units across Germany’s A, B, and resilient C cities.',
        bullets: [
          'Pre-war Altbau, post-war stock, and modern residential blocks',
          'Deferred maintenance or energy class F–H accepted',
          'Certainty of closing backed by committed equity',
        ],
        range: '€500,000 – €12M',
      },
      {
        id: 'mixed_use',
        title: 'Residential & Retail Buildings',
        germanTerm: 'Wohn- & Geschäftshäuser',
        description:
          'Urban mixed-use buildings predominantly leased to residential tenants with ground-floor retail, practice, or neighborhood commercial space.',
        bullets: [
          'Residential share ideally 60% or higher',
          'Partial ground-floor vacancy accepted',
          'Both asset deals and share deals considered',
        ],
        range: '€600,000 – €10M',
      },
    ],
    criteriaTitle: 'Key acquisition parameters',
    criteriaCaption: 'Summary of Huurbaken Immobilien GmbH residential acquisition criteria in Germany',
    criteriaRows: [
      {
        criterion: 'Geographic focus',
        standard: 'German A, B, and strong C cities',
        note: 'Core presence in NRW, Rhine-Main, Lower Saxony, Hamburg, Berlin, Bavaria, and Baden-Württemberg',
      },
      {
        criterion: 'Transaction size',
        standard: '€150,000 to €12,000,000',
        note: 'Single tenanted assets as well as private multi-building portfolios',
      },
      {
        criterion: 'Tenancy status',
        standard: 'Fully or predominantly rented',
        note: 'All existing leases remain untouched under § 566 BGB',
      },
      {
        criterion: 'Physical condition',
        standard: 'Turnkey to modernization-ready',
        note: 'Properties with CapEx or energy-efficiency (GEG) requirements welcomed',
      },
      {
        criterion: 'Transaction structure',
        standard: 'Direct acquisition with rapid financing certainty',
        note: 'Completion before a German notary (Notar) of mutual choice',
      },
    ],
  },
  process: {
    eyebrow: 'How It Works',
    heading: 'Four calm steps from first contact to German notary',
    subheading:
      'No endless public viewings, no online listings disrupting your tenants, and no months of financing uncertainty.',
    steps: [
      {
        number: '01',
        duration: '2 minutes',
        title: 'Share core property details',
        description:
          'Complete our short inquiry form with location, asset type, and how to reach you. You do not need a full data room ready to start.',
      },
      {
        number: '02',
        duration: 'Within 48 hours',
        title: 'Personal call & indicative offer',
        description:
          'Your dedicated advisor contacts you at your preferred time, listens to your timeline, and shares a transparent indicative valuation.',
      },
      {
        number: '03',
        duration: '1 discreet visit',
        title: 'Single inspection & binding offer',
        description:
          'If our range aligns with your expectations, we arrange one brief, respectful visit followed by a firm, binding purchase offer.',
      },
      {
        number: '04',
        duration: 'On your schedule',
        title: 'Notary signing & reliable payout',
        description:
          'We coordinate the German notarized purchase deed (Kaufvertrag) and settle reliably on your agreed transfer date.',
      },
    ],
    tenantProtectionTitle: 'Peace of mind for your tenants: “Kauf bricht nicht Miete”',
    tenantProtectionBody:
      'Many owners postpone selling a rented property because they do not want to unsettle reliable long-term tenants. With Huurbaken, privacy and stability come first.',
    tenantProtectionPoints: [
      'No “For Sale” boards and no interior photos published on public real estate portals.',
      'All existing leases transfer unchanged by German statutory law (§ 566 BGB).',
      'We buy to hold and manage responsibly — your tenants gain a responsive, long-term landlord.',
    ],
    documentsTitle: 'Which documents will you need?',
    documentsIntro:
      'None to request an initial callback. Only once we proceed together toward a binding offer can we help you gather:',
    documentsList: [
      'Current rent roll (Mietaufstellung)',
      'Copies of existing tenancy agreements',
      'Land register excerpt (Grundbuchauszug — we can assist in requesting this)',
      'Energy performance certificate (Energieausweis) if available',
      'Recent HOA service-charge statement (Hausgeldabrechnung) for condominiums',
    ],
  },
  comparison: {
    eyebrow: 'Side-by-Side Comparison',
    heading: 'Selling directly to Huurbaken vs. a traditional broker',
    subheading:
      'Why private landlords, families, and cross-border owners choose a direct off-market sale.',
    caption: 'Comparison between selling a rented German property directly to Huurbaken versus through a traditional broker',
    colFeature: 'Criterion',
    colHuurbaken: 'Direct to Huurbaken',
    colTraditional: 'Traditional Broker',
    rows: [
      {
        feature: 'Brokerage commission',
        huurbaken: '0% — no seller commission',
        traditional: 'Typically 3.57% – 7.14% (incl. VAT)',
      },
      {
        feature: 'Privacy & discretion',
        huurbaken: '100% off-market, zero public portals',
        traditional: 'Public listings with exterior & interior photos',
      },
      {
        feature: 'Disruption to tenants',
        huurbaken: 'One single discreet walkthrough',
        traditional: 'Repeated viewings with multiple prospective buyers',
      },
      {
        feature: 'Closing certainty',
        huurbaken: 'Principal buyer with committed equity',
        traditional: 'Subject to buyer mortgage approvals and delays',
      },
      {
        feature: 'Property condition',
        huurbaken: 'Purchased as-is, even needing upgrades',
        traditional: 'Often requires repairs or late renegotiations',
      },
      {
        feature: 'Speed to indicative offer',
        huurbaken: 'Within 48 hours',
        traditional: 'Weeks or months on the market',
      },
    ],
  },
  regions: {
    eyebrow: 'Nationwide Across Germany',
    heading: 'Deep German market expertise, built for local and cross-border owners',
    subheading:
      'From our Düsseldorf headquarters, we support German, Dutch, and international owners selling tenanted homes and apartment blocks across key German regions.',
    areas: [
      {
        name: 'North Rhine-Westphalia (NRW)',
        cities: 'Düsseldorf, Cologne, Essen, Dortmund, Bonn, Münster, Aachen',
        focus: 'Core home region with discreet site visits within 24–48 hours',
      },
      {
        name: 'Lower Saxony & Northern Germany',
        cities: 'Hamburg, Bremen, Hanover, Osnabrück, Oldenburg',
        focus: 'High concentration of Dutch private landlords along the border corridor',
      },
      {
        name: 'Hesse & Rhine-Main',
        cities: 'Frankfurt am Main, Wiesbaden, Mainz, Darmstadt, Mannheim',
        focus: 'Strong appetite for multi-family and mixed-use urban buildings',
      },
      {
        name: 'Berlin, Leipzig & Eastern Germany',
        cities: 'Berlin, Potsdam, Leipzig, Dresden',
        focus: 'Period Altbau residential blocks and stabilized apartments',
      },
      {
        name: 'Bavaria & Baden-Württemberg',
        cities: 'Munich, Stuttgart, Nuremberg, Karlsruhe, Augsburg',
        focus: 'Long-term family holdings and legacy residential portfolios',
      },
    ],
    imageAlt: 'Classic German mixed-use residential and retail buildings along a wide boulevard in Berlin',
  },
  stories: {
    eyebrow: 'Illustrative Case Studies (Test Data)',
    heading: 'How property owners experience a direct sale',
    disclaimer:
      'Note: the owner testimonials below are fictional test data created to illustrate the Huurbaken service.',
    items: [
      {
        quote:
          'Living in Utrecht while managing an 8-unit building in Duisburg became too demanding after retirement. Huurbaken communicated in Dutch, arranged a single discreet inspection, and handled the German notary seamlessly without disturbing our tenants.',
        owner: 'Willem J. (test profile)',
        asset: 'Multi-family building · 8 units · Duisburg',
        timeline: 'Completed in 5 weeks',
      },
      {
        quote:
          'After inheriting two rented flats in Cologne, we dreaded navigating German brokers and paperwork from abroad. Within two days we had a clear offer and one steady advisor all the way to completion.',
        owner: 'Vermeer Family (test profile)',
        asset: '2 rented apartments · Cologne-Ehrenfeld',
        timeline: 'Offer within 36 hours',
      },
      {
        quote:
          'Our mixed-use corner building needed a heating system overhaul. Rather than taking on major CapEx ourselves, we sold directly to Huurbaken in its existing state — fast, transparent, and commission-free.',
        owner: 'Stefan K. (test profile)',
        asset: 'Mixed-use building · 12 units · Essen',
        timeline: 'Completed in 6 weeks',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently Asked Questions',
    heading: 'Clear answers before we speak',
    subheading:
      'Everything owners of tenanted German properties typically want to know before leaving their details.',
    items: [
      {
        q: 'Am I committed to anything by submitting my property details?',
        a: 'No, never. Your inquiry and our indicative valuation are 100% free and non-binding. You remain in complete control at every step.',
      },
      {
        q: 'Do my tenants have to move out when I sell to Huurbaken?',
        a: 'No. Under German tenancy law (§ 566 BGB — “Kauf bricht nicht Miete”), all existing rental contracts transfer intact. We acquire for the long term and treat your tenants with respect.',
      },
      {
        q: 'I live in the Netherlands or abroad and own German property. Can you handle cross-border sales?',
        a: 'Yes. Our Düsseldorf acquisition desk operates fluently in English, Dutch, and German and regularly coordinates remote or power-of-attorney completions with German notaries.',
      },
      {
        q: 'Do you buy buildings that need renovation or energy upgrades?',
        a: 'Yes. Our technical team specializes in long-term modernization and German GEG energy compliance. You do not need to renovate or invest prior to selling.',
      },
      {
        q: 'How quickly can we close at the German notary?',
        a: 'Most transactions complete within 4 to 8 weeks depending on document readiness and your preferred handover date. If you prefer a delayed transfer for tax or personal reasons, we can accommodate that too.',
      },
      {
        q: 'Are there any broker fees or valuation charges for the seller?',
        a: 'None. Huurbaken is the direct buyer, not an intermediary. You pay 0% commission and no advisory or inspection fees to us.',
      },
    ],
  },
  about: {
    eyebrow: 'About Huurbaken',
    heading: 'A steady beacon for owners of tenanted German real estate.',
    lead: 'Huurbaken Immobilien GmbH was founded around one conviction: selling a rented home or apartment building in Germany should be discreet, straightforward, and certain.',
    storyTitle: 'Why Huurbaken exists',
    storyParagraphs: [
      'Owners of tenanted residential property in Germany often face an awkward choice: either pay steep brokerage fees and endure months of public listings and tenant disruption, or hold onto a property that no longer fits their life stage.',
      'From our Düsseldorf headquarters, we buy directly for our own long-term residential portfolio. Because we transact with committed equity, we evaluate quickly, communicate candidly, and close reliably before a German notary.',
      'The name Huurbaken (“Rental Beacon”) reflects our cross-border heritage — pairing German legal rigor with Dutch clarity for local, Dutch, and international property owners alike.',
    ],
    pillars: [
      {
        title: 'Committed principal capital',
        description: 'Zero intermediaries, no brokerage fees, and dependable completion certainty.',
      },
      {
        title: 'Long-term tenant stewardship',
        description: 'We preserve existing leases and invest responsibly in building longevity and energy efficiency.',
      },
      {
        title: 'Bilingual cross-border ease',
        description: 'One dedicated advisor fluent in English, Dutch, and German from first call to Grundbuch transfer.',
      },
    ],
    teamTitle: 'Your acquisition desk (fictional test profiles)',
    teamNote: 'The team profiles below are fictional test data created for the Huurbaken showcase.',
    team: [
      {
        name: 'Lukas Lindemann',
        role: 'Managing Director · German Acquisitions',
        languages: 'DE · EN · NL',
        bio: '14 years in German residential investment and structured multi-family acquisitions across NRW and Rhine-Main.',
      },
      {
        name: 'Sanne van Dijk',
        role: 'Senior Acquisition Advisor · NL/EN Desk',
        languages: 'NL · EN · DE',
        bio: 'Primary advisor for Dutch and international private owners holding tenanted German properties.',
      },
      {
        name: 'Dr. Martin Weber',
        role: 'Head of Technical Due Diligence & Closings',
        languages: 'DE · EN',
        bio: 'Leads discreet property walkthroughs, energy modernization planning, and German notary coordination.',
      },
    ],
    officeTitle: 'Düsseldorf Headquarters (test address)',
    officeAddress: [
      'Huurbaken Immobilien GmbH',
      'Königsallee 60F (fictional test address)',
      '40212 Düsseldorf, Germany',
    ],
    officeHours: 'Monday to Friday · 08:30 – 18:30 CET',
    officeDeskNote: 'In-person meetings by appointment · Direct phone desk in English and Dutch.',
  },
  lookup: {
    heading: 'Track your inquiry status',
    description:
      'Already left your property details? Enter your reference number to check its live review status directly from our NestJS API.',
    inputLabel: 'Reference number',
    inputPlaceholder: 'e.g. HB-2026-1042',
    sampleHint: 'Try sample test references: HB-2026-1042 or HB-2026-1089',
    button: 'Check status',
    searching: 'Checking...',
    notFound: 'No inquiry was found for that reference number. Please check the code and try again.',
    statusLabels: {
      received: 'Received — queued for initial review',
      under_review: 'Under review by acquisition desk',
      indicative_offer_ready: 'Indicative offer ready to discuss',
      inspection_scheduled: 'Discreet inspection scheduled',
      notary_closing: 'In German notary completion',
      archived: 'Archived',
    },
    fields: {
      reference: 'Reference',
      status: 'Status',
      location: 'Location & size',
      desk: 'Assigned desk',
      submitted: 'Submitted on',
    },
  },
  finalCta: {
    eyebrow: 'Start a confidential conversation',
    heading: 'Considering selling your rented property in Germany?',
    subtitle:
      'Leave your details in two minutes. Our acquisition desk will call you back personally with an initial market view — discreet, clear, and free of charge.',
    primaryButton: 'Request a non-binding offer',
    secondaryButton: 'Explore how it works',
  },
  brandPage: {
    eyebrow: 'Brand Identity',
    heading: 'Huurbaken Visual Identity & Assets',
    subtitle:
      'Custom-designed SVG logos, favicon, architectural color palette, and Google Sans typography crafted for a trusted German residential property buyer.',
    logosTitle: 'Logo Lockups & Favicon',
    colorsTitle: 'Color Palette',
    typographyTitle: 'Typography (Google Sans)',
    downloadSvg: 'Download SVG',
  },
  assistant: {
    eyebrow: 'Gemini AI · LangChain · Tool Calling',
    heading: 'Find German rented houses or estimate your offer by chatting',
    subheading:
      'Ask naturally in English or Dutch. Our AI property agent uses live LangChain tools to search German rented homes, calculate indicative offers, and connect you with our acquisition desk.',
    badge: 'Gemini + LangChain Agent',
    welcome:
      'Welcome to the Huurbaken AI Property Advisor. I can help you find rented homes and multi-family buildings across Germany by city, budget, or yield — estimate an indicative offer for your own property — or check an inquiry status. What are you looking for?',
    inputLabel: 'Ask the AI property advisor',
    inputPlaceholder:
      'e.g. “Find rented houses in Düsseldorf under €1M” or “Estimate an offer for 8 units in Cologne”...',
    sendButton: 'Send',
    thinking: 'Running tools...',
    starterLabel: 'Try asking',
    starterPrompts: [
      'Find rented houses in Düsseldorf under €1M',
      'Show multi-family buildings with 5%+ yield',
      'Estimate an offer for my 8-unit building in Cologne',
      'Check status of inquiry HB-2026-1042',
    ],
    toolsLabel: 'Tools called',
    unitsLabel: 'units',
    yieldLabel: 'Gross yield',
    rentPerYearLabel: 'Annual rent',
    energyLabel: 'Energy',
    inquirePropertyCta: 'Inquire about this asset type',
    valuationTitle: 'Indicative Offer Range (Non-Binding)',
    valuationMultiplier: 'Market multiplier (annual rent)',
    valuationCta: 'Request a 48h binding review',
    widgetOpenLabel: 'Open AI House Finder',
    widgetCloseLabel: 'Close AI House Finder',
    widgetTitle: 'Huurbaken AI Advisor',
    widgetSubtitle: 'Find houses · Estimate offers · EN & NL',
    fullPageLink: 'Open full page',
    errorFallback:
      'Could not reach the AI advisor right now. Please try again in a moment.',
    capabilities: [
      {
        title: 'Smart house search (search_houses)',
        description: 'Filter German rented houses, apartments, and blocks by city, region, budget, units, or yield.',
      },
      {
        title: 'Instant offer estimate (estimate_property_offer)',
        description: 'Estimate a non-binding German rent multiplier and direct-purchase price range in seconds.',
      },
      {
        title: 'Direct inquiry & tracking (create_owner_inquiry)',
        description: 'Submit owner details directly from chat or check any HB-2026-XXXX reference status live.',
      },
    ],
  },
  footer: {
    tagline:
      'Direct, discreet buyer of rented residential homes and apartment buildings across Germany.',
    companyHeading: 'Huurbaken',
    acquisitionsHeading: 'Selling & Information',
    contactHeading: 'Düsseldorf Acquisition Desk',
    brandLink: 'Brand Identity & SVGs',
    testNotice:
      'Fictional demo website containing test data only. Huurbaken Immobilien GmbH is a fictional company created for demonstration purposes.',
    copyright: '© 2026 Huurbaken Immobilien GmbH (Fictional test company). All rights reserved.',
    address: 'Königsallee 60F, 40212 Düsseldorf, Germany',
    phone: '+49 211 000 4820',
    email: 'acquisitions@huurbaken.example',
  },
};
