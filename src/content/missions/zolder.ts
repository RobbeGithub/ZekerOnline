import type { Mission } from '../types';

/** Zolder: forgotten accounts, GDPR letters, what the internet knows about you, advertising lists. */

export const oudeAccounts: Mission = {
  id: 'oude-accounts',
  room: 'zolder',
  title: 'Ruim oude accounts op',
  minutes: 15,
  why: [
    'Elk account dat u vergeten bent, is een deur die nog openstaat. Als die website ooit gehackt wordt, liggen uw gegevens op straat.',
    'Wat u niet meer gebruikt, kunt u beter sluiten.',
  ],
  changes: ['Accounts die u niet meer nodig hebt, verdwijnen. Wat u houdt, krijgt een eigen wachtwoord.'],
  needs: ['Uw gsm', 'Uw e-mail', 'Een blad papier'],
  steps: [
    {
      title: 'Maak een lijst',
      blocks: [
        { type: 'p', text: 'Twee goede plaatsen om te zoeken:' },
        {
          type: 'list',
          items: [
            'De wachtwoorden die uw gsm bewaart: daar staat bij elke website een naam.',
            'Uw e-mail: zoek naar ‘welkom’, ‘bevestig uw account’ of ‘uw bestelling’.',
          ],
        },
      ],
    },
    {
      title: 'Houden of weg?',
      blocks: [
        { type: 'p', text: 'Weg mag: een webwinkel waar u één keer iets kocht, een oud sociaal netwerk, een spelletje van vroeger.' },
        { type: 'warn', text: 'Sluit geen oud e-mailadres dat u nog gebruikt om andere accounts terug te krijgen.' },
      ],
    },
    {
      title: 'Sluit het account',
      blocks: [
        { type: 'p', text: 'Log in en zoek in de instellingen naar ‘account verwijderen’ of ‘account sluiten’.' },
        { type: 'tip', text: 'Vindt u het niet? Dan mag u het vragen met een brief. Die staat klaar bij ‘Laat uw gegevens zien of wissen’, ook op de Zolder.' },
      ],
    },
    {
      title: 'Wat u houdt',
      blocks: [{ type: 'p', text: 'Geef elk account dat u houdt een eigen wachtwoord. Begin met de accounts waar uw bankkaart in zit.' }],
    },
  ],
  doneTitle: 'Uw zolder is opgeruimd',
  doneText: ['Hoe minder accounts, hoe minder deuren. Kijk er eens per jaar opnieuw naar.'],
  checkedOn: null,
};

const LETTER_INZAGE = `Onderwerp: Verzoek om inzage in mijn persoonsgegevens

Geachte heer, mevrouw,

Op basis van artikel 15 van de Algemene Verordening Gegevensbescherming (AVG) vraag ik u om inzage in alle persoonsgegevens die u over mij bewaart.

Ik wil graag weten:
- welke gegevens u over mij hebt;
- waarvoor u ze gebruikt;
- aan wie u ze hebt gegeven;
- hoe lang u ze bewaart;
- waar u ze vandaan hebt.

U moet binnen één maand antwoorden.

Mijn gegevens, om mij te herkennen:
Naam:
E-mailadres dat ik bij u gebruik:

Met vriendelijke groet,
[uw naam]`;

const LETTER_WISSEN = `Onderwerp: Verzoek om mijn persoonsgegevens te wissen

Geachte heer, mevrouw,

Op basis van artikel 17 van de Algemene Verordening Gegevensbescherming (AVG) vraag ik u om al mijn persoonsgegevens te wissen en mijn account te sluiten.

Bevestig mij alstublieft schriftelijk dat dit gebeurd is. U moet binnen één maand antwoorden.

Mijn gegevens, om mij te herkennen:
Naam:
E-mailadres dat ik bij u gebruik:

Met vriendelijke groet,
[uw naam]`;

const LETTER_RECLAME = `Onderwerp: Bezwaar tegen direct marketing

Geachte heer, mevrouw,

Op basis van artikel 21 van de Algemene Verordening Gegevensbescherming (AVG) maak ik bezwaar tegen het gebruik van mijn persoonsgegevens voor reclame en direct marketing, per post, telefoon, e-mail en sms.

Stop alstublieft met dit gebruik, en geef mijn gegevens niet door aan anderen voor reclame.

Mijn gegevens, om mij te herkennen:
Naam:
Adres:
E-mailadres of telefoonnummer:

Met vriendelijke groet,
[uw naam]`;

