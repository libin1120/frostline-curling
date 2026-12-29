// Frostline Curling — entry program for the make.fun curling bounty.
//
// The game itself is the static site under game/ (one self-contained
// index.html, Canvas 2D, no network resources). This program is only the
// hand-in step the grader runs: copy game/ and screenshots/ into the output
// directory and write dossier.json next to them with the vendored
// buildDossier library, so the judge reads exactly the files in this repo.
//
// Local run (Node 22.18+):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grader container MAKEFUN_OUTPUT_DIR is unset and /output is used.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Caps from the competition rules: at most 4 screenshots of 256 KiB each,
// game/ at most 993 entries and 48 MiB, paths at most 1000 bytes. Passing
// them here makes a local run refuse anything the scorer would refuse.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'game'), join(outputDir, 'game'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log(`dossier.json written (${dossier.length} bytes)`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`buildDossier refused this entry: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
