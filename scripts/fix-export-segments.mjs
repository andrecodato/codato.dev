// Corrige os arquivos de prefetch do `next export` quando o build roda no Windows.
//
// O Next 16.5 monta o nome do arquivo de segmento trocando "/" por "." no caminho
// (`__next.notas.__PAGE__.txt`), mas no Windows o caminho vem com "\" e o arquivo
// sai aninhado (`__next.notas\__PAGE__.txt` vira a pasta `__next.notas/`). O
// roteador do cliente pede o nome achatado e recebe 404 no prefetch.
//
// Aqui achatamos essas pastas de volta. No Linux (build do Docker) não há nada
// aninhado e o script não faz nada.
import { readdir, rename, rm, stat } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = fileURLToPath(new URL("../out/", import.meta.url));

async function walk(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(p)));
    else files.push(p);
  }
  return files;
}

async function fix(dir) {
  let moved = 0;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith("__next.")) {
      for (const file of await walk(p)) {
        const flat = entry.name + "." + relative(p, file).split(sep).join(".");
        await rename(file, join(dir, flat));
        moved++;
      }
      await rm(p, { recursive: true, force: true });
    } else {
      moved += await fix(p);
    }
  }
  return moved;
}

try {
  await stat(OUT);
} catch {
  console.log("fix-export-segments: sem pasta out/, nada a fazer.");
  process.exit(0);
}
const n = await fix(OUT);
console.log(n ? `fix-export-segments: ${n} arquivo(s) de prefetch achatado(s).` : "fix-export-segments: nada a corrigir.");
