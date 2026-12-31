import { copyFileSync, mkdirSync } from "node:fs";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL("./POSTS.json", import.meta.url), `${outDir}/POSTS.json`);
console.log("boost-x-1230: POSTS.json copied to output");
