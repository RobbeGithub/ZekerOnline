// Writes all missions as JSON for printwalk.py (npm run test:missions).
import { MISSIONS } from '../../src/content/missions/index';
console.log(JSON.stringify(MISSIONS));
