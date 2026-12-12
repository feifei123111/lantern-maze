// Lantern Maze — hand-in entrypoint.
// Copies the playable game and its screenshots into the output directory and
// writes the dossier the judges read (game source text + screenshots).
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const here = import.meta.dirname;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail loudly before copying anything if the hand-in is incomplete —
// a dossier built from a missing game or screenshots would be rejected anyway.
for (const required of [join(here, 'game', 'index.html'), join(here, 'screenshots')]) {
  if (!existsSync(required)) throw new Error(`Lantern Maze hand-in is missing: ${required}`);
}
const shotCount = readdirSync(join(here, 'screenshots')).filter((f) => /\.jpe?g$/i.test(f)).length;
if (shotCount === 0) throw new Error('Lantern Maze hand-in has no screenshots/*.jpg');

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(here, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);

console.log(
  `Lantern Maze hand-in written to ${outDir}: game/ + ${shotCount} screenshot(s) copied, ` +
    `dossier.json ${dossier.byteLength} bytes`,
);
