import type { Mission } from '../types';
import { schermslot, updates } from './basis';

/** Ramen: phones, tablets, computers, the browser, home wifi and smart devices. */

export const toestelKwijt: Mission = {
  id: 'toestel-kwijt',
  room: 'ramen',
  title: 'Vind uw gsm terug als hij kwijt is',
  minutes: 10,
  why: [
    'Gsm kwijt of gestolen? Met ‘Zoek mijn’ ziet u waar hij is, laat u hem rinkelen of zet u hem op slot. In het ergste geval wist u hem op afstand.',
    'Dat werkt alleen als het vooraf aanstaat.',
  ],
  changes: ['Uw gsm geeft zijn plaats door aan uw eigen account. Niet aan andere mensen.'],
  needs: ['Uw gsm', 'Het wachtwoord van uw Apple- of Google-account'],
  steps: [
    {
      title: 'Zet het aan',
      blocks: [],
      ios: [
        { type: 'path', items: ['Instellingen', 'uw naam bovenaan', 'Zoek mijn', 'Zoek mijn iPhone'] },
        { type: 'p', text: 'Zet ook ‘Zoek mijn-netwerk’ en ‘Stuur laatste locatie’ aan.' },
      ],
      android: [
        { type: 'path', items: ['Instellingen', 'zoek “Vind mijn apparaat”'] },
        { type: 'p', text: 'Zet het aan. Op een Samsung kan het ook ‘SmartThings Find’ heten.' },
      ],
    },
    {
      title: 'Probeer het eens',
      blocks: [{ type: 'p', text: 'Open deze website op een computer, of op de gsm van iemand anders. Log in met uw eigen account en laat uw gsm rinkelen.' }],
      ios: [{ type: 'link', label: 'Open icloud.com/find', href: 'https://www.icloud.com/find' }],
      android: [{ type: 'link', label: 'Open Vind mijn apparaat', href: 'https://www.google.com/android/find' }],
    },
    {
      title: 'Wat doet u als hij echt kwijt is?',
      blocks: [
        {
          type: 'list',
          items: [
            'Laat hem rinkelen of kijk waar hij is.',
            'Zet hem op slot met een bericht en een ander telefoonnummer.',
            'Gestolen? Bel uw provider om de simkaart te blokkeren, en doe aangifte bij de politie.',
            'Wis hem op afstand pas als u hem echt niet terugkrijgt.',
          ],
        },
        { type: 'warn', text: 'Ga nooit zelf naar een dief toe. En wie zegt dat hij uw gsm gevonden heeft en vraagt om een code of wachtwoord, is een oplichter.' },
      ],
    },
  ],
  doneTitle: 'U kunt uw gsm terugvinden',
  doneText: ['Zet het meteen ook aan op uw tablet, als u er een hebt.', 'Schrijf het adres van de website op uw noodkaart.'],
  checkedOn: null,
};

