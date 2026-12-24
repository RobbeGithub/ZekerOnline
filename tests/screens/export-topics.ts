// Writes the topics of "Leren" as JSON for learnwalk.py (npm run test:missions).
import { TOPICS } from '../../src/content/topics';
import { MOVED } from '../../src/content/moved';
console.log(JSON.stringify({ topics: TOPICS.map((t) => ({ id: t.id, title: t.title, right: t.question.right, wrong: t.question.wrong.map((w) => w.text), missions: t.missions.length, lines: [t.how, ...t.signs, ...t.todo, ...(t.know ? [t.know] : [])] })), moved: MOVED }));
