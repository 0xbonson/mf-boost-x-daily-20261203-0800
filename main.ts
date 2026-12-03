// Hands in the repository's POSTS.json to the make.fun grader
import * as fs from "fs";
import * as path from "path";

// Step 1: Read POSTS.json from the repository's own location using module-relative path.
// Fall back to the environment variable when the module-relative path does not exist.
let postsContent: string;
try {
  postsContent = fs.readFileSync(new URL("./POSTS.json", import.meta.url), "utf-8");
} catch {
  // Fall back to the environment variable
  const postsJsonPath = path.join(process.env.MAKEFUN_BOT_DIR ?? "/bot", "POSTS.json");
  postsContent = fs.readFileSync(postsJsonPath, "utf-8");
}

// Step 2: Create the output directory
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });

// Step 3: Write POSTS.json to the output directory
const outputPath = path.join(outputDir, "POSTS.json");
fs.writeFileSync(outputPath, postsContent);

// Step 4: Make the file readable by any user (mode 0644)
fs.chmodSync(outputPath, 0o644);

// Exit 0 - do not print anything. Hand-in ends here.
process.exit(0);
// Hand-in ends here: POSTS.json has been copied to the output directory with mode 0644.