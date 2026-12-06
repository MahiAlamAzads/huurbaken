'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Ultra-lightweight (<1 KB) motion & scroll enhancer:
 * 1. Renders the native CSS scroll-driven progress hairline (0 JS when supported; rAF fallback otherwise).
 * 2. Toggles `data-scrolled` on the Material 3 Top App Bar via a passive scroll listener.
 * 3. Provides a minimal IntersectionObserver fallback for `.m3-reveal` ONLY on browsers
 *    that do not yet support native CSS `animation-timeline: view()`.
 */
export function ScrollMotionEnhancer() {
  const pathname = usePathname();
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = document.querySelector<HTMLElement>('[data-m3-header]');
    const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    const supportsScrollTimeline =
      typeof CSS !== 'undefined' && CSS.supports('animation-timeline', 'scroll()');
    const supportsViewTimeline =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)');

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const y = window.scrollY;
        if (header) {
          header.dataset.scrolled = y > 12 ? 'true' : 'false';
        }
        if (!supportsScrollTimeline && prefersMotion && progressRef.current) {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          const pct = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
          progressRef.current.style.transform = `scaleX(${pct})`;
        }
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // IntersectionObserver fallback ONLY when native view() is unavailable
    let observer: IntersectionObserver | null = null;
    if (!supportsViewTimeline && prefersMotion && 'IntersectionObserver' in window) {
      const targets = Array.from(document.querySelectorAll<HTMLElement>('.m3-reveal'));
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              (entry.target as HTMLElement).dataset.ioVisible = 'true';
              observer?.unobserve(entry.target);
            }
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
      );

      for (const el of targets) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
          el.dataset.ioVisible = 'true';
        } else {
          el.dataset.ioReady = 'true';
          observer.observe(el);
        }
      }
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [pathname]);

  return (
    <div
      ref={progressRef}
      aria-hidden="true"
      className="m3-scroll-progress"
    />
  );
}
