// Put your logo in frontend/public, then run in "frontend": node replace-logo.mjs logo.png
import fs from "node:fs";
const logo = process.argv[2] || "logo.png";
if (!fs.existsSync(`public/${logo}`)) {
  console.error(`public/${logo} not found. Nothing changed.`);
  process.exit(1);
}
const files = [
  "components/layout/AdminLayout.jsx", "components/layout/DriverLayout.jsx",
  "components/layout/StudentLayout.jsx", "pages/auth/LoginPage.jsx",
  "pages/public/TransportApplicationPage.jsx", "pages/student/MyPassPage.jsx",
];
for (const f of files.map((x) => `src/${x}`)) {
  const code = fs.readFileSync(f, "utf8");
  let count = 0;
  const out = code.replace(/<Bus size=\{(\d+)\} className="text-white" \/>/g, (_, n) => {
    count++;
    const px = Math.round(Number(n) * 1.6);
    return `<img src="/${logo}" alt="HITAM Transport" width={${px}} height={${px}} style={{ objectFit: "contain" }} />`;
  });
  if (count) fs.writeFileSync(f, out);
  console.log(`${f}: ${count} replaced`);
}
const html = fs.readFileSync("index.html", "utf8");
const icon = `<link rel="icon" href="/${logo}" />`;
const re = /<link[^>]*rel="(?:shortcut )?icon"[^>]*>/;
fs.writeFileSync("index.html", re.test(html) ? html.replace(re, icon) : html.replace("</head>", `  ${icon}\n  </head>`));
console.log("index.html: browser tab icon updated");
