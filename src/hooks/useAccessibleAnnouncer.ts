import { useEffect, useRef } from 'react';

type AnnouncementPriority = 'polite' | 'assertive';

interface UseAccessibleAnnouncerOptions {
  priority?: AnnouncementPriority;
  delay?: number;
}

export function useAccessibleAnnouncer(options: UseAccessibleAnnouncerOptions = {}) {
  const { priority = 'polite', delay = 100 } = options;
  const announcerRef = useRef<HTMLDivElement | null>(null);
  const timeoutRef = useRef<number>();

  useEffect(() => {
    if (typeof document === 'undefined') return;

    const announcer = document.createElement('div');
    announcer.setAttribute('role', 'status');
    announcer.setAttribute('aria-live', priority);
    announcer.setAttribute('aria-atomic', 'true');
    announcer.className = 'sr-only';
    document.body.appendChild(announcer);
    announcerRef.current = announcer;

    return () => {
      if (announcerRef.current) {
        document.body.removeChild(announcerRef.current);
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [priority]);

  const announce = (message: string) => {
    if (!announcerRef.current) return;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    announcerRef.current.textContent = '';

    timeoutRef.current = window.setTimeout(() => {
      if (announcerRef.current) {
        announcerRef.current.textContent = message;
      }
    }, delay);
  };

  return { announce };
}
