import type { Mission } from '../types';

/** Woonkamer: Facebook, Instagram and other social media, second-hand sites, oversharing, fake friends. */

export const facebook: Mission = {
  id: 'facebook',
  room: 'woonkamer',
  title: 'Zet Facebook goed in',
  minutes: 15,
  why: [
    'Op Facebook deelt u veel: foto’s, verjaardagen, wie uw familie is. Oplichters gebruiken dat om u of uw vrienden te bedriegen.',
    'Wie uw Facebook overneemt, stuurt in uw naam berichten naar uw vrienden, vaak met een vraag om geld.',
  ],
  changes: [
    'Alleen uw vrienden zien uw berichten.',
    'Logt iemand in op een nieuw toestel, dan krijgt u een melding en is ook uw gsm nodig.',
  ],
  needs: ['Uw gsm met de Facebook-app', 'Uw wachtwoord van Facebook'],
  notUsed: 'Ik gebruik geen Facebook',
  steps: [
    {
      title: 'Doe de privacycontrole',
      blocks: [
        { type: 'path', items: ['Facebook', 'Menu (☰ of uw foto)', 'Instellingen en privacy', 'Instellingen', 'Privacycontrole'] },
        { type: 'p', text: 'Facebook loopt alles stap voor stap met u door. Kies:' },
        {
          type: 'list',
          items: ['Uw berichten: Vrienden.', 'Uw vriendenlijst: Alleen ik.', 'Wie u kan vinden met uw telefoonnummer of e-mailadres: Alleen ik.'],
        },
      ],
    },
    {
      title: 'Zet het tweede slot aan',
      blocks: [
        { type: 'path', items: ['Instellingen en privacy', 'Accountcentrum', 'Wachtwoord en beveiliging', 'Tweestapsverificatie'] },
        { type: 'p', text: 'Kies een sms naar uw gsm, of een melding op uw gsm. Schrijf de herstelcodes op papier.' },
      ],
    },
    {
      title: 'Krijg een melding bij een nieuwe aanmelding',
      blocks: [
        { type: 'path', items: ['Accountcentrum', 'Wachtwoord en beveiliging', 'Inlogmeldingen'] },
        { type: 'p', text: 'Kijk daar ook bij ‘Waar je bent ingelogd’. Kent u een toestel niet? Log het uit.' },
      ],
    },
    {
      title: 'Bezwaar tegen AI-training (mag)',
      blocks: [
        { type: 'p', text: 'Meta, het bedrijf achter Facebook, gebruikt openbare berichten en foto’s van volwassenen in de EU om zijn AI te trainen. U mag daartegen bezwaar maken.' },
        { type: 'path', items: ['Instellingen en privacy', 'Privacycentrum', 'zoek “AI bij Meta”'] },
        { type: 'p', text: 'Kies daar ‘Bezwaar maken’ en vul het formulier in. U hoeft geen reden te geven.' },
        { type: 'tip', text: 'Een bezwaar geldt voor de toekomst. Wat al gebruikt is, blijft gebruikt.' },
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
    'Ook op andere sociale media zien vreemden meer dan u denkt. En ook daar proberen oplichters accounts over te nemen.',
  ],
  changes: ['Alleen mensen die u kiest, zien uw berichten.', 'Uw accounts hebben een tweede slot.'],
  needs: ['Uw gsm met de apps die u gebruikt'],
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
      blocks: [{ type: 'p', text: 'Dan zien alleen mensen die u goedkeurt uw foto’s en berichten.' }],
      byChoice: {
        instagram: [{ type: 'path', items: ['Instagram', 'uw profiel', '☰', 'Accountprivacy', 'Privéaccount'] }],
        tiktok: [{ type: 'path', items: ['TikTok', 'Profiel', '☰', 'Instellingen en privacy', 'Privacy', 'Privéaccount'] }],
        linkedin: [
          { type: 'p', text: 'LinkedIn is meestal openbaar, voor uw werk. Kijk wat u toont:' },
          { type: 'path', items: ['LinkedIn', 'uw foto', 'Instellingen', 'Zichtbaarheid'] },
        ],
      },
    },
    {
      title: 'Zet het tweede slot aan',
      blocks: [{ type: 'p', text: 'Kies een sms of een melding op uw gsm. Schrijf de herstelcodes op papier.' }],
      byChoice: {
        instagram: [{ type: 'path', items: ['☰', 'Accountcentrum', 'Wachtwoord en beveiliging', 'Tweestapsverificatie'] }],
        tiktok: [{ type: 'path', items: ['☰', 'Instellingen en privacy', 'Beveiliging', 'Verificatie in twee stappen'] }],
        linkedin: [{ type: 'path', items: ['Instellingen', 'Aanmelden en beveiliging', 'Verificatie in twee stappen'] }],
      },
    },
    {
      title: 'AI-training uitzetten (mag)',
      blocks: [{ type: 'p', text: 'Sommige diensten gebruiken uw berichten om hun AI te trainen. U mag dat weigeren.' }],
      byChoice: {
        instagram: [{ type: 'p', text: 'Instagram is van Meta, net als Facebook. Een bezwaar via het Privacycentrum van Facebook of Instagram geldt voor beide, als ze in hetzelfde Accountcentrum zitten.' }],
        tiktok: [{ type: 'p', text: 'Zoek in de instellingen naar ‘privacy’ en lees wat er over gegevensgebruik staat. Twijfelt u? Deel dan minder.' }],
        linkedin: [{ type: 'path', items: ['Instellingen', 'Gegevensprivacy', 'Gegevens voor verbetering van generatieve AI', 'Uit'] }],
      },
    },
  ],
  doneTitle: 'Uw sociale media zijn beter ingesteld',
  doneText: ['Gebruikt u er meer dan één? Tik op ‘Andere keuze’ en doe het voor de volgende.'],
  checkedOn: null,
};

