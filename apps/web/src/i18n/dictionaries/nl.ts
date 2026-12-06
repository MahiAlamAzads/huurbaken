import type { Dictionary } from '../types';

export const nlDictionary: Dictionary = {
  locale: 'nl',
  htmlLang: 'nl',
  meta: {
    siteName: 'Huurbaken',
    defaultTitle: 'Huurbaken | Directe verkoop van verhuurd vastgoed in Duitsland',
    defaultDescription:
      'Huurbaken koopt verhuurde woningen, appartementen en meergezinswoningen in Duitsland rechtstreeks van eigenaren. Zonder makelaarskosten, discreet en met een indicatief bod binnen 48 uur.',
    pages: {
      home: {
        title: 'Direct uw verhuurde woning in Duitsland verkopen | Huurbaken',
        description:
          'Verkoop uw verhuurde woning of appartementengebouw in Duitsland rechtstreeks aan Huurbaken. 0% courtage, lopende huurcontracten blijven intact, bod binnen 48 uur.',
      },
      whatWeBuy: {
        title: 'Aankoopprofiel — Wat wij kopen | Huurbaken',
        description:
          'Bekijk welke verhuurde woningen, Mehrfamilienhäuser en woon-winkelpanden in Duitsland Huurbaken rechtstreeks aankoopt.',
      },
      process: {
        title: 'Werkwijze — Van aanvraag tot notaris | Huurbaken',
        description:
          'In vier heldere stappen uw verhuurde Duitse vastgoed verkopen zonder publieke advertenties of makelaarskosten.',
      },
      about: {
        title: 'Over Huurbaken | Huurbaken Immobilien GmbH',
        description:
          'Maak kennis met Huurbaken Immobilien GmbH in Düsseldorf: directe koper van verhuurd woonvastgoed voor Duitse, Nederlandse en internationale eigenaren.',
      },
      contact: {
        title: 'Vrijblijvend bod aanvragen & Contact | Huurbaken',
        description:
          'Laat uw pandgegevens achter en ontvang binnen 48 uur een persoonlijke reactie van onze aankoopadviseurs.',
      },
      brand: {
        title: 'Huisstijl & Merkidentiteit | Huurbaken',
        description:
          'Officiële SVG-logo’s, kleurenpalet en typografie van Huurbaken Immobilien GmbH.',
      },
      assistant: {
        title: 'AI Zoekhulp & Woningadviseur (Gemini + LangChain) | Huurbaken',
        description:
          'Chat met de Huurbaken AI-adviseur om verhuurde woningen in Duitsland te vinden, rendementen te vergelijken of direct een vrijblijvende prijsindicatie op te vragen.',
      },
    },
  },
  a11y: {
    skipToContent: 'Direct naar hoofdinhoud',
    primaryNav: 'Hoofdnavigatie',
    footerNav: 'Footernavigatie',
    languageSwitcher: 'Taalkeuze',
    openMenu: 'Menu openen',
    closeMenu: 'Menu sluiten',
  },
  nav: {
    home: 'Home',
    whatWeBuy: 'Wat wij kopen',
    process: 'Werkwijze',
    about: 'Over ons',
    contact: 'Contact',
    assistant: 'AI Zoekhulp',
    cta: 'Vrijblijvend bod',
    phoneLabel: '+49 211 000 4820',
  },
  hero: {
    eyebrow: 'Directe koper in Duitsland · Düsseldorf',
    title: 'Verkoop uw verhuurde woning in Duitsland — direct, discreet en met zekerheid.',
    subtitle:
      'Huurbaken koopt verhuurde woningen, appartementen en meergezinswoningen rechtstreeks van eigenaren. Zonder makelaar, zonder publieke verkoop en met volledige bescherming van uw huurders.',
    primaryCta: 'Vrijblijvend bod aanvragen',
    secondaryCta: 'Bekijk onze werkwijze',
    highlights: [
      '0% makelaarscourtage — wij kopen uit eigen vermogen',
      'Indicatief bod en terugbelverzoek binnen 48 uur',
      'Bestaande huurcontracten blijven volledig behouden',
    ],
    imageAlt: 'Verhuurd bakstenen appartementengebouw met balkons langs het water in Duitsland',
    imageCaption: 'Voorbeeld aankoopprofiel: meergezinswoning met langjarige verhuur',
    trustPill: 'Rechtstreeks · Off-market · Geen kosten voor verkoper',
  },
  metrics: {
    items: [
      {
        value: '48 uur',
        label: 'Eerste indicatieve reactie',
        detail: 'Persoonlijk contact door een vaste aankoopadviseur',
      },
      {
        value: '0%',
        label: 'Makelaarskosten',
        detail: 'Directe aankoop zonder tussenpersonen of courtage',
      },
      {
        value: '€150k – €12M',
        label: 'Aankoopticket per object',
        detail: 'Van enkele verhuurde woning tot compleet pand',
      },
      {
        value: '120+',
        label: 'Aangekochte panden*',
        detail: 'Actief in NRW, Rijn-Main, Noord- en Zuid-Duitsland',
      },
    ],
    disclaimer:
      '* Illustratieve testgegevens voor demonstratiedoeleinden van Huurbaken Immobilien GmbH.',
  },
  form: {
    badge: 'Vrijblijvend & vertrouwelijk',
    heading: 'Laat uw gegevens achter voor een vrijblijvend bod',
    subheading:
      'Deel in twee minuten de kerngegevens van uw verhuurde object in Duitsland. Onze aankoopdesk neemt binnen 48 uur persoonlijk contact met u op — in het Nederlands of Engels.',
    step1Title: '1. Uw vastgoed',
    step2Title: '2. Uw contactgegevens',
    stepIndicator: 'Stap',
    propertyTypeLabel: 'Type verhuurd object',
    propertyTypes: [
      { value: 'apartment', label: 'Verhuurd appartement', hint: 'Eigentumswohnung' },
      { value: 'single_family', label: 'Verhuurde eengezinswoning', hint: 'Einfamilienhaus' },
      { value: 'multi_family', label: 'Meergezinswoning / Appartementencomplex', hint: 'Mehrfamilienhaus' },
      { value: 'mixed_use', label: 'Woon- en winkelpand', hint: 'Wohn- & Geschäftshaus' },
      { value: 'portfolio', label: 'Portefeuille (meerdere panden)', hint: 'Bestandsportfolio' },
    ],
    cityLabel: 'Stad of regio in Duitsland',
    cityPlaceholder: 'Bijv. Düsseldorf, Köln, Essen, Münster of Berlijn',
    cityHint: 'Vul de Duitse gemeente of regio in waar het object staat.',
    postalCodeLabel: 'Postcode (PLZ, optioneel)',
    postalCodePlaceholder: 'Bijv. 40213',
    postalCodeHint: 'Optioneel — helpt ons de microlocatie sneller in te schatten.',
    unitsLabel: 'Aantal verhuurde eenheden',
    unitsOptions: [
      { value: '1', label: '1 eenheid' },
      { value: '2-5', label: '2 – 5 eenheden' },
      { value: '6-15', label: '6 – 15 eenheden' },
      { value: '16-40', label: '16 – 40 eenheden' },
      { value: '40+', label: '40+ eenheden' },
    ],
    rentLabel: 'Geschatte jaarlijkse netto huur (Kaltmiete, optioneel)',
    rentOptions: [
      { value: 'unknown', label: 'Nog niet paraat / bespreken we telefonisch' },
      { value: 'under_25k', label: 'Tot €25.000 per jaar' },
      { value: '25k_75k', label: '€25.000 – €75.000 per jaar' },
      { value: '75k_200k', label: '€75.000 – €200.000 per jaar' },
      { value: 'over_200k', label: 'Meer dan €200.000 per jaar' },
    ],
    timeframeLabel: 'Gewenste verkooptermijn',
    timeframeOptions: [
      { value: 'asap', label: 'Zo spoedig mogelijk' },
      { value: '3_months', label: 'Binnen 3 maanden' },
      { value: '6_months', label: 'Binnen 6 maanden' },
      { value: 'exploring', label: 'Eerst vrijblijvend oriënteren' },
    ],
    ownerNameLabel: 'Uw volledige naam',
    ownerNamePlaceholder: 'Bijv. Hendrik van der Berg',
    emailLabel: 'E-mailadres',
    emailPlaceholder: 'naam@voorbeeld.nl',
    phoneLabel: 'Telefoonnummer',
    phonePlaceholder: '+31 6 1234 5678 of +49 170 ...',
    contactTimeLabel: 'Wanneer mogen wij u het beste bellen?',
    contactTimeOptions: [
      { value: 'anytime', label: 'Geen voorkeur (werkdagen 09:00–18:00)' },
      { value: 'morning', label: 'Ochtend (09:00 – 12:00)' },
      { value: 'afternoon', label: 'Middag (12:00 – 17:00)' },
      { value: 'evening', label: 'Vroege avond (17:00 – 19:30)' },
    ],
    notesLabel: 'Aanvullende toelichting (optioneel)',
    notesPlaceholder:
      'Bijv. bouwjaar, staat van onderhoud, energielabel of specifieke wensen rondom overdracht...',
    consentLabel:
      'Ik ga ermee akkoord dat Huurbaken mijn gegevens vertrouwelijk gebruikt om contact op te nemen voor een vrijblijvende waardebepaling (testomgeving).',
    nextButton: 'Doorgaan naar contactgegevens',
    backButton: 'Terug',
    submitButton: 'Vrijblijvend bod aanvragen',
    submittingButton: 'Aanvraag wordt verstuurd...',
    reassurance: [
      '100% vrijblijvend — geen verkoopverplichting',
      'Strikt vertrouwelijk — geen advertenties op portalen',
      'Direct contact met onze eigen aankoopdesk',
    ],
    errors: {
      cityRequired: 'Vul alstublieft de Duitse stad of regio van het object in.',
      ownerNameRequired: 'Vul alstublieft uw naam in.',
      emailInvalid: 'Vul een geldig e-mailadres in.',
      phoneInvalid: 'Vul een bereikbaar telefoonnummer in (minimaal 6 cijfers).',
      consentRequired: 'Bevestig dat wij contact met u mogen opnemen.',
      serverFallback:
        'Uw aanvraag kon tijdelijk niet worden verzonden. Probeer het over enkele seconden opnieuw.',
    },
    success: {
      badge: 'Aanvraag bevestigd',
      heading: 'Hartelijk dank — wij hebben uw aanvraag ontvangen.',
      referenceLabel: 'Uw referentienummer',
      deskLabel: 'Toegewezen aankoopdesk',
      responseLabel: 'Verwachte reactietijd',
      responseValue: 'Binnen 48 uur',
      whatNextTitle: 'Wat gebeurt er nu?',
      whatNextSteps: [
        'Een aankoopadviseur bekijkt uw locatie en huurprofiel op basis van actuele Duitse marktdata.',
        'Wij bellen of mailen u op uw gewenste moment voor een kort, discreet kennismakingsgesprek.',
        'U ontvangt een heldere prijsindicatie — volledig vrijblijvend en zonder kosten.',
      ],
      newInquiryButton: 'Nog een object aanmelden',
    },
  },
  whatWeBuy: {
    eyebrow: 'Aankoopprofiel',
    heading: 'Welk verhuurd vastgoed in Duitsland wij kopen',
    subheading:
      'Wij richten ons op blijvend verhuurde woningen en gebouwen met solide ligging — van goed onderhouden tot objecten met verduurzamings- of renovatieopgave.',
    ctaLink: 'Bekijk het volledige aankoopprofiel',
    categories: [
      {
        id: 'apartment',
        title: 'Verhuurde appartementen',
        germanTerm: 'Eigentumswohnungen',
        description:
          'Losse verhuurde appartementen of pakketten binnen een Vereniging van Eigenaars (WEG), ook bij langjarige huurcontracten onder de huidige markthuur.',
        bullets: [
          'Steden vanaf 30.000 inwoners in heel Duitsland',
          'Ook bij langlopende huurcontracten of kleine achterstanden',
          'Geen verkoopklaar maken nodig',
        ],
        range: 'Vanaf €150.000',
      },
      {
        id: 'single_family',
        title: 'Verhuurde woningen',
        germanTerm: 'Einfamilien- & Zweifamilienhäuser',
        description:
          'Verhuurde rijtjeshuizen, twee-onder-een-kapwoningen en vrijstaande huizen — populair bij particuliere verhuurders en erfgenamen.',
        bullets: [
          'Ideaal bij grensoverschrijdend bezit (NL–DE)',
          'Overname in huidige staat (“as-is”)',
          'Huurders behouden al hun wettelijke rechten',
        ],
        range: '€180.000 – €1.2M',
      },
      {
        id: 'multi_family',
        title: 'Meergezinswoningen',
        germanTerm: 'Mehrfamilienhäuser',
        description:
          'Onze kernfocus: complete verhuurde woongebouwen van 4 tot 80 appartementen in A-, B- en sterke C-steden door heel Duitsland.',
        bullets: [
          'Zowel Altbau als naoorlogse bouw en nieuwbouw',
          'Achterstallig onderhoud of energieklasse F–H geen bezwaar',
          'Snelle zekerheid uit eigen kapitaal',
        ],
        range: '€500.000 – €12M',
      },
      {
        id: 'mixed_use',
        title: 'Woon- en winkelpanden',
        germanTerm: 'Wohn- & Geschäftshäuser',
        description:
          'Stedelijke panden met hoofdzakelijk verhuurde woningen en kleinschalige winkel-, praktijk- of kantoorruimte op de begane grond.',
        bullets: [
          'Woonaandeel bij voorkeur minimaal 60%',
          'Gedeeltelijke leegstand op de begane grond bespreekbaar',
          'Asset deal én share deal mogelijk',
        ],
        range: '€600.000 – €10M',
      },
    ],
    criteriaTitle: 'Kerngegevens van ons aankoopprofiel',
    criteriaCaption: 'Overzicht van de aankoopcriteria van Huurbaken Immobilien GmbH in Duitsland',
    criteriaRows: [
      {
        criterion: 'Geografische focus',
        standard: 'Duitse A-, B- en sterke C-steden',
        note: 'Sterke aanwezigheid in NRW, Rijn-Main, Nedersaksen, Hamburg, Berlijn, Beieren en Baden-Württemberg',
      },
      {
        criterion: 'Investeringsvolume',
        standard: '€150.000 tot €12.000.000',
        note: 'Enkelvoudige objecten én volledige particuliere portefeuilles',
      },
      {
        criterion: 'Verhuurstatus',
        standard: 'Volledig of grotendeels verhuurd',
        note: 'Bestaande huurcontracten lopen ongewijzigd door conform § 566 BGB',
      },
      {
        criterion: 'Bouwkundige staat',
        standard: 'Gerenoveerd tot renovatiebehoeftig',
        note: 'Ook met energie- of moderniseringsopgave (GEG / verduurzaming)',
      },
      {
        criterion: 'Transactiestructuur',
        standard: 'Directe aankoop zonder financieringsvoorbehoud mogelijk',
        note: 'Notariële overdracht bij een Duitse notaris naar keuze',
      },
    ],
  },
  process: {
    eyebrow: 'Heldere werkwijze',
    heading: 'In vier rustige stappen naar een zekere verkoop',
    subheading:
      'Geen tientallen bezichtigingen door vreemden, geen openbare online advertenties en geen maandenlange onzekerheid.',
    steps: [
      {
        number: '01',
        duration: '2 minuten',
        title: 'Deel uw basisgegevens',
        description:
          'Vul het korte formulier in met locatie, type pand en uw contactgegevens. U hoeft nog geen dossier of bouwtekeningen gereed te hebben.',
      },
      {
        number: '02',
        duration: 'Binnen 48 uur',
        title: 'Persoonlijk gesprek & indicatief bod',
        description:
          'Uw vaste aankoopadviseur belt u op het afgesproken moment, bespreekt uw wensen en presenteert een transparante prijsindicatie.',
      },
      {
        number: '03',
        duration: '1 discrete afspraak',
        title: 'Eenmalige bezichtiging & definitief bod',
        description:
          'Past de indicatie? Dan plannen wij één discrete, korte opname — zonder onrust voor huurders — gevolgd door een bindend aankoopvoorstel.',
      },
      {
        number: '04',
        duration: 'Op uw planning',
        title: 'Duitse notaris & snelle uitbetaling',
        description:
          'Wij regelen het concept-koopcontract via de Duitse notaris. Na inschrijving volgt een betrouwbare, stipte uitbetaling op de afgesproken datum.',
      },
    ],
    tenantProtectionTitle: 'Rust voor uw huurders: “Kauf bricht nicht Miete”',
    tenantProtectionBody:
      'Veel eigenaren stellen de verkoop van een verhuurde woning uit omdat zij goede huurders niet willen belasten met een verkooptraject. Bij Huurbaken blijft de dagelijkse rust gewaarborgd.',
    tenantProtectionPoints: [
      'Geen verkoopborden, geen foto’s van woningen op publieke vastgoedportalen.',
      'Alle bestaande huurcontracten worden 1-op-1 overgenomen conform Duits huurrecht (§ 566 BGB).',
      'Wij kopen voor de lange termijn — uw huurders krijgen een professioneel, bereikbaar aanspreekpunt.',
    ],
    documentsTitle: 'Welke documenten heeft u nodig?',
    documentsIntro:
      'Om te starten helemaal geen. Pas wanneer wij samen verdergaan naar een definitief bod helpen wij u desgewenst bij het verzamelen van:',
    documentsList: [
      'Overzicht van lopende huurinkomsten (Mietaufstellung)',
      'Kopie van huidige huurcontracten',
      'Uittreksel kadaster (Grundbuchauszug — kunnen wij ook helpen opvragen)',
      'Recente energieprestatie-informatie (Energieausweis) indien aanwezig',
      'Laatste VvE-afrekening (Hausgeldabrechnung) bij een appartement',
    ],
  },
  comparison: {
    eyebrow: 'Vergelijking',
    heading: 'Direct verkopen aan Huurbaken vs. traditionele makelaar',
    subheading:
      'Waarom particuliere verhuurders en erfgenamen kiezen voor een directe, off-market overdracht.',
    caption: 'Vergelijking tussen directe verkoop aan Huurbaken en verkoop via een traditionele makelaar',
    colFeature: 'Onderdeel',
    colHuurbaken: 'Direct aan Huurbaken',
    colTraditional: 'Via traditionele makelaar',
    rows: [
      {
        feature: 'Makelaarscourtage',
        huurbaken: '0% — geen verkoopkosten',
        traditional: 'Doorgaans 3,57% – 7,14% (incl. MwSt.)',
      },
      {
        feature: 'Discretie & privacy',
        huurbaken: '100% off-market, geen online advertenties',
        traditional: 'Openbare plaatsing met foto’s op portalen',
      },
      {
        feature: 'Aantal bezichtigingen',
        huurbaken: 'Slechts één rustige opname',
        traditional: 'Meerdere rondes met wisselende kijkers',
      },
      {
        feature: 'Zekerheid van financiering',
        huurbaken: 'Eigen vermogen & snelle goedkeuring',
        traditional: 'Afhankelijk van bankfinanciering koper',
      },
      {
        feature: 'Staat van het object',
        huurbaken: 'Overname in huidige verhuurde staat',
        traditional: 'Vaak opknappen of prijsonderhandeling achteraf',
      },
      {
        feature: 'Doorlooptijd tot bod',
        huurbaken: 'Indicatief bod binnen 48 uur',
        traditional: 'Weken tot maanden wachttijd',
      },
    ],
  },
  regions: {
    eyebrow: 'Actief in heel Duitsland',
    heading: 'Lokale marktkennis, met bijzondere focus op de grensregio en groeisteden',
    subheading:
      'Vanuit ons kantoor in Düsseldorf begeleiden wij Duitse én Nederlandse eigenaren bij de verkoop van hun Duitse verhuurportefeuille.',
    areas: [
      {
        name: 'Noordrijn-Westfalen (NRW)',
        cities: 'Düsseldorf, Köln, Essen, Dortmund, Bonn, Münster, Aken',
        focus: 'Kernregio met snelle bezichtiging binnen 24–48 uur',
      },
      {
        name: 'Nedersaksen & Noord-Duitsland',
        cities: 'Hamburg, Bremen, Hannover, Osnabrück, Oldenburg',
        focus: 'Veel Nederlandse particuliere eigenaren in de grensstreek',
      },
      {
        name: 'Hessen & Rijn-Main',
        cities: 'Frankfurt am Main, Wiesbaden, Mainz, Darmstadt, Mannheim',
        focus: 'Sterke vraag naar meergezins- en woon-winkelpanden',
      },
      {
        name: 'Berlijn, Leipzig & Oost-Duitsland',
        cities: 'Berlijn, Potsdam, Leipzig, Dresden',
        focus: 'Zowel Altbau-complexen als gerenoveerde appartementen',
      },
      {
        name: 'Beieren & Baden-Württemberg',
        cities: 'München, Stuttgart, Neurenberg, Karlsruhe, Augsburg',
        focus: 'Langjarige kwaliteitsportefeuilles en erfgoedobjecten',
      },
    ],
    imageAlt: 'Klassieke Duitse woon- en winkelpanden aan een brede stedelijke boulevard in Berlijn',
  },
  stories: {
    eyebrow: 'Praktijkvoorbeelden (testgegevens)',
    heading: 'Hoe andere eigenaren de overdracht ervaarden',
    disclaimer:
      'Let op: onderstaande verhalen zijn fictieve testcases ter illustratie van het Huurbaken-concept.',
    items: [
      {
        quote:
          'Ik woon in Utrecht en beheerde al 14 jaar een meergezinswoning in Duisburg. Na mijn pensioen wilde ik rust. Huurbaken sprak mijn taal, bezichtigde één keer en regelde de volledige notariële afwikkeling zonder dat de huurders enige onrust merkten.',
        owner: 'Willem J. (testprofiel)',
        asset: 'Meergezinswoning · 8 eenheden · Duisburg',
        timeline: 'Overdracht in 5 weken',
      },
      {
        quote:
          'Na het erven van twee verhuurde appartementen in Keulen zagen wij op tegen makelaars en Duits papierwerk. Binnen twee dagen hadden we een eerlijk bod op tafel en één vast aanspreekpunt tot aan de uitbetaling.',
        owner: 'Familie Vermeer (testprofiel)',
        asset: '2 verhuurde appartementen · Köln-Ehrenfeld',
        timeline: 'Bod binnen 36 uur',
      },
      {
        quote:
          'Ons woon-winkelpand had een nieuwe verwarmingsinstallatie nodig. In plaats van zelf groot te investeren verkochten wij het pand in huidige staat direct aan Huurbaken — helder, snel en zonder courtage.',
        owner: 'Stefan K. (testprofiel)',
        asset: 'Woon- en winkelpand · 12 eenheden · Essen',
        timeline: 'Overdracht in 6 weken',
      },
    ],
  },
  faq: {
    eyebrow: 'Veelgestelde vragen',
    heading: 'Duidelijkheid vooraf',
    subheading:
      'Antwoorden op de meest gestelde vragen van eigenaren van verhuurd vastgoed in Duitsland.',
    items: [
      {
        q: 'Zit ik ergens aan vast als ik mijn gegevens achterlaat?',
        a: 'Nee, nooit. Uw aanvraag en onze eerste prijsindicatie zijn volledig vrijblijvend en kosteloos. U beslist op elk moment zelf of u met ons verder wilt praten.',
      },
      {
        q: 'Moeten mijn huurders de woning verlaten bij verkoop?',
        a: 'Nee. In Duitsland geldt het wettelijke principe “Kauf bricht nicht Miete” (§ 566 BGB). Alle bestaande huurcontracten blijven ongewijzigd van kracht en worden door Huurbaken als langetermijneigenaar overgenomen.',
      },
      {
        q: 'Ik woon in Nederland maar bezit vastgoed in Duitsland. Kunnen jullie alles begeleiden?',
        a: 'Ja. Onze aankoopdesk in Düsseldorf is tweetalig (Nederlands en Engels, naast Duits) en begeleidt dagelijks eigenaren die vanuit Nederland of het buitenland Duits vastgoed verkopen — inclusief afstemming met de Duitse notaris.',
      },
      {
        q: 'Kopen jullie ook panden met achterstallig onderhoud of een laag energielabel?',
        a: 'Zeker. Wij beschikken over een eigen technisch team voor verduurzaming en renovatie. U hoeft vooraf niets op te knappen; wij kopen het pand in de huidige verhuurde staat.',
      },
      {
        q: 'Hoe snel kan een overdracht bij de notaris plaatsvinden?',
        a: 'Gemiddeld ronden wij een transactie binnen 4 tot 8 weken af, afhankelijk van de beschikbaarheid van documenten en uw eigen voorkeursdatum. Wilt u juist later overdragen? Dat stemmen wij flexibel af.',
      },
      {
        q: 'Betaal ik als verkoper makelaars- of advieskosten?',
        a: 'Nee. Huurbaken is de directe koper en geen bemiddelaar. U betaalt 0% courtage en geen taxatie- of advieskosten aan ons.',
      },
    ],
  },
  about: {
    eyebrow: 'Over Huurbaken',
    heading: 'Een betrouwbaar baken voor eigenaren van verhuurd Duits vastgoed.',
    lead: 'Huurbaken Immobilien GmbH is opgericht met één helder doel: de verkoop van verhuurde woningen en gebouwen in Duitsland transparant, discreet en menselijk maken.',
    storyTitle: 'Waarom Huurbaken bestaat',
    storyParagraphs: [
      'Wie een verhuurde woning of meergezinswoning in Duitsland wil verkopen, merkt al snel dat de traditionele markt traag en onoverzichtelijk is. Makelaars vragen hoge courtages, banken stellen strenge financieringseisen bij verhuurd bezit en herhaalde bezichtigingen zorgen voor onrust bij huurders.',
      'Vanuit ons hoofdkantoor in Düsseldorf kopen wij rechtstreeks aan voor onze eigen lange-termijnportefeuille. Omdat wij werken met gecommitteerd eigen vermogen, kunnen wij snel beoordelen, helder communiceren en zonder verrassingen afwikkelen.',
      'De naam Huurbaken verwijst naar onze rol als vaste oriëntatie voor particuliere eigenaren, familieportefeuilles en grensoverschrijdende beleggers — met Duitse juridische degelijkheid en Nederlandse directheid.',
    ],
    pillars: [
      {
        title: 'Direct uit eigen vermogen',
        description: 'Geen tussenpersonen, geen zoekopdrachten en maximale transactiezekerheid bij de notaris.',
      },
      {
        title: 'Respect voor huurders',
        description: 'Langetermijnbeheer waarbij zittende huurders en de uitstraling van het pand centraal staan.',
      },
      {
        title: 'Grensoverschrijdend gemak',
        description: 'Eén vast aanspreekpunt in het Nederlands, Engels of Duits — van eerste belletje tot Grundbuch-inschrijving.',
      },
    ],
    teamTitle: 'Uw aankoopdesk (fictieve testprofielen)',
    teamNote: 'Onderstaande teamleden zijn fictieve testgegevens voor het Huurbaken-concept.',
    team: [
      {
        name: 'Lukas Lindemann',
        role: 'Managing Director · Aankoop Duitsland',
        languages: 'DE · EN · NL',
        bio: '14 jaar ervaring in Duits woonvastgoed en gestructureerde overnames van meergezinswoningen in NRW en Rijn-Main.',
      },
      {
        name: 'Sanne van Dijk',
        role: 'Senior Aankoopadviseur · NL/EN Desk',
        languages: 'NL · EN · DE',
        bio: 'Eerste aanspreekpunt voor Nederlandse en internationale eigenaren met verhuurd bezit in Duitsland.',
      },
      {
        name: 'Dr. Martin Weber',
        role: 'Hoofd Techniek & Transactiebegeleiding',
        languages: 'DE · EN',
        bio: 'Coördineert discrete opnames, verduurzamingsplannen en soepele afstemming met Duitse notarissen.',
      },
    ],
    officeTitle: 'Hoofdkantoor Düsseldorf (testadres)',
    officeAddress: [
      'Huurbaken Immobilien GmbH',
      'Königsallee 60F (fictief testadres)',
      '40212 Düsseldorf, Duitsland',
    ],
    officeHours: 'Maandag t/m vrijdag · 08:30 – 18:30 CET',
    officeDeskNote: 'Bezoek uitsluitend op afspraak · Telefonisch direct bereikbaar in NL en EN.',
  },
  lookup: {
    heading: 'Status van uw aanvraag bekijken',
    description:
      'Heeft u al een aanvraag ingediend? Vul uw referentienummer in om de actuele status rechtstreeks uit ons NestJS-systeem op te vragen.',
    inputLabel: 'Referentienummer',
    inputPlaceholder: 'Bijv. HB-2026-1042',
    sampleHint: 'Testnummers om te proberen: HB-2026-1042 of HB-2026-1089',
    button: 'Status opvragen',
    searching: 'Zoeken...',
    notFound: 'Geen aanvraag gevonden voor dit referentienummer. Controleer de code en probeer opnieuw.',
    statusLabels: {
      received: 'Ontvangen — wacht op eerste analyse',
      under_review: 'In beoordeling door aankoopdesk',
      indicative_offer_ready: 'Indicatief bod gereed voor bespreking',
      inspection_scheduled: 'Discrete bezichtiging ingepland',
      notary_closing: 'In afwikkeling bij Duitse notaris',
      archived: 'Gearchiveerd',
    },
    fields: {
      reference: 'Referentie',
      status: 'Status',
      location: 'Locatie & omvang',
      desk: 'Behandelende desk',
      submitted: 'Ingediend op',
    },
  },
  finalCta: {
    eyebrow: 'Vrijblijvend kennismaken',
    heading: 'Overweegt u uw verhuurde pand in Duitsland te verkopen?',
    subtitle:
      'Laat in twee minuten uw gegevens achter. Wij bellen u persoonlijk terug met een eerste marktinschatting — discreet, helder en zonder kosten.',
    primaryButton: 'Vrijblijvend bod aanvragen',
    secondaryButton: 'Meer over onze werkwijze',
  },
  brandPage: {
    eyebrow: 'Merkidentiteit',
    heading: 'Huurbaken Huisstijl & Assets',
    subtitle:
      'Speciaal ontworpen logo’s (SVG + favicon), kleurenpalet en Google Sans typografie voor een betrouwbare Duitse vastgoedkoper.',
    logosTitle: 'Logo-varianten & Favicon',
    colorsTitle: 'Kleurenpalet',
    typographyTitle: 'Typografie (Google Sans)',
    downloadSvg: 'Download SVG',
  },
  assistant: {
    eyebrow: 'Gemini AI · LangChain · Tool Calling',
    heading: 'Vind Duitse verhuurde woningen of bereken uw bod via chat',
    subheading:
      'Stel uw vraag in gewoon Nederlands of Engels. Onze AI-adviseur gebruikt live LangChain-tools om verhuurde panden te zoeken, biedingen te schatten en aanvragen direct vast te leggen.',
    badge: 'Gemini + LangChain Agent',
    welcome:
      'Welkom bij de Huurbaken AI Woningadviseur. Ik help u graag met het vinden van verhuurde woningen en meergezinswoningen in Duitsland, een eerste waardeschatting voor uw eigen pand of het opvragen van een aanvraagstatus. Waarmee kan ik u helpen?',
    inputLabel: 'Uw vraag aan de AI-woningadviseur',
    inputPlaceholder:
      'Bijv. “Zoek verhuurde huizen in Düsseldorf onder €1M” of “Schat de waarde van 8 eenheden in Keulen”...',
    sendButton: 'Verstuur',
    thinking: 'Tools raadplegen...',
    starterLabel: 'Probeer een voorbeeldvraag',
    starterPrompts: [
      'Zoek verhuurde woningen in Düsseldorf onder €1M',
      'Toon meergezinswoningen met minimaal 5% rendement',
      'Schat de waarde van mijn pand met 8 eenheden in Keulen',
      'Bekijk de status van aanvraag HB-2026-1042',
    ],
    toolsLabel: 'Gebruikte tools',
    unitsLabel: 'eenheden',
    yieldLabel: 'Bruto rendement',
    rentPerYearLabel: 'Jaarhuur',
    energyLabel: 'Energie',
    inquirePropertyCta: 'Contact over dit type pand',
    valuationTitle: 'Indicatieve richtwaarde (niet-bindend)',
    valuationMultiplier: 'Marktfactor (jaarhuur)',
    valuationCta: 'Definitief bod binnen 48u aanvragen',
    widgetOpenLabel: 'Open AI Zoekhulp',
    widgetCloseLabel: 'Sluit AI Zoekhulp',
    widgetTitle: 'Huurbaken AI Adviseur',
    widgetSubtitle: 'Zoek woningen · Schat uw bod · NL & EN',
    fullPageLink: 'Volledig scherm openen',
    errorFallback:
      'Er ging tijdelijk iets mis bij het bereiken van de AI-adviseur. Probeer het opnieuw.',
    capabilities: [
      {
        title: 'Slim woningen zoeken (search_houses)',
        description: 'Filter Duitse verhuurde woningen en complexen op stad, regio, budget, eenheden of bruto rendement.',
      },
      {
        title: 'Directe waardeschatting (estimate_property_offer)',
        description: 'Bereken direct een vrijblijvende Duitse marktfactor en prijsindicatie op basis van huurinkomsten.',
      },
      {
        title: 'Aanvragen & status (create_owner_inquiry)',
        description: 'Meld uw pand rechtstreeks via chat aan bij onze aankoopdesk of controleer een referentienummer.',
      },
    ],
  },
  footer: {
    tagline:
      'Directe, discrete koper van verhuurde woningen en appartementengebouwen in heel Duitsland.',
    companyHeading: 'Huurbaken',
    acquisitionsHeading: 'Verkoop & Informatie',
    contactHeading: 'Aankoopdesk Düsseldorf',
    brandLink: 'Huisstijl & Logo’s',
    testNotice:
      'Fictieve demo-website met testgegevens. Huurbaken Immobilien GmbH is een niet-bestaand bedrijf ontwikkeld voor demonstratiedoeleinden.',
    copyright: '© 2026 Huurbaken Immobilien GmbH (Fictief testbedrijf). Alle rechten voorbehouden.',
    address: 'Königsallee 60F, 40212 Düsseldorf, Duitsland',
    phone: '+49 211 000 4820',
    email: 'aankoop@huurbaken.example',
  },
};
