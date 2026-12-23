import { getState, subscribe, type TextSize } from './storage';

export const TEXT_SIZES: { id: TextSize; sign: string; label: string }[] = [
  { id: 'normal', sign: 'A', label: 'Gewoon' },
  { id: 'large', sign: 'A+', label: 'Groter' },
  { id: 'larger', sign: 'A++', label: 'Grootst' },
];

/** Puts the chosen size on <html>; styles.css does the rest with --ts (text) and --th (headings). */
export function followTextSize(): void {
  const apply = () => {
    document.documentElement.dataset.text = getState().textSize;
  };
  apply();
  subscribe(apply);
}
