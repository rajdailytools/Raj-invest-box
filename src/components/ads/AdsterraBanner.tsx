import React, { useEffect, useMemo, useState } from 'react';

export type AdsterraUnitId = '300x250_1' | '320x50_1';

interface AdsterraUnitConfig {
  id: AdsterraUnitId;
  key: string;
  width: number;
  height: number;
  scriptUrl: string;
}

export const ADSTERRA_UNITS: Record<AdsterraUnitId, AdsterraUnitConfig> = {
  '300x250_1': {
    id: '300x250_1',
    key: '50e311fd1cbc86de492edaaa704a6f59',
    width: 300,
    height: 250,
    scriptUrl: 'https://bauval.org/22/50e311fd1cbc86de492edaaa704a6f59',
  },
  '320x50_1': {
    id: '320x50_1',
    key: 'dc768eaf3212b59029aa8bf009cda4e3',
    width: 320,
    height: 50,
    scriptUrl: 'https://bauval.org/22/dc768eaf3212b59029aa8bf009cda4e3',
  },
};

function buildIsolatedAdDocument(unit: AdsterraUnitConfig): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <base target="_blank" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: ${unit.width}px;
        height: ${unit.height}px;
        overflow: hidden;
        background: transparent;
      }
      body {
        display: flex;
        align-items: center;
        justify-content: center;
      }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '${unit.key}',
        'format' : 'iframe',
        'height' : ${unit.height},
        'width' : ${unit.width},
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="${unit.scriptUrl}"></script>
  </body>
</html>`;
}

function useViewportMatch(visibility: 'all' | 'desktop' | 'mobile'): boolean {
  const query =
    visibility === 'desktop'
      ? '(min-width: 1024px)'
      : visibility === 'mobile'
      ? '(max-width: 1023px)'
      : null;

  const [matches, setMatches] = useState<boolean>(() => {
    if (!query) return true;
    if (typeof window === 'undefined' || !window.matchMedia) return visibility === 'desktop';
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (!query || typeof window === 'undefined' || !window.matchMedia) {
      setMatches(true);
      return;
    }
    const mql = window.matchMedia(query);
    setMatches(mql.matches);
    const handler = (event: MediaQueryListEvent) => setMatches(event.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, [query]);

  return matches;
}

export interface AdsterraBannerProps {
  unitId: AdsterraUnitId;
  visibility?: 'all' | 'desktop' | 'mobile';
  className?: string;
}

/**
 * Isolated Adsterra banner container.
 * Uses a dedicated srcDoc iframe per ad unit so each unit initializes its own
 * global `atOptions` immediately before its external script without conflicting
 * with other banners or loading duplicate scripts during React re-renders.
 */
export function AdsterraBanner({
  unitId,
  visibility = 'all',
  className = '',
}: AdsterraBannerProps) {
  const unit = ADSTERRA_UNITS[unitId];
  const shouldRender = useViewportMatch(visibility);

  const srcDoc = useMemo(() => buildIsolatedAdDocument(unit), [unit]);

  if (!shouldRender) {
    return null;
  }

  const sizeClasses =
    unit.id === '300x250_1'
      ? 'w-[300px] h-[250px] min-h-[250px]'
      : 'w-[320px] h-[50px] min-h-[50px]';

  return (
    <aside
      aria-label="Advertisement"
      data-ad-unit={unit.id}
      className={`w-full flex flex-col items-center justify-center overflow-hidden ${className}`}
    >
      <div className="inline-flex flex-col items-center max-w-full rounded-2xl bg-white/80 dark:bg-[#142820]/80 border border-[#E0EBE4] dark:border-[#213D32] px-3 py-2.5 sm:px-4 sm:py-3">
        <span className="text-[11px] font-medium tracking-wide text-[#5A6E66] dark:text-[#97AFA5] mb-2 select-none">
          Advertisement
        </span>
        <div
          className={`relative flex items-center justify-center max-w-full overflow-hidden rounded-lg bg-[#F5FAF7] dark:bg-[#0B1915] ${sizeClasses}`}
        >
          <iframe
            title={`Advertisement ${unit.width}x${unit.height}`}
            srcDoc={srcDoc}
            width={unit.width}
            height={unit.height}
            loading="lazy"
            scrolling="no"
            className={`block border-0 max-w-full ${sizeClasses}`}
          />
        </div>
      </div>
    </aside>
  );
}

export function AdsterraBanner300x250({
  visibility = 'desktop',
  className = '',
}: Omit<AdsterraBannerProps, 'unitId'>) {
  return <AdsterraBanner unitId="300x250_1" visibility={visibility} className={className} />;
}

export function AdsterraBanner320x50({
  visibility = 'mobile',
  className = '',
}: Omit<AdsterraBannerProps, 'unitId'>) {
  return <AdsterraBanner unitId="320x50_1" visibility={visibility} className={className} />;
}
