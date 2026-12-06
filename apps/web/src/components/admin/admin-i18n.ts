import type { Locale } from '@/i18n/config';
import type { InquiryPriorityValue, InquiryStatusValue } from '@/lib/api';

export const ADMIN_DESKS = [
  'NRW & Rhine-Ruhr Desk',
  'North Germany Desk',
  'Rhine-Main Acquisition Desk',
  'Berlin & East Germany Desk',
  'South Germany Desk',
  'Germany Direct Acquisition Desk',
] as const;

export const ADMIN_STAGES: InquiryStatusValue[] = [
  'received',
  'under_review',
  'indicative_offer_ready',
  'inspection_scheduled',
  'notary_closing',
  'archived',
];

export function getAdminCopy(locale: Locale) {
  const nl = locale === 'nl';
  return {
    title: nl ? 'Huurbaken Acquisitie Admin' : 'Huurbaken Acquisition Admin',
    subtitle: nl
      ? 'Lead-pipeline, Duitse vastgoedcatalogus & Gemini AI-underwriting'
      : 'Deal pipeline, German property catalog & Gemini AI underwriting',
    loginTitle: nl ? 'Inloggen op Acquisitieportaal' : 'Sign in to Acquisition Portal',
    loginSubtitle: nl
      ? 'Beveiligde toegang voor de aankoopdesk in Düsseldorf (testomgeving).'
      : 'Protected access for the Düsseldorf acquisition desk (demo environment).',
    emailLabel: nl ? 'E-mailadres' : 'Email address',
    passwordLabel: nl ? 'Wachtwoord' : 'Password',
    showPassword: nl ? 'Wachtwoord tonen' : 'Show password',
    hidePassword: nl ? 'Wachtwoord verbergen' : 'Hide password',
    signIn: nl ? 'Inloggen' : 'Sign in',
    signingIn: nl ? 'Verifiëren...' : 'Verifying...',
    demoHintTitle: nl ? 'Demo-toegang (testgegevens)' : 'Demo credentials (test environment)',
    fillDemo: nl ? 'Vul demo-gegevens in' : 'Fill demo credentials',
    signOut: nl ? 'Uitloggen' : 'Sign out',
    refresh: nl ? 'Vernieuwen' : 'Refresh',
    exportCsv: nl ? 'Exporteer CSV' : 'Export CSV',
    tabs: {
      overview: nl ? 'Overzicht & Analyse' : 'Overview & Analytics',
      pipeline: nl ? 'Lead-pipeline' : 'Lead Pipeline',
      catalog: nl ? 'Vastgoedcatalogus (AI)' : 'Property Catalog (AI)',
      agent: nl ? 'Gemini AI Console' : 'Gemini AI Console',
    },
    kpis: {
      totalLeads: nl ? 'Totaal aanvragen' : 'Total Inquiries',
      pipelineVolume: nl ? 'Geschat pijplijnvolume' : 'Est. Pipeline Volume',
      offersClosing: nl ? 'Bod gereed / Notaris' : 'Offers & Closing',
      catalogYield: nl ? 'Catalogus gem. rendement' : 'Catalog Avg. Yield',
      activeSub: nl ? 'actief in behandeling' : 'active deals',
      highPrioritySub: nl ? 'hoge prioriteit' : 'high priority',
      unitsSub: nl ? 'eenheden in AI-catalogus' : 'units indexed by AI',
    },
    funnelTitle: nl ? 'Acquisitietrechter per fase' : 'Acquisition Funnel by Stage',
    desksTitle: nl ? 'Verdeling per Duitse aankoopdesk' : 'Workload by Regional German Desk',
    assetMixTitle: nl ? 'Verdeling per vastgoedtype' : 'Pipeline by Asset Class',
    recentActivityTitle: nl ? 'Recente audit-activiteit' : 'Recent Audit Activity',
    viewTable: nl ? 'Tabel' : 'Table',
    viewKanban: nl ? 'Kanban-bord' : 'Kanban Board',
    searchPlaceholder: nl
      ? 'Zoek op referentie, eigenaar, stad of e-mail...'
      : 'Search by reference, owner, city, or email...',
    allStatuses: nl ? 'Alle fases' : 'All stages',
    allTypes: nl ? 'Alle objecttypes' : 'All asset types',
    allDesks: nl ? 'Alle desks' : 'All desks',
    inspectDeal: nl ? 'Beheren' : 'Inspect',
    advanceStage: nl ? 'Volgende fase' : 'Advance',
    noLeads: nl ? 'Geen aanvragen gevonden met deze filters.' : 'No inquiries match the current filters.',
    drawer: {
      title: nl ? 'Dossier & Underwriting' : 'Deal Inspector & Underwriting',
      ownerContact: nl ? 'Contactgegevens eigenaar' : 'Owner Contact',
      propertySummary: nl ? 'Objectgegevens' : 'Property Summary',
      workflowHeading: nl ? 'Status & Biedingskader' : 'Pipeline Stage & Valuation',
      stage: nl ? 'Fase' : 'Stage',
      priority: nl ? 'Prioriteit' : 'Priority',
      desk: nl ? 'Toegewezen desk' : 'Assigned Desk',
      offerLow: nl ? 'Indicatief bod min (€)' : 'Offer Low (€)',
      offerHigh: nl ? 'Indicatief bod max (€)' : 'Offer High (€)',
      internalNotes: nl ? 'Interne underwriting-notities' : 'Internal Underwriting Notes',
      saveChanges: nl ? 'Wijzigingen opslaan' : 'Save changes',
      saving: nl ? 'Opslaan...' : 'Saving...',
      saved: nl ? 'Opgeslagen' : 'Saved',
      aiBriefTitle: nl ? 'Gemini 4 Hydrogen Underwriting Memo' : 'Gemini 4 Hydrogen Underwriting Memo',
      generateBrief: nl ? 'Genereer AI Underwriting Memo' : 'Generate AI Underwriting Memo',
      generatingBrief: nl ? 'Gemini analyseert dossier...' : 'Gemini analyzing deal...',
      auditLog: nl ? 'Activiteitenlogboek' : 'Audit Activity Log',
      deleteLead: nl ? 'Verwijder testaanvraag' : 'Delete test inquiry',
      confirmDelete: nl ? 'Bevestig verwijderen' : 'Confirm delete',
      cancel: nl ? 'Annuleren' : 'Cancel',
    },
    catalog: {
      heading: nl ? 'Duitse Vastgoedcatalogus (gesynchroniseerd met AI-agent)' : 'German Property Catalog (Synced with AI Agent)',
      subheading: nl
        ? 'Elke toevoeging of wijziging hier is direct doorzoekbaar via de Gemini + LangChain tool `search_houses`.'
        : 'Any property added or updated here is immediately searchable via the Gemini + LangChain `search_houses` tool.',
      addProperty: nl ? 'Pand toevoegen' : 'Add Property',
      saveProperty: nl ? 'Pand opslaan' : 'Save Property',
      editPrice: nl ? 'Prijs (€)' : 'Price (€)',
      editRent: nl ? 'Jaarhuur (€)' : 'Annual Rent (€)',
      occupancy: nl ? 'Bezetting' : 'Occupancy',
      energy: nl ? 'Energie' : 'Energy',
      yield: nl ? 'Bruto rendement' : 'Gross yield',
      remove: nl ? 'Verwijder' : 'Delete',
      drawerTitle: nl ? 'Nieuw verhuurd object toevoegen' : 'Add New Rented German Property',
    },
    statuses: {
      received: nl ? 'Ontvangen' : 'Received',
      under_review: nl ? 'In beoordeling' : 'Under Review',
      indicative_offer_ready: nl ? 'Bod gereed' : 'Offer Ready',
      inspection_scheduled: nl ? 'Bezichtiging' : 'Inspection',
      notary_closing: nl ? 'Notaris' : 'Notary Closing',
      archived: nl ? 'Gearchiveerd' : 'Archived',
    } as Record<InquiryStatusValue, string>,
    priorities: {
      high: nl ? 'Hoog' : 'High',
      normal: nl ? 'Normaal' : 'Normal',
      low: nl ? 'Laag' : 'Low',
    } as Record<InquiryPriorityValue, string>,
    propertyTypes: {
      apartment: nl ? 'Appartement' : 'Apartment',
      single_family: nl ? 'Eengezinswoning' : 'Single-Family',
      multi_family: nl ? 'Meergezinswoning' : 'Multi-Family',
      mixed_use: nl ? 'Woon-winkelpand' : 'Mixed-Use',
      portfolio: nl ? 'Portefeuille' : 'Portfolio',
    } as Record<string, string>,
  };
}

export function formatEur(value: number | undefined, locale: Locale): string {
  if (value === undefined || Number.isNaN(value)) return '—';
  return new Intl.NumberFormat(locale === 'nl' ? 'nl-NL' : 'en-IE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(value);
}
