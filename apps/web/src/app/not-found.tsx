import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { HuurbakenLogo } from '@/components/brand/HuurbakenLogo';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF8F4] px-4 py-16 text-center">
      <HuurbakenLogo variant="light" />
      <p className="mt-8 font-mono text-sm font-semibold text-[#B8864B]">404</p>
      <h1 className="mt-2 font-heading text-3xl font-semibold text-[#132A24] sm:text-4xl">
        Page not found / Pagina niet gevonden
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#53605C]">
        The requested page could not be located. Return to Huurbaken to explore our direct property acquisition service in Germany.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button
          size="lg"
          className="h-11 bg-[#132A24] px-5 text-sm text-[#FAF8F4] hover:bg-[#1D3E35]"
          render={<Link href="/nl" />}
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Naar Nederlands (NL)
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="h-11 border-border bg-white px-5 text-sm text-[#132A24]"
          render={<Link href="/en" />}
        >
          Go to English (EN)
        </Button>
      </div>
    </div>
  );
}
