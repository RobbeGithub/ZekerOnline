import type { Mission } from '../types';
import { GOOGLE_PASSWORDS } from './voordeur';

/** Zolder: forgotten accounts, GDPR letters, what the internet knows about you, advertising lists. */

export const oudeAccounts: Mission = {
  id: 'oude-accounts',
  room: 'zolder',
  title: 'Ruim oude accounts op',
  minutes: 20,
  why: [
    'Elk account dat u vergeten bent, is een deur die nog openstaat. Als die website ooit gehackt wordt, liggen uw gegevens op straat. Soms zelfs uw bankkaart.',
    'Wat u niet meer gebruikt, kunt u beter sluiten.',
  ],
  changes: ['Accounts die u niet meer nodig hebt, verdwijnen. Wat u houdt, krijgt een uniek wachtwoord.'],
  needs: ['Uw gsm', 'Uw e-mail', 'Een blad papier'],
  steps: [
    {
      title: 'Maak een lijst',
      blocks: [
        { type: 'p', text: 'Er zijn drie plaatsen waar u kunt zoeken. Schrijf elke website die u vindt op uw blad.' },
        {
          type: 'list',
          items: [
            'De wachtwoorden die uw gsm of uw wachtwoordapp bewaart: daar staat bij elke website een naam.',
            'Uw e-mail: zoek naar ‘welkom’, ‘bevestig uw account’, ‘uw bestelling’ of ‘nieuwsbrief’.',
            'Websites waar u zich aanmeldde met ‘Inloggen met Google’, ‘met Apple’ of ‘met Facebook’.',
          ],
        },
      ],
      ios: [
        { type: 'path', items: ['Open de app Wachtwoorden', 'Alle'] },
        { type: 'path', items: ['Instellingen', 'Tik bovenaan op uw naam', 'Log in met Apple (oudere iOS: eerst ‘Inloggen en beveiliging’)'] },
      ],
      android: [
        { type: 'p', text: 'Bewaart uw gsm uw wachtwoorden? Open dan de app Wachtwoorden. Hebt u die nog niet? Ze is gratis. In de Play Store heet ze ‘Google Wachtwoordmanager’:' },
        ...GOOGLE_PASSWORDS,
        { type: 'p', text: 'Zo vindt u de websites waar u zich aanmeldde met Google:' },
        { type: 'path', drawn: true, items: ['Instellingen', 'Google (soms: ‘Google services’)', 'Tik bovenaan op uw naam', 'Je Google-account beheren (soms: ‘Google-account’)', 'Beveiliging en inloggen (soms: ‘Beveiliging’)', 'Je koppelingen met apps en services van derden', 'Alle koppelingen bekijken'] },
      ],
    },
    {
      title: 'Houden of weg?',
      blocks: [
        { type: 'p', text: 'Zet achter elke website ‘houden’ of ‘weg’.' },
        { type: 'list', items: ['Weg mag: een webwinkel waar u één keer iets kocht, een oud sociaal netwerk, een spelletje van vroeger, een site voor een wedstrijd.', 'Houden: wat u nog gebruikt, en alles van uw bank, uw ziekenfonds en de overheid.'] },
        { type: 'warn', text: 'Sluit geen oud e-mailadres dat u nog gebruikt om andere accounts terug te krijgen. Kijk eerst in uw herstelgegevens (opdracht ‘Geef uw e-mail een uniek wachtwoord’, eerste stap).' },
        { type: 'tip', text: 'Begin met de accounts waar uw bankkaart in zit. Die zijn het belangrijkst om te sluiten, of om goed te beveiligen.' },
      ],
    },
    {
      title: 'Sluit een account',
      blocks: [
        { type: 'path', items: ['Ga naar de website (typ het adres zelf)', 'Meld u aan', 'Zoek bij ‘Mijn account’, ‘Profiel’ of ‘Instellingen’', 'Account verwijderen (of: Account sluiten)'] },
        { type: 'p', text: 'De website vraagt soms uw wachtwoord, of stuurt een mail om te bevestigen. Dat is normaal: u vroeg er zelf om.' },
        { type: 'tip', text: 'Vindt u het niet, of kent u het wachtwoord niet meer? Dan mag u het vragen met een brief. Die staat klaar bij ‘Vraag uw gegevens op, of laat ze wissen’, ook op de Zolder.' },
        { type: 'ok', text: 'u een mail kreeg dat uw account verwijderd is. Streep het door op uw blad.' },
      ],
    },
    {
      title: 'Wat u houdt',
      blocks: [
        { type: 'p', text: 'Geef elk account dat u houdt een uniek wachtwoord, en laat uw gsm het onthouden, of schrijf het in uw boekje. Hoe u een sterk wachtwoord maakt, staat in de opdracht ‘Geef uw e-mail een uniek wachtwoord’.' },
        { type: 'p', text: 'Haal bij webwinkels die u zelden gebruikt uw bankkaart uit het account. Die vult u bij een volgende aankoop gewoon opnieuw in.' },
      ],
    },
  ],
  doneTitle: 'Uw zolder is opgeruimd',
  doneText: ['Hoe minder accounts, hoe minder deuren. Maak één keer per jaar opnieuw zo’n lijst.'],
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
  title: 'Vraag uw gegevens op, of laat ze wissen',
  minutes: 10,
  why: [
    'In Europa hebt u rechten als het over uw gegevens gaat. U mag vragen wat een bedrijf over u weet, u mag vragen om alles te wissen, en u mag reclame weigeren.',
    'Een bedrijf moet binnen één maand antwoorden. Het is gratis.',
  ],
  changes: ['Niets, tot u een brief verstuurt. Hier staan drie brieven klaar die u kunt kopiëren en in een mail plakken.'],
  needs: ['Uw e-mail', 'Het e-mailadres voor privacy van het bedrijf'],
  steps: [
    {
      title: 'Zoek het juiste adres',
      blocks: [
        { type: 'p', text: 'Elk bedrijf heeft een privacyverklaring op zijn website. Daar staat naar welk adres u zulke vragen stuurt.' },
        { type: 'path', items: ['Ga naar de website van het bedrijf (typ het adres zelf)', 'Schuif helemaal naar beneden', 'Tik op ‘Privacy’, ‘Privacybeleid’ of ‘Privacyverklaring’', 'Zoek een e-mailadres, vaak privacy@ of dpo@'] },
        { type: 'tip', text: 'Vindt u geen adres? Gebruik het gewone contactadres of contactformulier, en zet ‘AVG-verzoek’ in het onderwerp.' },
      ],
    },
    {
      title: 'Wat wilt u vragen?',
      readOnly: true,
      blocks: [
        { type: 'list', items: ['Wat weet u over mij? (inzage)', 'Wis alles over mij. (wissen)', 'Stuur mij geen reclame meer. (bezwaar)'] },
        { type: 'p', text: 'Kies de brief die past, in de volgende stappen. Tik op ‘Kopieer deze brief’, open een nieuwe mail, en plak de tekst. Vul uw naam en e-mailadres in, onderaan.' },
        { type: 'tip', text: 'Bewaar uw verstuurde mail. Daarin staat de datum: zo weet u wanneer de maand om is.' },
      ],
    },
    {
      title: 'Brief: wat weet u over mij?',
      blocks: [{ type: 'letter', title: 'Inzage', text: LETTER_INZAGE }],
    },
    {
      title: 'Brief: wis mijn gegevens',
      blocks: [
        { type: 'letter', title: 'Wissen', text: LETTER_WISSEN },
        { type: 'tip', text: 'Een bedrijf mag sommige gegevens toch bewaren als de wet dat vraagt, bijvoorbeeld facturen. Dat moet het dan wel uitleggen.' },
      ],
    },
    {
      title: 'Brief: geen reclame meer',
      blocks: [{ type: 'letter', title: 'Bezwaar tegen reclame', text: LETTER_RECLAME }],
    },
    {
      title: 'Geen antwoord na een maand?',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Stuur een herinnering, met uw eerste mail erbij. Blijft het stil, dan mag u een klacht indienen bij de Gegevensbeschermingsautoriteit (GBA). Dat is gratis.' },
        { type: 'p', text: 'Op de website van de GBA staat een klachtenformulier. Vul het in, zet uw handtekening en stuur het op via hun website. Lukt dat niet? Stuur het dan met de post naar: Gegevensbeschermingsautoriteit, Drukpersstraat 35, 1000 Brussel.' },
        { type: 'link', label: 'Open de uitleg van de GBA', href: 'https://www.gegevensbeschermingsautoriteit.be/burger/acties/klacht-indienen' },
        { type: 'tip', text: 'Het kan enkele maanden duren voor de GBA antwoordt.' },
      ],
    },
  ],
  doneTitle: 'U kent uw rechten',
  doneText: ['Een bedrijf mag soms vragen om te bewijzen wie u bent. Stuur dan nooit zomaar een kopie van uw identiteitskaart: vraag eerst waarom, en zet er een vermelding op (opdracht ‘Bescherm uw identiteitskaart’).'],
  checkedOn: null,
};

