import { update, useAppState } from '../storage';
import { TEXT_SIZES } from '../textsize';

/** Three growing letters. The whole app changes at once, so the person sees the result right away. */
export function TextSizeChoice() {
  const { textSize } = useAppState();
  return (
    <div class="size-choice" role="group" aria-label="Hoe groot wilt u de tekst?">
      {TEXT_SIZES.map((t) => (
        <button
          type="button"
          key={t.id}
          class={textSize === t.id ? 'on' : ''}
          aria-pressed={textSize === t.id}
          onClick={() => update((st) => ({ ...st, textSize: t.id }))}
        >
          <span class={`size-sign ${t.id}`} aria-hidden="true">{t.sign}</span>
          <span class="size-label">{t.label}</span>
        </button>
      ))}
    </div>
  );
}
