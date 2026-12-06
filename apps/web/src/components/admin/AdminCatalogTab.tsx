'use client';

import React, { useState } from 'react';
import {
  Building2,
  MapPin,
  Plus,
  Save,
  Trash2,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import type { Locale } from '@/i18n/config';
import {
  createAdminProperty,
  deleteAdminProperty,
  updateAdminProperty,
  type AdminCatalogProperty,
} from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { formatEur, getAdminCopy } from './admin-i18n';

interface AdminCatalogTabProps {
  locale: Locale;
  token: string;
  properties: AdminCatalogProperty[];
  onCatalogChange: () => void;
}

const IMAGE_CHOICES = [
  { value: '/images/residential-brick.jpg', label: 'Brick Multi-Family (Waterfront)' },
  { value: '/images/boulevard-berlin.jpg', label: 'Berlin Limestone Boulevard' },
  { value: '/images/hero-berlin.jpg', label: 'Urban Townhouse Block' },
  { value: '/images/berlin-housing.jpg', label: 'Garden Residential Housing' },
];

export function AdminCatalogTab({
  locale,
  token,
  properties,
  onCatalogChange,
}: AdminCatalogTabProps) {
  const t = getAdminCopy(locale);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState('');
  const [editRent, setEditRent] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Add property form state
  const [titleNl, setTitleNl] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [city, setCity] = useState('');
  const [district, setDistrict] = useState('');
  const [stateRegion, setStateRegion] = useState('North Rhine-Westphalia (NRW)');
  const [propertyType, setPropertyType] = useState<
    'apartment' | 'single_family' | 'multi_family' | 'mixed_use'
  >('multi_family');
  const [units, setUnits] = useState('6');
  const [livingAreaSqm, setLivingAreaSqm] = useState('480');
  const [priceEur, setPriceEur] = useState('1150000');
  const [annualNetRentEur, setAnnualNetRentEur] = useState('62000');
  const [yearBuilt, setYearBuilt] = useState('1968');
  const [energyClass, setEnergyClass] = useState<'A' | 'B' | 'C' | 'D' | 'E' | 'F'>('C');
  const [image, setImage] = useState('/images/residential-brick.jpg');
  const [creating, setCreating] = useState(false);

  const previewYield =
    Number(priceEur) > 0 && Number(annualNetRentEur) > 0
      ? ((Number(annualNetRentEur) / Number(priceEur)) * 100).toFixed(1)
      : '0.0';

  const startEdit = (prop: AdminCatalogProperty) => {
    setEditingId(prop.id);
    setEditPrice(String(prop.priceEur));
    setEditRent(String(prop.annualNetRentEur));
    setError(null);
  };

  const saveEdit = async (id: string) => {
    setBusyId(id);
    setError(null);
    try {
      await updateAdminProperty(token, id, {
        priceEur: Number(editPrice),
        annualNetRentEur: Number(editRent),
      });
      setEditingId(null);
      setToast(`${id} updated & synced with AI Agent`);
      onCatalogChange();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed');
    } finally {
      setBusyId(null);
    }
  };

  const removeProp = async (id: string) => {
    setBusyId(id);
    setError(null);
    try {
      await deleteAdminProperty(token, id);
      setToast(`${id} removed from AI catalog`);
      onCatalogChange();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed');
    } finally {
      setBusyId(null);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setError(null);
    try {
      const created = await createAdminProperty(token, {
        titleNl: titleNl || titleEn,
        titleEn: titleEn || titleNl,
        city,
        district,
        state: stateRegion,
        propertyType,
        units: Number(units),
        livingAreaSqm: Number(livingAreaSqm),
        priceEur: Number(priceEur),
        annualNetRentEur: Number(annualNetRentEur),
        yearBuilt: Number(yearBuilt),
        energyClass,
        image,
      });
      setDrawerOpen(false);
      setTitleNl('');
      setTitleEn('');
      setCity('');
      setDistrict('');
      setToast(`${created.id} added — immediately searchable via Gemini AI!`);
      onCatalogChange();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Create failed');
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-heading text-xl font-semibold text-[#132A24]">
            {t.catalog.heading}
          </h2>
          <p className="mt-1 text-sm text-[#53605C]">{t.catalog.subheading}</p>
        </div>
        <Button
          size="lg"
          onClick={() => setDrawerOpen(true)}
          className="h-11 rounded-lg bg-[#132A24] px-5 text-sm font-medium text-[#FAF8F4] hover:bg-[#1D3E35]"
        >
          <Plus className="size-4" aria-hidden="true" />
          {t.catalog.addProperty}
        </Button>
      </div>

      {toast && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-xl border border-[#1E6B4B]/30 bg-[#1E6B4B]/10 px-4 py-3 text-sm font-medium text-[#1E6B4B]"
        >
          <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-[#B42318]/30 bg-[#B42318]/10 px-4 py-3 text-sm text-[#B42318]"
        >
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {properties.map((prop) => {
          const isEditing = editingId === prop.id;
          return (
            <article
              key={prop.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-white shadow-xs"
            >
              <div>
                <div className="relative aspect-[16/9] w-full bg-[#132A24]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={prop.image}
                    alt={prop.title[locale]}
                    width={640}
                    height={360}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                  <Badge className="absolute top-3 left-3 bg-[#132A24]/90 font-mono text-xs text-[#E9D7BC] hover:bg-[#132A24]">
                    {prop.id}
                  </Badge>
                  <Badge className="absolute top-3 right-3 bg-white/95 font-mono text-xs font-semibold text-[#1E6B4B] hover:bg-white tabular-nums">
                    {prop.grossYieldPercent.toFixed(1)}%
                  </Badge>
                </div>

                <div className="p-5">
                  <p className="flex items-center gap-1.5 text-xs text-[#53605C]">
                    <MapPin className="size-3.5 text-[#B8864B]" aria-hidden="true" />
                    <span>
                      {prop.city} · {prop.district}
                    </span>
                  </p>
                  <h3 className="mt-1 font-heading text-base font-semibold text-[#132A24]">
                    {prop.title[locale]}
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-1.5 text-xs">
                    <Badge variant="secondary" className="bg-[#F3ECE1] text-[#132A24]">
                      {t.propertyTypes[prop.propertyType] || prop.propertyType}
                    </Badge>
                    <Badge variant="secondary" className="bg-[#F1EFE9] font-mono text-[#53605C] tabular-nums">
                      {prop.units} u · {prop.livingAreaSqm} m²
                    </Badge>
                    <Badge variant="secondary" className="bg-[#F1EFE9] font-mono text-[#53605C]">
                      {t.catalog.energy} {prop.energyClass}
                    </Badge>
                  </div>

                  {isEditing ? (
                    <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl bg-[#FAF8F4] p-3">
                      <div>
                        <Label htmlFor={`price-${prop.id}`} className="text-[11px] text-[#53605C]">
                          {t.catalog.editPrice}
                        </Label>
                        <Input
                          id={`price-${prop.id}`}
                          type="text"
                          inputMode="numeric"
                          value={editPrice}
                          onChange={(e) => setEditPrice(e.target.value.replace(/[^\d]/g, ''))}
                          className="mt-1 h-9 border-[#7A766E] bg-white font-mono text-xs tabular-nums"
                        />
                      </div>
                      <div>
                        <Label htmlFor={`rent-${prop.id}`} className="text-[11px] text-[#53605C]">
                          {t.catalog.editRent}
                        </Label>
                        <Input
                          id={`rent-${prop.id}`}
                          type="text"
                          inputMode="numeric"
                          value={editRent}
                          onChange={(e) => setEditRent(e.target.value.replace(/[^\d]/g, ''))}
                          className="mt-1 h-9 border-[#7A766E] bg-white font-mono text-xs tabular-nums"
                        />
                      </div>
                    </div>
                  ) : (
                    <dl className="mt-4 grid grid-cols-2 gap-2 border-t border-border/80 pt-3 text-xs">
                      <div>
                        <dt className="text-[#53605C]">{t.catalog.editPrice}</dt>
                        <dd className="mt-0.5 font-heading text-sm font-semibold text-[#132A24] tabular-nums">
                          {formatEur(prop.priceEur, locale)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#53605C]">{t.catalog.editRent}</dt>
                        <dd className="mt-0.5 font-mono text-sm font-medium text-[#18201E] tabular-nums">
                          {formatEur(prop.annualNetRentEur, locale)}
                        </dd>
                      </div>
                    </dl>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-border/80 bg-[#FAF8F4]/70 px-5 py-3">
                {isEditing ? (
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      disabled={busyId === prop.id}
                      onClick={() => saveEdit(prop.id)}
                      className="h-8 bg-[#132A24] text-xs text-[#FAF8F4]"
                    >
                      <Save className="size-3.5" aria-hidden="true" />
                      {t.drawer.saveChanges}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setEditingId(null)}
                      className="h-8 text-xs"
                    >
                      {t.drawer.cancel}
                    </Button>
                  </div>
                ) : (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => startEdit(prop)}
                    className="h-8 border-border bg-white text-xs text-[#132A24]"
                  >
                    <Building2 className="size-3.5" aria-hidden="true" />
                    {locale === 'nl' ? 'Prijs / Huur aanpassen' : 'Edit Price / Rent'}
                  </Button>
                )}

                <Button
                  size="icon-sm"
                  variant="ghost"
                  disabled={busyId === prop.id}
                  onClick={() => removeProp(prop.id)}
                  aria-label={`${t.catalog.remove} ${prop.id}`}
                  className="text-[#53605C] hover:bg-[#B42318]/10 hover:text-[#B42318]"
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Add Property Slide-Over Sheet */}
      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetContent
          side="right"
          className="w-[95vw] max-w-xl overflow-y-auto bg-[#FAF8F4] p-0 sm:max-w-xl"
        >
          <SheetHeader className="border-b border-border bg-[#132A24] px-6 py-5 text-left text-[#FAF8F4]">
            <SheetTitle className="font-heading text-xl font-semibold text-[#FAF8F4]">
              {t.catalog.drawerTitle}
            </SheetTitle>
            <SheetDescription className="text-xs text-[#D8DDD9]">
              {t.catalog.subheading}
            </SheetDescription>
          </SheetHeader>

          <form onSubmit={handleCreate} className="space-y-4 p-6">
            <div className="space-y-1.5">
              <Label htmlFor="new-title-en" className="text-xs font-medium">
                Title (English) *
              </Label>
              <Input
                id="new-title-en"
                required
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder="e.g. Renovated 6-Unit Brick Building in Bonn-Südstadt"
                className="h-11 border-[#7A766E] bg-white"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="new-title-nl" className="text-xs font-medium">
                Titel (Nederlands) *
              </Label>
              <Input
                id="new-title-nl"
                required
                value={titleNl}
                onChange={(e) => setTitleNl(e.target.value)}
                placeholder="Bijv. Gerenoveerde meergezinswoning (6 eenheden) in Bonn-Südstadt"
                className="h-11 border-[#7A766E] bg-white"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="new-city" className="text-xs font-medium">City (Germany) *</Label>
                <Input
                  id="new-city"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Bonn"
                  className="h-11 border-[#7A766E] bg-white"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="new-district" className="text-xs font-medium">District *</Label>
                <Input
                  id="new-district"
                  required
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  placeholder="Südstadt"
                  className="h-11 border-[#7A766E] bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="new-state" className="text-xs font-medium">Federal State *</Label>
                <Input
                  id="new-state"
                  required
                  value={stateRegion}
                  onChange={(e) => setStateRegion(e.target.value)}
                  className="h-11 border-[#7A766E] bg-white"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="new-type" className="text-xs font-medium">Asset Type</Label>
                <Select
                  value={propertyType}
                  onValueChange={(v) =>
                    v &&
                    setPropertyType(
                      v as 'apartment' | 'single_family' | 'multi_family' | 'mixed_use',
                    )
                  }
                >
                  <SelectTrigger id="new-type" className="h-11 w-full border-[#7A766E] bg-white">
                    <SelectValue>{t.propertyTypes[propertyType]}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {(['apartment', 'single_family', 'multi_family', 'mixed_use'] as const).map(
                      (pt) => (
                        <SelectItem key={pt} value={pt}>
                          {t.propertyTypes[pt]}
                        </SelectItem>
                      ),
                    )}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="new-units" className="text-xs font-medium">Units</Label>
                <Input
                  id="new-units"
                  type="text"
                  inputMode="numeric"
                  required
                  value={units}
                  onChange={(e) => setUnits(e.target.value.replace(/[^\d]/g, ''))}
                  className="h-11 border-[#7A766E] bg-white font-mono tabular-nums"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="new-sqm" className="text-xs font-medium">Area (m²)</Label>
                <Input
                  id="new-sqm"
                  type="text"
                  inputMode="numeric"
                  required
                  value={livingAreaSqm}
                  onChange={(e) => setLivingAreaSqm(e.target.value.replace(/[^\d]/g, ''))}
                  className="h-11 border-[#7A766E] bg-white font-mono tabular-nums"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="new-year" className="text-xs font-medium">Year Built</Label>
                <Input
                  id="new-year"
                  type="text"
                  inputMode="numeric"
                  required
                  value={yearBuilt}
                  onChange={(e) => setYearBuilt(e.target.value.replace(/[^\d]/g, ''))}
                  className="h-11 border-[#7A766E] bg-white font-mono tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="new-price" className="text-xs font-medium">Price (EUR) *</Label>
                <Input
                  id="new-price"
                  type="text"
                  inputMode="numeric"
                  required
                  value={priceEur}
                  onChange={(e) => setPriceEur(e.target.value.replace(/[^\d]/g, ''))}
                  className="h-11 border-[#7A766E] bg-white font-mono tabular-nums"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="new-rent" className="text-xs font-medium">Annual Net Rent (EUR) *</Label>
                <Input
                  id="new-rent"
                  type="text"
                  inputMode="numeric"
                  required
                  value={annualNetRentEur}
                  onChange={(e) => setAnnualNetRentEur(e.target.value.replace(/[^\d]/g, ''))}
                  className="h-11 border-[#7A766E] bg-white font-mono tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="new-energy" className="text-xs font-medium">Energy Class</Label>
                <Select
                  value={energyClass}
                  onValueChange={(v) => v && setEnergyClass(v as 'A' | 'B' | 'C' | 'D' | 'E' | 'F')}
                >
                  <SelectTrigger id="new-energy" className="h-11 w-full border-[#7A766E] bg-white">
                    <SelectValue>{energyClass}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {(['A', 'B', 'C', 'D', 'E', 'F'] as const).map((ec) => (
                      <SelectItem key={ec} value={ec}>
                        Class {ec}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="new-image" className="text-xs font-medium">Architectural Photo</Label>
                <Select value={image} onValueChange={(v) => v && setImage(v)}>
                  <SelectTrigger id="new-image" className="h-11 w-full border-[#7A766E] bg-white">
                    <SelectValue>
                      {IMAGE_CHOICES.find((i) => i.value === image)?.label}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {IMAGE_CHOICES.map((img) => (
                      <SelectItem key={img.value} value={img.value}>
                        {img.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="rounded-xl border border-[#1E6B4B]/25 bg-white p-3.5 text-xs">
              <span className="text-[#53605C]">Auto-calculated Gross Rental Yield: </span>
              <strong className="font-mono text-sm font-semibold text-[#1E6B4B] tabular-nums">
                {previewYield}%
              </strong>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setDrawerOpen(false)}
                className="h-11"
              >
                {t.drawer.cancel}
              </Button>
              <Button
                type="submit"
                disabled={creating}
                className="h-11 bg-[#132A24] px-6 text-sm font-medium text-[#FAF8F4] hover:bg-[#1D3E35]"
              >
                {creating ? t.drawer.saving : t.catalog.saveProperty}
              </Button>
            </div>
          </form>
        </SheetContent>
      </Sheet>
    </div>
  );
}
