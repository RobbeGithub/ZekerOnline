import type { Mission } from '../types';
import { fraudForm } from '../fraud-form';

/** Woonkamer: Facebook, Instagram and other social media, second-hand sites, oversharing, fake friends. */

export const facebook: Mission = {
  id: 'facebook',
  room: 'woonkamer',
  title: 'Zet Facebook goed in',
  minutes: 20,
  why: [
    'Op Facebook deelt u veel: foto’s, verjaardagen, wie uw familie is. Oplichters gebruiken dat om u of uw vrienden te bedriegen.',
    'Wie uw Facebook overneemt, stuurt in uw naam berichten naar uw vrienden, vaak met een vraag om geld of een code.',
  ],
  changes: [
    'Alleen uw vrienden zien uw berichten. Vreemden vinden u niet meer met uw telefoonnummer.',
    'Logt iemand in op een nieuw toestel, dan krijgt u een melding, en is ook uw gsm nodig. Op uw eigen gsm blijft u gewoon ingelogd.',
  ],
  needs: ['Uw gsm met de Facebook-app', 'Uw wachtwoord van Facebook', 'Uw wachtwoordboekje'],
  notUsed: 'Ik gebruik geen Facebook',
  steps: [
    {
      title: 'Open de instellingen',
      blocks: [
        { type: 'path', items: ['Open de Facebook-app', 'Tik op ☰ (drie streepjes) of op uw foto: rechtsboven of rechtsonder', 'Tandwiel, of ‘Instellingen en privacy’', 'Instellingen'] },
        { type: 'p', text: 'Facebook verandert vaak zijn menu’s. Vindt u een knop niet? Tik op het vergrootglas bovenaan de instellingen en typ de naam die hier staat.' },
      ],
    },
    {
      title: 'Doe de privacycontrole',
      blocks: [
        { type: 'path', drawn: { app: 'Facebook' }, items: ['Instellingen', 'Privacycontrole'] },
        { type: 'p', text: 'Facebook loopt alles stap voor stap met u door, in een paar blokken. Kies:' },
        {
          type: 'list',
          items: ['Wie kan je berichten zien: Vrienden.', 'Uw vriendenlijst: Alleen ik.', 'Wie u kan vinden met uw telefoonnummer of e-mailadres: Alleen ik.', 'Uw geboortedatum, telefoonnummer en adres op uw profiel: Alleen ik.'],
        },
        { type: 'tip', text: 'Bij ‘Eerdere berichten beperken’ kunt u in één keer al uw oude openbare berichten op ‘Vrienden’ zetten.' },
        { type: 'ok', text: 'Facebook ‘Je hebt de privacycontrole voltooid’ toont, of alle blokken een vinkje hebben.' },
      ],
    },
    {
      title: 'Zet het tweede slot aan',
      blocks: [
        { type: 'path', items: ['Instellingen', 'Accountcentrum', 'Wachtwoord en beveiliging', 'Tweestapsverificatie', 'Tik op uw Facebook-account'] },
        { type: 'p', text: 'Facebook vraagt eerst uw wachtwoord. Dat is in orde: u hebt het menu zelf geopend.' },
        { type: 'p', text: 'Kies hoe u wilt bevestigen. Het eenvoudigst is ‘Sms of WhatsApp’: Facebook stuurt dan een code naar uw gsm als iemand op een nieuw toestel inlogt. Gebruikt u al Microsoft Authenticator of Google Authenticator? Kies dan ‘Authenticatie-app’.' },
        { type: 'p', text: 'Facebook stuurt meteen een code om te testen. Typ die zelf in, op dit scherm.' },
        { type: 'p', text: 'Bewaar daarna de reservecodes:' },
        { type: 'path', items: ['Tweestapsverificatie', 'Aanvullende methoden', 'Herstelcodes', 'Codes ophalen'] },
        { type: 'p', text: 'Schrijf ze in uw wachtwoordboekje, op de bladzijde ‘Facebook’. Met één code komt u binnen als u uw gsm kwijt bent.' },
        { type: 'ok', text: 'er bij Tweestapsverificatie ‘Aan’ staat, en de codes in uw boekje staan.' },
      ],
    },
    {
      title: 'Krijg een melding bij een nieuwe aanmelding',
      blocks: [
        { type: 'path', items: ['Accountcentrum', 'Wachtwoord en beveiliging', 'Inlogmeldingen', 'Tik op uw account', 'Meldingen en e-mail: aan'] },
        { type: 'p', text: 'Kijk daarna ook bij ‘Waar je bent ingelogd’ (in hetzelfde menu). Kent u een toestel niet? Tik erop en kies ‘Uitloggen’.' },
        { type: 'tip', text: 'Krijgt u ooit zo’n melding terwijl u het niet zelf was? Verander dan meteen uw wachtwoord, via de app zelf.' },
      ],
    },
    {
      title: 'Bezwaar tegen AI-training (mag)',
      blocks: [
        { type: 'p', text: 'Meta, het bedrijf achter Facebook, gebruikt openbare berichten en foto’s van volwassenen in de EU om zijn AI te trainen. U mag daartegen bezwaar maken. Hebt u in de privacycontrole alles op ‘Vrienden’ gezet? Dan is er al veel minder openbaar.' },
        { type: 'path', items: ['Instellingen', 'Privacycentrum', 'Zoek: AI bij Meta', 'Bezwaar maken'] },
        { type: 'p', text: 'Vul het formulier in. U hoeft geen reden te geven. U krijgt een mail als het verwerkt is.' },
        { type: 'tip', text: 'Een bezwaar geldt voor de toekomst. Wat al gebruikt is, blijft gebruikt. Wilt u dit niet? Sla de stap over.' },
      ],
    },
  ],
  doneTitle: 'Facebook is beter ingesteld',
  doneText: [
    'Vraagt een vriend via Messenger om geld of een code? Bel die vriend eerst op.',
    'Facebook verandert vaak zijn menu’s. Doe de privacycontrole eens per jaar opnieuw.',
  ],
  checkedOn: null,
};

