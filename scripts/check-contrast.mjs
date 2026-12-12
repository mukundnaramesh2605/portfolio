// Checks every text color against both backgrounds in both themes (WCAG AA, 4.5:1).
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../src/styles/global.css", import.meta.url), "utf8");
const text = ["ink", "ink-soft", "link", "pass", "fail", "warn"];
let failed = false;

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

for (const theme of ["light", "dark"]) {
  const block = css.match(new RegExp(`\\[data-theme="${theme}"\\] \\{([^}]*)\\}`))[1];
  const tokens = Object.fromEntries([...block.matchAll(/--([\w-]+): (#[0-9a-f]{6});/g)].map((m) => [m[1], m[2]]));
  for (const background of ["paper", "paper-raised"]) {
    for (const name of text) {
      const ratio = contrast(tokens[name], tokens[background]);
      const ok = ratio >= 4.5;
      failed ||= !ok;
      console.log(`${ok ? "pass" : "FAIL"}  ${theme.padEnd(5)} ${name.padEnd(8)} on ${background.padEnd(12)} ${ratio.toFixed(2)}`);
    }
  }
}

process.exit(failed ? 1 : 0);
