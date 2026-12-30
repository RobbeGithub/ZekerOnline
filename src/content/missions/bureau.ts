import type { Mission } from '../types';

/** Bureau: AI apps, photos in the cloud, location and app permissions. The discreet page lives at #/bekeken. */

export const aiApps: Mission = {
  id: 'ai-apps',
  room: 'bureau',
  title: 'AI-apps: wat leren ze van u?',
  minutes: 10,
  why: [
    'Chatbots zoals ChatGPT, Gemini, Copilot, Claude en Mistral zijn handig. Maar wat u erin typt, kan bewaard worden en gebruikt om de AI verder te trainen. Soms leest daarbij een medewerker mee.',
    'Bij sommige staat dat standaard aan. U mag het zelf uitzetten. De app werkt daarna gewoon verder.',
  ],
  changes: ['Wat u typt, wordt niet meer gebruikt om de AI te trainen.', 'U ziet wat de app over u onthoudt, en wist wat u niet wilt.'],
  needs: ['Uw gsm of computer met de AI-app'],
  notUsed: 'Ik gebruik geen AI-apps',
  choose: {
    question: 'Welke AI-app gebruikt u het meest?',
    options: [
      { id: 'chatgpt', label: 'ChatGPT', hint: 'Van OpenAI' },
      { id: 'gemini', label: 'Gemini', hint: 'Van Google' },
      { id: 'copilot', label: 'Copilot', hint: 'Van Microsoft' },
      { id: 'claude', label: 'Claude', hint: 'Van Anthropic' },
      { id: 'mistral', label: 'Mistral', hint: 'Le Chat, nu ook Vibe genoemd. Uit Frankrijk' },
      { id: 'meta', label: 'Meta AI', hint: 'In WhatsApp, Facebook of Instagram' },
      { id: 'andere', label: 'Een andere' },
    ],
  },
  steps: [
    {
      title: 'Zet de training uit',
      blocks: [{ type: 'p', text: 'Menu’s van AI-apps veranderen vaak. Vindt u een knop niet meteen? Zoek naar het woord dat hier staat.' }],
      byChoice: {
        chatgpt: [
          { type: 'path', items: ['Open ChatGPT', 'Tik op ☰ linksboven, dan op uw naam onderaan', 'Instellingen', 'Gegevensbeheer', 'Het model verbeteren voor iedereen: uit'] },
          { type: 'ok', text: 'de schakelaar uitstaat.' },
        ],
        gemini: [
          { type: 'path', items: ['Open Gemini', 'Tik op uw foto rechtsboven', 'Gemini-apps-activiteit (soms: ‘Activiteit bewaren’)', 'Uitzetten'] },
          { type: 'p', text: 'Google bewaart uw gesprekken dan niet langer dan een paar dagen, en gebruikt ze niet meer om Gemini te verbeteren. Gemini onthoudt dan wel minder van vorige gesprekken.' },
          { type: 'ok', text: 'er ‘Uit’ staat.' },
        ],
        copilot: [
          { type: 'path', items: ['Open Copilot', 'Tik op uw foto of ☰', 'Instellingen', 'Privacy', 'Modeltraining op tekst: uit', 'Modeltraining op spraak: uit'] },
          { type: 'p', text: 'Vindt u die schakelaars niet? Dan hebt u waarschijnlijk de nieuwe app van Copilot, die er sinds augustus 2026 is. Daarin staat deze keuze niet. Ga dan gewoon verder.' },
          { type: 'ok', text: 'beide schakelaars uitstaan, of als ze er niet zijn.' },
        ],
        claude: [
          { type: 'path', items: ['Open Claude', 'Tik op ☰ linksboven, dan op uw naam onderaan', 'Instellingen', 'Privacy', 'Help onze AI-modellen verbeteren: uit'] },
          { type: 'p', text: 'Staat de app in het Engels? Dan heet de schakelaar ‘Help improve our AI models’, of in oudere versies ‘Help improve Claude’.' },
          { type: 'p', text: 'Waarom? Staat het aan, dan kan Anthropic uw gesprekken tot 5 jaar bewaren. Staat het uit, dan gebruikt Anthropic uw nieuwe gesprekken niet voor training, en worden gewiste gesprekken na 30 dagen verwijderd.' },
          { type: 'tip', text: 'Wat al gebruikt werd voor training, blijft gebruikt. Vanaf nu worden uw gesprekken niet meer gebruikt.' },
          { type: 'tip', text: 'Iets gevoeligs vragen? Start een incognitogesprek: zoek bovenaan een nieuw gesprek naar ‘Incognito’. Zo’n gesprek wordt nooit gebruikt om Claude te verbeteren.' },
          { type: 'ok', text: 'de schakelaar uitstaat.' },
        ],
        mistral: [
          { type: 'p', text: 'Bij de gratis versie en Pro gebruikt Mistral uw gesprekken standaard voor training, tenzij u dat uitzet.' },
          { type: 'path', items: ['Open de app van Mistral', 'Tik op uw foto of ☰', 'Instellingen', '‘Data & Account Controls’ (Gegevens en account)', 'Vink ‘Enable data sharing’ (Gegevens delen) uit'] },
          { type: 'tip', text: 'De app heette tot 2026 Le Chat. Mistral verandert de naam en de menu’s. Vindt u het niet? Zoek naar ‘data sharing’, ‘gegevens delen’ of ‘privacy’.' },
          { type: 'ok', text: 'het vinkje bij gegevens delen weg is.' },
        ],
        meta: [
          { type: 'p', text: 'Meta AI zit in WhatsApp, Facebook en Instagram. U kunt het niet helemaal uitzetten. U kunt wel bezwaar maken tegen het gebruik van uw openbare berichten voor training, via het Privacycentrum.' },
          { type: 'link', label: 'Naar de opdracht ‘Stel Facebook goed in’', href: '#/missie/facebook' },
          { type: 'tip', text: 'Wat u zelf in een gesprek met Meta AI typt, kan Meta gebruiken. Typ er dus niets persoonlijks in.' },
        ],
        andere: [{ type: 'p', text: 'Zoek in de instellingen naar ‘training’, ‘gegevens’, ‘gegevensbeheer’ of ‘privacy’. Staat er iets als ‘Help ons verbeteren’ of ‘Verbeter het model’? Zet het uit.' }],
      },
    },
    {
      title: 'Wat onthoudt de app over u?',
      blocks: [
        { type: 'p', text: 'Sommige apps onthouden dingen over u, zoals uw naam, uw familie of uw gezondheid. Dat heet het ‘geheugen’ van de app. U kijkt nu wat erin staat, en wist wat de app niet hoeft te weten.' },
      ],
      byChoice: {
        chatgpt: [
          { type: 'p', text: 'Open de instellingen van ChatGPT, zoals in de vorige stap.' },
          { type: 'path', drawn: { app: 'ChatGPT' }, items: ['Instellingen', 'Personalisatie', 'Geheugen'] },
          { type: 'p', text: 'Zoek op dat scherm ‘Beheren’, ‘Geheugenoverzicht’ of ‘Opgeslagen herinneringen’. Welke van de drie u ziet, verschilt. Daar leest u wat ChatGPT over u onthoudt. Verwijder wat weg mag.' },
          { type: 'p', text: 'Wilt u dat ChatGPT niets meer onthoudt? Zet het geheugen dan uit.' },
          { type: 'ok', text: 'er niets meer staat dat u liever voor uzelf houdt.' },
        ],
        gemini: [
          { type: 'path', items: ['Open Gemini', 'Tik op uw foto rechtsboven', 'Instellingen', 'Persoonlijke context (soms: ‘Personal Intelligence’ of ‘Opgeslagen informatie’)'] },
          { type: 'p', text: 'Daar ziet u wat Gemini mag gebruiken om u beter te kennen, zoals uw vorige gesprekken. Zet uit wat u niet wilt. Staat er informatie die u zelf liet bewaren? Verwijder wat weg mag.' },
          { type: 'ok', text: 'alleen nog aanstaat wat u wilt.' },
        ],
        copilot: [
          { type: 'p', text: 'Open de instellingen van Copilot, zoals in de vorige stap.' },
          { type: 'path', drawn: { app: 'Copilot' }, items: ['Instellingen', 'Persoonlijke instellingen'] },
          { type: 'p', text: 'Zoek op dat scherm ‘Opgeslagen herinneringen’, en tik daarnaast op ‘Beheren’. U ziet wat Copilot over u onthoudt. Tik op het vuilnisbakje naast wat weg mag. Alles weg? Kies ‘Alle herinneringen verwijderen’.' },
          { type: 'p', text: 'Wilt u dat Copilot niets meer onthoudt? Zet dan ook de schakelaar ‘Opgeslagen herinneringen’ uit. Let op: daarmee wist u niet wat er al staat.' },
          { type: 'tip', text: 'Vindt u het niet? In de oude app van Copilot staat het onder ‘Geheugen’ of ‘Personalisatie’.' },
          { type: 'ok', text: 'er niets meer staat dat u liever voor uzelf houdt.' },
        ],
        claude: [
          { type: 'p', text: 'Open de instellingen van Claude, zoals in de vorige stap.' },
          { type: 'path', items: ['Instellingen', 'Your Claude (soms: ‘Geheugen’ of ‘Memory’)', 'Open naast ‘Claude’s memory’'] },
          { type: 'p', text: 'U ziet een lijst met onderwerpen. Tik op een onderwerp om te lezen wat Claude erover onthoudt. Klopt iets niet, of wilt u het weg hebben? Pas het aan of wis het.' },
          { type: 'p', text: 'Wilt u helemaal geen geheugen? Zet ‘Generate memory from chats’ (geheugen uit gesprekken) uit.' },
          { type: 'tip', text: 'Vindt u het niet? Zoek in Instellingen naar ‘geheugen’ of ‘memory’.' },
          { type: 'ok', text: 'er niets meer staat dat u liever voor uzelf houdt.' },
        ],
        mistral: [
          { type: 'p', text: 'Open de app van Mistral. Zoek in het menu links, of in de instellingen, naar ‘Memories’ of ‘Knowledge’. Dat is het geheugen.' },
          { type: 'p', text: 'U ziet wat de app over u onthoudt. Tik op het vuilnisbakje naast wat weg mag, en bevestig.' },
          { type: 'ok', text: 'er niets meer staat dat u liever voor uzelf houdt.' },
        ],
        meta: [{ type: 'p', text: 'Typ in een gesprek met Meta AI geen persoonlijke gegevens, zoals uw adres, uw gezondheid of uw bank.' }],
        andere: [
          {
            type: 'list',
            ordered: true,
            items: ['Open de instellingen van de app.', 'Zoek ‘geheugen’, ‘memory’ of ‘personalisatie’.', 'Lees wat er staat, en wis wat de app niet hoeft te weten. Of zet het geheugen helemaal uit.'],
          },
          { type: 'p', text: 'Vindt u niets? Wis dan de oude gesprekken die niemand mag lezen.' },
        ],
      },
    },
    {
      title: 'Een tweede slot op uw account',
      blocks: [
        { type: 'p', text: 'Meldt u zich aan bij de AI-app met uw Google-, Microsoft- of Apple-account? Dan beschermt het tweede slot van dat account ook uw AI-app. Dat hebt u al gedaan in de Voordeur.' },
        { type: 'p', text: 'Hebt u een apart account, met een eigen wachtwoord? Zoek in de instellingen naar ‘Beveiliging’ en zet de verificatie in twee stappen aan. Schrijf de reservecodes op een blad, en steek dat in uw envelop.' },
        { type: 'ok', text: 'uw AI-app beschermd is met een tweede slot.' },
      ],
    },
  ],
  doneTitle: 'Uw AI-app leert minder van u',
  doneText: ['Gebruikt u meer dan één AI-app? Tik op ‘Andere keuze’ en doe het ook voor de volgende.'],
  checkedOn: null,
};