export const appsOpruimen: Mission = {
  id: 'apps-opruimen',
  room: 'ramen',
  title: 'Ruim apps op die u niet kent',
  minutes: 10,
  why: [
    'Elke app kan iets zien of doen op uw gsm. Oude apps krijgen soms geen updates meer.',
    'Oplichters laten mensen soms een app installeren waarmee ze op afstand meekijken en uw bankapp bedienen. Bijvoorbeeld AnyDesk, TeamViewer of QuickSupport.',
  ],
  changes: ['Apps die u niet kent of niet gebruikt, verdwijnen. U kunt ze later altijd opnieuw installeren.'],
  needs: ['Uw gsm'],
  steps: [
    {
      title: 'Bekijk uw apps',
      blocks: [{ type: 'p', text: 'U ziet een lijst met alle apps op uw gsm.' }],
      ios: [{ type: 'path', items: ['Instellingen', 'Algemeen', 'iPhone-opslag'] }],
      android: [{ type: 'path', items: ['Instellingen', 'Apps'] }],
    },
    {
      title: 'Verwijder wat u niet kent',
      blocks: [
        { type: 'p', text: 'Gebruikt u een app nooit, of weet u niet wat het is? Tik erop en kies ‘Verwijder app’.' },
        { type: 'warn', text: 'Ziet u AnyDesk, TeamViewer, QuickSupport, RustDesk of een app met ‘Support’ in de naam, en weet u niet waarom? Verwijder hem. Liet iemand u die installeren aan de telefoon? Bel dan uw bank via Fraudstop: 078 170 170.' },
        { type: 'tip', text: 'Twijfelt u? Vraag het eerst aan iemand die u vertrouwt. Apps van uw gsm zelf, zoals Instellingen of Telefoon, kunt u niet verwijderen.' },
      ],
    },
    {
      title: 'Apps alleen uit de winkel',
      blocks: [],
      ios: [
        { type: 'p', text: 'Op een iPhone komen apps alleen uit de App Store. Vraagt iemand u een ‘profiel’ te installeren? Doe het niet.' },
        { type: 'path', items: ['Instellingen', 'Algemeen', 'VPN en apparaatbeheer'] },
        { type: 'p', text: 'Hier hoort niets te staan dat u niet kent, behalve misschien iets van uw werk.' },
      ],
      android: [
        { type: 'path', items: ['Instellingen', 'zoek “Onbekende apps installeren”'] },
        { type: 'p', text: 'Zet alles op ‘Niet toegestaan’.' },
        { type: 'path', items: ['Play Store', 'uw foto rechtsboven', 'Play Protect'] },
        { type: 'p', text: 'Play Protect moet aanstaan.' },
      ],
    },
    {
      title: 'Wat mag een app overnemen?',
      blocks: [],
      ios: [{ type: 'p', text: 'Op een iPhone kan een app uw scherm niet overnemen. U mag deze stap overslaan.' }],
      android: [
        { type: 'path', items: ['Instellingen', 'Toegankelijkheid', 'Geïnstalleerde apps'] },
        { type: 'p', text: 'Staat hier een app aan die u niet kent? Zet ze uit en verwijder ze. Zulke apps kunnen alles op uw scherm lezen en bedienen.' },
      ],
    },
  ],
  doneTitle: 'Uw gsm is opgeruimd',
  doneText: [
    'Installeer nieuwe apps alleen uit de App Store of de Play Store, nooit via een link in een sms of mail.',
    'Vraagt iemand aan de telefoon om een app te installeren? Hang op. Dat doet geen bank, geen politie en geen helpdesk.',
  ],
  checkedOn: null,
};

