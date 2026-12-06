import React from 'react';
import { cn } from '@/lib/utils';

interface HuurbakenLogoProps {
  variant?: 'light' | 'dark';
  markOnly?: boolean;
  className?: string;
  decorative?: boolean;
}

export function HuurbakenLogo({
  variant = 'light',
  markOnly = false,
  className,
  decorative = false,
}: HuurbakenLogoProps) {
  const structureColor = variant === 'light' ? '#132A24' : '#FAF8F4';
  const beaconColor = variant === 'light' ? '#B8864B' : '#C99A5E';

  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <svg
        viewBox="0 0 40 40"
        width="34"
        height="34"
        fill="none"
        aria-hidden={decorative || !markOnly ? true : undefined}
        role={!decorative && markOnly ? 'img' : undefined}
        className="shrink-0"
      >
        {!decorative && markOnly && <title>Huurbaken</title>}
        <path
          d="M6 34V17.5L20 6L34 17.5V34H27V20.5L20 14.8L13 20.5V34H6Z"
          fill={structureColor}
        />
        <path
          d="M20 18L23.2 21.5L20 25L16.8 21.5L20 18Z"
          fill={beaconColor}
        />
        <rect x="17.5" y="27" width="5" height="7" rx="0.75" fill={beaconColor} />
      </svg>
      {!markOnly && (
        <span
          className={cn(
            'font-heading text-[1.35rem] font-semibold tracking-[-0.025em] leading-none inline-flex items-baseline',
            variant === 'light' ? 'text-[#132A24]' : 'text-[#FAF8F4]',
          )}
        >
          Huurbaken
          <span
            aria-hidden="true"
            className="ml-0.5 inline-block size-1.5 rounded-full"
            style={{ backgroundColor: beaconColor }}
          />
        </span>
      )}
    </span>
  );
}
