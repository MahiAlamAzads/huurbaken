'use client';

import React, { useId, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Lock,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import type { Dictionary } from '@/i18n/types';
import type { Locale } from '@/i18n/config';
import {
  submitPropertyInquiry,
  type ContactTimeValue,
  type CreateInquiryResponse,
  type PropertyTypeValue,
  type RentRangeValue,
  type TimeframeValue,
  type UnitRangeValue,
} from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface PropertyInquiryFormProps {
  locale: Locale;
  dict: Dictionary['form'];
  initialPropertyType?: PropertyTypeValue;
  compact?: boolean;
}

interface FormErrors {
  city?: string;
  ownerName?: string;
  email?: string;
  phone?: string;
  consentPrivacy?: string;
  submit?: string;
}

export function PropertyInquiryForm({
  locale,
  dict,
  initialPropertyType = 'multi_family',
  compact = false,
}: PropertyInquiryFormProps) {
  const formHeadingId = useId();
  const step1HeadingRef = useRef<HTMLHeadingElement>(null);
  const step2HeadingRef = useRef<HTMLHeadingElement>(null);
  const cityInputRef = useRef<HTMLInputElement>(null);
  const ownerNameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState<1 | 2>(1);
  const [propertyType, setPropertyType] = useState<PropertyTypeValue>(initialPropertyType);
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [unitsCount, setUnitsCount] = useState<UnitRangeValue>('2-5');
  const [estimatedAnnualRent, setEstimatedAnnualRent] = useState<RentRangeValue>('unknown');
  const [timeframe, setTimeframe] = useState<TimeframeValue>('3_months');

  const [ownerName, setOwnerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredContactTime, setPreferredContactTime] = useState<ContactTimeValue>('anytime');
  const [notes, setNotes] = useState('');
  const [consentPrivacy, setConsentPrivacy] = useState(false);
  // Accessible anti-spam honeypot
  const [website, setWebsite] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<CreateInquiryResponse | null>(null);

  const validateCity = (value: string) =>
    value.trim().length < 2 ? dict.errors.cityRequired : undefined;
  const validateOwnerName = (value: string) =>
    value.trim().length < 2 ? dict.errors.ownerNameRequired : undefined;
  const validateEmail = (value: string) =>
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? dict.errors.emailInvalid : undefined;
  const validatePhone = (value: string) =>
    value.replace(/[^\d]/g, '').length < 6 ? dict.errors.phoneInvalid : undefined;

  const handleNextStep = () => {
    const cityErr = validateCity(city);
    if (cityErr) {
      setErrors((prev) => ({ ...prev, city: cityErr }));
      cityInputRef.current?.focus();
      return;
    }
    setErrors((prev) => ({ ...prev, city: undefined, submit: undefined }));
    setStep(2);
    requestAnimationFrame(() => {
      step2HeadingRef.current?.focus();
    });
  };

  const handleBackStep = () => {
    setStep(1);
    requestAnimationFrame(() => {
      step1HeadingRef.current?.focus();
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (step === 1) {
      handleNextStep();
      return;
    }

    const nextErrors: FormErrors = {
      city: validateCity(city),
      ownerName: validateOwnerName(ownerName),
      email: validateEmail(email),
      phone: validatePhone(phone),
      consentPrivacy: consentPrivacy ? undefined : dict.errors.consentRequired,
    };

    const hasError = Object.values(nextErrors).some(Boolean);
    if (hasError) {
      setErrors(nextErrors);
      if (nextErrors.city) {
        setStep(1);
        requestAnimationFrame(() => cityInputRef.current?.focus());
      } else if (nextErrors.ownerName) {
        ownerNameInputRef.current?.focus();
      } else if (nextErrors.email) {
        emailInputRef.current?.focus();
      } else if (nextErrors.phone) {
        phoneInputRef.current?.focus();
      }
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await submitPropertyInquiry({
        locale,
        propertyType,
        city: city.trim(),
        postalCode: postalCode.trim() || undefined,
        unitsCount,
        estimatedAnnualRent,
        timeframe,
        ownerName: ownerName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        preferredContactTime,
        notes: notes.trim() || undefined,
        consentPrivacy: true,
        website: website || undefined,
      });
      setConfirmation(response);
    } catch (err) {
      setErrors({
        submit: err instanceof Error && err.message ? err.message : dict.errors.serverFallback,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setConfirmation(null);
    setStep(1);
    setCity('');
    setPostalCode('');
    setOwnerName('');
    setEmail('');
    setPhone('');
    setNotes('');
    setConsentPrivacy(false);
    setErrors({});
  };

  const selectedRentLabel =
    dict.rentOptions.find((o) => o.value === estimatedAnnualRent)?.label ?? '';
  const selectedTimeframeLabel =
    dict.timeframeOptions.find((o) => o.value === timeframe)?.label ?? '';
  const selectedContactTimeLabel =
    dict.contactTimeOptions.find((o) => o.value === preferredContactTime)?.label ?? '';

  if (confirmation) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-[#1E6B4B]/25 bg-white p-6 shadow-sm sm:p-8 lg:p-10"
      >
        <div className="flex items-center gap-2.5">
          <span className="inline-flex size-10 items-center justify-center rounded-full bg-[#1E6B4B]/12 text-[#1E6B4B]">
            <CheckCircle2 className="size-5" aria-hidden="true" />
          </span>
          <Badge className="bg-[#1E6B4B]/12 text-[#1E6B4B] hover:bg-[#1E6B4B]/12 border-0 font-medium">
            {dict.success.badge}
          </Badge>
        </div>

        <h3 className="mt-4 font-heading text-2xl font-semibold text-[#132A24]">
          {dict.success.heading}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#53605C]">
          {confirmation.message}
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-border bg-[#FAF8F4] p-5 sm:grid-cols-3">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-[#53605C]">
              {dict.success.referenceLabel}
            </dt>
            <dd className="mt-1 font-mono text-lg font-semibold text-[#132A24] tabular-nums">
              {confirmation.referenceCode}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-[#53605C]">
              {dict.success.deskLabel}
            </dt>
            <dd className="mt-1 text-sm font-semibold text-[#132A24]">
              {confirmation.advisorDesk}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-[#53605C]">
              {dict.success.responseLabel}
            </dt>
            <dd className="mt-1 text-sm font-semibold text-[#1E6B4B]">
              {dict.success.responseValue}
            </dd>
          </div>
        </dl>

        <div className="mt-6 space-y-2.5">
          <h4 className="font-heading text-sm font-semibold text-[#132A24]">
            {dict.success.whatNextTitle}
          </h4>
          <ol className="space-y-2 text-sm text-[#53605C]">
            {dict.success.whatNextSteps.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-[#F3ECE1] font-mono text-xs font-semibold text-[#132A24]">
                  {idx + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-8">
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={resetForm}
            className="h-11 border-border px-5 text-sm font-medium text-[#132A24]"
          >
            {dict.success.newInquiryButton}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[28px] border border-[#132A24]/8 bg-white shadow-xs">
      {/* Material 3 Tonal Form Header */}
      <div className="bg-[#F4F2EC] px-6 py-6 sm:px-8 sm:py-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Badge className="rounded-full bg-white text-[#132A24] hover:bg-white border-0 px-3.5 py-1 text-xs font-medium">
            <Lock className="mr-1.5 size-3.5 text-[#B8864B]" aria-hidden="true" />
            {dict.badge}
          </Badge>

          {/* Progress indicator */}
          <nav aria-label={dict.stepIndicator}>
            <ol className="flex items-center gap-2 text-xs font-medium">
              <li
                aria-current={step === 1 ? 'step' : undefined}
                className={cn(
                  'rounded-full px-3.5 py-1.5 transition-colors',
                  step === 1
                    ? 'bg-[#132A24] text-[#FAF9F6]'
                    : 'bg-[#E4EEE9] text-[#132A24]',
                )}
              >
                {dict.step1Title}
              </li>
              <li
                aria-current={step === 2 ? 'step' : undefined}
                className={cn(
                  'rounded-full px-3.5 py-1.5 transition-colors',
                  step === 2
                    ? 'bg-[#132A24] text-[#FAF9F6]'
                    : 'bg-white text-[#4F5D59]',
                )}
              >
                {dict.step2Title}
              </li>
            </ol>
          </nav>
        </div>

        <h2
          id={formHeadingId}
          className={cn(
            'mt-4 font-heading font-medium text-[#132A24]',
            compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl',
          )}
        >
          {dict.heading}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#4F5D59]">
          {dict.subheading}
        </p>
      </div>

      <form
        aria-labelledby={formHeadingId}
        method="POST"
        noValidate
        onSubmit={handleSubmit}
        className="p-6 sm:p-8"
      >
        {/* Accessible anti-spam honeypot */}
        <div className="visually-hidden" aria-hidden="true">
          <label htmlFor="hb-website-field">Website</label>
          <input
            id="hb-website-field"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        {/* STEP 1: Property Details */}
        <div hidden={step !== 1} className="space-y-6">
          <h3
            ref={step1HeadingRef}
            tabIndex={-1}
            className="sr-only"
          >
            {dict.step1Title}
          </h3>

          <fieldset className="space-y-3">
            <legend className="text-sm font-medium text-[#18201E]">
              {dict.propertyTypeLabel} <span aria-hidden="true" className="text-[#B42318]">*</span>
            </legend>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {dict.propertyTypes.map((item) => {
                const checked = propertyType === item.value;
                return (
                  <label
                    key={item.value}
                    htmlFor={`prop-type-${item.value}`}
                    className={cn(
                      'flex min-h-14 cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-all',
                      checked
                        ? 'border-[#132A24] bg-[#F3ECE1]/60 ring-1 ring-[#132A24]'
                        : 'border-[#D5CFC5] bg-white hover:border-[#8A867E]',
                    )}
                  >
                    <input
                      type="radio"
                      id={`prop-type-${item.value}`}
                      name="propertyType"
                      value={item.value}
                      checked={checked}
                      onChange={() => setPropertyType(item.value)}
                      className="mt-1 size-4 shrink-0 cursor-pointer accent-[#132A24]"
                    />
                    <span className="flex flex-col">
                      <span className="text-sm font-medium leading-snug text-[#132A24]">
                        {item.label}
                      </span>
                      <span className="mt-0.5 text-xs text-[#53605C]" lang="de">
                        {item.hint}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="sm:col-span-2 space-y-1.5">
              <Label htmlFor="hb-city" className="text-sm font-medium text-[#18201E]">
                {dict.cityLabel} <span aria-hidden="true" className="text-[#B42318]">*</span>
              </Label>
              <Input
                ref={cityInputRef}
                id="hb-city"
                name="city"
                type="text"
                required
                autoComplete="address-level2"
                enterKeyHint="next"
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  if (errors.city) setErrors((prev) => ({ ...prev, city: undefined }));
                }}
                onBlur={() => {
                  if (city.length > 0) {
                    setErrors((prev) => ({ ...prev, city: validateCity(city) }));
                  }
                }}
                aria-invalid={Boolean(errors.city)}
                aria-describedby={errors.city ? 'hb-city-error' : 'hb-city-hint'}
                placeholder={dict.cityPlaceholder}
                className="h-12 border-[#7A766E] bg-white text-base text-[#18201E] placeholder:text-[#76736C]"
              />
              {errors.city ? (
                <p id="hb-city-error" role="alert" className="flex items-center gap-1.5 text-xs font-medium text-[#B42318]">
                  <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                  {errors.city}
                </p>
              ) : (
                <p id="hb-city-hint" className="text-xs text-[#53605C]">
                  {dict.cityHint}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="hb-postal" className="text-sm font-medium text-[#18201E]">
                {dict.postalCodeLabel}
              </Label>
              <Input
                id="hb-postal"
                name="postalCode"
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                enterKeyHint="next"
                maxLength={12}
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                aria-describedby="hb-postal-hint"
                placeholder={dict.postalCodePlaceholder}
                className="h-12 border-[#7A766E] bg-white text-base text-[#18201E] placeholder:text-[#76736C] tabular-nums"
              />
              <p id="hb-postal-hint" className="text-xs text-[#53605C]">
                {dict.postalCodeHint}
              </p>
            </div>
          </div>

          <fieldset className="space-y-2.5">
            <legend className="text-sm font-medium text-[#18201E]">
              {dict.unitsLabel} <span aria-hidden="true" className="text-[#B42318]">*</span>
            </legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {dict.unitsOptions.map((option) => {
                const checked = unitsCount === option.value;
                return (
                  <label
                    key={option.value}
                    htmlFor={`hb-units-${option.value}`}
                    className={cn(
                      'flex min-h-12 cursor-pointer items-center justify-center rounded-lg border px-3 py-2 text-center text-sm font-medium transition-colors tabular-nums',
                      checked
                        ? 'border-[#132A24] bg-[#132A24] text-[#FAF8F4]'
                        : 'border-[#D5CFC5] bg-white text-[#18201E] hover:border-[#7A766E]',
                    )}
                  >
                    <input
                      type="radio"
                      id={`hb-units-${option.value}`}
                      name="unitsCount"
                      value={option.value}
                      checked={checked}
                      onChange={() => setUnitsCount(option.value)}
                      className="sr-only"
                    />
                    {option.label}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="hb-rent" className="text-sm font-medium text-[#18201E]">
                {dict.rentLabel}
              </Label>
              <Select
                value={estimatedAnnualRent}
                onValueChange={(val) => {
                  if (val) setEstimatedAnnualRent(val as RentRangeValue);
                }}
              >
                <SelectTrigger
                  id="hb-rent"
                  className="h-12 w-full border-[#7A766E] bg-white text-base text-[#18201E]"
                >
                  <SelectValue>{selectedRentLabel}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {dict.rentOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="hb-timeframe" className="text-sm font-medium text-[#18201E]">
                {dict.timeframeLabel}
              </Label>
              <Select
                value={timeframe}
                onValueChange={(val) => {
                  if (val) setTimeframe(val as TimeframeValue);
                }}
              >
                <SelectTrigger
                  id="hb-timeframe"
                  className="h-12 w-full border-[#7A766E] bg-white text-base text-[#18201E]"
                >
                  <SelectValue>{selectedTimeframeLabel}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {dict.timeframeOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2 text-xs text-[#53605C]">
              <Clock className="size-4 text-[#B8864B]" aria-hidden="true" />
              <span>{dict.reassurance[0]}</span>
            </p>
            <Button
              type="button"
              size="lg"
              onClick={handleNextStep}
              className="m3-pill-btn h-12 bg-[#132A24] px-7 text-sm font-medium text-[#FAF9F6] hover:bg-[#1D3E35]"
            >
              {dict.nextButton}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* STEP 2: Owner Contact Details */}
        <div hidden={step !== 2} className="space-y-5">
          <h3
            ref={step2HeadingRef}
            tabIndex={-1}
            className="flex items-center justify-between rounded-xl border border-border bg-[#FAF8F4] px-4 py-3 text-sm text-[#132A24]"
          >
            <span className="flex items-center gap-2 font-medium">
              <Building2 className="size-4 text-[#B8864B]" aria-hidden="true" />
              <span>
                {dict.propertyTypes.find((p) => p.value === propertyType)?.label} ·{' '}
                {city || 'Germany'} ({unitsCount})
              </span>
            </span>
            <button
              type="button"
              onClick={handleBackStep}
              className="text-xs font-semibold text-[#132A24] underline underline-offset-4 hover:text-[#B8864B]"
            >
              {dict.backButton}
            </button>
          </h3>

          <div className="space-y-1.5">
            <Label htmlFor="hb-owner-name" className="text-sm font-medium text-[#18201E]">
              {dict.ownerNameLabel} <span aria-hidden="true" className="text-[#B42318]">*</span>
            </Label>
            <Input
              ref={ownerNameInputRef}
              id="hb-owner-name"
              name="ownerName"
              type="text"
              required
              autoComplete="name"
              enterKeyHint="next"
              value={ownerName}
              onChange={(e) => {
                setOwnerName(e.target.value);
                if (errors.ownerName) setErrors((prev) => ({ ...prev, ownerName: undefined }));
              }}
              onBlur={() => {
                if (ownerName.length > 0) {
                  setErrors((prev) => ({ ...prev, ownerName: validateOwnerName(ownerName) }));
                }
              }}
              aria-invalid={Boolean(errors.ownerName)}
              aria-describedby={errors.ownerName ? 'hb-owner-name-error' : undefined}
              placeholder={dict.ownerNamePlaceholder}
              className="h-12 border-[#7A766E] bg-white text-base text-[#18201E] placeholder:text-[#76736C]"
            />
            {errors.ownerName && (
              <p id="hb-owner-name-error" role="alert" className="flex items-center gap-1.5 text-xs font-medium text-[#B42318]">
                <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                {errors.ownerName}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="hb-email" className="text-sm font-medium text-[#18201E]">
                {dict.emailLabel} <span aria-hidden="true" className="text-[#B42318]">*</span>
              </Label>
              <Input
                ref={emailInputRef}
                id="hb-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                onBlur={() => {
                  if (email.length > 0) {
                    setErrors((prev) => ({ ...prev, email: validateEmail(email) }));
                  }
                }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'hb-email-error' : undefined}
                placeholder={dict.emailPlaceholder}
                className="h-12 border-[#7A766E] bg-white text-base text-[#18201E] placeholder:text-[#76736C]"
              />
              {errors.email && (
                <p id="hb-email-error" role="alert" className="flex items-center gap-1.5 text-xs font-medium text-[#B42318]">
                  <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                  {errors.email}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="hb-phone" className="text-sm font-medium text-[#18201E]">
                {dict.phoneLabel} <span aria-hidden="true" className="text-[#B42318]">*</span>
              </Label>
              <Input
                ref={phoneInputRef}
                id="hb-phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                inputMode="tel"
                enterKeyHint="next"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                onBlur={() => {
                  if (phone.length > 0) {
                    setErrors((prev) => ({ ...prev, phone: validatePhone(phone) }));
                  }
                }}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'hb-phone-error' : undefined}
                placeholder={dict.phonePlaceholder}
                className="h-12 border-[#7A766E] bg-white text-base text-[#18201E] placeholder:text-[#76736C] tabular-nums"
              />
              {errors.phone && (
                <p id="hb-phone-error" role="alert" className="flex items-center gap-1.5 text-xs font-medium text-[#B42318]">
                  <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="hb-contact-time" className="text-sm font-medium text-[#18201E]">
              {dict.contactTimeLabel}
            </Label>
            <Select
              value={preferredContactTime}
              onValueChange={(val) => {
                if (val) setPreferredContactTime(val as ContactTimeValue);
              }}
            >
              <SelectTrigger
                id="hb-contact-time"
                className="h-12 w-full border-[#7A766E] bg-white text-base text-[#18201E]"
              >
                <SelectValue>{selectedContactTimeLabel}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                {dict.contactTimeOptions.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="hb-notes" className="text-sm font-medium text-[#18201E]">
              {dict.notesLabel}
            </Label>
            <Textarea
              id="hb-notes"
              name="notes"
              rows={3}
              maxLength={1500}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={dict.notesPlaceholder}
              className="border-[#7A766E] bg-white text-base text-[#18201E] placeholder:text-[#76736C]"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-start gap-3 rounded-xl border border-border bg-[#FAF8F4] p-4">
              <Checkbox
                id="hb-consent"
                checked={consentPrivacy}
                onCheckedChange={(checked) => {
                  const isChecked = checked === true;
                  setConsentPrivacy(isChecked);
                  if (isChecked && errors.consentPrivacy) {
                    setErrors((prev) => ({ ...prev, consentPrivacy: undefined }));
                  }
                }}
                aria-invalid={Boolean(errors.consentPrivacy)}
                aria-describedby={errors.consentPrivacy ? 'hb-consent-error' : undefined}
                className="mt-0.5 size-5 border-[#7A766E]"
              />
              <Label
                htmlFor="hb-consent"
                className="cursor-pointer text-xs leading-relaxed font-normal text-[#18201E]"
              >
                {dict.consentLabel}
              </Label>
            </div>
            {errors.consentPrivacy && (
              <p id="hb-consent-error" role="alert" className="flex items-center gap-1.5 text-xs font-medium text-[#B42318]">
                <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                {errors.consentPrivacy}
              </p>
            )}
          </div>

          {errors.submit && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-[#B42318]/30 bg-[#B42318]/8 p-4 text-sm text-[#B42318]"
            >
              <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>{errors.submit}</span>
            </div>
          )}

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <Button
              type="button"
              variant="secondary"
              size="lg"
              onClick={handleBackStep}
              disabled={isSubmitting}
              className="m3-pill-btn h-12 bg-[#F4F2EC] px-6 text-sm font-medium text-[#132A24] hover:bg-[#ECEAE2]"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              {dict.backButton}
            </Button>

            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="m3-pill-btn h-12 bg-[#132A24] px-7 text-sm font-medium text-[#FAF9F6] hover:bg-[#1D3E35]"
            >
              {isSubmitting ? dict.submittingButton : dict.submitButton}
              {!isSubmitting && <ArrowRight className="size-4" aria-hidden="true" />}
            </Button>
          </div>
        </div>

        {/* Footer reassurance bar */}
        <div className="mt-6 grid grid-cols-1 gap-2 border-t border-border/80 pt-5 sm:grid-cols-3">
          {dict.reassurance.map((line, i) => (
            <div key={i} className="flex items-center gap-2 text-xs text-[#53605C]">
              <ShieldCheck className="size-4 shrink-0 text-[#1E6B4B]" aria-hidden="true" />
              <span>{line}</span>
            </div>
          ))}
        </div>
      </form>
    </div>
  );
}
