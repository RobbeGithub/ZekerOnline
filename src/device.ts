/**
 * A short, readable description of this device for test reports.
 * Only what helps to reproduce a layout or menu problem: system, browser, screen, text size.
 * Never names, numbers or anything from the emergency card.
 */
interface UAData {
  platform?: string;
  brands?: { brand: string; version: string }[];
  getHighEntropyValues(hints: string[]): Promise<{ platformVersion?: string; model?: string }>;
}

function iosVersion(ua: string): string | null {
  if (/CriOS|FxiOS|EdgiOS/.test(ua)) {
    const m = ua.match(/OS (\d+)_(\d+)/);
    return m ? `${m[1]}.${m[2]}` : null;
  }
  const v = ua.match(/Version\/(\d+(?:\.\d+)?)/);
  return v ? v[1] : null;
}

function browserName(ua: string): string {
  const nav = navigator as Navigator & { brave?: unknown };
  if (nav.brave) return 'Brave';
  if (/SamsungBrowser\/(\d+)/.test(ua)) return `Samsung Internet ${RegExp.$1}`;
  if (/EdgA?\/(\d+)|EdgiOS\/(\d+)/.test(ua)) return 'Edge';
  if (/Firefox\/(\d+)|FxiOS\/(\d+)/.test(ua)) return 'Firefox';
  if (/CriOS\/(\d+)/.test(ua)) return `Chrome ${RegExp.$1}`;
  if (/Chrome\/(\d+)/.test(ua)) return `Chrome ${RegExp.$1}`;
  if (/Safari\//.test(ua)) return 'Safari';
  return 'onbekende browser';
}

export async function deviceSummary(): Promise<string> {
  const ua = navigator.userAgent;
  let system = 'onbekend systeem';
  if (/iPhone|iPad|iPod/.test(ua)) {
    const v = iosVersion(ua);
    system = `${/iPad/.test(ua) ? 'iPad' : 'iPhone'}, iOS ${v ?? '?'}`;
  } else if (/Android/.test(ua)) {
    system = 'Android';
    const data = (navigator as Navigator & { userAgentData?: UAData }).userAgentData;
    if (data?.platform === 'Android') {
      try {
        const hi = await data.getHighEntropyValues(['platformVersion', 'model']);
        system = `Android ${hi.platformVersion?.split('.')[0] ?? '?'}${hi.model ? `, ${hi.model}` : ''}`;
      } catch {
        /* keep the short version */
      }
    } else {
      const m = ua.match(/Android (\d+)/);
      if (m) system = `Android ${m[1]}`;
    }
  } else if (/Windows/.test(ua)) system = 'Windows';
  else if (/Macintosh/.test(ua)) system = 'Mac';
  const body = document.querySelector('.body');
  const textPx = body ? Math.round(parseFloat(getComputedStyle(body).fontSize)) : null;
  return `${system} · ${browserName(ua)} · scherm ${window.innerWidth}×${window.innerHeight}${textPx ? ` · tekst ${textPx}px` : ''}`;
}

/** Samsung or another brand of Android phone, or null when the browser doesn't say. Used for the drawn menus. */
export async function phoneBrand(): Promise<'samsung' | 'other' | null> {
  if (/SamsungBrowser|SM-[A-Z]\d/.test(navigator.userAgent)) return 'samsung';
  const data = (navigator as Navigator & { userAgentData?: UAData }).userAgentData;
  if (data?.platform !== 'Android') return null;
  try {
    const { model } = await data.getHighEntropyValues(['model']);
    // "K" is what Chrome puts in its user agent for every phone; an empty model means the browser hides it.
    if (!model || model === 'K') return null;
    return /^(SM-|Galaxy|Samsung)/i.test(model) ? 'samsung' : 'other';
  } catch {
    return null;
  }
}