export const computer: Mission = {
  id: 'computer',
  room: 'ramen',
  title: 'Maak uw computer veilig',
  minutes: 15,
  why: [
    'Een computer zonder updates heeft gaten die iedereen kent. Oplichters zoeken die gaten op.',
    'Windows 10 krijgt sinds 14 oktober 2025 geen gewone updates meer. Tot 12 oktober 2027 kunt u gratis extra beveiligingsupdates krijgen, als u zich inschrijft.',
  ],
  changes: ['Uw computer werkt zichzelf bij, meestal ’s nachts.', 'U ziet in één scherm of uw beveiliging in orde is.'],
  needs: ['Uw computer, aangesloten op het stopcontact', 'Ongeveer 15 minuten, en soms een herstart'],
  notUsed: 'Ik heb geen computer',
  choose: {
    question: 'Welke computer hebt u?',
    options: [
      { id: 'windows', label: 'Windows', hint: 'Bijvoorbeeld HP, Dell, Lenovo, Acer, Asus' },
      { id: 'mac', label: 'Mac', hint: 'Een computer van Apple' },
    ],
  },
  steps: [
    {
      title: 'Welke versie hebt u?',
      blocks: [],
      byChoice: {
        windows: [
          { type: 'path', items: ['Start', 'Instellingen', 'Systeem', 'Info'] },
          { type: 'p', text: 'Bij ‘Editie’ staat Windows 10 of Windows 11.' },
          { type: 'tip', text: 'Windows 10? Dan is de volgende stap extra belangrijk.' },
        ],
        mac: [
          { type: 'path', items: ['Apple-menu linksboven', 'Over deze Mac'] },
          { type: 'p', text: 'U ziet de naam van uw macOS en het jaar van uw Mac. Een Mac van meer dan 8 jaar oud krijgt vaak geen updates meer.' },
        ],
      },
    },
    {
      title: 'Zet de updates aan',
      blocks: [],
      byChoice: {
        windows: [
          { type: 'path', items: ['Start', 'Instellingen', 'Windows Update'] },
          { type: 'p', text: 'Tik op ‘Naar updates zoeken’ en installeer alles.' },
          { type: 'p', text: 'Hebt u Windows 10? Zoek daar naar ‘Uitgebreide beveiligingsupdates’ of ‘Nu inschrijven’. Volg de stappen. Uw computer moet daarvoor aangemeld zijn met een Microsoft-account.' },
          { type: 'tip', text: 'Kan uw computer naar Windows 11? Dan ziet u dat ook hier. Overstappen is gratis.' },
        ],
        mac: [
          { type: 'path', items: ['Apple-menu', 'Systeeminstellingen', 'Algemeen', 'Software-update'] },
          { type: 'p', text: 'Installeer wat er klaarstaat. Tik op het rondje met de ‘i’ en zet automatische updates aan.' },
        ],
      },
    },
    {
      title: 'Is uw beveiliging in orde?',
      blocks: [{ type: 'p', text: 'Uw computer heeft al een goede beveiliging. U hoeft niets bij te kopen.' }],
      byChoice: {
        windows: [
          { type: 'path', items: ['Start', 'typ “Windows-beveiliging”'] },
          { type: 'p', text: 'Alles moet een groen vinkje hebben. Staat er een geel of rood teken? Tik erop en volg de uitleg.' },
          { type: 'warn', text: 'Ziet u een pop-up ‘Uw computer is besmet, bel dit nummer’? Dat is altijd oplichting. Bel niet. Sluit de browser.' },
        ],
        mac: [
          { type: 'path', items: ['Systeeminstellingen', 'Netwerk', 'Firewall'] },
          { type: 'p', text: 'Zet de firewall aan.' },
        ],
      },
    },
    {
      title: 'Een slot op uw computer',
      blocks: [{ type: 'p', text: 'Uw computer moet een wachtwoord of pincode vragen als hij opstart of als u even weg bent.' }],
      byChoice: {
        windows: [
          { type: 'path', items: ['Start', 'Instellingen', 'Accounts', 'Aanmeldingsopties'] },
          { type: 'p', text: 'Kies een pincode of wachtwoord. Zoek ook naar ‘Apparaatversleuteling’ of ‘BitLocker’ en zet het aan, als het er is.' },
        ],
        mac: [
          { type: 'path', items: ['Systeeminstellingen', 'Privacy en beveiliging', 'FileVault'] },
          { type: 'p', text: 'Zet FileVault aan. Dan kan niemand uw bestanden lezen als uw Mac gestolen wordt. Bewaar de herstelsleutel bij uw noodkaart.' },
        ],
      },
    },
  ],
  doneTitle: 'Uw computer is bijgewerkt en beveiligd',
  doneText: [
    'Laat uw computer af en toe aanstaan, dan kan hij zijn updates doen.',
    'Vraagt uw computer om opnieuw op te starten voor een update? Doe het dezelfde dag.',
  ],
  checkedOn: null,
};

