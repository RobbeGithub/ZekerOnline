import type { Mission } from '../types';

/** Bureau: AI apps, photos in the cloud, location and app permissions. The discreet page lives at #/bekeken. */

export const aiApps: Mission = {
  id: 'ai-apps',
  room: 'bureau',
  title: 'AI-apps: wat leren ze van u?',
  minutes: 10,
  why: [
    'Chatbots zoals ChatGPT, Gemini en Copilot zijn handig. Maar wat u erin typt, kan bewaard worden en gebruikt om de AI verder te trainen.',
    'Bij sommige staat dat standaard aan. U mag het zelf uitzetten.',
  ],
  changes: ['Wat u typt, wordt niet meer gebruikt om de AI te trainen.', 'U ziet wat de app over u onthoudt, en wist wat u niet wilt.'],
  needs: ['Uw gsm of computer met de AI-app'],
  notUsed: 'Ik gebruik geen AI-apps',
  choose: {
    question: 'Welke AI-app gebruikt u het meest?',
    options: [
      { id: 'chatgpt', label: 'ChatGPT' },
      { id: 'gemini', label: 'Gemini', hint: 'Van Google' },
      { id: 'copilot', label: 'Copilot', hint: 'Van Microsoft' },
      { id: 'meta', label: 'Meta AI', hint: 'In WhatsApp, Facebook of Instagram' },
      { id: 'andere', label: 'Een andere' },
    ],
  },
  steps: [
    {
      title: 'Zet de training uit',
      blocks: [],
      byChoice: {
        chatgpt: [
          { type: 'path', items: ['ChatGPT', 'uw naam of ☰', 'Instellingen', 'Gegevensbeheer', 'Verbeter het model voor iedereen'] },
          { type: 'p', text: 'Zet dat uit.' },
        ],
        gemini: [
          { type: 'path', items: ['Gemini', 'uw foto', 'Gemini-apps-activiteit'] },
          { type: 'p', text: 'Zet ‘Activiteit bewaren’ uit. Dan bewaart Google uw gesprekken niet langer dan nodig.' },
        ],
        copilot: [
          { type: 'path', items: ['Copilot', 'uw foto', 'Instellingen', 'Privacy', 'Modeltraining'] },
          { type: 'p', text: 'Zet training op tekst en spraak uit.' },
        ],
        meta: [
          { type: 'p', text: 'Meta AI zit in WhatsApp, Facebook en Instagram. U kunt het niet helemaal uitzetten. U kunt wel bezwaar maken tegen het gebruik van uw openbare berichten voor training, via het Privacycentrum van Facebook of Instagram.' },
          { type: 'link', label: 'Zie de missie Facebook', href: '#/missie/facebook' },
        ],
        andere: [{ type: 'p', text: 'Zoek in de instellingen naar ‘training’, ‘gegevens’ of ‘privacy’. Staat er iets als ‘Help ons verbeteren’? Zet het uit.' }],
      },
    },
    {
      title: 'Wat onthoudt de app over u?',
      blocks: [{ type: 'p', text: 'Sommige apps onthouden dingen over u, zoals uw naam, uw familie of uw gezondheid. Kijk wat er staat, en wis wat u niet wilt.' }],
      byChoice: {
        chatgpt: [{ type: 'path', items: ['Instellingen', 'Personalisatie', 'Geheugen', 'Beheren'] }],
        gemini: [{ type: 'path', items: ['uw foto', 'Instellingen', 'zoek “opgeslagen info” of “persoonlijke context”'] }],
        copilot: [{ type: 'path', items: ['Instellingen', 'Privacy', 'zoek “geheugen” of “personalisatie”'] }],
        meta: [{ type: 'p', text: 'Typ in een gesprek met Meta AI geen persoonlijke gegevens.' }],
        andere: [{ type: 'p', text: 'Zoek naar ‘geheugen’ of ‘memory’.' }],
      },
    },
    {
      title: 'Een tweede slot op uw account',
      blocks: [
        { type: 'p', text: 'Logt u in met uw Google-, Microsoft- of Apple-account? Dan beschermt het tweede slot van dat account ook uw AI-app.' },
        { type: 'p', text: 'Hebt u een apart account, met eigen wachtwoord? Zoek in de instellingen naar ‘Beveiliging’ en zet de verificatie in twee stappen aan.' },
      ],
    },
  ],
  doneTitle: 'Uw AI-app leert minder van u',
  doneText: ['Gebruikt u meer dan één AI-app? Tik op ‘Andere keuze’ en doe het ook voor de volgende.'],
  checkedOn: null,
};

