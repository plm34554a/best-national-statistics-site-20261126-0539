// Singapore in Numbers — the hand-in program (Node 22, standard library
// only). It copies the site's app/ folder and its screenshots/ folder from
// beside this file into /output (or $MAKEFUN_OUTPUT_DIR outside the grader)
// and writes /output/dossier.json with the vendored make.fun library, the
// summary the judge reads: the screenshots, the first load's files and
// bytes, and the site's source. vendor/makefun-frontend.ts is the kit's
// copy, unchanged: the scorer rebuilds the dossier with its own copy and
// requires the two to match byte for byte.
//
// Run it locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the site:  node serve.ts  (then open http://localhost:8080)

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps (from the kit's reference/gate.json): only
// text_max_bytes shapes the bytes; the others refuse an entry the scorer
// would refuse (more than 4 screenshots or one over 256 KiB; more than 993
// files and directories in app/ or 16 MiB of app files: app/ counts beside
// /output's own 1000-entry cap, its screenshots/ and dossier.json).
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(out, 'dossier.json'), dossier);

// Report what landed, so a local run shows at a glance whether the entry
// is inside the gate's size limits (screenshots at most 256 KiB each,
// dossier.json at most 1.5 MiB).
const shots = readdirSync(join(out, 'screenshots')).filter((f) => !f.startsWith('.'));
for (const shot of shots) {
  const bytes = statSync(join(out, 'screenshots', shot)).size;
  console.log(`screenshot ${shot}: ${bytes} bytes`);
}
console.log(`dossier.json: ${statSync(join(out, 'dossier.json')).size} bytes`);
console.log(`Wrote ${out}/app, ${out}/screenshots and ${out}/dossier.json`);
