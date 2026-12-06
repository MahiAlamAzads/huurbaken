'use client';

import React, { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import {
  Activity,
  ArrowRight,
  BarChart3,
  Building2,
  Download,
  Kanban,
  LayoutList,
  LogOut,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Wrench,
} from 'lucide-react';
import type { Dictionary } from '@/i18n/types';
import type { Locale } from '@/i18n/config';
import {
  downloadAdminCsv,
  fetchAdminAnalytics,
  fetchAdminInquiries,
  fetchAdminProperties,
  updateAdminInquiry,
  type AdminAnalyticsResponse,
  type AdminCatalogProperty,
  type AdminInquiryRecord,
  type InquiryStatusValue,
} from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { HouseFinderChat } from '@/components/chat/HouseFinderChat';
import { AdminLoginCard } from './AdminLoginCard';
import { AdminDealDrawer } from './AdminDealDrawer';
import { AdminCatalogTab } from './AdminCatalogTab';
import { ADMIN_DESKS, ADMIN_STAGES, formatEur, getAdminCopy } from './admin-i18n';
import { cn } from '@/lib/utils';

const STORAGE_KEY = 'huurbaken_admin_session_v1';

interface AdminSession {
  token: string;
  user: { email: string; name: string; role: string };
}

const sessionListeners = new Set<() => void>();
function subscribeSession(cb: () => void) {
  sessionListeners.add(cb);
  return () => {
    sessionListeners.delete(cb);
  };
}
function getClientSessionSnapshot(): string | null {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}
function getServerSessionSnapshot(): string | null {
  return null;
}
function writeSessionStorage(value: AdminSession | null) {
  try {
    if (value) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    } else {
      window.sessionStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // ignore storage errors
  }
  sessionListeners.forEach((l) => l());
}

const STAGE_BADGE_STYLES: Record<InquiryStatusValue, string> = {
  received: 'bg-[#F1EFE9] text-[#53605C]',
  under_review: 'bg-[#F3ECE1] text-[#8F6027]',
  indicative_offer_ready: 'bg-[#132A24] text-[#FAF8F4]',
  inspection_scheduled: 'bg-[#1D3E35]/15 text-[#132A24]',
  notary_closing: 'bg-[#1E6B4B]/15 text-[#1E6B4B]',
  archived: 'bg-neutral-200 text-neutral-600',
};

const NEXT_STAGE_MAP: Partial<Record<InquiryStatusValue, InquiryStatusValue>> = {
  received: 'under_review',
  under_review: 'indicative_offer_ready',
  indicative_offer_ready: 'inspection_scheduled',
  inspection_scheduled: 'notary_closing',
};

interface AdminDashboardProps {
  locale: Locale;
  assistantDict: Dictionary['assistant'];
}

export function AdminDashboard({ locale, assistantDict }: AdminDashboardProps) {
  const t = getAdminCopy(locale);

  const rawSession = useSyncExternalStore(
    subscribeSession,
    getClientSessionSnapshot,
    getServerSessionSnapshot,
  );
  const session: AdminSession | null = useMemo(() => {
    if (!rawSession) return null;
    try {
      const parsed = JSON.parse(rawSession) as AdminSession;
      return parsed?.token ? parsed : null;
    } catch {
      return null;
    }
  }, [rawSession]);

  const [analytics, setAnalytics] = useState<AdminAnalyticsResponse | null>(null);
  const [inquiries, setInquiries] = useState<AdminInquiryRecord[]>([]);
  const [properties, setProperties] = useState<AdminCatalogProperty[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshTick, setRefreshTick] = useState(0);

  // Pipeline filters & view mode
  const [pipelineView, setPipelineView] = useState<'table' | 'kanban'>('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [deskFilter, setDeskFilter] = useState<string>('all');

  const [selectedInquiry, setSelectedInquiry] = useState<AdminInquiryRecord | null>(
    null,
  );
  const [advancingRef, setAdvancingRef] = useState<string | null>(null);

  const handleLogout = () => {
    setAnalytics(null);
    setInquiries([]);
    setProperties([]);
    writeSessionStorage(null);
  };

  useEffect(() => {
    const token = session?.token;
    if (!token) return;
    let cancelled = false;

    Promise.all([
      fetchAdminAnalytics(token),
      fetchAdminInquiries(token),
      fetchAdminProperties(token),
    ])
      .then(([a, inq, props]) => {
        if (cancelled) return;
        setAnalytics(a);
        setInquiries(inq);
        setProperties(props);
      })
      .catch((err) => {
        if (cancelled) return;
        if (err instanceof Error && err.message === 'UNAUTHORIZED') {
          writeSessionStorage(null);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [session?.token, refreshTick]);

  const triggerRefresh = () => {
    setLoading(true);
    setRefreshTick((n) => n + 1);
  };

  const handleAuthenticated = (nextSession: AdminSession) => {
    setLoading(true);
    writeSessionStorage(nextSession);
  };

  const filteredInquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return inquiries.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (typeFilter !== 'all' && item.propertyType !== typeFilter) return false;
      if (deskFilter !== 'all' && item.advisorDesk !== deskFilter) return false;
      if (q) {
        const hay = `${item.referenceCode} ${item.ownerName} ${item.email} ${item.city} ${item.postalCode ?? ''} ${item.advisorDesk}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [inquiries, searchQuery, statusFilter, typeFilter, deskFilter]);

  const handleQuickAdvance = async (item: AdminInquiryRecord) => {
    if (!session) return;
    const nextStage = NEXT_STAGE_MAP[item.status];
    if (!nextStage) return;
    setAdvancingRef(item.referenceCode);
    try {
      const updated = await updateAdminInquiry(session.token, item.referenceCode, {
        status: nextStage,
      });
      setInquiries((prev) =>
        prev.map((row) => (row.referenceCode === updated.referenceCode ? updated : row)),
      );
      const freshAnalytics = await fetchAdminAnalytics(session.token);
      setAnalytics(freshAnalytics);
    } finally {
      setAdvancingRef(null);
    }
  };

  const handleExportCsv = async () => {
    if (!session) return;
    const csv = await downloadAdminCsv(session.token);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `huurbaken-pipeline-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!session) {
    return (
      <div className="px-4 sm:px-6 lg:px-8">
        <AdminLoginCard locale={locale} onAuthenticated={handleAuthenticated} />
      </div>
    );
  }

  const maxFunnelCount = Math.max(
    1,
    ...ADMIN_STAGES.slice(0, 5).map((s) => analytics?.inquiries.byStatus[s] ?? 0),
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Executive Command Header */}
      <div className="rounded-2xl bg-[#132A24] p-6 text-[#FAF8F4] shadow-sm sm:p-7">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-[#C99A5E] text-[#132A24] hover:bg-[#C99A5E] text-xs font-semibold">
                <ShieldCheck className="mr-1 size-3.5" aria-hidden="true" />
                Acquisition OS
              </Badge>
              {analytics?.agent && (
                <Badge className="bg-white/12 font-mono text-xs text-[#E9D7BC] hover:bg-white/12 border-0">
                  <Sparkles className="mr-1 size-3 text-[#C99A5E]" aria-hidden="true" />
                  {analytics.agent.model} · {analytics.agent.geminiConfigured ? 'Connected' : 'Offline'}
                </Badge>
              )}
            </div>
            <h1 className="mt-3 font-heading text-2xl font-semibold text-[#FAF8F4] sm:text-3xl">
              {t.title}
            </h1>
            <p className="mt-1 text-sm text-[#D8DDD9]">
              {t.subtitle} · <span className="text-[#E9D7BC]">{session.user.name}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={loading}
              onClick={triggerRefresh}
              className="h-10 border-white/20 bg-white/5 px-3.5 text-xs font-medium text-[#FAF8F4] hover:bg-white/15 hover:text-white"
            >
              <RefreshCw className={cn('size-3.5', loading && 'animate-spin')} aria-hidden="true" />
              {t.refresh}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleExportCsv}
              className="h-10 border-white/20 bg-white/5 px-3.5 text-xs font-medium text-[#FAF8F4] hover:bg-white/15 hover:text-white"
            >
              <Download className="size-3.5" aria-hidden="true" />
              {t.exportCsv}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="h-10 border-[#C99A5E]/40 bg-transparent px-3.5 text-xs font-medium text-[#E9D7BC] hover:bg-white/10 hover:text-white"
            >
              <LogOut className="size-3.5" aria-hidden="true" />
              {t.signOut}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Executive Tabs */}
      <Tabs defaultValue="overview" className="mt-6 space-y-6">
        <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1.5 rounded-xl border border-border bg-white p-1.5 shadow-2xs">
          <TabsTrigger
            value="overview"
            className="min-h-10 flex-none rounded-lg px-4 py-2 text-xs font-semibold data-active:bg-[#132A24] data-active:text-[#FAF8F4] sm:text-sm"
          >
            <BarChart3 className="size-4" aria-hidden="true" />
            {t.tabs.overview}
          </TabsTrigger>
          <TabsTrigger
            value="pipeline"
            className="min-h-10 flex-none rounded-lg px-4 py-2 text-xs font-semibold data-active:bg-[#132A24] data-active:text-[#FAF8F4] sm:text-sm"
          >
            <Users className="size-4" aria-hidden="true" />
            {t.tabs.pipeline} ({inquiries.length})
          </TabsTrigger>
          <TabsTrigger
            value="catalog"
            className="min-h-10 flex-none rounded-lg px-4 py-2 text-xs font-semibold data-active:bg-[#132A24] data-active:text-[#FAF8F4] sm:text-sm"
          >
            <Building2 className="size-4" aria-hidden="true" />
            {t.tabs.catalog} ({properties.length})
          </TabsTrigger>
          <TabsTrigger
            value="agent"
            className="min-h-10 flex-none rounded-lg px-4 py-2 text-xs font-semibold data-active:bg-[#132A24] data-active:text-[#FAF8F4] sm:text-sm"
          >
            <Sparkles className="size-4" aria-hidden="true" />
            {t.tabs.agent}
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: OVERVIEW & ANALYTICS */}
        <TabsContent value="overview" className="space-y-6">
          {/* 4 Executive KPI Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-border bg-white p-5 shadow-2xs">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#53605C]">
                {t.kpis.totalLeads}
              </p>
              <p className="mt-2 font-heading text-3xl font-semibold text-[#132A24] tabular-nums">
                {analytics?.inquiries.totalInquiries ?? 0}
              </p>
              <p className="mt-1 text-xs text-[#1E6B4B] tabular-nums">
                {analytics?.inquiries.activePipelineCount ?? 0} {t.kpis.activeSub}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-white p-5 shadow-2xs">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#53605C]">
                {t.kpis.pipelineVolume}
              </p>
              <p className="mt-2 font-heading text-3xl font-semibold text-[#132A24] tabular-nums">
                {formatEur(analytics?.inquiries.estimatedPipelineVolumeEur, locale)}
              </p>
              <p className="mt-1 text-xs text-[#B8864B] tabular-nums">
                {analytics?.inquiries.highPriorityCount ?? 0} {t.kpis.highPrioritySub}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-white p-5 shadow-2xs">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#53605C]">
                {t.kpis.offersClosing}
              </p>
              <p className="mt-2 font-heading text-3xl font-semibold text-[#132A24] tabular-nums">
                {analytics?.inquiries.offersOrClosingCount ?? 0}
              </p>
              <p className="mt-1 text-xs text-[#53605C] tabular-nums">
                {analytics?.inquiries.byStatus.notary_closing ?? 0} {t.statuses.notary_closing.toLowerCase()}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-white p-5 shadow-2xs">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#53605C]">
                {t.kpis.catalogYield}
              </p>
              <p className="mt-2 font-heading text-3xl font-semibold text-[#1E6B4B] tabular-nums">
                {analytics?.catalog.avgGrossYieldPercent ?? 0}%
              </p>
              <p className="mt-1 text-xs text-[#53605C] tabular-nums">
                {analytics?.catalog.totalUnits ?? 0} {t.kpis.unitsSub}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Funnel Chart */}
            <div className="rounded-2xl border border-border bg-white p-6 shadow-2xs lg:col-span-7">
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-base font-semibold text-[#132A24]">
                  {t.funnelTitle}
                </h2>
                <TrendingUp className="size-4 text-[#B8864B]" aria-hidden="true" />
              </div>

              <div className="mt-6 space-y-4">
                {ADMIN_STAGES.slice(0, 5).map((stage) => {
                  const count = analytics?.inquiries.byStatus[stage] ?? 0;
                  const pct = Math.max(6, Math.round((count / maxFunnelCount) * 100));
                  return (
                    <div key={stage} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-[#18201E]">{t.statuses[stage]}</span>
                        <span className="font-mono font-semibold text-[#132A24] tabular-nums">
                          {count}
                        </span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full bg-[#F1EFE9]">
                        <div
                          className="h-full rounded-full bg-[#132A24] transition-all duration-500"
                          style={{
                            width: `${count === 0 ? 0 : pct}%`,
                            backgroundColor:
                              stage === 'notary_closing'
                                ? '#1E6B4B'
                                : stage === 'indicative_offer_ready'
                                  ? '#B8864B'
                                  : '#132A24',
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Asset class pills */}
              <div className="mt-7 border-t border-border pt-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#53605C]">
                  {t.assetMixTitle}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {Object.entries(analytics?.inquiries.byPropertyType || {}).map(
                    ([pt, count]) => (
                      <div
                        key={pt}
                        className="inline-flex items-center gap-2 rounded-lg border border-border bg-[#FAF8F4] px-3 py-1.5 text-xs"
                      >
                        <span className="font-medium text-[#132A24]">
                          {t.propertyTypes[pt] || pt}
                        </span>
                        <span className="rounded bg-[#132A24] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[#FAF8F4] tabular-nums">
                          {count}
                        </span>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>

            {/* Regional Desk Workload + Recent Audit Log */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-border bg-white p-6 shadow-2xs">
                <h2 className="font-heading text-base font-semibold text-[#132A24]">
                  {t.desksTitle}
                </h2>
                <ul className="mt-4 divide-y divide-border/80">
                  {Object.entries(analytics?.inquiries.byDesk || {}).map(([desk, count]) => (
                    <li key={desk} className="flex items-center justify-between py-2.5 text-sm">
                      <span className="text-[#18201E]">{desk}</span>
                      <Badge className="bg-[#F3ECE1] font-mono text-xs font-semibold text-[#132A24] hover:bg-[#F3ECE1] tabular-nums">
                        {count}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-white p-6 shadow-2xs">
                <div className="flex items-center justify-between">
                  <h2 className="font-heading text-base font-semibold text-[#132A24]">
                    {t.recentActivityTitle}
                  </h2>
                  <Activity className="size-4 text-[#B8864B]" aria-hidden="true" />
                </div>
                <ol className="mt-4 space-y-3 border-l-2 border-[#E2DDD4] pl-4">
                  {(analytics?.inquiries.recentActivity || []).slice(0, 6).map((act, idx) => (
                    <li key={idx} className="text-xs">
                      <p className="font-medium text-[#132A24]">
                        <span className="font-mono text-[#B8864B]">{act.referenceCode}</span> ·{' '}
                        {act.action}
                      </p>
                      <p className="mt-0.5 text-[#53605C]">
                        {act.actor} ({act.city})
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* TAB 2: LEAD PIPELINE (TABLE + KANBAN) */}
        <TabsContent value="pipeline" className="space-y-5">
          {/* Filters & View Switcher */}
          <div className="flex flex-col gap-3 rounded-2xl border border-border bg-white p-4 shadow-2xs lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-1 flex-wrap items-center gap-2.5">
              <div className="relative min-w-[220px] flex-1">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#53605C]"
                  aria-hidden="true"
                />
                <Input
                  type="search"
                  aria-label={t.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="h-10 border-[#7A766E] bg-white pl-9 text-sm"
                />
              </div>

              <Select value={statusFilter} onValueChange={(v) => v && setStatusFilter(v)}>
                <SelectTrigger className="h-10 w-44 border-[#7A766E] bg-white text-xs">
                  <SelectValue>
                    {statusFilter === 'all'
                      ? t.allStatuses
                      : t.statuses[statusFilter as InquiryStatusValue]}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t.allStatuses}</SelectItem>
                  {ADMIN_STAGES.map((st) => (
                    <SelectItem key={st} value={st}>
                      {t.statuses[st]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={deskFilter} onValueChange={(v) => v && setDeskFilter(v)}>
                <SelectTrigger className="h-10 w-48 border-[#7A766E] bg-white text-xs">
                  <SelectValue>
                    {deskFilter === 'all' ? t.allDesks : deskFilter}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t.allDesks}</SelectItem>
                  {ADMIN_DESKS.map((d) => (
                    <SelectItem key={d} value={d}>
                      {d}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={typeFilter} onValueChange={(v) => v && setTypeFilter(v)}>
                <SelectTrigger className="h-10 w-40 border-[#7A766E] bg-white text-xs">
                  <SelectValue>
                    {typeFilter === 'all' ? t.allTypes : t.propertyTypes[typeFilter]}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t.allTypes}</SelectItem>
                  {Object.entries(t.propertyTypes).map(([val, label]) => (
                    <SelectItem key={val} value={val}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Table vs Kanban toggle */}
            <div className="inline-flex shrink-0 items-center rounded-lg border border-border bg-[#FAF8F4] p-0.5">
              <button
                type="button"
                aria-pressed={pipelineView === 'table'}
                onClick={() => setPipelineView('table')}
                className={cn(
                  'inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-xs font-semibold transition-colors',
                  pipelineView === 'table'
                    ? 'bg-[#132A24] text-[#FAF8F4]'
                    : 'text-[#53605C] hover:text-[#132A24]',
                )}
              >
                <LayoutList className="size-3.5" aria-hidden="true" />
                {t.viewTable}
              </button>
              <button
                type="button"
                aria-pressed={pipelineView === 'kanban'}
                onClick={() => setPipelineView('kanban')}
                className={cn(
                  'inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-xs font-semibold transition-colors',
                  pipelineView === 'kanban'
                    ? 'bg-[#132A24] text-[#FAF8F4]'
                    : 'text-[#53605C] hover:text-[#132A24]',
                )}
              >
                <Kanban className="size-3.5" aria-hidden="true" />
                {t.viewKanban}
              </button>
            </div>
          </div>

          {/* DATA TABLE VIEW */}
          {pipelineView === 'table' ? (
            <div className="overflow-x-auto rounded-2xl border border-border bg-white shadow-2xs">
              <table className="w-full min-w-[820px] border-collapse text-left text-sm">
                <caption className="sr-only">{t.tabs.pipeline}</caption>
                <thead>
                  <tr className="border-b border-border bg-[#FAF8F4] text-xs uppercase tracking-wider text-[#53605C]">
                    <th scope="col" className="px-4 py-3.5 font-semibold">Ref</th>
                    <th scope="col" className="px-4 py-3.5 font-semibold">Owner</th>
                    <th scope="col" className="px-4 py-3.5 font-semibold">Property & City</th>
                    <th scope="col" className="px-4 py-3.5 font-semibold">Est. Range</th>
                    <th scope="col" className="px-4 py-3.5 font-semibold">Stage</th>
                    <th scope="col" className="px-4 py-3.5 font-semibold">Desk</th>
                    <th scope="col" className="px-4 py-3.5 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredInquiries.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-6 py-10 text-center text-sm text-[#53605C]">
                        {t.noLeads}
                      </td>
                    </tr>
                  ) : (
                    filteredInquiries.map((item) => {
                      const nextStage = NEXT_STAGE_MAP[item.status];
                      return (
                        <tr key={item.referenceCode} className="hover:bg-[#FAF8F4]/70">
                          <th scope="row" className="px-4 py-3.5 font-mono text-xs font-semibold text-[#132A24] tabular-nums">
                            <div>{item.referenceCode}</div>
                            {item.priority === 'high' && (
                              <span className="mt-1 inline-block rounded bg-[#B8864B]/20 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-[#8F6027]">
                                {t.priorities.high}
                              </span>
                            )}
                          </th>
                          <td className="px-4 py-3.5">
                            <div className="font-medium text-[#18201E]">{item.ownerName}</div>
                            <div className="text-xs text-[#53605C]">{item.email}</div>
                          </td>
                          <td className="px-4 py-3.5">
                            <div className="font-medium text-[#132A24]">
                              {item.city} ({item.unitsCount})
                            </div>
                            <div className="text-xs text-[#53605C]">
                              {t.propertyTypes[item.propertyType] || item.propertyType}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 font-mono text-xs font-medium text-[#132A24] tabular-nums">
                            {item.indicativeOfferLowEur && item.indicativeOfferHighEur
                              ? `${formatEur(item.indicativeOfferLowEur, locale)} – ${formatEur(item.indicativeOfferHighEur, locale)}`
                              : '—'}
                          </td>
                          <td className="px-4 py-3.5">
                            <Badge className={cn('border-0 text-xs font-medium', STAGE_BADGE_STYLES[item.status])}>
                              {t.statuses[item.status]}
                            </Badge>
                          </td>
                          <td className="px-4 py-3.5 text-xs text-[#53605C]">
                            {item.advisorDesk}
                          </td>
                          <td className="px-4 py-3.5 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              {nextStage && (
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="outline"
                                  disabled={advancingRef === item.referenceCode}
                                  onClick={() => handleQuickAdvance(item)}
                                  className="h-8 border-border px-2.5 text-xs text-[#132A24]"
                                >
                                  {t.advanceStage}
                                  <ArrowRight className="size-3" aria-hidden="true" />
                                </Button>
                              )}
                              <Button
                                type="button"
                                size="sm"
                                onClick={() => setSelectedInquiry(item)}
                                className="h-8 bg-[#132A24] px-3 text-xs text-[#FAF8F4] hover:bg-[#1D3E35]"
                              >
                                {t.inspectDeal}
                              </Button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            /* KANBAN BOARD VIEW */
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
              {ADMIN_STAGES.slice(0, 5).map((stage) => {
                const colItems = filteredInquiries.filter((i) => i.status === stage);
                return (
                  <div
                    key={stage}
                    className="flex flex-col rounded-2xl border border-border bg-[#F1EFE9]/80 p-3.5"
                  >
                    <div className="mb-3 flex items-center justify-between px-1">
                      <h3 className="font-heading text-xs font-semibold uppercase tracking-wider text-[#132A24]">
                        {t.statuses[stage]}
                      </h3>
                      <span className="rounded-full bg-white px-2 py-0.5 font-mono text-xs font-semibold text-[#132A24] tabular-nums">
                        {colItems.length}
                      </span>
                    </div>
                    <div className="space-y-3">
                      {colItems.map((item) => {
                        const nextStage = NEXT_STAGE_MAP[item.status];
                        return (
                          <div
                            key={item.referenceCode}
                            className="rounded-xl border border-border bg-white p-3.5 shadow-2xs"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[11px] font-semibold text-[#B8864B]">
                                {item.referenceCode}
                              </span>
                              {item.priority === 'high' && (
                                <span className="rounded bg-[#B8864B]/20 px-1.5 py-0.5 text-[10px] font-semibold text-[#8F6027]">
                                  {t.priorities.high}
                                </span>
                              )}
                            </div>
                            <p className="mt-1.5 font-heading text-sm font-semibold text-[#132A24]">
                              {item.city} · {item.unitsCount}
                            </p>
                            <p className="text-xs text-[#53605C]">{item.ownerName}</p>
                            {item.indicativeOfferLowEur && (
                              <p className="mt-2 font-mono text-xs font-medium text-[#1E6B4B] tabular-nums">
                                {formatEur(item.indicativeOfferLowEur, locale)}+
                              </p>
                            )}
                            <div className="mt-3 flex items-center justify-between gap-1.5 border-t border-border/70 pt-2.5">
                              <button
                                type="button"
                                onClick={() => setSelectedInquiry(item)}
                                className="text-xs font-semibold text-[#132A24] underline decoration-[#B8864B] underline-offset-4"
                              >
                                {t.inspectDeal}
                              </button>
                              {nextStage && (
                                <button
                                  type="button"
                                  disabled={advancingRef === item.referenceCode}
                                  onClick={() => handleQuickAdvance(item)}
                                  className="inline-flex items-center gap-1 rounded bg-[#F3ECE1] px-2 py-1 text-[11px] font-semibold text-[#132A24] hover:bg-[#132A24] hover:text-[#FAF8F4]"
                                >
                                  {t.advanceStage}
                                  <ArrowRight className="size-3" aria-hidden="true" />
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </TabsContent>

        {/* TAB 3: PROPERTY CATALOG MANAGER */}
        <TabsContent value="catalog">
          <AdminCatalogTab
            locale={locale}
            token={session.token}
            properties={properties}
            onCatalogChange={triggerRefresh}
          />
        </TabsContent>

        {/* TAB 4: GEMINI AI CONSOLE */}
        <TabsContent value="agent" className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-4">
              <div className="rounded-2xl border border-border bg-white p-6 shadow-2xs">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B8864B]">
                  <Wrench className="size-4" aria-hidden="true" />
                  <span>Agent Telemetry</span>
                </div>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#53605C]">Engine</dt>
                    <dd className="font-mono text-xs font-semibold text-[#1E6B4B]">
                      {analytics?.agent.engine ?? '—'}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#53605C]">Model</dt>
                    <dd className="font-mono text-xs font-semibold text-[#132A24]">
                      {analytics?.agent.model ?? '—'}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#53605C]">Framework</dt>
                    <dd className="text-right text-xs font-medium text-[#18201E]">
                      {analytics?.agent.framework ?? '—'}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#53605C]">Indexed Houses</dt>
                    <dd className="font-mono text-xs font-semibold text-[#132A24] tabular-nums">
                      {analytics?.agent.catalogSize ?? properties.length}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 border-t border-border pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#53605C]">
                    Bound LangChain Tools
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {(analytics?.agent.tools || []).map((toolName) => (
                      <Badge
                        key={toolName}
                        variant="secondary"
                        className="bg-[#F3ECE1] font-mono text-xs text-[#132A24]"
                      >
                        {toolName}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <HouseFinderChat locale={locale} dict={assistantDict} />
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Slide-Over Deal Inspector Drawer */}
      <AdminDealDrawer
        key={selectedInquiry?.referenceCode ?? 'none'}
        locale={locale}
        token={session.token}
        inquiry={selectedInquiry}
        onClose={() => setSelectedInquiry(null)}
        onUpdated={(updated) => {
          setSelectedInquiry(updated);
          setInquiries((prev) =>
            prev.map((row) =>
              row.referenceCode === updated.referenceCode ? updated : row,
            ),
          );
          fetchAdminAnalytics(session.token).then(setAnalytics).catch(() => null);
        }}
        onDeleted={(refCode) => {
          setInquiries((prev) => prev.filter((row) => row.referenceCode !== refCode));
          fetchAdminAnalytics(session.token).then(setAnalytics).catch(() => null);
        }}
      />
    </div>
  );
}
