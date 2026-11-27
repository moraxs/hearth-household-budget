// Hearth — hand-in program (Node 22, standard library only).
//
// The site is plain static files in app/ beside this file: open
// app/index.html in a browser and it just works, no build step, no
// network. This program's only job is to hand those files in the way
// make.fun grades them: copy app/ and screenshots/ into the output
// directory and write dossier.json there, using the vendored make.fun
// library to build the dossier. vendor/makefun-frontend.ts is the kit's
// copy, untouched, because the scorer rebuilds the dossier from it and
// expects byte-for-byte agreement.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grader MAKEFUN_OUTPUT_DIR is unset and the output is /output.

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTree(source, dest) {
  if (!existsSync(source)) return;
  cpSync(source, dest, { recursive: true });
}

// Every file the program writes must be readable by whoever collects it,
// not just by the user this program runs as, so outputs leave here
// world-readable. The output directory itself is NOT chmodded: in the
// grader it belongs to someone else, and touching it fails the whole run
// with EPERM. Only the entries this program created inside it are.
function makeWorldReadable(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      chmodSync(path, 0o755);
      makeWorldReadable(path);
    } else chmodSync(path, 0o644);
  }
}

mkdirSync(outputDir, { recursive: true });
copyTree(join(repoRoot, 'app'), join(outputDir, 'app'));
copyTree(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'));

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
makeWorldReadable(outputDir);