export const aiNooit: Mission = {
  id: 'ai-nooit',
  room: 'bureau',
  title: 'Wat u nooit aan een chatbot geeft',
  minutes: 5,
  why: [
    'Een chatbot lijkt een gesprek met een vriend. Maar het is een dienst van een bedrijf, en wat u typt, kan bewaard worden.',
    'Oplichters gebruiken AI ook: voor valse apps, valse beleggingen en zelfs nagemaakte stemmen.',
  ],
  needs: ['5 minuten'],
  steps: [
    {
      title: 'Dit typt u nooit in een chatbot',
      blocks: [
        {
          type: 'list',
          items: [
            'Een foto of scan van uw identiteitskaart of paspoort.',
            'Uw rekeningnummer, bankkaart of codes.',
            'Wachtwoorden.',
            'Privézaken van anderen, zoals de ziekte van een buur.',
          ],
        },
        { type: 'tip', text: 'Wilt u hulp bij een brief? Laat namen, adressen en nummers weg. Die vult u zelf in.' },
      ],
    },
    {
      title: 'Valse AI-apps',
      blocks: [
        { type: 'p', text: 'In de appwinkels staan namaak-apps met namen als ‘ChatGPT AI Chat Pro’. Ze vragen vaak een duur abonnement.' },
        { type: 'p', text: 'Kijk bij de maker: OpenAI (ChatGPT), Google (Gemini) of Microsoft (Copilot).' },
      ],
    },
    {
      title: 'Nagemaakte stemmen',
      blocks: [
        { type: 'p', text: 'Met AI kunnen oplichters de stem van uw kind of kleinkind namaken, uit een filmpje op sociale media.' },
        {
          type: 'example',
          from: 'Oproep, onbekend nummer',
          message: '“Oma, ik ben het! Ik heb een ongeluk gehad, ik heb dringend geld nodig voor de advocaat. Zeg niets tegen mama.”',
          answer: 'scam',
          explain: 'Haast, geheimhouding en geld: drie alarmbellen. Hang op en bel uw kleinkind of zijn ouders zelf. Vraag naar uw familiecodewoord.',
        },
      ],
    },
  ],
  doneTitle: 'U gebruikt AI met verstand',
  doneText: ['Hoe echt een stem ook klinkt: bij geld en haast belt u zelf terug.'],
  checkedOn: null,
};

