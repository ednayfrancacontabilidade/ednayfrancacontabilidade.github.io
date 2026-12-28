/* Lista regras fiscais que vencem nos próximos 60 dias. */
import fs from 'node:fs';
import path from 'node:path';

const pasta = 'conteudo/regras';
const hoje = new Date().toISOString().slice(0, 10);
const limite = new Date(Date.now() + 60 * 86400000).toISOString().slice(0, 10);
let alertas = 0;

if (fs.existsSync(pasta)) {
  for (const arquivo of fs.readdirSync(pasta).sort()) {
    if (!arquivo.endsWith('.json')) continue;
    const regra = JSON.parse(fs.readFileSync(path.join(pasta, arquivo), 'utf8'));
    if (regra.vigencia_fim >= hoje && regra.vigencia_fim <= limite) {
      console.log(`VENCE: ${arquivo} | fim ${regra.vigencia_fim} | ${regra.status}`);
      alertas += 1;
    }
  }
}
console.log(alertas ? `${alertas} regra(s) para conferir antes do vencimento.` : 'Nenhuma regra vencendo em 60 dias.');
