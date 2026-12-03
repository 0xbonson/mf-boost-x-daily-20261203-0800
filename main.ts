// hands in the four X posts of the boost bounty
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';

const botDir = process.env.MAKEFUN_BOT_DIR || '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const postsPath = join(botDir, 'POSTS.json');
const outputPath = join(outputDir, 'POSTS.json');

if (!existsSync(postsPath)) {
  console.error(`ERROR: POSTS.json not found at ${postsPath}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });

const content = readFileSync(postsPath, 'utf-8');
writeFileSync(outputPath, content);
// end of the boost entry