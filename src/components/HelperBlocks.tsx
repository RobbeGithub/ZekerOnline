import type { Block } from '../content/types';
import { displayUrl } from '../format';
import { Blocks } from './Blocks';

/**
 * Mission blocks as the helper sees them, on their own phone. Buttons that work on the phone itself (the bank list,
 * contacts, a link to an account) become a description: on the helper's phone they would open the helper's own
 * account or change the helper's own card.
 */
export function HelperBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <HelperBlock key={i} block={b} />
      ))}
    </>
  );
}

function OnTheirPhone({ children }: { children: string }) {
  return (
    <div class="on-their-phone" data-on-their-phone>
      {children}
    </div>
  );
}

function HelperBlock({ block }: { block: Block }) {
  switch (block.type) {
    case 'p':
    case 'path':
    case 'tip':
    case 'warn':
    case 'ok':
    case 'list':
    case 'letter':
    case 'numbers':
    case 'example':
      return <Blocks blocks={[block]} helping />;
    case 'link':
      return (
        <OnTheirPhone>
          {/^https?:/.test(block.href)
            ? `Op die gsm staat hier een knop: ‘${block.label}’. Die opent ${displayUrl(block.href).split('?')[0]}.`
            : `Op die gsm staat hier een knop: ‘${block.label}’.`}
        </OnTheirPhone>
      );
    case 'card-form':
      return <OnTheirPhone>Op die gsm staat hier een lijst met banken, en plaats voor de naam en het nummer van iemand die hij of zij vertrouwt.</OnTheirPhone>;
    case 'contacts':
      return <OnTheirPhone>Op die gsm staat hier een knop om de noodnummers in de contacten te zetten.</OnTheirPhone>;
    case 'bank-app':
      return <OnTheirPhone>Op die gsm staat hier de naam van de echte app van de eigen bank, met een knop naar de App Store of de Play Store.</OnTheirPhone>;
    case 'bank-call':
      return <OnTheirPhone>Op die gsm staat hier of de app van de eigen bank kan tonen dat de bank echt belt, en waar die knop staat.</OnTheirPhone>;
    case 'provider-form':
      return <OnTheirPhone>Op die gsm staat hier een lijst met providers, met het nummer om de simkaart te laten blokkeren.</OnTheirPhone>;
    case 'home-icon':
      return <OnTheirPhone>Op die gsm staat hier soms een knop om De Huisbewaarder op het startscherm te zetten.</OnTheirPhone>;
    case 'more':
      return <HelperBlocks blocks={block.blocks} />;
    case 'system-check':
      return <OnTheirPhone>Op die gsm staat hier welke versie van het systeem erop staat, en of die te oud is.</OnTheirPhone>;
  }
  // A new block type must be added above: this line stops the build until it is.
  const missing: never = block;
  return missing;
}
