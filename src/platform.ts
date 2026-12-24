import type { Platform } from './content/types';
import { useAppState } from './storage';

/** Best guess from the browser. The person can override it in "Over De Huisbewaarder". */
export function detectPlatform(): Platform {
  const ua = navigator.userAgent;
  const isIpadOs = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  if (/iPhone|iPad|iPod/.test(ua) || isIpadOs) return 'ios';
  if (/Android/.test(ua)) return 'android';
  return 'other';
}

export function usePlatform(): Platform {
  const s = useAppState();
  return s.platform ?? detectPlatform();
}

export const PLATFORM_NAMES: Record<Platform, string> = {
  ios: 'iPhone',
  android: 'Android-gsm',
  other: 'Computer',
};
