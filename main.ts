// Cold Email Formula: writes the reusable formula to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Subject variants, a personalized opener, one CTA, and a follow-up.
const lines = [
  'SUBJECT (pick one): Quick idea for {{company}} / {{first_name}}, worth 15 min? / Saw {{trigger}} — one thought',
  '',
  'OPENER: Hi {{first_name}} — saw {{company}} just {{trigger: hired / launched / expanded}}. Teams at that stage usually hit {{pain_point}} before headcount catches up.',
  '',
  'PITCH: {{product}} helps {{role}}s {{outcome}} without {{usual_cost}}. {{proof, e.g. "A similar team cut weekly reporting from 4 hours to 20 minutes."}}',
  '',
  "CTA: Open to a 15-minute look on Thursday? If it isn't useful, I'll close the loop — no drip campaign, promise.",
  '',
  '— {{sender}}',
  '',
  "FOLLOW-UP (3 days later): Floating this up, {{first_name}} — still happy to show how {{company}} could {{outcome}}. Wrong person? Point me to whoever owns {{area}} and I'll vanish politely.",
];
const entry = lines.join('\n');

const length = [...entry].length;
if (length > 1000) throw new Error(`entry is ${length} characters, cap is 1000`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
