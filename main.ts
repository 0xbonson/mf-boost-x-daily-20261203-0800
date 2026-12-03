// Hands in the repository's POSTS.json for the boost-x-daily bounty.
import * as fs from "fs";
import * as path from "path";

// Step 1: Find the repository's own POSTS.json from the program's own location.
// Try module-relative path first, fall back to the bot directory.
let postsJson: string;
try {
  postsJson = fs.readFileSync(new URL("./POSTS.json", import.meta.url), "utf-8");
} catch {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  postsJson = fs.readFileSync(path.join(botDir, "POSTS.json"), "utf-8");
}

// Step 2: Create the output directory.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });

// Step 3: Write the file to POSTS.json inside the output directory with mode 0644.
const outputPath = path.join(outputDir, "POSTS.json");
fs.writeFileSync(outputPath, postsJson);
fs.chmodSync(outputPath, 0o644);

// Step 4: Exit 0 (implicit — no output, no error).