export const tweedehands: Mission = {
  id: 'tweedehands',
  room: 'woonkamer',
  title: 'Veilig kopen en verkopen op 2dehands en Vinted',
  minutes: 10,
  why: [
    'Op 2dehands, Vinted en Facebook Marketplace zitten veel eerlijke mensen. Maar oplichters gebruiken ze graag: met valse betaallinks en spullen die nooit komen.',
  ],
  needs: ['10 minuten'],
  notUsed: 'Ik koop en verkoop niets online',
  steps: [
    {
      title: 'De belangrijkste regel',
      blocks: [
        { type: 'p', text: 'Blijf in de chat en de betaling van de website zelf. Wil iemand verder praten via WhatsApp of mail? Dat is het eerste teken van oplichting.' },
      ],
    },
    {
      title: 'Als u verkoopt',
      blocks: [
        { type: 'p', text: 'Een koper die een link stuurt ‘om uw geld te ontvangen’, is altijd een oplichter.' },
        {
          type: 'example',
          from: 'Koper op Vinted',
          message: 'Ik heb betaald via de beveiligde betaling. Bevestig de ontvangst via deze link met uw bankkaart.',
          answer: 'scam',
          explain: 'Om geld te ontvangen, vult u nooit uw kaartgegevens in en bevestigt u niets in uw bankapp.',
        },
      ],
    },
    {
      title: 'Als u koopt',
      blocks: [
        {
          type: 'list',
          items: [
            'Is de prijs veel te mooi?',
            'Heeft de verkoper haast, of ‘veel andere gegadigden’?',
            'Wil hij dat u vooraf overschrijft, buiten de website?',
          ],
        },
        { type: 'p', text: 'Liefst: haal het af, bekijk het, en betaal pas dan.' },
      ],
    },
  ],
  doneTitle: 'U koopt en verkoopt veilig',
  doneText: ['Twijfelt u? Stop het gesprek. Een echte koper of verkoper vindt altijd een veilige manier.'],
  checkedOn: null,
};

export const delen: Mission = {
  id: 'delen',
  room: 'woonkamer',
  title: 'Wat deelt u beter niet?',
  minutes: 5,
  why: [
    'Wat u online zet, kan iedereen gebruiken. Ook oplichters en inbrekers. Een paar kleine gewoontes maken veel verschil.',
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
            'Foto’s waarop sleutels, tickets, een huisnummer of een nummerplaat staan.',
            'De school of naam van uw kleinkinderen.',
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
  ],
  doneTitle: 'U deelt bewuster',
  doneText: ['Twijfelt u of iets online mag? Vraag u af: vind ik het goed dat een vreemde dit ziet?'],
  checkedOn: null,
};

export const nepvrienden: Mission = {
  id: 'nepvrienden',
  room: 'woonkamer',
  title: 'Nepaccounts van vrienden herkennen',
  minutes: 5,
  why: [
    'Oplichters kopiëren soms het profiel van iemand die u kent: dezelfde foto, dezelfde naam. Daarna vragen ze u geld, of een code.',
  ],
  needs: ['5 minuten'],
  steps: [
    {
      title: 'Een tweede vriendschapsverzoek',
      blocks: [
        { type: 'p', text: 'Krijgt u een verzoek van iemand die al uw vriend is? Dan is het bijna altijd een kopie. Bel die persoon en vraag het.' },
      ],
    },
    {
      title: 'Een vriend vraagt geld of een code',
      blocks: [
        {
          type: 'example',
          from: 'Messenger, van een vriendin',
          message: 'Hoi! Ik kan even niet in mijn account. Ik heb je een code gestuurd per sms, kun je die even doorsturen?',
          answer: 'scam',
          explain: 'Met die code nemen ze uw account over. Bel uw vriendin op haar gewone nummer.',
        },
      ],
    },
    {
      title: 'Meld het nepaccount',
      blocks: [
        { type: 'path', items: ['het nepprofiel', '···', 'Melden', 'Doet zich voor als iemand anders'] },
        { type: 'p', text: 'Laat het ook weten aan de echte persoon, zodat die zijn vrienden kan waarschuwen.' },
      ],
    },
  ],
  doneTitle: 'U herkent een nepvriend',
  doneText: ['Geld of een code via een bericht? Altijd eerst bellen, op een nummer dat u al had.'],
  checkedOn: null,
};

export const WOONKAMER: Mission[] = [facebook, socialeMedia, tweedehands, delen, nepvrienden];
