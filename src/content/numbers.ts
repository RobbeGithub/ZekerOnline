/**
 * Belgian numbers that are the same for everyone.
 * Check these regularly: they are the most important facts in the app.
 */
export const NUMBERS = {
  fraudstop: { label: 'Fraudstop en Card Stop', value: '078 170 170', tel: '078170170', note: 'Fraude met uw bank of kaart. Dag en nacht. U wordt doorverbonden met uw eigen bank.' },
  emergency: { label: 'Noodnummer', value: '112', tel: '112', note: 'Als u in gevaar bent.' },
  police: { label: 'Politie dringend', value: '101', tel: '101', note: 'Dringende hulp van de politie.' },
  digibank: { label: 'Digibank in uw buurt', value: '1700', tel: '1700', note: 'Gratis. Hulp bij uw gsm of computer, in de buurt.' },
  safeonweb: { label: 'Verdacht bericht doorsturen', value: 'suspicious@safeonweb.be', mail: 'suspicious@safeonweb.be', note: 'Zo worden anderen gewaarschuwd.' },
} as const;
