'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';

export interface PageLoadTimingRecord {
  route: string;
  lastMs: number;
  avgMs: number;
  minMs: number;
  maxMs: number;
  samples: number;
  source: 'navigation' | 'probe';
  updatedAt: string;
}

const STORAGE_KEY = 'turbo_seo_page_load_timings_v1';
const UPDATE_EVENT = 'turbo:page-load-updated';
const EMPTY_TIMINGS: Record<string, PageLoadTimingRecord> = {};

let cachedRawJson: string | null = null;
let cachedParsedMap: Record<string, PageLoadTimingRecord> = EMPTY_TIMINGS;

function readStoredTimings(): Record<string, PageLoadTimingRecord> {
  if (typeof window === 'undefined') return EMPTY_TIMINGS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      cachedRawJson = null;
      cachedParsedMap = EMPTY_TIMINGS;
      return EMPTY_TIMINGS;
    }
    if (raw === cachedRawJson) {
      return cachedParsedMap;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') {
      return EMPTY_TIMINGS;
    }
    cachedRawJson = raw;
    cachedParsedMap = parsed as Record<string, PageLoadTimingRecord>;
    return cachedParsedMap;
  } catch {
    return EMPTY_TIMINGS;
  }
}

function writeStoredTimings(map: Record<string, PageLoadTimingRecord>): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = JSON.stringify(map);
    cachedRawJson = raw;
    cachedParsedMap = map;
    window.localStorage.setItem(STORAGE_KEY, raw);
    window.dispatchEvent(new CustomEvent(UPDATE_EVENT));
  } catch {
    // Ignore storage quota or private-browsing write restrictions
  }
}

function subscribeToTimings(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const listener = () => onStoreChange();
  window.addEventListener(UPDATE_EVENT, listener);
  window.addEventListener('storage', listener);
  return () => {
    window.removeEventListener(UPDATE_EVENT, listener);
    window.removeEventListener('storage', listener);
  };
}

function getServerTimingsSnapshot(): Record<string, PageLoadTimingRecord> {
  return EMPTY_TIMINGS;
}

export function logPageLoadTiming(
  route: string,
  durationMs: number,
  source: 'navigation' | 'probe'
): PageLoadTimingRecord {
  const safeMs = Math.max(1, Math.round(durationMs));
  const currentMap = readStoredTimings();
  const prev = currentMap[route];

  const nextSamples = prev ? prev.samples + 1 : 1;
  const nextAvg = prev
    ? Math.round((prev.avgMs * prev.samples + safeMs) / nextSamples)
    : safeMs;

  const nextRecord: PageLoadTimingRecord = {
    route,
    lastMs: safeMs,
    avgMs: nextAvg,
    minMs: prev ? Math.min(prev.minMs, safeMs) : safeMs,
    maxMs: prev ? Math.max(prev.maxMs, safeMs) : safeMs,
    samples: nextSamples,
    source,
    updatedAt: new Date().toISOString(),
  };

  writeStoredTimings({
    ...currentMap,
    [route]: nextRecord,
  });

  return nextRecord;
}

/**
 * Lightweight hook mounted on service and local landing pages to automatically
 * log real browser page load times into localStorage.
 */
export function useRecordPageLoad(route: string): void {
  const recordedRouteRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !route) return;
    if (recordedRouteRef.current === route) return;

    const mountStart = performance.now();
    let cancelled = false;

    const captureNavigation = () => {
      if (cancelled || recordedRouteRef.current === route) return;

      const entries = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
      const nav = entries[0];
      let measuredMs: number | null = null;

      if (nav) {
        try {
          const navPath = new URL(nav.name, window.location.origin).pathname;
          if (navPath === route) {
            const rawDuration =
              nav.loadEventEnd > 0
                ? nav.loadEventEnd - nav.startTime
                : nav.responseEnd > 0
                  ? nav.responseEnd - nav.startTime
                  : 0;
            if (rawDuration > 0) {
              measuredMs = rawDuration;
            }
          }
        } catch {
          // Ignore malformed entry URL
        }
      }

      if (measuredMs === null) {
        measuredMs = Math.max(1, performance.now() - mountStart);
      }

      recordedRouteRef.current = route;
      logPageLoadTiming(route, measuredMs, 'navigation');
    };

    if (document.readyState === 'complete') {
      const rafId = window.requestAnimationFrame(captureNavigation);
      return () => {
        cancelled = true;
        window.cancelAnimationFrame(rafId);
      };
    }

    const onLoad = () => {
      window.requestAnimationFrame(captureNavigation);
    };
    window.addEventListener('load', onLoad, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener('load', onLoad);
    };
  }, [route]);
}

