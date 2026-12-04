// Hand-in entry for the make.fun most-entrants bounty.
// The bounties named in BOUNTY.json are the entry; this program copies that
// list to the output directory where the house gate reads it.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'BOUNTY.json'), join(outputDir, 'BOUNTY.json'));
