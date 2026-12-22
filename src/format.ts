/** 2026-12-03 -> 3/12/2026, the way dates are usually written in Flanders. */
export function shortDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${Number(d)}/${Number(m)}/${y}`;
}

export function todayShort(): string {
  const now = new Date();
  return `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`;
}

/** The address of this app without https://, for printouts. */
export function appAddress(): string {
  return `${location.host}${location.pathname}`.replace(/\/(index\.html)?$/, '');
}

/** https://www.bel-me-niet-meer.be/ -> www.bel-me-niet-meer.be */
export function displayUrl(href: string): string {
  return href.replace(/^https?:\/\//, '').replace(/\/$/, '');
}