export const fotoCloud: Mission = {
  id: 'foto-cloud',
  room: 'bureau',
  title: 'Uw foto’s: wie ziet wat?',
  minutes: 10,
  why: [
    'Op uw gsm staan vaak foto’s die niemand mag zien: van uw identiteitskaart, uw bankkaart, een brief met codes. Wie uw gsm of account in handen krijgt, vindt ze meteen.',
    'En oude gedeelde albums en links blijven soms jaren open.',
  ],
  changes: ['Gevoelige foto’s staan achter een extra slot, of zijn weg.', 'Alleen mensen die u kiest, zien uw gedeelde foto’s.', 'U weet wanneer een foto die u deelt, toont waar hij genomen is.'],
  needs: ['Uw gsm'],
  steps: [
    {
      title: 'Zoek gevoelige foto’s',
      blocks: [
        { type: 'p', text: 'Uw gsm kan tekst in foto’s herkennen. Typ in het zoekvak van uw foto-app een van deze woorden, één voor één:' },
        { type: 'list', items: ['identiteitskaart, België of paspoort', 'bankkaart of Bancontact', 'wachtwoord of code', 'schermafbeelding'] },
        { type: 'p', text: 'Vindt u een foto die niemand mag zien? Verwijder hem, of zet hem achter een extra slot (volgende stap).' },
      ],
      ios: [{ type: 'path', items: ['Foto’s', 'Tik op het vergrootglas', 'Typ het woord'] }],
      android: [
        { type: 'p', text: 'Op uw gsm heet deze app gewoon ‘Foto’s’. Vaak staat er nog een andere foto-app op, soms met dezelfde naam. U hebt die van Google nodig: het molentje in vier kleuren (rood, geel, groen en blauw).' },
        { type: 'path', items: ['Open Google Foto’s (het molentje in vier kleuren)', 'Tik onderaan op ‘Zoeken’', 'Typ het woord'] },
      ],
    },
    {
      title: 'Een extra slot voor wat u wilt bewaren',
      blocks: [],
      ios: [
        { type: 'p', text: 'Op een iPhone kunt u een foto verbergen. Hij staat dan niet meer tussen uw andere foto’s, maar in het album ‘Verborgen’. Dat album gaat alleen open met uw gezicht, uw vinger of uw code.' },
        { type: 'path', items: ['Open de app Foto’s, en tik op de foto', 'Tik rechtsboven op de drie puntjes ···', 'Verberg', 'Bevestig dat u de foto wilt verbergen'] },
        { type: 'p', text: 'Zo vindt u de foto terug:' },
        { type: 'path', items: ['Open de app Foto’s', 'Tik onderaan op ‘Verzamelingen’', 'Schuif naar beneden en tik op ‘Verborgen’'] },
        { type: 'p', text: 'Uw iPhone vraagt nu uw gezicht, vinger of code. Vraagt hij niets? Ga dan naar Instellingen › Apps › Foto’s, en zet daar de schakelaar met ‘Face ID’ of ‘Touch ID’ aan.' },
        { type: 'ok', text: 'de foto alleen nog in ‘Verborgen’ staat, en dat album op slot is.' },
      ],
      android: [
        { type: 'p', text: 'In Google Foto’s heet dit de ‘Vergrendelde map’. Die vraagt de code van uw gsm, of uw vinger. De eerste keer stelt u hem in:' },
        { type: 'path', drawn: true, items: ['Open Google Foto’s (het molentje in vier kleuren)', 'Tik onderaan op ‘Collecties’', 'Vergrendeld', 'Vergrendelde map instellen'] },
        { type: 'p', text: 'Zet daarna uw foto’s erin. Ga terug naar uw foto’s:' },
        { type: 'path', items: ['Houd uw vinger op een foto, tot er een vinkje bij staat', 'Tik onderaan op ‘Toevoegen aan’', 'Verplaatsen naar vergrendelde map', 'Verplaatsen'] },
        { type: 'warn', text: 'De foto’s in de Vergrendelde map staan meestal alleen op deze gsm. Ook de kopie in uw back-up verdwijnt. Gaat uw gsm stuk, dan zijn die foto’s weg. Bewaar hier dus alleen wat u ook kwijt mag, of maak er een papieren kopie van.' },
        { type: 'p', text: 'Zo vindt u de foto’s terug: Google Foto’s › Collecties › Vergrendeld. Uw gsm vraagt dan uw code of vinger.' },
        { type: 'ok', text: 'de foto alleen nog in ‘Vergrendeld’ staat.' },
      ],
    },
    {
      title: 'Bekijk uw gedeelde albums',
      blocks: [{ type: 'p', text: 'Stop met delen wat niet meer nodig is, of verwijder mensen die er niet meer bij horen. Uw eigen foto’s blijven op uw gsm.' }],
      ios: [{ type: 'path', items: ['Foto’s', 'Tik onderaan op ‘Verzamelingen’', 'Schuif naar ‘Gedeelde albums’', 'Tik op een album', 'Tik op de mensen bovenaan om iemand te verwijderen'] }],
      android: [
        { type: 'path', drawn: true, items: ['Open Google Foto’s (het molentje in vier kleuren)', 'Tik onderaan op ‘Collecties’', 'Albums'] },
        { type: 'p', text: 'Open een album dat u deelt. Tik op de drie puntjes ⋮, en dan op ‘Delen’. Zet ‘Link delen’ uit. Wilt u iemand uit het album halen? Tik naast die naam op ⋮ › ‘Persoon verwijderen’.' },
        { type: 'p', text: 'U kunt ook al uw foto’s met één persoon delen, een ‘partner’. Kijk of dat aanstaat, en of u dat nog wilt:' },
        { type: 'path', drawn: true, items: ['Open Google Foto’s (het molentje in vier kleuren)', 'Tik rechtsboven op uw foto of letter', 'Instellingen voor Foto’s', 'Delen', 'Delen met partner'] },
      ],
    },
    {
      title: 'Deel uw foto’s zonder locatie',
      blocks: [{ type: 'p', text: 'Een foto kan bewaren waar hij genomen is: bijvoorbeeld bij u thuis. Wie de foto krijgt, kan dat soms zien.' }],
      ios: [
        { type: 'path', items: ['Open de app Foto’s, en tik op de foto', 'Tik op de deelknop (een vierkantje met een pijl omhoog)', 'Tik bovenaan op ‘Opties’', 'Locatie: uit', 'Ga terug, en kies naar wie u de foto stuurt'] },
        { type: 'p', text: 'Doe dit elke keer dat u een foto deelt waarop de plaats niemand aangaat.' },
        { type: 'tip', text: 'Wilt u dat uw iPhone de plaats nooit meer bewaart in nieuwe foto’s? Kies ‘Nooit’ bij Instellingen › Privacy en beveiliging › Locatievoorzieningen › Camera.' },
        { type: 'ok', text: 'de schakelaar bij ‘Locatie’ uitstaat.' },
      ],
      android: [
        { type: 'p', text: 'Deelt u een album met Google Foto’s? Kijk dan na of de locatie meegaat:' },
        { type: 'path', items: ['Open Google Foto’s (het molentje in vier kleuren)', 'Tik onderaan op ‘Collecties’', 'Albums', 'Tik op een album dat u deelt', 'Delen', 'Opties', 'Fotolocaties delen: uit', 'Gereed'] },
        { type: 'p', text: 'Doe dit voor elk album dat u deelt. Deelt u geen albums? Dan hoeft u hier niets te veranderen.' },
        { type: 'p', text: 'Deelt u al uw foto’s met een partner? Dan gaat de locatie wel altijd mee.' },
        { type: 'tip', text: 'Stuurt u een foto met een andere app, bijvoorbeeld uw mail? Dan kan de locatie meegaan. Maak een schermafbeelding van de foto, en stuur die: daar zit geen locatie in.' },
        { type: 'ok', text: '‘Fotolocaties delen’ uitstaat bij elk album dat u deelt.' },
      ],
    },
  ],
  doneTitle: 'Uw foto’s zijn privé',
  doneText: ['Een foto van uw identiteitskaart nodig voor een formulier? Neem hem, gebruik hem, en verwijder hem meteen. Kijk ook in ‘Recent verwijderd’.', 'Zijn uw foto’s veilig bewaard als uw gsm stukgaat? Dat regelt u in de opdracht ‘Maak een back-up van uw gsm’, in de Noodkit.'],
  checkedOn: null,
};