export const browser: Mission = {
  id: 'browser',
  room: 'ramen',
  title: 'Ruim uw internetbrowser op',
  minutes: 10,
  why: [
    'Valse meldingen zoals ‘Uw computer is besmet!’ komen vaak van websites die ooit toestemming kregen om meldingen te sturen.',
    'Onbekende extensies (kleine toevoegingen aan uw browser) kunnen meekijken met wat u typt.',
  ],
  changes: ['Geen vreemde meldingen meer van websites.', 'Alleen extensies die u kent, blijven staan.'],
  needs: ['De computer of gsm waarop u op internet gaat'],
  choose: {
    question: 'Met welke browser gaat u het meest op internet?',
    options: [
      { id: 'chrome', label: 'Google Chrome', hint: 'Een rond logo in rood, geel en groen' },
      { id: 'edge', label: 'Microsoft Edge', hint: 'Een blauwgroene golf, vaak op Windows' },
      { id: 'safari', label: 'Safari', hint: 'Een kompas, op iPhone en Mac' },
      { id: 'andere', label: 'Een andere', hint: 'Bijvoorbeeld Firefox' },
    ],
  },
  steps: [
    {
      title: 'Werk uw browser bij',
      blocks: [],
      byChoice: {
        chrome: [
          { type: 'p', text: 'Op een computer:' },
          { type: 'path', items: ['⋮ rechtsboven', 'Help', 'Over Google Chrome'] },
          { type: 'p', text: 'Op een gsm werkt Chrome zich bij via de App Store of de Play Store.' },
        ],
        edge: [{ type: 'path', items: ['··· rechtsboven', 'Help en feedback', 'Over Microsoft Edge'] }],
        safari: [{ type: 'p', text: 'Safari werkt zich bij samen met uw iPhone of Mac. Hebt u de updates gedaan? Dan is Safari ook bij.' }],
        andere: [{ type: 'p', text: 'Zoek in het menu van uw browser naar ‘Help’ of ‘Over’. Daar ziet u of er een update is.' }],
      },
    },
    {
      title: 'Stop de meldingen van websites',
      blocks: [{ type: 'p', text: 'U ziet een lijst met websites die u meldingen mogen sturen. Verwijder of blokkeer alles wat u niet kent.' }],
      byChoice: {
        chrome: [
          { type: 'path', items: ['⋮', 'Instellingen', 'Privacy en beveiliging', 'Site-instellingen', 'Meldingen'] },
          { type: 'p', text: 'Op een Android-gsm: Chrome › ⋮ › Instellingen › Meldingen.' },
        ],
        edge: [{ type: 'path', items: ['···', 'Instellingen', 'Cookies en sitemachtigingen', 'Meldingen'] }],
        safari: [
          { type: 'p', text: 'Op een Mac:' },
          { type: 'path', items: ['Safari', 'Instellingen', 'Websites', 'Meldingen'] },
          { type: 'p', text: 'Op een iPhone: Instellingen › Meldingen. Kijk of daar websites tussen staan.' },
        ],
        andere: [{ type: 'p', text: 'Zoek in de instellingen van uw browser naar ‘meldingen’ of ‘notificaties’.' }],
      },
    },
    {
      title: 'Verwijder onbekende extensies',
      blocks: [{ type: 'p', text: 'Extensies zijn kleine extra programma’s in uw browser. Kent u er een niet? Verwijder ze.' }],
      byChoice: {
        chrome: [{ type: 'path', items: ['⋮', 'Extensies', 'Extensies beheren'] }],
        edge: [{ type: 'path', items: ['···', 'Extensies', 'Extensies beheren'] }],
        safari: [{ type: 'path', items: ['Safari', 'Instellingen', 'Extensies'] }],
        andere: [{ type: 'p', text: 'Zoek in het menu naar ‘Extensies’ of ‘Add-ons’.' }],
      },
    },
    {
      title: 'Een extra waarschuwing (mag)',
      blocks: [
        { type: 'p', text: 'Safeonweb, van de Belgische overheid, heeft een gratis extensie die waarschuwt voor gevaarlijke websites.' },
        { type: 'link', label: 'Meer over Safeonweb', href: 'https://safeonweb.be' },
      ],
    },
  ],
  doneTitle: 'Uw browser is opgeruimd',
  doneText: [
    'Vraagt een website ‘Meldingen toestaan?’ Tik op ‘Blokkeren’, tenzij u het echt wilt.',
    'Ziet u toch een schermvullende waarschuwing met een telefoonnummer? Bel niet. Sluit de browser, of zet de computer uit.',
  ],
  checkedOn: null,
};

