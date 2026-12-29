import { useEffect, useState } from 'preact/hooks';
import { usePlatform } from '../platform';
import { Icon } from './Icon';

/**
 * Reads the system version on the phone itself. Nothing is sent anywhere.
 * It can warn when a system is clearly old, but it never says "safe": a recent version can still miss patches.
 *
 * iPhone: Safari freezes the OS number in its user agent since iOS 26, but its own Version/ number follows iOS.
 * Other iOS browsers (CriOS, FxiOS, EdgiOS) still report the real OS number.
 * Android: Chrome-based browsers give the real version through User-Agent Client Hints. Firefox and some others don't.
 */
const LATEST_IOS = 27; // December 2026. Update when Apple releases a new major version.
const OLD_ANDROID = 13; // Android 13 and older: not in Google's security bulletin any more (source.android.com, December 2026: only 14 to 17).

type Result =
  | { kind: 'ios'; major: number }
  | { kind: 'android'; major: number; model?: string }
  | { kind: 'unknown' };

function iosMajor(ua: string): number | null {
  if (/CriOS|FxiOS|EdgiOS/.test(ua)) {
    const m = ua.match(/OS (\d+)_/);
    return m ? Number(m[1]) : null;
  }
  const v = ua.match(/Version\/(\d+)/);
  return v ? Number(v[1]) : null;
}

interface UAData {
  platform?: string;
  getHighEntropyValues(hints: string[]): Promise<{ platformVersion?: string; model?: string; platform?: string }>;
}

export function SystemCheck() {
  const platform = usePlatform();
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    const ua = navigator.userAgent;
    if (platform === 'ios') {
      const major = iosMajor(ua);
      setResult(major ? { kind: 'ios', major } : { kind: 'unknown' });
      return;
    }
    const data = (navigator as Navigator & { userAgentData?: UAData }).userAgentData;
    // Only trust the hints on a real Android phone (not a computer where someone picked 'Android').
    if (platform === 'android' && data && data.platform === 'Android') {
      data
        .getHighEntropyValues(['platformVersion', 'model'])
        .then((v) => {
          const major = Number((v.platformVersion ?? '').split('.')[0]);
          setResult(major > 0 ? { kind: 'android', major, model: v.model || undefined } : { kind: 'unknown' });
        })
        .catch(() => setResult({ kind: 'unknown' }));
      return;
    }
    setResult({ kind: 'unknown' });
  }, [platform]);

  if (!result) return null;

  let tone: 'good' | 'tip' | 'warn' = 'tip';
  let text = '';
  if (result.kind === 'ios') {
    if (result.major >= LATEST_IOS) {
      tone = 'good';
      text = `Uw iPhone gebruikt iOS ${result.major}. Dat is de nieuwste versie.`;
    } else if (result.major === LATEST_IOS - 1) {
      text = `Uw iPhone gebruikt iOS ${result.major}. Er is een nieuwere versie: iOS ${LATEST_IOS}. Kijk bij Software-update of u kunt bijwerken.`;
    } else {
      tone = 'warn';
      text = `Uw iPhone gebruikt iOS ${result.major}. Dat is een oude versie. Kijk bij Software-update. Kan uw iPhone niet naar iOS ${LATEST_IOS}? Dan krijgt hij binnenkort geen beveiligingsupdates meer, of nu al niet meer.`;
    }
  } else if (result.kind === 'android') {
    const model = result.model ? ` (${result.model})` : '';
    if (result.major <= OLD_ANDROID) {
      tone = 'warn';
      text = `Uw gsm${model} gebruikt Android ${result.major}. Dat is oud: Google maakt voor deze versie geen beveiligingsupdates meer. Kijk eerst of er een update klaarstaat, zoals in de eerste stap. Kijk daarna hieronder naar de datum.`;
    } else {
      text = `Uw gsm${model} gebruikt Android ${result.major}. Dat is recent genoeg, maar het zegt niet alles: kijk hieronder naar de datum van de laatste beveiligingsupdate.`;
    }
  } else {
    text = 'We kunnen de versie van uw gsm hier niet lezen. Dat is niet erg: hieronder kijkt u het zelf na.';
  }

  return (
    <div class={`note ${tone}`} role="status">
      <Icon name={tone === 'warn' ? 'alert' : tone === 'good' ? 'check' : 'info'} size={22} />
      <span>
        {text}
        <br />
        <span class="muted small">Deze controle gebeurt alleen op uw gsm. Er wordt niets verstuurd.</span>
      </span>
    </div>
  );
}
