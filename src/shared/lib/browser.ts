/** Browser capability helpers. All are SSR-safe and return conservative defaults. */

export const isBrowser = typeof window !== 'undefined';

export function prefersReducedMotion(): boolean {
  if (!isBrowser) return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function hasFinePointer(): boolean {
  if (!isBrowser) return false;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

type NetworkInformation = { saveData?: boolean; effectiveType?: string };

/** True when the visitor asked for less data or is on a very slow connection. */
export function prefersLowData(): boolean {
  if (!isBrowser) return true;
  const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;
  return Boolean(connection?.saveData) || /(^|-)2g$/.test(connection?.effectiveType ?? '');
}

/** Run work when the main thread is idle, falling back to a timeout. Returns a cancel function. */
export function onIdle(callback: () => void, timeout = 1500): () => void {
  if (!isBrowser) return () => undefined;
  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(callback, { timeout });
    return () => window.cancelIdleCallback(id);
  }
  const id = globalThis.setTimeout(callback, 300);
  return () => globalThis.clearTimeout(id);
}
