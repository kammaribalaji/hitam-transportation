// Run from the folder that contains "src": node replace-icons.mjs
import fs from "node:fs";
import path from "node:path";
const icons = path.resolve("src/components/StudentIcons.jsx");
const have = new Set([...fs.readFileSync(icons, "utf8").matchAll(/export const (\w+)/g)].map((m) => m[1]));
const files = [
  ...fs.readdirSync("src/pages/student").filter((f) => f.endsWith(".jsx")).map((f) => `src/pages/student/${f}`),
  "src/components/layout/StudentLayout.jsx",
  "src/components/tracking/WhereIsMyBusTimeline.jsx",
];
for (const file of files) {
  const code = fs.readFileSync(file, "utf8");
  const out = code.replace(/import\s*\{([^}]*)\}\s*from\s*(['"])lucide-react\2/g, (all, names) => {
    const missing = names.split(",").map((n) => n.trim().split(/\s+as\s+/)[0]).filter((n) => n && !have.has(n));
    if (missing.length) { console.log(`Skipped ${file}: no icon for ${missing.join(", ")}`); return all; }
    let rel = path.relative(path.dirname(file), icons).split(path.sep).join("/");
    if (!rel.startsWith(".")) rel = `./${rel}`;
    return `import {${names}} from '${rel}'`;
  });
  if (out !== code) { fs.writeFileSync(file, out); console.log(`Updated ${file}`); }
}
