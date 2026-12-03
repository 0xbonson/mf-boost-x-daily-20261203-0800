// Hands in the repository's POSTS.json read from the program's own location
import * as fs from "fs";
import * as path from "path";

// Step 1: Read POSTS.json from the program's own location
let postsJson: string;
try {
  postsJson = new URL("./POSTS.json", import.meta.url).pathname;
} catch {
  // Fall back to the environment variable
  const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  postsJson = path.join(botDir, "POSTS.json");
}
// Read the file content
const postsData = fs.readFileSync(postsJson, "utf-8");

// Step 2: Create the output directory
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });

// Step 3: Write POSTS.json to the output directory with mode 0644
const outputPath = path.join(outputDir, "POSTS.json");
fs.writeFileSync(outputPath, postsData);
fs.chmodSync(outputPath, 0o644);

// Step 4: Exit 0 (no output printed)
process.exit(0); // Hand-in ends here