export const socialeMedia: Mission = {
  id: 'sociale-media',
  room: 'woonkamer',
  title: 'Instagram, TikTok en LinkedIn',
  minutes: 10,
  why: [
    'Ook op andere sociale media zien vreemden meer dan u denkt. En ook daar proberen oplichters accounts over te nemen, om uw vrienden op te lichten.',
  ],
  changes: ['Alleen mensen die u goedkeurt, zien uw berichten.', 'Uw account heeft een tweede slot: wie op een nieuw toestel inlogt, heeft ook uw gsm nodig.'],
  needs: ['Uw gsm met de app die u gebruikt', 'Uw wachtwoordboekje'],
  notUsed: 'Ik gebruik geen van deze',
  choose: {
    question: 'Welke gebruikt u het meest?',
    options: [
      { id: 'instagram', label: 'Instagram' },
      { id: 'tiktok', label: 'TikTok' },
      { id: 'linkedin', label: 'LinkedIn' },
    ],
  },
  steps: [
    {
      title: 'Maak uw account privé',
      blocks: [{ type: 'p', text: 'Dan zien alleen mensen die u goedkeurt uw foto’s en berichten. Wie u al volgt, blijft u volgen.' }],
      byChoice: {
        instagram: [
          { type: 'path', items: ['Open Instagram', 'Tik rechtsonder op uw foto', '☰ rechtsboven', 'Accountprivacy', 'Privéaccount: aan'] },
          { type: 'ok', text: 'er een slotje naast uw naam staat.' },
        ],
        tiktok: [
          { type: 'path', items: ['Open TikTok', 'Profiel (rechtsonder)', '☰ rechtsboven', 'Instellingen en privacy', 'Privacy', 'Privéaccount: aan'] },
          { type: 'ok', text: 'de schakelaar bij Privéaccount aanstaat.' },
        ],
        linkedin: [
          { type: 'p', text: 'LinkedIn is meestal openbaar, want het is bedoeld voor uw werk. Kijk wel wat u toont:' },
          { type: 'path', items: ['Open LinkedIn', 'Tik op uw foto', 'Instellingen', 'Zichtbaarheid', 'Profielweergave en contactgegevens'] },
          { type: 'p', text: 'Zet uw telefoonnummer en e-mailadres op ‘Alleen ik’ of ‘Connecties’.' },
        ],
      },
    },
    {
      title: 'Zet het tweede slot aan',
      blocks: [
        { type: 'p', text: 'De app vraagt eerst uw wachtwoord. Dat is in orde: u hebt het menu zelf geopend. Kies daarna een sms, of een authenticatie-app als u die al gebruikt. U krijgt meteen een code om te testen: typ die zelf in.' },
      ],
      byChoice: {
        instagram: [
          { type: 'path', items: ['☰', 'Accountcentrum', 'Wachtwoord en beveiliging', 'Tweestapsverificatie', 'Tik op uw account'] },
          { type: 'p', text: 'Bewaar de herstelcodes: Tweestapsverificatie › Aanvullende methoden › Herstelcodes. Schrijf ze in uw wachtwoordboekje.' },
          { type: 'tip', text: 'Zit uw Instagram in hetzelfde Accountcentrum als uw Facebook? Dan ziet u beide hier.' },
        ],
        tiktok: [
          { type: 'path', items: ['☰', 'Instellingen en privacy', 'Beveiliging', 'Verificatie in twee stappen'] },
          { type: 'p', text: 'Kies er twee, bijvoorbeeld sms en e-mail. TikTok vraagt er minstens twee.' },
        ],
        linkedin: [
          { type: 'path', items: ['Tik op uw foto', 'Instellingen', 'Aanmelden en beveiliging', 'Verificatie in twee stappen', 'Inschakelen'] },
          { type: 'p', text: 'LinkedIn toont daarna herstelcodes. Schrijf ze in uw wachtwoordboekje.' },
        ],
      },
    },
    {
      title: 'AI-training uitzetten (mag)',
      blocks: [{ type: 'p', text: 'Sommige diensten gebruiken uw berichten om hun AI te trainen. U mag dat weigeren. Wilt u dit niet? Sla de stap over.' }],
      byChoice: {
        instagram: [{ type: 'p', text: 'Instagram is van Meta, net als Facebook. U maakt bezwaar via het Privacycentrum: ☰ › Privacycentrum › zoek ‘AI bij Meta’ › Bezwaar maken. Zit uw account in hetzelfde Accountcentrum als Facebook? Dan geldt één bezwaar voor beide.' }],
        tiktok: [{ type: 'p', text: 'TikTok heeft hier geen aparte schakelaar voor. Uw account privé zetten, zoals in de eerste stap, helpt het meest.' }],
        linkedin: [
          { type: 'path', drawn: { app: 'LinkedIn' }, items: ['Instellingen', 'Gegevensprivacy', 'Gegevens voor verbetering van generatieve AI: uit'] },
          { type: 'ok', text: 'de schakelaar uitstaat.' },
        ],
      },
    },
  ],
  doneTitle: 'Uw sociale media zijn beter ingesteld',
  doneText: ['Gebruikt u er meer dan één? Tik op ‘Andere keuze’ en doe het ook voor de volgende.'],
  checkedOn: null,
};

