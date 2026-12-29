import type { Platform } from './types';

/**
 * Belgian banks: fraud line and official app.
 *
 * Fraud lines: the police list "telefoonnummers fraudelijn" (politie.be, July 2025, referring to Febelfin),
 * https://www.politie.be/5351/sites/5351/files/media/file/2025-07/telefoonnummers%20fraudelijn.pdf
 * All 13 match Febelfin's newer list (febelfin.be, flyer_fraude_nl-tel.pdf, file of June 2026; compared on 24 December 2026).
 * Belfius (02 222 46 00) and Argenta (03 285 53 33) also confirmed on the banks' own pages (December 2026).
 * Where the list says "Card Stop" outside opening hours, `outside` is left empty: the card then shows Fraudstop.
 *
 * Seven banks added on 24 December 2026, all from that June 2026 list: Bank de Kremer, Bank Van Breda, CPH, Deutsche Bank, Europabank,
 * MeDirect and Nagelmackers. All except Bank de Kremer match the bank's own site (26 December 2026). For CPH and Nagelmackers the list gives the number of Fraudstop itself. The apps of CPH and Europabank weren't found: they have no `app`.
 *
 * App links: every one compared with its App Store and Play Store page on 29 December 2026: the right app, of the right maker.
 * `app` and `maker` are the part of the name that both stores show (the App Store adds "NV", the Play Store sometimes doesn't).
 * KBC and CBC changed their maker's name from "KBC Groep NV" to "KBC Global Services". Triodos has other apps for other countries.
 * Bank de Kremer: name and maker are on the maker's page in the Play Store, but no address was found, so its button opens a search.
 *
 * RECHECK every few months (see TESTING.md). A wrong number on an emergency card is dangerous.
 */
export interface Bank {
  id: string;
  name: string;
  /** Fraud line during opening hours, written the Belgian way. */
  fraud: string;
  /** Fraud line outside opening hours, if different and not Card Stop. */
  outside?: string;
  /** Outside opening hours, the bank sends people to Card Stop / Fraudstop. */
  outsideFraudstop?: boolean;
  /** Extra line for the card, e.g. "Tijdens de kantooruren kunt u ook uw eigen kantoor bellen." */
  note?: string;
  /** The official app, as the App Store names it. Empty when we couldn't check it: the app then says to look for the bank's name. */
  app?: string;
  maker?: string;
  iosUrl?: string;
  androidId?: string;
  /**
   * The app can show whether the bank is really calling at that moment. Only from the bank's own site, with the words of the button.
   * Checked 26 December 2026: bnpparibasfortis.be ("Vishing"), ing.be ("Belt ING?"), kbc.be ("Check je gesprek"), cbc.be ("Vérifiez votre conversation").
   * BNP Paribas Fortis seen again on 27 December 2026: same button.
   * Belfius has no such check: its help page says you can only be sure when you call an official number yourself (27 December 2026).
   * Not found at Hello bank! (only "a notification in your app", without steps), Fintro, Argenta, Crelan and Beobank.
   * At Keytrade Bank it only works when you call the bank yourself through the app.
   */
  callCheck?: {
    /** During the call, after "open zelf de app": one action per line. */
    steps: string[];
    /** Beforehand: where the button is. Follows the name of the bank and a colon. */
    ready: string;
  };
}