export const gdpr: Mission = {
  id: 'gdpr',
  room: 'zolder',
  title: 'Laat uw gegevens zien of wissen',
  minutes: 10,
  why: [
    'In Europa hebt u rechten over uw gegevens. U mag vragen wat een bedrijf over u weet, u mag vragen om alles te wissen, en u mag reclame weigeren.',
    'Een bedrijf moet binnen één maand antwoorden.',
  ],
  changes: ['Niets, tot u een brief verstuurt. Hier staan drie brieven klaar die u kunt kopiëren.'],
  needs: ['Uw e-mail', 'Het e-mailadres voor privacy van het bedrijf. Dat staat in de privacyverklaring op de website, vaak privacy@ of dpo@'],
  steps: [
    {
      title: 'Wat wilt u vragen?',
      blocks: [
        {
          type: 'list',
          items: ['Wat weet u over mij? (inzage)', 'Wis alles over mij. (wissen)', 'Stop met reclame naar mij. (bezwaar)'],
        },
        { type: 'tip', text: 'Bewaar een kopie van uw mail, met de datum. Zo weet u wanneer de maand om is.' },
      ],
    },
    {
      title: 'Brief: wat weet u over mij?',
      blocks: [{ type: 'letter', title: 'Inzage', text: LETTER_INZAGE }],
    },
    {
      title: 'Brief: wis mijn gegevens',
      blocks: [{ type: 'letter', title: 'Wissen', text: LETTER_WISSEN }],
    },
    {
      title: 'Brief: geen reclame meer',
      blocks: [{ type: 'letter', title: 'Bezwaar tegen reclame', text: LETTER_RECLAME }],
    },
    {
      title: 'Geen antwoord na een maand?',
      blocks: [
        { type: 'p', text: 'Stuur een herinnering. Blijft het stil, dan mag u een klacht indienen bij de Gegevensbeschermingsautoriteit (GBA). Dat is gratis.' },
        { type: 'link', label: 'Open de website van de GBA', href: 'https://www.gegevensbeschermingsautoriteit.be' },
      ],
    },
  ],
  doneTitle: 'U kent uw rechten',
  doneText: ['Een bedrijf mag soms vragen om te bewijzen wie u bent. Stuur dan nooit zomaar een kopie van uw identiteitskaart: vraag eerst waarom.'],
  checkedOn: null,
};

export const zoekUzelf: Mission = {
  id: 'zoek-uzelf',
  room: 'zolder',
  title: 'Wat vindt men over u online?',
  minutes: 10,
  why: [
    'Wat iedereen over u kan vinden, kunnen oplichters ook vinden. Ze gebruiken het om geloofwaardig te klinken: ‘Goedemiddag mevrouw Peeters, uit Mechelen…’.',
  ],
  changes: ['U weet wat er over u te vinden is, en vraagt om te wissen wat er niet hoort.'],
  needs: ['Uw gsm of computer'],
  steps: [
    {
      title: 'Zoek uzelf op',
      blocks: [
        { type: 'p', text: 'Zoek in Google op uw volledige naam, samen met uw gemeente. Kijk ook bij ‘Afbeeldingen’.' },
        { type: 'tip', text: 'Ziet u uw adres, telefoonnummer of foto’s die u niet zelf deelde? Noteer de website.' },
      ],
    },
    {
      title: 'Vraag de website om te wissen',
      blocks: [
        { type: 'p', text: 'Staat er iets over u dat er niet hoort? Vraag de website eerst zelf om het te verwijderen. U kunt de brief ‘Wis mijn gegevens’ gebruiken.' },
        { type: 'link', label: 'Naar de brieven', href: '#/missie/gdpr' },
      ],
    },
    {
      title: 'Vraag Google om het niet meer te tonen',
      blocks: [
        { type: 'p', text: 'In Europa mag u Google vragen om bepaalde resultaten over u niet meer te tonen. Google heeft daar ook een hulpmiddel voor: ‘Resultaten over jou’.' },
        { type: 'path', items: ['Google-app', 'uw foto', 'Resultaten over jou'] },
      ],
    },
    {
      title: 'Minder reclame per post en telefoon',
      blocks: [
        { type: 'p', text: 'Geen geadresseerde reclame meer? Schrijf u in op de Robinsonlijst. Geen verkooptelefoontjes meer? Schrijf u in op de Bel-me-niet-meer-lijst.' },
        { type: 'link', label: 'Uitleg van de Vlaamse overheid', href: 'https://www.vlaanderen.be/ongewenst-reclamedrukwerk' },
        { type: 'link', label: 'Open bel-me-niet-meer.be', href: 'https://www.bel-me-niet-meer.be' },
      ],
    },
  ],
  doneTitle: 'U weet wat er over u online staat',
  doneText: ['Zoek uzelf eens per jaar opnieuw op.'],
  checkedOn: null,
};

export const ZOLDER: Mission[] = [oudeAccounts, gdpr, zoekUzelf];