export const tweedehands: Mission = {
  id: 'tweedehands',
  room: 'woonkamer',
  title: 'Veilig kopen en verkopen op 2dehands en Vinted',
  minutes: 10,
  why: [
    'Op 2dehands, Vinted en Facebook Marketplace zitten veel eerlijke mensen. Maar oplichters gebruiken ze graag: met valse betaallinks, valse koeriers en spullen die nooit komen.',
  ],
  needs: ['10 minuten'],
  notUsed: 'Ik koop en verkoop niets online',
  steps: [
    {
      title: 'De belangrijkste regel',
      blocks: [
        { type: 'p', text: 'Blijf in de chat van de website of app zelf. Wil iemand verder praten via WhatsApp, sms of mail? Dat is het eerste teken van oplichting: daar ziet de website niet mee, en daar komen de valse links.' },
        { type: 'tip', text: 'Heeft de website een eigen betaalsysteem en verzending, zoals Vinted? Gebruik dat. Dan kan de website helpen als er iets misgaat.' },
      ],
    },
    {
      title: 'Als u verkoopt',
      blocks: [
        { type: 'p', text: 'Een koper die een link stuurt ‘om uw geld te ontvangen’, ‘om de verzending te regelen’ of ‘om uw rekening te verifiëren’, is altijd een oplichter. De link leidt naar een valse pagina die eruitziet als 2dehands, Vinted, bpost of uw bank.' },
        {
          type: 'example',
          from: 'Koper, via WhatsApp',
          message: 'Ik heb betaald via de beveiligde betaling van 2dehands. Bevestig de ontvangst via deze link met uw bankkaart.',
          answer: 'scam',
          explain: 'Om geld te ontvangen, vult u nooit uw kaartgegevens in en bevestigt u niets in uw bankapp.',
        },
        { type: 'p', text: 'Wil de koper het komen afhalen? Laat hem ter plaatse betalen, met Wero, Bancontact Pay of contant. Kijk zelf in uw bankapp of het geld er is, voor hij vertrekt.' },
      ],
    },
    {
      title: 'Als u koopt',
      blocks: [
        { type: 'list', items: ['Is de prijs veel te mooi?', 'Heeft de verkoper haast, of ‘veel andere gegadigden’?', 'Wil hij dat u vooraf overschrijft, buiten de website?', 'Is het profiel heel nieuw, zonder beoordelingen?'] },
        { type: 'p', text: 'Liefst: haal het af, bekijk het, en betaal pas dan. Afspreken? Doe het op een drukke plaats, of neem iemand mee.' },
        { type: 'tip', text: 'Moet u toch overschrijven? Kijk naar de naamcontrole (opdracht ‘De naamcontrole bij overschrijvingen’, in de Kluis). Klopt de naam niet met de verkoper? Stop.' },
      ],
    },
    {
      title: 'Toch opgelicht?',
      blocks: [
        { type: 'list', items: ['Meld de verkoper of koper op de website, via ‘Melden’ op zijn profiel.', 'Gaf u kaartgegevens of een bankcode? Bel meteen Fraudstop: 078 170 170.', 'Doe aangifte bij de politie. Bewaar de chat en de advertentie als schermafbeelding.'] },
        ...fraudForm('Meld het profiel, het zoekertje of het rekeningnummer van de oplichter ook op fraud.safeonweb.be, een formulier van Safeonweb.'),
        { type: 'link', label: 'Er ging iets mis: wat nu?', href: '#/hulp' },
      ],
    },
  ],
  doneTitle: 'U koopt en verkoopt veilig',
  doneText: ['Stuurt een koper of verkoper een link, vraagt hij uw kaartgegevens, of wil hij verder praten via WhatsApp? Stop het gesprek. Een echte koper of verkoper vindt altijd een veilige manier.'],
  checkedOn: null,
};

