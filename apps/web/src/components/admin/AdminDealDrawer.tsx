'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Save,
  Sparkles,
  Trash2,
  AlertCircle,
} from 'lucide-react';
import type { Locale } from '@/i18n/config';
import {
  deleteAdminInquiry,
  generateAdminAiBrief,
  updateAdminInquiry,
  type AdminInquiryRecord,
  type InquiryPriorityValue,
  type InquiryStatusValue,
} from '@/lib/api';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ADMIN_DESKS, ADMIN_STAGES, getAdminCopy } from './admin-i18n';

interface AdminDealDrawerProps {
  locale: Locale;
  token: string;
  inquiry: AdminInquiryRecord | null;
  onClose: () => void;
  onUpdated: (updated: AdminInquiryRecord) => void;
  onDeleted: (referenceCode: string) => void;
}

export function AdminDealDrawer({
  locale,
  token,
  inquiry,
  onClose,
  onUpdated,
  onDeleted,
}: AdminDealDrawerProps) {
  const t = getAdminCopy(locale);

  const [status, setStatus] = useState<InquiryStatusValue>(
    inquiry?.status ?? 'received',
  );
  const [priority, setPriority] = useState<InquiryPriorityValue>(
    inquiry?.priority ?? 'normal',
  );
  const [advisorDesk, setAdvisorDesk] = useState(
    inquiry?.advisorDesk ?? ADMIN_DESKS[0],
  );
  const [offerLow, setOfferLow] = useState(
    inquiry?.indicativeOfferLowEur ? String(inquiry.indicativeOfferLowEur) : '',
  );
  const [offerHigh, setOfferHigh] = useState(
    inquiry?.indicativeOfferHighEur ? String(inquiry.indicativeOfferHighEur) : '',
  );
  const [internalNotes, setInternalNotes] = useState(inquiry?.internalNotes ?? '');

  const [saving, setSaving] = useState(false);
  const [savedFlag, setSavedFlag] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [briefLoading, setBriefLoading] = useState(false);
  const [aiBrief, setAiBrief] = useState<{
    brief: string;
    engine: string;
    model: string;
  } | null>(null);

  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  if (!inquiry) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedFlag(false);
    setError(null);
    try {
      const updated = await updateAdminInquiry(token, inquiry.referenceCode, {
        status,
        priority,
        advisorDesk,
        indicativeOfferLowEur: offerLow ? Number(offerLow) : undefined,
        indicativeOfferHighEur: offerHigh ? Number(offerHigh) : undefined,
        internalNotes,
      });
      onUpdated(updated);
      setSavedFlag(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const handleGenerateBrief = async () => {
    setBriefLoading(true);
    setError(null);
    try {
      const res = await generateAdminAiBrief(token, inquiry.referenceCode, locale);
      setAiBrief(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'AI brief failed');
    } finally {
      setBriefLoading(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    setError(null);
    try {
      await deleteAdminInquiry(token, inquiry.referenceCode);
      onDeleted(inquiry.referenceCode);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Sheet open={Boolean(inquiry)} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        className="w-[95vw] max-w-2xl overflow-y-auto bg-[#FAF8F4] p-0 sm:max-w-2xl"
      >
        <SheetHeader className="border-b border-border bg-[#132A24] px-6 py-5 text-left text-[#FAF8F4]">
          <div className="flex flex-wrap items-center gap-2 pr-8">
            <Badge className="bg-[#C99A5E] font-mono text-xs font-semibold text-[#132A24] hover:bg-[#C99A5E] tabular-nums">
              {inquiry.referenceCode}
            </Badge>
            <Badge className="bg-white/15 text-xs text-[#FAF8F4] hover:bg-white/15 border-0">
              {t.statuses[inquiry.status]}
            </Badge>
          </div>
          <SheetTitle className="mt-2 font-heading text-xl font-semibold text-[#FAF8F4]">
            {inquiry.ownerName} · {inquiry.city}
          </SheetTitle>
          <SheetDescription className="text-xs text-[#D8DDD9]">
            {t.propertyTypes[inquiry.propertyType] || inquiry.propertyType} ·{' '}
            {inquiry.unitsCount} units · {inquiry.locale.toUpperCase()}
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-6 p-6">
          {/* Owner & Property Quick Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-white p-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B8864B]">
                {t.drawer.ownerContact}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#18201E]">
                <li className="flex items-center gap-2">
                  <Mail className="size-4 shrink-0 text-[#53605C]" aria-hidden="true" />
                  <a href={`mailto:${inquiry.email}`} className="truncate underline underline-offset-2">
                    {inquiry.email}
                  </a>
                </li>
                <li className="flex items-center gap-2 tabular-nums">
                  <Phone className="size-4 shrink-0 text-[#53605C]" aria-hidden="true" />
                  <a href={`tel:${inquiry.phone}`} className="font-medium text-[#132A24]">
                    {inquiry.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2 text-xs text-[#53605C]">
                  <Clock className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>Callback: {inquiry.preferredContactTime}</span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-border bg-white p-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B8864B]">
                {t.drawer.propertySummary}
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-[#18201E]">
                <li className="flex items-center gap-2">
                  <MapPin className="size-4 shrink-0 text-[#53605C]" aria-hidden="true" />
                  <span>
                    {inquiry.city}
                    {inquiry.postalCode ? ` (${inquiry.postalCode})` : ''}
                  </span>
                </li>
                <li className="text-xs text-[#53605C]">
                  Rent tier: <strong className="text-[#18201E]">{inquiry.estimatedAnnualRent}</strong> ·
                  Horizon: <strong className="text-[#18201E]">{inquiry.timeframe}</strong>
                </li>
                {inquiry.notes && (
                  <li className="mt-2 rounded-lg bg-[#FAF8F4] p-2.5 text-xs leading-relaxed text-[#53605C]">
                    “{inquiry.notes}”
                  </li>
                )}
              </ul>
            </div>
          </div>

          {/* Gemini 4 Hydrogen AI Underwriting Brief */}
          <div className="rounded-2xl border border-[#B8864B]/35 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Sparkles className="size-4 text-[#B8864B]" aria-hidden="true" />
                <h3 className="font-heading text-sm font-semibold text-[#132A24]">
                  {t.drawer.aiBriefTitle}
                </h3>
              </div>
              <Button
                type="button"
                size="sm"
                disabled={briefLoading}
                onClick={handleGenerateBrief}
                className="h-9 rounded-lg bg-[#132A24] px-3.5 text-xs font-medium text-[#FAF8F4] hover:bg-[#1D3E35]"
              >
                <Sparkles className="size-3.5 text-[#C99A5E]" aria-hidden="true" />
                {briefLoading ? t.drawer.generatingBrief : t.drawer.generateBrief}
              </Button>
            </div>

            {aiBrief && (
              <div className="mt-4 space-y-2 rounded-xl border border-border bg-[#FAF8F4] p-4 text-xs leading-relaxed text-[#18201E] whitespace-pre-wrap">
                <div className="flex items-center gap-2 pb-1">
                  <Badge className="bg-[#1E6B4B]/12 font-mono text-[11px] text-[#1E6B4B] hover:bg-[#1E6B4B]/12 border-0">
                    {aiBrief.model} ({aiBrief.engine})
                  </Badge>
                </div>
                {aiBrief.brief}
              </div>
            )}
          </div>

          {/* Pipeline & Offer Update Form */}
          <form onSubmit={handleSave} className="space-y-4 rounded-2xl border border-border bg-white p-5">
            <h3 className="font-heading text-sm font-semibold text-[#132A24]">
              {t.drawer.workflowHeading}
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="deal-stage" className="text-xs font-medium text-[#53605C]">
                  {t.drawer.stage}
                </Label>
                <Select
                  value={status}
                  onValueChange={(v) => v && setStatus(v as InquiryStatusValue)}
                >
                  <SelectTrigger id="deal-stage" className="h-10 w-full border-[#7A766E] bg-white">
                    <SelectValue>{t.statuses[status]}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {ADMIN_STAGES.map((st) => (
                      <SelectItem key={st} value={st}>
                        {t.statuses[st]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="deal-priority" className="text-xs font-medium text-[#53605C]">
                  {t.drawer.priority}
                </Label>
                <Select
                  value={priority}
                  onValueChange={(v) => v && setPriority(v as InquiryPriorityValue)}
                >
                  <SelectTrigger id="deal-priority" className="h-10 w-full border-[#7A766E] bg-white">
                    <SelectValue>{t.priorities[priority]}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {(['high', 'normal', 'low'] as const).map((p) => (
                      <SelectItem key={p} value={p}>
                        {t.priorities[p]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="deal-desk" className="text-xs font-medium text-[#53605C]">
                {t.drawer.desk}
              </Label>
              <Select
                value={advisorDesk}
                onValueChange={(v) => v && setAdvisorDesk(v)}
              >
                <SelectTrigger id="deal-desk" className="h-10 w-full border-[#7A766E] bg-white">
                  <SelectValue>{advisorDesk}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {ADMIN_DESKS.map((desk) => (
                    <SelectItem key={desk} value={desk}>
                      {desk}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="deal-offer-low" className="text-xs font-medium text-[#53605C]">
                  {t.drawer.offerLow}
                </Label>
                <Input
                  id="deal-offer-low"
                  type="text"
                  inputMode="numeric"
                  value={offerLow}
                  onChange={(e) => setOfferLow(e.target.value.replace(/[^\d]/g, ''))}
                  placeholder="1400000"
                  className="h-10 border-[#7A766E] bg-white font-mono tabular-nums"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="deal-offer-high" className="text-xs font-medium text-[#53605C]">
                  {t.drawer.offerHigh}
                </Label>
                <Input
                  id="deal-offer-high"
                  type="text"
                  inputMode="numeric"
                  value={offerHigh}
                  onChange={(e) => setOfferHigh(e.target.value.replace(/[^\d]/g, ''))}
                  placeholder="1650000"
                  className="h-10 border-[#7A766E] bg-white font-mono tabular-nums"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="deal-notes" className="text-xs font-medium text-[#53605C]">
                {t.drawer.internalNotes}
              </Label>
              <Textarea
                id="deal-notes"
                rows={3}
                value={internalNotes}
                onChange={(e) => setInternalNotes(e.target.value)}
                className="border-[#7A766E] bg-white text-sm"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-lg bg-[#B42318]/10 p-3 text-xs text-[#B42318]"
              >
                <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2">
                <Button
                  type="submit"
                  size="lg"
                  disabled={saving}
                  className="h-10 rounded-lg bg-[#132A24] px-5 text-sm font-medium text-[#FAF8F4] hover:bg-[#1D3E35]"
                >
                  <Save className="size-4" aria-hidden="true" />
                  {saving ? t.drawer.saving : t.drawer.saveChanges}
                </Button>
                {savedFlag && (
                  <span role="status" className="inline-flex items-center gap-1 text-xs font-medium text-[#1E6B4B]">
                    <CheckCircle2 className="size-3.5" aria-hidden="true" />
                    {t.drawer.saved}
                  </span>
                )}
              </div>

              {!confirmDelete ? (
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={() => setConfirmDelete(true)}
                  className="h-9 text-xs"
                >
                  <Trash2 className="size-3.5" aria-hidden="true" />
                  {t.drawer.deleteLead}
                </Button>
              ) : (
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    disabled={deleting}
                    onClick={handleDelete}
                    className="h-9 text-xs"
                  >
                    {t.drawer.confirmDelete}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setConfirmDelete(false)}
                    className="h-9 text-xs"
                  >
                    {t.drawer.cancel}
                  </Button>
                </div>
              )}
            </div>
          </form>

          {/* Activity Audit Log */}
          <div className="rounded-2xl border border-border bg-white p-5">
            <h3 className="font-heading text-sm font-semibold text-[#132A24]">
              {t.drawer.auditLog}
            </h3>
            <ol className="mt-3 space-y-2.5 border-l-2 border-[#E2DDD4] pl-4">
              {(inquiry.activityLog || []).map((entry, idx) => (
                <li key={idx} className="text-xs">
                  <p className="font-medium text-[#18201E]">{entry.action}</p>
                  <p className="mt-0.5 text-[#53605C] tabular-nums">
                    {entry.actor} ·{' '}
                    {new Date(entry.at).toLocaleString(locale === 'nl' ? 'nl-NL' : 'en-GB', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