export const zoekUzelf: Mission = {
  id: 'zoek-uzelf',
  room: 'zolder',
  title: 'Wat staat er online over u?',
  minutes: 15,
  why: [
    'Wat iedereen over u kan vinden, kunnen oplichters ook vinden. Ze gebruiken het om geloofwaardig te klinken: ‘Goedemiddag mevrouw Peeters, uit Mechelen…’.',
  ],
  changes: ['U weet wat er over u te vinden is, en vraagt om te wissen wat er niet hoort.', 'U krijgt minder reclame per post, telefoon en mail.'],
  needs: ['Uw gsm of computer'],
  steps: [
    {
      title: 'Zoek uzelf op',
      blocks: [
        { type: 'p', text: 'Zoek in Google op uw volledige naam tussen aanhalingstekens, samen met uw gemeente. Bijvoorbeeld: "Maria Peeters" Mechelen. Kijk ook bij ‘Afbeeldingen’.' },
        { type: 'p', text: 'Zoek daarna ook op uw telefoonnummer en uw e-mailadres.' },
        { type: 'tip', text: 'Ziet u uw adres, telefoonnummer of foto’s die u niet zelf deelde? Noteer de website.' },
      ],
    },
    {
      title: 'Vraag de website om het te wissen',
      blocks: [
        { type: 'p', text: 'Staat er iets over u dat er niet hoort? Vraag de website eerst zelf om het te verwijderen. Gebruik de brief ‘Wis mijn gegevens’.' },
        { type: 'link', label: 'Naar de brieven', href: '#/missie/gdpr' },
        { type: 'p', text: 'Haalt de website het weg? Dan verdwijnt het na een tijd ook uit Google.' },
      ],
    },
    {
      title: 'Vraag Google om het niet meer te tonen',
      blocks: [
        { type: 'p', text: 'Haalt de website het niet weg? In Europa mag u Google vragen om een resultaat bij uw naam niet meer te tonen. Dat heet het ‘recht op vergetelheid’. Google bekijkt elk verzoek apart en zegt niet altijd ja.' },
        { type: 'link', label: 'Open het formulier van Google', href: 'https://reportcontent.google.com/forms/rtbf?hl=nl' },
        { type: 'p', text: 'U vult in welke link het is en waarom die over u gaat. Google vraagt soms een bewijs dat u het bent. Zet dan een vermelding op die kopie.' },
      ],
    },
    {
      title: 'Minder reclame per post en telefoon',
      blocks: [
        { type: 'p', text: 'Geen geadresseerde reclame meer? Schrijf u in op de Robinsonlijst. Geen verkooptelefoontjes meer? Schrijf u in op de Bel-me-niet-meer-lijst. Beide zijn gratis.' },
        { type: 'link', label: 'Uitleg van de Vlaamse overheid', href: 'https://www.vlaanderen.be/ongewenst-reclamedrukwerk' },
        { type: 'link', label: 'Open bel-me-niet-meer.be', href: 'https://www.bel-me-niet-meer.be' },
        { type: 'tip', text: 'Een sticker ‘Geen reclame’ op uw brievenbus houdt folders tegen die niet op uw naam staan.' },
      ],
    },
    {
      title: 'Minder reclame in uw mail',
      blocks: [
        { type: 'p', text: 'Een nieuwsbrief waarvoor u zich ooit inschreef, bijvoorbeeld van een winkel die u kent? Uitschrijven werkt: de link staat onderaan de mail.' },
        { type: 'p', text: 'Rommel van onbekenden? Tik nergens op, ook niet op ‘uitschrijven’. Markeer de mail als spam:' },
        { type: 'list', items: ['Gmail: open de mail, tik op ⋮ rechtsboven, ‘Spam melden’.', 'Outlook: open de mail, tik op ··· , ‘Rapporteren’ of ‘Ongewenste e-mail’.', 'iPhone Mail: veeg de mail naar links, ‘Meer’, ‘Verplaats naar Ongewenst’.'] },
      ],
    },
  ],
  doneTitle: 'U weet wat er over u online staat',
  doneText: ['Zoek uzelf eens per jaar opnieuw op.'],
  checkedOn: null,
};

export const ZOLDER: Mission[] = [oudeAccounts, gdpr, zoekUzelf];
