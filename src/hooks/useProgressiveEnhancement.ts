import { useState, useEffect } from 'react';

interface UseProgressiveEnhancementReturn {
  isJavaScriptEnabled: boolean;
  isInteractive: boolean;
  prefersReducedMotion: boolean;
  prefersReducedData: boolean;
  isOnline: boolean;
  supportsIntersectionObserver: boolean;
}

export function useProgressiveEnhancement(): UseProgressiveEnhancementReturn {
  const [isInteractive, setIsInteractive] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    setIsInteractive(true);
  }, []);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    setIsOnline(navigator.onLine);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const prefersReducedData = useMediaQuery('(prefers-reduced-data: reduce)');

  return {
    isJavaScriptEnabled: true,
    isInteractive,
    prefersReducedMotion,
    prefersReducedData,
    isOnline,
    supportsIntersectionObserver: typeof IntersectionObserver !== 'undefined'
  };
}

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia(query).matches;
    }
    return false;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    const handler = (event: MediaQueryListEvent) => setMatches(event.matches);

    setMatches(mediaQuery.matches);

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handler);
      return () => mediaQuery.removeEventListener('change', handler);
    } else {
      mediaQuery.addListener(handler);
      return () => mediaQuery.removeListener(handler);
    }
  }, [query]);

  return matches;
}
