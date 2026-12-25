/**
 * The drawing on the first screen of the introduction: the huisbewaarder walks past a house, and every window and door he passes locks.
 * It plays once (styles.css, "0.26"). Without animations, everything is locked from the start.
 */
export function CaretakerHouse() {
  return (
    <svg class="caretaker-house" viewBox="0 0 356 150" role="img" aria-label="Een huisbewaarder loopt langs een huis. De ramen en de deur gaan één voor één op slot.">
      <line x1="0" y1="140" x2="356" y2="140" stroke="#c9c1b4" stroke-width="2" />
      <rect x="22" y="52" width="276" height="88" fill="#fff" stroke="#1f5aa6" stroke-width="2" />
      <polygon points="10,52 160,6 310,52" fill="#e6eef8" stroke="#1f5aa6" stroke-width="2" stroke-linejoin="round" />
      <Opening x={42} width={46} height={40} nth={1} />
      <Opening x={138} width={44} height={68} nth={2} />
      <Opening x={232} width={46} height={40} nth={3} />
      <g class="caretaker">
        <path d="M321 122l-2 17M329 122l2 17" stroke="#3a4350" stroke-width="5" stroke-linecap="round" />
        <rect x="314" y="92" width="22" height="34" rx="7" fill="#1f5aa6" />
        <path d="M333 99l10 13" stroke="#1f5aa6" stroke-width="5" stroke-linecap="round" />
        <circle cx="325" cy="81" r="9" fill="#e0ac84" />
        <path d="M315 79a10 10 0 0 1 20 0h4v3h-24z" fill="#174a8a" />
        <circle cx="345" cy="117" r="4" fill="none" stroke="#8a5100" stroke-width="2.5" />
        <path d="M345 121v11M345 128h4M345 132h4" fill="none" stroke="#8a5100" stroke-width="2.5" />
      </g>
    </svg>
  );
}

/** A window or door: open and lit first, then closed, with a lock on it. */
function Opening({ x, width, height, nth }: { x: number; width: number; height: number; nth: number }) {
  const y = 72;
  const cx = x + width / 2;
  const cy = y + height / 2;
  return (
    <>
      <rect x={x} y={y} width={width} height={height} fill="#fcefd9" stroke="#8a5100" stroke-width="2" />
      <g class={`appear lock-${nth}`}>
        <rect x={x} y={y} width={width} height={height} fill="#1e6b42" stroke="#1e6b42" stroke-width="2" />
        <rect x={cx - 8} y={cy - 2} width="16" height="13" rx="2" fill="#fff" />
        <path d={`M${cx - 5} ${cy - 2}v-4a5 5 0 0 1 10 0v4`} fill="none" stroke="#fff" stroke-width="2.5" />
      </g>
    </>
  );
}
