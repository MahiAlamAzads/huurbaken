'use client';

import React from 'react';
import { RefreshCw } from 'lucide-react';
import { HuurbakenLogo } from '@/components/brand/HuurbakenLogo';
import { Button } from '@/components/ui/button';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#FAF8F4] px-4 py-16 text-center">
      <HuurbakenLogo variant="light" />
      <h1 className="mt-6 font-heading text-2xl font-semibold text-[#132A24] sm:text-3xl">
        Something went wrong
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#53605C]">
        An unexpected error occurred while rendering this page. Please try again.
      </p>
      <Button
        type="button"
        size="lg"
        onClick={reset}
        className="mt-6 h-11 bg-[#132A24] px-5 text-sm text-[#FAF8F4] hover:bg-[#1D3E35]"
      >
        <RefreshCw className="size-4" aria-hidden="true" />
        Try again
      </Button>
    </div>
  );
}