/**
 * Performance tracking hook for SeoPerformanceOverview.
 * Reads stored page load times via useSyncExternalStore, syncs recordings,
 * and automatically probes unmeasured routes in throttled batches.
 */
export function usePageLoadTracker(autoProbeRoutesKey: string) {
  const timings = useSyncExternalStore(
    subscribeToTimings,
    readStoredTimings,
    getServerTimingsSnapshot
  );

  const [isProbing, setIsProbing] = useState(false);
  const [probeProgress, setProbeProgress] = useState({ completed: 0, total: 0 });

  const activeAbortRef = useRef<AbortController | null>(null);
  const autoProbedSetRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    return () => {
      activeAbortRef.current?.abort();
    };
  }, []);

  const probeRoutes = useCallback(async (routes: string[]) => {
    const uniqueRoutes = Array.from(new Set(routes.filter(Boolean)));
    if (uniqueRoutes.length === 0) return;

    activeAbortRef.current?.abort();
    const controller = new AbortController();
    activeAbortRef.current = controller;

    setIsProbing(true);
    setProbeProgress({ completed: 0, total: uniqueRoutes.length });

    let cursor = 0;
    let completed = 0;
    const concurrency = 2;

    const worker = async () => {
      while (!controller.signal.aborted) {
        const index = cursor;
        cursor += 1;
        if (index >= uniqueRoutes.length) break;

        const targetRoute = uniqueRoutes[index];
        const start = performance.now();
        try {
          const response = await fetch(targetRoute, {
            method: 'GET',
            cache: 'no-store',
            signal: controller.signal,
          });
          if (response.ok) {
            await response.text();
            const elapsed = performance.now() - start;
            logPageLoadTiming(targetRoute, elapsed, 'probe');
          }
        } catch {
          // Ignore aborted or transient fetch errors during background probing
        } finally {
          if (!controller.signal.aborted) {
            completed += 1;
            setProbeProgress({ completed, total: uniqueRoutes.length });
          }
        }
      }
    };

    await Promise.all(
      Array.from({ length: Math.min(concurrency, uniqueRoutes.length) }, () => worker())
    );

    if (!controller.signal.aborted) {
      setIsProbing(false);
    }
  }, []);

  useEffect(() => {
    if (!autoProbeRoutesKey) return;

    const currentTimings = readStoredTimings();
    const candidates = autoProbeRoutesKey
      .split('|')
      .filter(Boolean)
      .filter((route) => !currentTimings[route] && !autoProbedSetRef.current.has(route));

    if (candidates.length === 0) return;

    for (const r of candidates) {
      autoProbedSetRef.current.add(r);
    }

    const timerId = window.setTimeout(() => {
      void probeRoutes(candidates);
    }, 150);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [autoProbeRoutesKey, probeRoutes]);

  const clearTimings = useCallback(() => {
    activeAbortRef.current?.abort();
    autoProbedSetRef.current.clear();
    cachedRawJson = null;
    cachedParsedMap = EMPTY_TIMINGS;
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
        window.dispatchEvent(new CustomEvent(UPDATE_EVENT));
      } catch {
        // Ignore storage errors
      }
    }
    setIsProbing(false);
    setProbeProgress({ completed: 0, total: 0 });
  }, []);

  return {
    timings,
    isProbing,
    probeProgress,
    probeRoutes,
    clearTimings,
  };
}
