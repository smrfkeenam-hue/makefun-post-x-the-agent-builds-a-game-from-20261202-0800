// SKY STACKER entrypoint: copies POST.json beside this file to the output directory.
// The X post named in POST.json is the entry; nothing written here is scored.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const post = JSON.parse(readFileSync(join(repoDir, 'POST.json'), 'utf8'));
if (typeof post?.url !== 'string') throw new Error('POST.json must hold {"url": "..."}');

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(repoDir, 'POST.json'), join(outputDir, 'POST.json'));
