import { useEffect, useSyncExternalStore } from 'react';

import { isBrowser } from '../browser';

export type GlassifyOptions = {
  /** Displacement strength (library range 25–75 in super mode; default mode uses larger values). */
  scale?: number;
  blur?: number;
  brightness?: number;
};

let loading: Promise<void> | null = null;

/**
 * Loads GlassiFy (https://glassify.saviru.me) once and mounts its config element. GlassiFy
 * injects a global `.glassify` class whose backdrop-filter refracts content through an SVG
 * displacement map. Only Chromium renders SVG filters inside backdrop-filter, so callers should
 * gate the class with `supportsLiquidGlass()` and keep a plain blur fallback.
 */
export function loadGlassify({ scale = 140, blur = 3, brightness = 1.15 }: GlassifyOptions = {}) {
  if (!isBrowser) return Promise.resolve();
  loading ??= import('./glassify.vendor.js').then(() => {
    if (document.querySelector('glassi-fy')) return;
    const element = document.createElement('glassi-fy');
    element.setAttribute('scale', String(scale));
    element.setAttribute('blur', String(blur));
    element.setAttribute('brightness', String(brightness));
    element.setAttribute('aria-hidden', 'true');
    element.style.display = 'none';
    document.body.append(element);
  });
  return loading;
}

type UADataNavigator = Navigator & { userAgentData?: { brands?: { brand: string }[] } };

/** True for Chromium browsers, the only engines that apply SVG filters in backdrop-filter. */
export function supportsLiquidGlass(): boolean {
  if (!isBrowser) return false;
  const brands = (navigator as UADataNavigator).userAgentData?.brands ?? [];
  return brands.some(({ brand }) => brand === 'Chromium' || brand === 'Google Chrome');
}

function subscribeNever() {
  return () => undefined;
}

/**
 * React hook: true once mounted in a browser that renders real liquid glass. Starts the
 * GlassiFy load as a side effect. Server snapshot is false, so prerendered HTML uses the
 * blur fallback and hydration matches.
 */
export function useLiquidGlass(): boolean {
  const enabled = useSyncExternalStore(subscribeNever, supportsLiquidGlass, () => false);
  useEffect(() => {
    if (enabled) void loadGlassify();
  }, [enabled]);
  return enabled;
}
