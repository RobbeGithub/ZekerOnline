/**
 * Belgian numbers that are the same for everyone.
 * Check these regularly: they are the most important facts in the app.
 */
export const NUMBERS = {
  fraudstop: { label: 'Fraudstop en Card Stop', value: '078 170 170', tel: '078170170', note: 'Fraude met uw bank of kaart. Dag en nacht. U wordt doorverbonden met uw eigen bank.' },
  emergency: { label: 'Noodnummer', value: '112', tel: '112', note: 'Als u in gevaar bent.' },
  police: { label: 'Politie dringend', value: '101', tel: '101', note: 'Dringende hulp van de politie.' },
  docstop: { label: 'DOC STOP', value: '00800 2123 2123', tel: '0080021232123', note: 'Identiteitskaart of paspoort kwijt of gestolen. Gratis, dag en nacht. Lukt het niet: +32 2 518 21 23.' },
  digibank: { label: 'Digibank in uw buurt', value: '1700', tel: '1700', note: 'Gratis. De Vlaamse Infolijn zegt u waar u in de buurt hulp krijgt met uw gsm of computer.' },
  helpline1712: { label: 'Hulplijn 1712', value: '1712', tel: '1712', note: 'Gratis en anoniem. Voor vragen over geweld en misbruik, ook als iemand u controleert.' },
  safeonweb: { label: 'Verdacht bericht doorsturen', value: 'verdacht@safeonweb.be', mail: 'verdacht@safeonweb.be', note: 'Zo worden anderen gewaarschuwd.' },
} as const;

/** The general numbers on the emergency card, in this order. Used by the noodkaart mission AND the printable card. */
export const CARD_NUMBERS = [NUMBERS.fraudstop, NUMBERS.emergency, NUMBERS.police, NUMBERS.docstop, NUMBERS.digibank] as const;
