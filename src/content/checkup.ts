/**
 * The yearly check-up: eight questions about things that go wrong by themselves in a year.
 * "Ja" must always mean "still in order". Anything else puts the mission on the list at the end.
 */
export interface CheckQuestion {
  id: string;
  question: string;
  /** Why it can have changed, in one or two sentences. */
  text: string;
  /** What to do, for the list at the end. */
  fix: string;
  mission: string;
  /** Title of the step where this starts, for people who did the mission before. */
  step?: string;
  /** Only that step: the rest of the mission is about something else. Afterwards back to the list. */
  stepOnly?: true;
}

export const CHECK_QUESTIONS: CheckQuestion[] = [
  {
    id: 'kaart',
    question: 'Kloppen de nummers op uw noodkaart nog?',
    text: 'Misschien hebt u intussen een andere bank of een andere provider, of kreeg de persoon die u vertrouwt een nieuw nummer.',
    fix: 'Pas uw noodkaart aan',
    mission: 'noodkaart',
    step: 'Uw bank, en iemand die u vertrouwt',
  },
  {
    id: 'updates',
    question: 'Krijgt uw gsm nog updates?',
    text: 'Een gsm krijgt maar een paar jaar updates. Daarna worden fouten in de beveiliging niet meer hersteld.',
    fix: 'Kijk of uw gsm nog updates krijgt',
    mission: 'updates',
    step: 'Krijgt uw gsm nog beveiligingsupdates?',
  },
  {
    id: 'nummer',
    question: 'Kloppen de herstelgegevens van uw e-mail nog?',
    text: 'Dat zijn uw gsm-nummer en een tweede e-mailadres. Vergeet u ooit uw wachtwoord, dan krijgt u daar een code. Hebt u een nieuw nummer of adres? Dan moet u het ook bij uw e-mail aanpassen.',
    fix: 'Kijk de herstelgegevens van uw e-mail na',
    mission: 'email-wachtwoord',
    step: 'Kloppen uw herstelgegevens?',
    stepOnly: true,
  },
  {
    id: 'toestellen',
    question: 'Herkent u alle toestellen die in uw e-mail kunnen?',
    text: 'Een oude gsm of tablet die u weggaf of verkocht, kan soms nog altijd in uw e-mail.',
    fix: 'Kijk welke toestellen in uw e-mail kunnen',
    mission: 'email-controle',
  },
  {
    id: 'sleutels',
    question: 'Weet u nog waar uw wachtwoordboekje en uw reservecodes liggen?',
    text: 'U hebt ze nodig als u een wachtwoord vergeet, of als uw gsm stuk of kwijt is. Kijk ook eens of alles wat u opschreef nog klopt.',
    fix: 'Leg uw reservesleutels op een vaste plek',
    mission: 'herstel',
  },
  {
    id: 'bank',
    question: 'Krijgt u een melding bij elke betaling?',
    text: 'Zo ziet u meteen als iemand anders met uw geld betaalt. Na een nieuwe gsm staan de meldingen van uw bank soms weer uit.',
    fix: 'Zet de meldingen van uw bank aan',
    mission: 'bank-meldingen',
    step: 'Zet meldingen aan in de bankapp',
  },
  {
    id: 'backup',
    question: 'Maakt uw gsm nog vanzelf een back-up?',
    text: 'Een back-up is een reservekopie van uw foto’s en gegevens. Als de opslag vol is, stopt de back-up soms zonder dat u het merkt.',
    fix: 'Kijk uw back-up na',
    mission: 'back-up',
  },
  {
    id: 'codewoord',
    question: 'Kent uw familie het codewoord nog?',
    text: 'Belt iemand ‘van de familie’ om geld? Dan vraagt u naar het geheime woord dat u samen hebt afgesproken. Hebt u nog geen codewoord? Kies dan ‘Nee’.',
    fix: 'Spreek een codewoord af met uw familie',
    mission: 'oplichting',
    step: 'Spreek een familiecodewoord af',
  },
];