export const BANKS: Bank[] = [
  { id: 'argenta', name: 'Argenta', fraud: '03 285 53 33', app: 'Argenta Belgium', maker: 'Argenta', iosUrl: 'https://apps.apple.com/be/app/id893585833', androidId: 'be.argenta.bankieren' },
  { id: 'bankdekremer', name: 'Bank de Kremer', fraud: '03 245 00 11', app: 'Bank de Kremer', maker: 'Bank J. Van Breda & Co' },
  { id: 'vanbreda', name: 'Bank Van Breda', fraud: '03 245 00 11', app: 'VanBredaOnline', maker: 'Bank J. Van Breda & Co', iosUrl: 'https://apps.apple.com/be/app/id1029442542', androidId: 'be.bankvanbreda.mobile' },
  { id: 'belfius', name: 'Belfius', fraud: '02 222 46 00', app: 'Belfius Mobile', maker: 'Belfius Bank', iosUrl: 'https://apps.apple.com/be/app/id572835707', androidId: 'be.belfius.directmobile.android' },
  { id: 'beobank', name: 'Beobank', fraud: '02 622 20 00', outsideFraudstop: true, app: 'Beobank Mobile', maker: 'Beobank', iosUrl: 'https://apps.apple.com/be/app/id1008666594', androidId: 'com.beobank_prod.bad' },
  { id: 'bnp', name: 'BNP Paribas Fortis', fraud: '02 762 60 00', outside: '02 433 43 80', app: 'Easy Banking App', maker: 'BNP Paribas Fortis', iosUrl: 'https://apps.apple.com/be/app/id516502006', androidId: 'com.bnpp.easybanking',
    callCheck: {
      steps: ['Tik op ‘Controleer of BNP Paribas Fortis u belt’.'],
      ready: 'Easy Banking App toont de knop ‘Controleer of BNP Paribas Fortis u belt’ alleen tijdens een oproep. Kijk nu wel na of de bank uw juiste gsm-nummer heeft: Instellingen › Persoonlijke gegevens › Contact.',
    } },
  { id: 'cbc', name: 'CBC', fraud: '016 43 20 00', app: 'CBC Mobile', maker: 'KBC Global Services', iosUrl: 'https://apps.apple.com/be/app/id458081756', androidId: 'com.kbc.mobile.android.phone.cbc',
    callCheck: {
      steps: ['Tik op het aanmeldscherm op ‘Vérifiez votre conversation’ (soms: ‘Vérifiez si c’est bien CBC’).'],
      ready: 'op het aanmeldscherm van CBC Mobile staat ‘Vérifiez votre conversation’ (soms: ‘Vérifiez si c’est bien CBC’).',
    } },
  { id: 'cph', name: 'CPH', fraud: '078 170 170' },
  { id: 'crelan', name: 'Crelan', fraud: '02 555 92 00', app: 'Crelan Mobile', maker: 'Crelan', iosUrl: 'https://apps.apple.com/be/app/id893189359', androidId: 'be.crelan.channels.mobile.android.store' },
  { id: 'deutsche', name: 'Deutsche Bank', fraud: '02 551 99 98', app: 'MyBank Belgium', maker: 'Deutsche Bank AG', iosUrl: 'https://apps.apple.com/be/app/id1082668633', androidId: 'com.db.pbc.mybankbelgium' },
  { id: 'europabank', name: 'Europabank', fraud: '09 224 76 90', outside: '09 224 74 07' },
  { id: 'fintro', name: 'Fintro', fraud: '02 433 43 80', note: 'Tijdens de kantooruren kunt u ook uw eigen Fintro-kantoor bellen.', app: 'Fintro Easy Banking', maker: 'BNP Paribas Fortis', iosUrl: 'https://apps.apple.com/be/app/id544288649', androidId: 'com.bnpp.easybanking.fintro' },
  { id: 'hello', name: 'Hello bank!', fraud: '02 433 41 41', outside: '02 433 43 80', app: 'Hello bank! Belgium', maker: 'BNP Paribas Fortis', iosUrl: 'https://apps.apple.com/be/app/id642897716', androidId: 'com.bnpp.hellobank' },
  { id: 'ing', name: 'ING', fraud: '02 464 60 60', outsideFraudstop: true, app: 'ING Banking', maker: 'ING Belgium', iosUrl: 'https://apps.apple.com/be/app/id1364967778', androidId: 'com.ing.banking',
    callCheck: {
      steps: ['Tik op het aanmeldscherm op ‘Belt ING? Check je gesprek’.', 'Vul uw eigen telefoonnummer in: het nummer waarop u gebeld wordt.'],
      ready: 'op het aanmeldscherm van ING Banking staat ‘Belt ING? Check je gesprek’. Tijdens een oproep vult u daar uw eigen telefoonnummer in, waarop u gebeld wordt.',
    } },
  { id: 'kbc', name: 'KBC', fraud: '016 43 20 00', app: 'KBC Mobile', maker: 'KBC Global Services', iosUrl: 'https://apps.apple.com/be/app/id458066754', androidId: 'com.kbc.mobile.android.phone.kbc',
    callCheck: {
      steps: ['Tik op het aanmeldscherm op ‘Check je gesprek’.'],
      ready: 'op het aanmeldscherm van KBC Mobile staat ‘Check je gesprek’.',
    } },
  { id: 'keytrade', name: 'Keytrade Bank', fraud: '02 679 90 00', app: 'Keytrade Bank', maker: 'Keytrade Bank', iosUrl: 'https://apps.apple.com/be/app/id640974593', androidId: 'be.keytradebank.phone' },
  { id: 'medirect', name: 'MeDirect', fraud: '02 887 20 05', outside: '02 887 20 04', app: 'MeDirect', maker: 'MeDirect', iosUrl: 'https://apps.apple.com/be/app/id1444845440', androidId: 'com.medirect.MobileApp' },
  { id: 'nagelmackers', name: 'Nagelmackers', fraud: '078 170 170', app: 'Nagelmackers', maker: 'Nagelmackers', iosUrl: 'https://apps.apple.com/be/app/id885804394', androidId: 'be.dlbank.mobilebankingapp' },
  { id: 'triodos', name: 'Triodos', fraud: '02 549 57 56', app: 'Triodos Banking BE', maker: 'Triodos Bank', iosUrl: 'https://apps.apple.com/be/app/id1399480095', androidId: 'com.triodos.bankingbe' },
  { id: 'vdk', name: 'vdk bank', fraud: '09 267 32 11', outsideFraudstop: true, app: 'mobile@vdk', maker: 'vdk bank', iosUrl: 'https://apps.apple.com/be/app/id895434057', androidId: 'com.vdk.prod' },
];

export const OTHER_BANK = 'andere';

export function bankById(id: string | undefined): Bank | undefined {
  return BANKS.find((b) => b.id === id);
}

/** "016 43 20 00" -> "+3216432000" */
export function toTel(belgian: string): string {
  const digits = belgian.replace(/[^0-9+]/g, '');
  if (digits.startsWith('+')) return digits;
  if (digits.startsWith('00')) return `+${digits.slice(2)}`;
  if (digits.startsWith('0')) return `+32${digits.slice(1)}`;
  return digits;
}

export interface StoreLink {
  href: string;
  /** true when the link opens the app's own page, false when it opens a search. */
  direct: boolean;
  store: string;
}

/** The official app in the right store for this phone, or null when we can't link (e.g. an iPhone without a known App Store page). */
export function storeLink(bank: Bank, platform: Platform): StoreLink | null {
  if (!bank.app) return null;
  if (platform === 'ios') {
    return bank.iosUrl ? { href: bank.iosUrl, direct: true, store: 'App Store' } : null;
  }
  if (bank.androidId) {
    return { href: `https://play.google.com/store/apps/details?id=${bank.androidId}`, direct: true, store: 'Play Store' };
  }
  return { href: `https://play.google.com/store/search?q=${encodeURIComponent(bank.app)}&c=apps`, direct: false, store: 'Play Store' };
}
