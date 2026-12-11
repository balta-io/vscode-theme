// Gera themes/*.json a partir de src/palette.mjs e confere o contraste
// das cores de sintaxe (mínimo 4.5:1, regra do design system).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { dark, light, scale, syntax } from "../src/palette.mjs";
import { buildTheme } from "../src/theme.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "themes");
mkdirSync(outDir, { recursive: true });

const themes = [
  { file: "balta-dark-color-theme.json", name: "balta Dark", tokens: dark, syntax: syntax.dark },
  { file: "balta-light-color-theme.json", name: "balta Light", tokens: light, syntax: syntax.light },
];

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

let failed = false;
for (const t of themes) {
  const theme = buildTheme(t.name, t.tokens, t.syntax, scale.neutral);
  writeFileSync(join(outDir, t.file), JSON.stringify(theme, null, 2) + "\n");

  for (const bg of [t.tokens.background, t.tokens.backgroundAlt]) {
    for (const [role, color] of Object.entries(t.syntax)) {
      const ratio = contrast(color, bg);
      if (ratio < 4.5) {
        failed = true;
        console.error(`✗ ${t.name}: ${role} ${color} sobre ${bg} = ${ratio.toFixed(2)}:1`);
      }
    }
  }
  console.log(`✓ themes/${t.file}`);
}

if (failed) {
  console.error("Contraste abaixo de 4.5:1. Ajuste src/palette.mjs.");
  process.exit(1);
}
console.log("Contraste da sintaxe ≥ 4.5:1 nos dois temas.");