export const locatie: Mission = {
  id: 'locatie',
  room: 'bureau',
  title: 'Wie weet waar u bent?',
  minutes: 10,
  why: [
    'Veel apps willen weten waar u bent, en sommige mensen ook. Soms deelde u uw locatie ooit, en bent u het vergeten. Of iemand zette het aan zonder het te zeggen.',
  ],
  changes: ['Alleen mensen en apps die u kiest, weten nog waar u bent.', 'Uw gsm waarschuwt als er een onbekend volgtoestel met u meereist.'],
  needs: ['Uw gsm'],
  steps: [
    {
      title: 'Met wie deelt u uw locatie?',
      blocks: [{ type: 'p', text: 'Kijk met wie u uw locatie deelt. Stop het delen met wie dat niet meer nodig heeft. Die persoon krijgt daar geen bericht van.' }],
      ios: [
        { type: 'path', items: ['Open de app Zoek mijn', 'Personen (onderaan)', 'Tik op een naam', 'Stop delen van mijn locatie'] },
        { type: 'p', text: 'Kijk ook in WhatsApp: gesprekken waarin u ‘Live locatie’ deelt, staan in Instellingen › Privacy › Live locatie.' },
      ],
      android: [
        { type: 'path', drawn: true, items: ['Open Google Maps', 'Tik rechtsboven op uw foto of letter', 'Locatie delen', 'Tik op een naam', 'Stoppen'] },
        { type: 'p', text: 'Kijk ook in WhatsApp: gesprekken waarin u ‘Live locatie’ deelt, staan in Instellingen › Privacy › Live locatie.' },
      ],
    },
    {
      title: 'Welke apps mogen wat?',
      blocks: [
        { type: 'p', text: 'Kijk welke apps uw locatie, camera, microfoon en contacten mogen gebruiken. Kies ‘Bij gebruik van app’ of ‘Nooit’ voor apps die het niet nodig hebben.' },
        { type: 'tip', text: 'Een spelletje heeft uw contacten niet nodig. Een kaart-app heeft uw locatie wel nodig, maar alleen als u ze gebruikt.' },
      ],
      ios: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Privacy en beveiliging', 'Locatievoorzieningen'] },
        { type: 'p', text: 'Doe hetzelfde bij Camera, Microfoon en Contacten, op hetzelfde scherm.' },
      ],
      android: [{ type: 'path', drawn: true, items: ['Instellingen', 'Beveiliging en privacy', 'Privacy', 'Rechtenbeheer (soms: ‘Toestemmingsbeheer’)'] }, { type: 'p', text: 'Tik op ‘Locatie’, dan op ‘Camera’, ‘Microfoon’ en ‘Contacten’.' }],
    },
    {
      title: 'Waarschuwing voor onbekende trackers',
      blocks: [{ type: 'p', text: 'Een klein volgtoestel, zoals een AirTag of een andere tracker, kan in uw tas of auto verstopt worden. Uw gsm kan u waarschuwen als er zo’n onbekend toestel met u meereist.' }],
      ios: [
        { type: 'p', text: 'Een iPhone waarschuwt vanzelf, als Bluetooth aanstaat en de meldingen mogen:' },
        { type: 'path', drawn: true, items: ['Instellingen', 'Meldingen', 'Volgmeldingen', 'Sta meldingen toe: aan'] },
      ],
      android: [{ type: 'path', drawn: true, items: ['Instellingen', 'Veiligheid en noodgevallen', 'Waarschuwingen voor onbekende trackers'] }, { type: 'p', text: 'Zet de schakelaar aan.' }, { type: 'tip', text: 'Vindt u het niet? Typ ‘tracker’ in het zoekvak van Instellingen.' }],
    },
    {
      title: 'Een melding gekregen?',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Tik op de melding. Uw gsm kan de tracker een geluid laten maken, zodat u hem vindt. Soms is het gewoon de tracker van iemand met wie u reist.' },
        { type: 'p', text: 'Vindt u een tracker die niet van u of uw reisgenoten is? Bel de politie: 101. Voelt u zich in gevaar? Bel 112.' },
        { type: 'link', label: 'Denkt u dat iemand u in de gaten houdt?', href: '#/bekeken' },
      ],
    },
  ],
  doneTitle: 'U kiest zelf wie weet waar u bent',
  doneText: ['Vraagt een app om uw locatie? Kies ‘Bij gebruik van app’, niet ‘Altijd’.'],
  checkedOn: null,
};

export const BUREAU: Mission[] = [aiApps, fotoCloud, locatie];