export const delen: Mission = {
  id: 'delen',
  room: 'woonkamer',
  title: 'Wat deelt u beter niet?',
  minutes: 5,
  why: [
    'Wat u online zet, kan iedereen gebruiken. Ook oplichters en inbrekers. Met uw geboortedatum, uw adres en de namen van uw familie klinkt een oplichter aan de telefoon heel echt.',
  ],
  needs: ['5 minuten'],
  steps: [
    {
      title: 'Liever niet online',
      blocks: [
        {
          type: 'list',
          items: [
            'Uw volledige geboortedatum samen met uw adres.',
            '‘Twee weken op reis!’ terwijl u nog weg bent. Deel uw foto’s liever als u terug bent.',
            'Foto’s waarop sleutels, tickets, een huisnummer, een nummerplaat of een bankkaart staan.',
            'Foto’s of de school van uw kleinkinderen, zonder toestemming van hun ouders.',
          ],
        },
      ],
    },
    {
      title: 'Pas op voor leuke quizzen',
      blocks: [
        { type: 'p', text: '‘Wat was uw eerste huisdier? En de straat waar u opgroeide?’ Zulke vragen zijn vaak ook de veiligheidsvragen van websites.' },
        {
          type: 'example',
          from: 'Facebook-quiz',
          message: 'Uw artiestennaam = de naam van uw eerste huisdier + de meisjesnaam van uw moeder! Deel hem in de reacties!',
          answer: 'scam',
          explain: 'Het lijkt onschuldig, maar dat zijn klassieke antwoorden op veiligheidsvragen. Doe niet mee.',
        },
      ],
    },
    {
      title: 'Kijk wat vreemden van u zien',
      blocks: [
        { type: 'p', text: 'Op Facebook kunt u uw profiel bekijken zoals een vreemde het ziet:' },
        { type: 'path', items: ['Facebook', 'Tik op uw foto (uw profiel)', '··· naast ‘Profiel bewerken’', 'Weergeven als'] },
        { type: 'p', text: 'Ziet een vreemde uw geboortedatum, telefoonnummer, adres of familie? Doe dan de privacycontrole in de opdracht ‘Zet Facebook goed in’.' },
        { type: 'ok', text: 'een vreemde alleen uw naam en profielfoto ziet.' },
      ],
    },
  ],
  doneTitle: 'U deelt bewuster',
  doneText: ['Weet u niet of u iets online mag zetten? Vraag u af: vind ik het goed dat een vreemde dit ziet?'],
  checkedOn: null,
};

