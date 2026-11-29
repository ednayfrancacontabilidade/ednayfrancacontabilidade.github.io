const fs = require('fs');
const path = require('path');

const ORIGEM = process.argv[2] || 'C:/efc/hubstrom.md';
const DESTINO = path.join(__dirname, '..', 'academia', 'conteudo.js');

const md = fs.readFileSync(ORIGEM, 'utf8');
const linhas = md.split(/\r?\n/);

const modulos = [];
const licoes = {};
const glossario = [];
let perguntas = [];

let estado = 'nada';
let licao = null;
let bloco = null;
let cerca = null;

function limpar(t) { return String(t || '').trim(); }

function fecharBloco() {
  if (bloco && licao) licao.blocos.push(bloco);
  bloco = null;
}

function novo(tipo, dados) {
  fecharBloco();
  bloco = Object.assign({ tipo: tipo }, dados);
  return bloco;
}

function anexarAoCorrente(texto) {
  if (!bloco) return false;
  if (bloco.tipo === 'regras' || bloco.tipo === 'confirmar' || bloco.tipo === 'lista' || bloco.tipo === 'passos') {
    bloco.itens = bloco.itens || [];
    bloco.itens.push(texto);
    return true;
  }
  return false;
}

linhas.forEach(function (l) {
  const t = l.trim();

  if (t === '```json') { cerca = []; return; }
  if (cerca !== null) {
    if (t === '```') {
      perguntas = JSON.parse(cerca.join('\n'));
      cerca = null;
    } else cerca.push(l);
    return;
  }

  const mModulo = t.match(/^\|\s*(P\d)\s*\|\s*([^|]+?)\s*\|\s*(\d+)\s*\|/);
  if (mModulo) {
    modulos.push({ id: mModulo[1], nome: limpar(mModulo[2]), total: Number(mModulo[3]) });
    return;
  }

  if (/^#\s/.test(t)) {
    fecharBloco();
    estado = /^#\s+12/.test(t) ? 'glossario' : 'nada';
    return;
  }

  if (estado === 'glossario') {
    const mGlos = t.match(/^-\s*\*\*(.+?):\*\*\s*(.+)$/);
    if (mGlos) glossario.push({ termo: limpar(mGlos[1]), definicao: limpar(mGlos[2]) });
    return;
  }

  const mLicao = t.match(/^###\s*\[(P\d-L\d+)\]\s*(.+)$/);
  if (mLicao) {
    fecharBloco();
    licao = { id: mLicao[1], titulo: limpar(mLicao[2]), blocos: [] };
    licoes[licao.id] = licao;
    estado = 'licao';
    return;
  }

  if (estado !== 'licao') return;

  if (t === '' || t === '---') { fecharBloco(); return; }

  const mCaminho = t.match(/^\*\*Caminho:\*\*\s*(.*)$/);
  if (mCaminho) {
    const crua = mCaminho[1].match(/`([^`]+)`/);
    const chips = crua ? crua[1].split(/\s*>\s*/) : [mCaminho[1].replace(/`/g, '')];
    const nota = limpar(mCaminho[1].replace(/`[^`]+`/, '').replace(/[*_]/g, '')) || null;
    novo('caminho', { chips: chips.map(limpar), nota: nota });
    return;
  }

  const mPassos = t.match(/^\*\*(Passo a passo[^*]*)\*\*:?\s*(.*)$/);
  if (mPassos) {
    novo('passos', { rotulo: limpar(mPassos[1]), texto: limpar(mPassos[2]) || null, itens: [] });
    return;
  }

  const mRegras = t.match(/^\*\*Regras:\*\*:?\s*(.*)$/);
  if (mRegras) {
    novo('regras', { itens: limpar(mRegras[1]) ? [limpar(mRegras[1])] : [] });
    return;
  }

  const mConfirmar = t.match(/^\*\*A confirmar:\*\*:?\s*(.*)$/);
  if (mConfirmar) {
    novo('confirmar', { itens: limpar(mConfirmar[1]) ? [limpar(mConfirmar[1])] : [] });
    return;
  }

  const mDica = t.match(/^💡\s*(.+)$/);
  if (mDica) { novo('dica', { texto: limpar(mDica[1]) }); return; }

  const mLigacao = t.match(/^🔗\s*(.+)$/);
  if (mLigacao) { novo('ligacao', { texto: limpar(mLigacao[1]) }); return; }

  const mAlerta = t.match(/^⚠️\s*(.+)$/);
  if (mAlerta) { novo('alerta', { texto: limpar(mAlerta[1]) }); return; }

  const mNumero = t.match(/^(\d+)\.\s+(.+)$/);
  if (mNumero) {
    if (bloco && bloco.tipo === 'passos') bloco.itens.push(limpar(mNumero[2]));
    else if (bloco && bloco.tipo === 'lista') bloco.itens.push(limpar(mNumero[2]));
    else novo('lista', { itens: [limpar(mNumero[2])] });
    return;
  }

  const mMarcador = t.match(/^-\s+(.+)$/);
  if (mMarcador) {
    if (anexarAoCorrente(limpar(mMarcador[1]))) return;
    novo('lista', { itens: [limpar(mMarcador[1])] });
    return;
  }

  const mRotulo = t.match(/^\*\*(.+?)\*\*:?\s*(.*)$/);
  if (mRotulo) {
    novo('subtitulo', { texto: t });
    return;
  }

  if (anexarAoCorrente(t)) return;
  novo('texto', { texto: t });
});
fecharBloco();

function montarSecoes(lic) {
  const secoes = [];
  let atual = null;
  let pendente = [];
  lic.blocos.forEach(function (b) {
    if (b.tipo === 'passos' || b.tipo === 'regras') {
      if (atual) secoes.push(atual);
      atual = { blocos: pendente.concat([b]) };
      pendente = [];
    } else if (b.tipo === 'caminho') {
      pendente.push(b);
    } else if (atual) {
      atual.blocos.push(b);
    } else {
      pendente.push(b);
    }
  });
  if (atual) {
    secoes.push({ blocos: atual.blocos.concat(pendente) });
  } else if (pendente.length) {
    secoes.push({ blocos: pendente });
  }
  secoes.forEach(function (s, i) { s.id = lic.id + '-S' + (i + 1); });
  return secoes;
}

const CORTE_PRECO = /\s*💲\s*\*?Conferir com o Hubstrom[^*]*\*?\.?\s*/g;

Object.keys(licoes).forEach(function (id) {
  const lic = licoes[id];
  lic.modulo = id.slice(0, 2);
  lic.blocos.forEach(function (b) {
    const texto = [b.texto].concat(b.itens || []).join(' ');
    if (/Conferir com o Hubstrom|💲/.test(texto)) {
      b.seloPreco = true;
      if (b.texto) b.texto = b.texto.replace(CORTE_PRECO, ' ').trim();
      if (b.itens) b.itens = b.itens.map(function (item) { return item.replace(CORTE_PRECO, ' ').trim(); });
    }
  });
  lic.secoes = montarSecoes(lic);
  const palavras = lic.blocos.map(function (b) {
    return [b.texto, b.nota, b.rotulo].concat(b.itens || [], b.chips || []).join(' ');
  }).join(' ').split(/\s+/).filter(Boolean).length;
  lic.tempo = Math.max(2, Math.ceil(palavras / 150));
  delete lic.blocos;
});

perguntas = perguntas.map(function (q) { return Object.assign({ source: 'manual' }, q); });

function extrairTermos(texto) {
  const encontrados = String(texto).match(/\*\*([^*]+)\*\*/g) || [];
  return encontrados.map(function (x) { return x.slice(2, -2); });
}

function textosDoBloco(b) {
  if (b.seloPreco) return [];
  if (b.tipo === 'passos' || b.tipo === 'regras' || b.tipo === 'lista') return b.itens || [];
  if (b.tipo === 'subtitulo' || b.tipo === 'texto') return b.texto ? [b.texto] : [];
  return [];
}

const termosPorModulo = {};
Object.keys(licoes).forEach(function (id) {
  const lic = licoes[id];
  termosPorModulo[lic.modulo] = termosPorModulo[lic.modulo] || [];
  lic.secoes.forEach(function (s) {
    s.blocos.forEach(function (b) {
      textosDoBloco(b).forEach(function (item) {
        extrairTermos(item).forEach(function (t) {
          if (termosPorModulo[lic.modulo].indexOf(t) === -1) termosPorModulo[lic.modulo].push(t);
        });
      });
    });
  });
});

Object.keys(licoes).forEach(function (id) {
  const lic = licoes[id];
  const candidatos = [];
  lic.secoes.forEach(function (s) {
    s.blocos.forEach(function (b) {
      textosDoBloco(b).forEach(function (item) { candidatos.push(item); });
    });
  });
  let geradas = 0;
  candidatos.forEach(function (item, idx) {
    if (geradas >= 2) return;
    const termos = extrairTermos(item);
    if (!termos.length) return;
    const alvo = termos[0];
    if (alvo.length < 4) return;
    if (String(item).split(/\s+/).length < 5) return;
    const diferentes = (termosPorModulo[lic.modulo] || []).filter(function (t) { return t !== alvo; });
    if (diferentes.length < 3) return;
    const rotativo = [diferentes[idx % diferentes.length], diferentes[(idx + 1) % diferentes.length], diferentes[(idx + 2) % diferentes.length]];
    const vistos = {};
    const escolhidos = [];
    rotativo.forEach(function (t) {
      if (!vistos[t]) { vistos[t] = true; escolhidos.push(t); }
    });
    if (escolhidos.length < 3) return;
    const opcoes = [alvo].concat(escolhidos);
    const corte = opcoes.splice(0, 1)[0];
    opcoes.splice(geradas % 4, 0, corte);
    perguntas.push({
      id: 'c-' + id + '-' + (geradas + 1),
      lessonId: id,
      type: 'cloze',
      source: 'cloze',
      prompt: String(item).replace('**' + alvo + '**', '_____'),
      options: opcoes,
      answer: opcoes.indexOf(alvo),
      explanation: 'A resposta está no texto da lição: "' + String(item).replace(/\*\*/g, '') + '"'
    });
    geradas++;
  });
  let ordemPronta = false;
  lic.secoes.forEach(function (s) {
    if (ordemPronta) return;
    s.blocos.forEach(function (b) {
      if (ordemPronta) return;
      if (b.tipo === 'passos' && b.itens && b.itens.length >= 3) {
        perguntas.push({
          id: 'o-' + id,
          lessonId: id,
          type: 'order',
          source: 'ordem',
          prompt: 'Ordene os passos: ' + lic.titulo,
          options: b.itens.map(function (i) { return String(i).replace(/\*\*/g, ''); }),
          answer: 0,
          explanation: 'Sequência conforme o passo a passo da lição.'
        });
        ordemPronta = true;
      }
    });
  });
});

const porModulo = {};
Object.keys(licoes).forEach(function (id) {
  const m = id.slice(0, 2);
  porModulo[m] = (porModulo[m] || 0) + 1;
});

if (Object.keys(licoes).length !== 36) throw new Error('esperava 36 licoes, achei ' + Object.keys(licoes).length);
modulos.forEach(function (m) {
  if (porModulo[m.id] !== m.total) throw new Error(m.id + ': esperava ' + m.total + ', achei ' + (porModulo[m.id] || 0));
});
Object.keys(licoes).forEach(function (id) {
  if (!licoes[id].titulo) throw new Error(id + ' sem titulo');
  if (!licoes[id].secoes.length) throw new Error(id + ' sem secoes');
});
if (glossario.length < 25) throw new Error('glossario insuficiente: ' + glossario.length);
if (perguntas.length < 20) throw new Error('perguntas insuficientes: ' + perguntas.length);

const cobertura = {};
perguntas.forEach(function (q) { cobertura[q.lessonId] = true; });
Object.keys(licoes).forEach(function (id) {
  if (!cobertura[id]) throw new Error(id + ' ficou sem pergunta (banco + cloze + ordem)');
});
perguntas.forEach(function (q) {
  if (!q.id || !q.lessonId || !q.prompt || !Array.isArray(q.options) || q.options.length < 2) {
    throw new Error('pergunta malformada: ' + JSON.stringify(q).slice(0, 120));
  }
});

const conteudo = {
  geradoEm: new Date().toISOString().slice(0, 10),
  fonte: 'hubstrom.md',
  modulos: modulos,
  licoes: licoes,
  glossario: glossario,
  perguntas: perguntas,
  config: {
    produto: 'Hubstrom',
    niveis: [
      { nome: 'Estagiário(a)', xp: 0 },
      { nome: 'Assistente', xp: 150 },
      { nome: 'Analista', xp: 400 },
      { nome: 'Especialista', xp: 900 },
      { nome: 'Mestre Hubstrom', xp: 1800 }
    ]
  }
};

const corpo = '(function (root) {\n' +
  'const CONTEUDO_ACADEMIA = ' + JSON.stringify(conteudo, null, 1) + ';\n' +
  'root.CONTEUDO_ACADEMIA = CONTEUDO_ACADEMIA;\n' +
  "if (typeof module !== 'undefined' && module.exports) module.exports = { CONTEUDO_ACADEMIA };\n" +
  "})(typeof window !== 'undefined' ? window : globalThis);\n";

fs.mkdirSync(path.dirname(DESTINO), { recursive: true });
fs.writeFileSync(DESTINO, corpo, 'utf8');

console.log('conteudo.js gerado em ' + DESTINO);
console.log('licoes: ' + Object.keys(licoes).length + ' | glossario: ' + glossario.length + ' | perguntas: ' + perguntas.length);
modulos.forEach(function (m) { console.log('  ' + m.id + ' ' + m.nome + ': ' + porModulo[m.id] + '/' + m.total); });