export const fotoCloud: Mission = {
  id: 'foto-cloud',
  room: 'bureau',
  title: 'Uw foto’s in de cloud',
  minutes: 10,
  why: [
    'Uw foto’s staan vaak ook online, in iCloud of Google Foto’s. Dat is goed: zo raakt u ze niet kwijt.',
    'Maar oude gedeelde albums en links blijven soms jaren open, en foto’s verraden soms waar ze genomen zijn.',
  ],
  changes: ['Alleen mensen die u kiest, zien uw gedeelde foto’s.', 'Foto’s die u deelt, tonen niet meer waar u woont.'],
  needs: ['Uw gsm'],
  steps: [
    {
      title: 'Bekijk uw gedeelde albums',
      blocks: [{ type: 'p', text: 'Stop met delen wat niet meer nodig is, of verwijder mensen die er niet meer bij horen.' }],
      ios: [{ type: 'path', items: ['Foto’s', 'Albums', 'Gedeelde albums'] }],
      android: [{ type: 'path', items: ['Google Foto’s', 'Delen'] }],
    },
    {
      title: 'Geen locatie bij het delen',
      blocks: [{ type: 'p', text: 'Een foto kan bewaren waar hij genomen is: bijvoorbeeld bij u thuis.' }],
      ios: [
        { type: 'p', text: 'Tik bij het delen van een foto bovenaan op ‘Opties’ en zet ‘Locatie’ uit.' },
      ],
      android: [{ type: 'path', items: ['Google Foto’s', 'uw foto', 'Instellingen', 'Delen', 'zoek “locatie”'] }],
    },
    {
      title: 'Zijn uw foto’s veilig bewaard?',
      blocks: [
        { type: 'p', text: 'Kijk of uw foto’s automatisch een kopie krijgen in de cloud. Zo raakt u ze niet kwijt als uw gsm stuk gaat.' },
      ],
      ios: [{ type: 'path', items: ['Instellingen', 'uw naam bovenaan', 'iCloud', 'Foto’s'] }],
      android: [{ type: 'path', items: ['Google Foto’s', 'uw foto', 'Back-up'] }],
    },
  ],
  doneTitle: 'Uw foto’s zijn veilig en privé',
  doneText: ['Deel foto’s liever rechtstreeks met familie dan openbaar.'],
  checkedOn: null,
};

export const locatie: Mission = {
  id: 'locatie',
  room: 'bureau',
  title: 'Wie weet waar u bent?',
  minutes: 10,
  why: [
    'Veel apps willen weten waar u bent, en sommige mensen ook. Soms deelde u uw locatie ooit, en bent u het vergeten.',
  ],
  changes: ['Alleen mensen en apps die u kiest, weten nog waar u bent.'],
  needs: ['Uw gsm'],
  steps: [
    {
      title: 'Met wie deelt u uw locatie?',
      blocks: [{ type: 'p', text: 'Kijk met wie u uw locatie deelt. Stop het delen met wie dat niet meer nodig heeft.' }],
      ios: [{ type: 'path', items: ['app Zoek mijn', 'Personen'] }],
      android: [{ type: 'path', items: ['Google Maps', 'uw foto', 'Locatie delen'] }],
    },
    {
      title: 'Welke apps mogen wat?',
      blocks: [
        { type: 'p', text: 'Kijk welke apps uw locatie, camera, microfoon en contacten mogen gebruiken. Kies ‘Bij gebruik van app’ of ‘Nooit’ voor apps die het niet nodig hebben.' },
        { type: 'tip', text: 'Een zaklamp-app heeft uw contacten niet nodig. Een kaart-app heeft uw locatie wel nodig.' },
      ],
      ios: [{ type: 'path', items: ['Instellingen', 'Privacy en beveiliging', 'Locatievoorzieningen'] }],
      android: [{ type: 'path', items: ['Instellingen', 'zoek “Toestemmingsbeheer”'] }],
    },
    {
      title: 'Waarschuwing voor onbekende trackers',
      blocks: [{ type: 'p', text: 'Een klein volgtoestel, zoals een AirTag, kan in uw tas of auto verstopt worden. Uw gsm kan u waarschuwen.' }],
      ios: [{ type: 'p', text: 'Een iPhone waarschuwt vanzelf, als Bluetooth en Zoek mijn aanstaan.' }],
      android: [{ type: 'path', items: ['Instellingen', 'zoek “onbekende trackers”'] }],
    },
  ],
  doneTitle: 'U weet wie weet waar u bent',
  doneText: ['Vraagt een app om uw locatie? Kies ‘Bij gebruik van app’, niet ‘Altijd’.'],
  checkedOn: null,
};

export const BUREAU: Mission[] = [aiApps, aiNooit, fotoCloud, locatie];
