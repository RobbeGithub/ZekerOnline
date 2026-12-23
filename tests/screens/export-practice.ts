// Writes the practice questions and their right answers as JSON for practicewalk.py (npm run test:missions).
import { PRACTICE } from '../../src/content/practice';
import { rightAnswer } from '../../src/practice';
console.log(JSON.stringify(Object.fromEntries(PRACTICE.map((q) => [q.id, { right: rightAnswer(q), level: q.level, options: q.answer ? ['Echt', 'Oplichting'] : [q.right, ...q.wrong!.map((w) => w.text)] }]))));
