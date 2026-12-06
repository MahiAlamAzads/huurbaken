'use client';

import React, { useState } from 'react';
import { AlertCircle, Eye, EyeOff, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import { adminLogin } from '@/lib/api';
import { HuurbakenLogo } from '@/components/brand/HuurbakenLogo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { getAdminCopy } from './admin-i18n';

interface AdminLoginCardProps {
  locale: Locale;
  onAuthenticated: (session: {
    token: string;
    user: { email: string; name: string; role: string };
  }) => void;
}

export function AdminLoginCard({ locale, onAuthenticated }: AdminLoginCardProps) {
  const t = getAdminCopy(locale);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError(null);
    setLoading(true);
    try {
      const res = await adminLogin(email.trim(), password);
      onAuthenticated({ token: res.token, user: res.user });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = () => {
    setEmail('admin@huurbaken.example');
    setPassword('Huurbaken2026!');
    setError(null);
  };

  return (
    <div className="mx-auto max-w-md py-12 sm:py-20">
      <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-md">
        <div className="bg-[#132A24] px-6 py-7 text-[#FAF8F4] sm:px-8">
          <HuurbakenLogo variant="dark" />
          <h1 className="mt-5 font-heading text-2xl font-semibold text-[#FAF8F4]">
            {t.loginTitle}
          </h1>
          <p className="mt-1.5 text-sm text-[#D8DDD9]">{t.loginSubtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-8">
          <div className="space-y-1.5">
            <Label htmlFor="admin-email" className="text-sm font-medium text-[#18201E]">
              {t.emailLabel}
            </Label>
            <Input
              id="admin-email"
              type="email"
              required
              autoComplete="username"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@huurbaken.example"
              className="h-12 border-[#7A766E] bg-white text-base"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="admin-password" className="text-sm font-medium text-[#18201E]">
              {t.passwordLabel}
            </Label>
            <div className="relative">
              <Input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="h-12 border-[#7A766E] bg-white pr-12 text-base"
              />
              <button
                type="button"
                aria-pressed={showPassword}
                aria-label={showPassword ? t.hidePassword : t.showPassword}
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute top-1/2 right-2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-md text-[#53605C] hover:bg-[#F1EFE9] hover:text-[#132A24]"
              >
                {showPassword ? (
                  <EyeOff className="size-4" aria-hidden="true" />
                ) : (
                  <Eye className="size-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-[#B42318]/25 bg-[#B42318]/8 p-3.5 text-sm text-[#B42318]"
            >
              <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <Button
            type="submit"
            size="lg"
            disabled={loading}
            className="h-12 w-full rounded-lg bg-[#132A24] text-base font-medium text-[#FAF8F4] hover:bg-[#1D3E35]"
          >
            <Lock className="size-4" aria-hidden="true" />
            {loading ? t.signingIn : t.signIn}
          </Button>

          {/* Demo access helper */}
          <div className="rounded-xl border border-[#B8864B]/30 bg-[#FAF8F4] p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#132A24]">
                <KeyRound className="size-3.5 text-[#B8864B]" aria-hidden="true" />
                {t.demoHintTitle}
              </span>
              <button
                type="button"
                onClick={fillDemo}
                className="text-xs font-semibold text-[#132A24] underline decoration-[#B8864B] underline-offset-4 hover:text-[#1D3E35]"
              >
                {t.fillDemo}
              </button>
            </div>
            <p className="mt-2 font-mono text-xs text-[#53605C]">
              admin@huurbaken.example / Huurbaken2026!
            </p>
            <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[#1E6B4B]">
              <ShieldCheck className="size-3.5 shrink-0" aria-hidden="true" />
              <span>Protected by NestJS HMAC-SHA256 Bearer Guard</span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
