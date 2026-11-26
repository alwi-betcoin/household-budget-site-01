// HomeLedger — the program that hands this household budget site in.
// Node 22, standard library only. It copies app/ and screenshots/ from
// beside this file into the output directory and writes dossier.json there
// with the vendored make.fun library, exactly as the kit's starter does.
// The grader runs it twice; both runs write the same bytes.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts        (local check)
//   (in the grader, /output is used instead)

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly, before copying anything, when the entry is incomplete:
// the site itself, and the 3 or 4 screenshots the gate requires.
if (!existsSync(join(here, "app", "index.html"))) {
  throw new Error("app/index.html is missing — the site was not built");
}
const shots = existsSync(join(here, "screenshots"))
  ? readdirSync(join(here, "screenshots")).filter((n) => !n.startsWith("."))
  : [];
if (shots.length < 3 || shots.length > 4) {
  throw new Error(`screenshots/ must hold 3 or 4 images, found ${shots.length}`);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// Same caps the scorer enforces, so a local run refuses what the gate
// would refuse: at most 4 screenshots of 256 KiB, app/ under 993 files
// and 16 MiB, dossier text capped at 160 KiB.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
