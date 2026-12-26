// Run in "frontend": node full-logo.mjs logo.png
// Replaces the icon box and the brand text beside it with your full logo.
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
const box = /<div className=(?:"([^"]*)"|\{`([^`]*)`\})>\s*(?:<img\b[^>]*?alt="HITAM Transport"[^>]*?\/>|<Bus size=\{\d+\} className="text-white" \/>)\s*<\/div>(\s*<div(?: className="[^"]*")?>(?:\s*<p\b[^>]*>[^<]*<\/p>)+\s*<\/div>)?/g;

for (const name of files) {
  const file = `src/${name}`;
  let code = fs.readFileSync(file, "utf8");
  let count = 0;
  code = code.replace(box, (all, c1, c2, text = "") => {
    count++;
    const cls = c1 || c2;
    const large = cls.includes("w-24");
    // A white backing keeps the logo readable on dark areas.
    const dark = /Admin|Driver|Application|MyPass/.test(name) || large;
    const plate = dark ? ' style={{ background: "#fff", borderRadius: 8, padding: 4 }}' : "";
    const size = large ? "h-20 mx-auto mb-6" : "h-10";
    const keep = text.match(/<p\b[^>]*>ANNUAL BUS PASS<\/p>/);
    return `<img src="/${logo}" alt="HITAM Transport" className="${size} w-auto max-w-[180px] object-contain shrink-0"${plate} />` +
      (keep ? `\n              ${keep[0]}` : "");
  });
  code = code.replace(/[ \t]*<p className="font-black[^"]*">HITAM TRANSPORT<\/p>\r*\n/g, "");
  if (count) fs.writeFileSync(file, code);
  console.log(`${file}: ${count} replaced`);
}
