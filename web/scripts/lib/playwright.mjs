// Acha o Playwright sem caminho fixo de uma máquina só.
// Ordem: `PLAYWRIGHT_PATH` (pasta do pacote), o `playwright` que o Node resolver
// daqui (node_modules do web ou NODE_PATH global) e, por último, a cópia do
// freela-web-v2 na máquina de desenvolvimento original.
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

const candidatos = [
  process.env.PLAYWRIGHT_PATH,
  'playwright',
  '/home/doutor/coding/freela/freela-web-v2/node_modules/playwright',
].filter(Boolean);

let pacote = null;
for (const c of candidatos) {
  try {
    pacote = require(c);
    break;
  } catch {
    // tenta o próximo
  }
}
if (!pacote) {
  throw new Error(
    'Playwright não encontrado. Instale (`npm i -g playwright && npx playwright install chromium`) ' +
      'ou aponte PLAYWRIGHT_PATH para a pasta do pacote.',
  );
}

export const { chromium } = pacote;
