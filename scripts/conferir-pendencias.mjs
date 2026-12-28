/* Falha se houver marcadores [[PENDENTE em conteúdo do repositório. */
import fs from 'node:fs';
import path from 'node:path';

const encontrados = [];
function varrer(dir) {
  for (const entrada of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entrada.name === '.git' || entrada.name === 'node_modules') continue;
    const caminho = path.join(dir, entrada.name);
    if (entrada.isDirectory()) varrer(caminho);
    else if (/\.(json|html|md)$/i.test(entrada.name) && fs.readFileSync(caminho, 'utf8').includes('[[PENDENTE')) {
      encontrados.push(caminho);
    }
  }
}
varrer('.');

if (encontrados.length) {
  console.error('Pendências encontradas (conferir antes de publicar):');
  encontrados.forEach((f) => console.error(' - ' + f));
  process.exit(1);
}
console.log('Nenhuma pendência [[PENDENTE no conteúdo.');