export const wifi: Mission = {
  id: 'wifi',
  room: 'ramen',
  title: 'Uw wifi thuis',
  minutes: 10,
  why: [
    'Via uw wifi gaan al uw toestellen online. Een zwak wachtwoord of een oude router zonder updates laat de deur op een kier.',
  ],
  changes: ['Meestal verandert er niets. Verandert u het wifi-wachtwoord, dan geeft u het nieuwe één keer in op elk toestel.'],
  needs: ['Uw modem of router, met de sticker eronder', 'De app van uw provider, als u die hebt'],
  steps: [
    {
      title: 'Wie zorgt voor uw modem?',
      blocks: [
        { type: 'p', text: 'Kreeg u de modem van uw provider, zoals Proximus, Telenet of Orange? Dan zorgt die meestal zelf voor de updates.' },
        { type: 'p', text: 'Kocht u zelf een router? Kijk in de app of de handleiding of hij zichzelf bijwerkt. Een router van meer dan 8 jaar oud vervangt u best.' },
      ],
    },
    {
      title: 'Is uw wifi-wachtwoord sterk?',
      blocks: [
        { type: 'p', text: 'Het wachtwoord op de sticker van een nieuwe modem is meestal goed: lang en uniek.' },
        { type: 'p', text: 'Koos u ooit zelf een kort of makkelijk wachtwoord? Verander het in de app of op de website van uw provider.' },
        { type: 'tip', text: 'Zoek in de app van uw provider naar ‘wifi’ of ‘netwerk’.' },
      ],
    },
    {
      title: 'Een gastnetwerk voor bezoek',
      blocks: [
        { type: 'p', text: 'Veel modems hebben een apart wifi-netwerk voor gasten. Geef bezoekers dat wachtwoord, niet uw eigen.' },
        { type: 'tip', text: 'Ook slimme toestellen, zoals een tv of camera, kunnen op het gastnetwerk.' },
      ],
    },
    {
      title: 'Wifi buitenshuis',
      blocks: [
        { type: 'p', text: 'Op café, in het station of in een hotel: kies alleen het netwerk met de naam die het personeel u geeft.' },
        { type: 'p', text: 'Twijfelt u? Doe uw bankzaken dan liever via uw mobiele data.' },
      ],
    },
  ],
  doneTitle: 'Uw wifi is in orde',
  doneText: ['Geef uw wifi-wachtwoord alleen aan mensen die bij u thuis komen. Voor bezoek is er het gastnetwerk.'],
  checkedOn: null,
};

export const slimmeToestellen: Mission = {
  id: 'slimme-toestellen',
  room: 'ramen',
  title: 'Slimme toestellen in huis',
  minutes: 10,
  why: [
    'Een slimme tv, camera, deurbel, babyfoon of speaker is ook een kleine computer. Met een standaardwachtwoord of zonder updates kan een vreemde soms meekijken of meeluisteren.',
  ],
  changes: ['Uw toestellen werken zichzelf bij en hebben een eigen wachtwoord.'],
  needs: ['De app van het toestel op uw gsm'],
  notUsed: 'Ik heb geen slimme toestellen',
  steps: [
    {
      title: 'Welke slimme toestellen hebt u?',
      blocks: [
        { type: 'p', text: 'Denk aan: een tv met internet, een camera of deurbel met app, een babyfoon met app, een slimme speaker, een slimme thermostaat.' },
        { type: 'tip', text: 'Neem ze één voor één. Begin met camera’s en babyfoons.' },
      ],
    },
    {
      title: 'Updates aan',
      blocks: [{ type: 'p', text: 'Open de app van het toestel. Zoek naar ‘firmware’, ‘update’ of ‘software’ en zet automatische updates aan.' }],
    },
    {
      title: 'Een eigen wachtwoord',
      blocks: [
        { type: 'p', text: 'Heeft het toestel of de app nog het wachtwoord uit de doos, zoals ‘admin’ of ‘1234’? Verander het.' },
        { type: 'p', text: 'Geef het account van de app een eigen wachtwoord, en een tweede slot als het kan.' },
      ],
    },
    {
      title: 'Camera’s: wie kijkt mee?',
      blocks: [
        { type: 'p', text: 'Kijk in de app met wie de beelden gedeeld zijn. Verwijder wie er niet meer bij hoort.' },
        { type: 'tip', text: 'Richt camera’s binnen niet op de slaapkamer of badkamer.' },
      ],
    },
  ],
  doneTitle: 'Uw slimme toestellen zijn nagekeken',
  doneText: ['Krijgt een toestel geen updates meer van de fabrikant? Koppel het dan los van internet, of vervang het.'],
  checkedOn: null,
};

export const RAMEN: Mission[] = [updates, schermslot, toestelKwijt, appsOpruimen, computer, browser, wifi, slimmeToestellen];
