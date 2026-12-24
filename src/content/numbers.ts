/**
 * Belgian numbers that are the same for everyone.
 * Check these regularly: they are the most important facts in the app.
 */
export const NUMBERS = {
  // Dialled as +32, so the button also works abroad. Source for the number from abroad: cardstop.be, belfius.be, vlaanderen.be (24 December 2026).
  fraudstop: { label: 'Fraudstop en Card Stop', value: '078 170 170', tel: '+3278170170', abroad: '+32 78 170 170', note: 'Fraude met uw bank of kaart. Dag en nacht. U wordt doorverbonden met uw eigen bank. Vanuit het buitenland: +32 78 170 170.' },
  emergency: { label: 'Noodnummer', value: '112', tel: '112', note: 'Als u in gevaar bent.' },
  police: { label: 'Politie dringend', value: '101', tel: '101', note: 'Dringende hulp van de politie.' },
  docstop: { label: 'DOC STOP', value: '00800 2123 2123', tel: '0080021232123', abroad: '+32 2 518 21 23', note: 'Identiteitskaart of paspoort kwijt of gestolen. Gratis, dag en nacht. Lukt het niet, of bent u in het buitenland: +32 2 518 21 23.' },
  digibank: { label: 'Digibank in uw buurt', value: '1700', tel: '1700', note: 'Gratis. De Vlaamse Infolijn zegt u waar u in de buurt hulp krijgt met uw gsm of computer.' },
  helpline1712: { label: 'Hulplijn 1712', value: '1712', tel: '1712', note: 'Gratis en anoniem. Voor vragen over geweld en misbruik, ook als iemand u controleert.' },
  // Source: the page fraud.safeonweb.be itself (24 December 2026).
  // Source: Child Focus through better-internet-for-kids.europa.eu; police.be (24 December 2026).
  childfocus: { label: 'Child Focus', value: '116 000', tel: '116000', note: 'Voor kinderen en jongeren die bedreigd of misbruikt worden, ook online. Gratis, dag en nacht.' },
  teleonthaal: { label: 'Tele-Onthaal', value: '106', tel: '106', note: 'Iemand die naar u luistert. Anoniem, dag en nacht.' },
  safeonweb: { label: 'Verdacht bericht doorsturen', value: 'verdacht@safeonweb.be', mail: 'verdacht@safeonweb.be', note: 'Zo worden anderen gewaarschuwd.' },
} as const;

/**
 * Safeonweb's form for false phone numbers, profiles, adverts and account numbers (since 27 November 2026).
 * Suspicious messages still go to verdacht@safeonweb.be. The form also asks for an account and a card number:
 * the scammer's, not the person's own. Always say so where the app links to it.
 */
export const FRAUD_FORM = {
  href: 'https://fraud.safeonweb.be/NL/',
  button: 'Open het formulier',
  lead: 'Een vals telefoonnummer, profiel, zoekertje of rekeningnummer? Meld het op fraud.safeonweb.be',
  how: 'Vul alleen in wat u weet over de oplichter. Uw eigen naam hoeft niet.',
  never: 'Typ er nooit uw eigen kaartnummer of rekeningnummer.',
  police: 'Zo’n melding is geen aangifte. Bent u geld kwijt? Ga dan ook naar de politie.',
} as const;

/** The general numbers on the emergency card, in this order. Used by the noodkaart mission AND the printable card. */
export const CARD_NUMBERS = [NUMBERS.fraudstop, NUMBERS.emergency, NUMBERS.police, NUMBERS.docstop, NUMBERS.digibank] as const;
