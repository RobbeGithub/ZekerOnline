/**
 * Missions that became a topic in the practice corner (versions 0.21 and 0.22): old mission id -> topic id.
 * Old links and QR codes keep working, and who had finished the mission keeps the tick.
 */
export const MOVED: Record<string, string> = {
  beleggen: 'beleggen',
  nepvrienden: 'familie',
  'bank-nooit': 'bank',
  'email-spam': 'links',
  'ai-nooit': 'chatbot',
};

/**
 * Versions that changed the order of the steps: STEPS_REV (storage.ts) -> mission -> old step (from 0) and choice -> new step.
 * Never past something that people have to do, such as writing down the reserve codes.
 */
export const NEW_STEPS: Record<number, Record<string, (step: number, choice?: string) => number>> = {
  // 0.29.8
  2: {
    schermslot: (i) => (i === 0 ? 0 : i + 1),
    wachtwoorden: (i, choice) => (choice === 'app' ? [0, 1, 2, 2, 3, 5] : [0, 1, 1, 2, 4, 5, 6, 6])[i] ?? 0,
    'email-wachtwoord': (i) => (i < 2 ? 0 : i + 1),
    'email-slot': (i, choice) => Math.min(i, choice === 'outlook' ? 4 : 2),
    'bank-meldingen': (i) => Math.min(i, 4),
  },
  // 0.29.9: a new step for the provider; which app saves the passwords comes before opening it.
  3: {
    noodkaart: (i) => (i <= 2 ? i : i + 1),
    wachtwoorden: (i, choice) => (choice !== 'app' && i === 1 ? 0 : i),
  },
  // 0.29.10: a new step for an easy pincode; who was past it, gets to see it too. Before any update: do they know the codes?
  4: {
    'gsm-nummer': (i) => Math.min(i, 2),
    updates: () => 0,
  },
  // 0.29.12: the back-up of a computer is a task of its own.
  5: { 'back-up': (i) => Math.min(i, 3) },
};