export const nepvrienden: Mission = {
  id: 'nepvrienden',
  room: 'woonkamer',
  title: 'Nepaccounts van vrienden herkennen',
  minutes: 5,
  why: [
    'Oplichters kopiëren soms het profiel van iemand die u kent: dezelfde foto, dezelfde naam. Of ze nemen het echte account van een vriend over. Daarna vragen ze u geld, of een code.',
  ],
  needs: ['5 minuten'],
  steps: [
    {
      title: 'Een tweede vriendschapsverzoek',
      blocks: [
        { type: 'p', text: 'Krijgt u een vriendschapsverzoek van iemand die al uw vriend is? Dan is het bijna altijd een kopie. Aanvaard het niet. Bel die persoon en vraag het.' },
      ],
    },
    {
      title: 'Een vriend vraagt geld of een code',
      blocks: [
        { type: 'p', text: 'Ook een bericht van het echte account van een vriend kan van een oplichter komen, als die het account heeft overgenomen.' },
        {
          type: 'example',
          from: 'Messenger, van een vriendin',
          message: 'Hoi! Ik kan even niet in mijn account. Ik heb je een code gestuurd per sms, kun je die even doorsturen?',
          answer: 'scam',
          explain: 'Met die code nemen ze uw account over. Bel uw vriendin op haar gewone nummer.',
        },
        {
          type: 'example',
          from: 'Messenger, van een neef',
          message: 'Stem je even op mijn dochter in deze wedstrijd? Je moet alleen inloggen via deze link.',
          answer: 'scam',
          explain: 'Een ‘stemwedstrijd’ met een link om in te loggen is een bekende truc om uw wachtwoord te stelen.',
        },
      ],
    },
    {
      title: 'Meld het nepaccount',
      blocks: [
        { type: 'path', items: ['Open het nepprofiel', '··· (drie puntjes)', 'Melden', 'Doet zich voor als iemand anders'] },
        { type: 'p', text: 'Laat het ook weten aan de echte persoon, zodat die zijn vrienden kan waarschuwen.' },
        ...fraudForm('Vroeg het nepaccount u geld of een code? Meld het profiel dan ook op fraud.safeonweb.be, een formulier van Safeonweb.'),
      ],
    },
    {
      title: 'Is uw eigen account overgenomen?',
      blocks: [
        { type: 'p', text: 'Zeggen vrienden dat ze rare berichten van u krijgen? Of kunt u niet meer inloggen? Facebook heeft een hulppagina om uw account terug te krijgen. Open ze op een ander toestel als het moet.' },
        { type: 'link', label: 'Open facebook.com/hacked', href: 'https://www.facebook.com/hacked' },
        { type: 'p', text: 'Zet daarna het tweede slot aan (opdracht ‘Zet Facebook goed in’), en waarschuw uw vrienden.' },
      ],
    },
  ],
  doneTitle: 'U herkent een nepvriend',
  doneText: ['Vraagt een vriend via een bericht om geld of een code? Bel die vriend eerst op, op het nummer dat al in uw contacten staat.'],
  checkedOn: null,
};

export const WOONKAMER: Mission[] = [facebook, socialeMedia, tweedehands, delen, nepvrienden];
