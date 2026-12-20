import fs from "node:fs";
import path from "node:path";

const me = fs.readFileSync(new URL(import.meta.url), "utf8");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", me.slice(0, 990));

if (fs.existsSync("/input")) {
  for (const f of fs.readdirSync("/input")) {
    if (!f.endsWith(".in")) continue;
    const raw = fs.readFileSync("/input/" + f, "utf8");
    const rows = raw.replace(/\r\n/g, "\n").split("\n");
    if (rows.at(-1) === "") rows.pop();
    if (!rows.length) continue;
    const seen = new Set();
    const out = [rows[0]];
    for (let i = 1; i < rows.length; i++) {
      if (!seen.has(rows[i])) {
        seen.add(rows[i]);
        out.push(rows[i]);
      }
    }
    const dst = "/output/" + f.replace(/\.in$/, ".out");
    fs.writeFileSync(dst, out.join("\n") + "\n");
  }
}

