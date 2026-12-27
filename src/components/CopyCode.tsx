import { useState } from 'preact/hooks';
import { inGroups, makeCode } from '../backup';
import { today, useAppState } from '../storage';
import { Icon } from './Icon';

/** The code with someone's ticks, to copy by hand or with a button. See backup.ts. */
export function CopyCode() {
  const s = useAppState();
  const code = inGroups(makeCode(s, today()));
  const [copied, setCopied] = useState<'yes' | 'no' | null>(null);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied('yes');
    } catch {
      setCopied('no');
    }
  };
  return (
    <>
      <p class="backup-code">{code}</p>
      <button type="button" class="btn secondary" onClick={copy}>
        {copied === 'yes' && <Icon name="check" size={22} strokeWidth={2.4} />}
        {copied === 'yes' ? 'De code is gekopieerd' : 'Kopieer de code'}
      </button>
      {copied === 'no' && <p class="body">Kopiëren lukt niet op dit toestel. Schrijf de code over.</p>}
    </>
  );
}
