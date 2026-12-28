const assert = require('assert');
const { calcularProgresso, situacaoRegra } = require('./calculo.js');

const regraValida = {
  vigencia_inicio: '2026-01-01',
  vigencia_fim: '2026-12-31',
  status: 'validado',
  fases: [
    { titulo: 'Fase A', itens: [ { id: 'a1', texto: 'A1' }, { id: 'a2', texto: 'A2' } ] },
    { titulo: 'Fase B', itens: [ { id: 'b1', texto: 'B1' }, { id: 'b2', texto: 'B2' }, { id: 'b3', texto: 'B3' } ] }
  ]
};

const zero = calcularProgresso(null, regraValida);
assert.strictEqual(zero.total, 5);
assert.strictEqual(zero.feitos, 0);
assert.strictEqual(zero.pct, 0);
assert.strictEqual(zero.completo, false);

assert.strictEqual(calcularProgresso([], regraValida).feitos, 0);

const parcial = calcularProgresso(['a1', 'b1', 'inexistente'], regraValida);
assert.strictEqual(parcial.feitos, 2);
assert.strictEqual(parcial.pct, 40);
assert.strictEqual(parcial.completo, false);
assert.strictEqual(parcial.porFase[0].feitos, 1);
assert.strictEqual(parcial.porFase[1].feitos, 1);
assert.strictEqual(parcial.porFase[1].total, 3);

const tudo = calcularProgresso(['a1', 'a2', 'b1', 'b2', 'b3'], regraValida);
assert.strictEqual(tudo.feitos, 5);
assert.strictEqual(tudo.pct, 100);
assert.strictEqual(tudo.completo, true);
assert.strictEqual(tudo.porFase[0].feitos, 2);

const previa = calcularProgresso(['a1'], { ...regraValida, status: 'pendente_validacao' });
assert.strictEqual(previa.pendente, false);
assert.strictEqual(previa.em_conferencia, true);
assert.strictEqual(previa.feitos, 1);

assert.strictEqual(calcularProgresso(['a1'], { ...regraValida, status: 'pendente' }).pendente, true);
assert.strictEqual(calcularProgresso(['a1'], null).pendente, true);

const semItens = calcularProgresso([], { ...regraValida, fases: [] });
assert.strictEqual(semItens.total, 0);
assert.strictEqual(semItens.pct, 0);
assert.strictEqual(semItens.completo, false);

assert.strictEqual(situacaoRegra('2026-06-15', [regraValida]).estado, 'valida');
assert.strictEqual(situacaoRegra('2027-01-05', [regraValida]).estado, 'expirada');
assert.strictEqual(situacaoRegra('2025-06-15', [regraValida]).estado, 'sem-regra');
assert.strictEqual(situacaoRegra('2026-06-15', [{ ...regraValida, status: 'pendente' }]).estado, 'pendente');
assert.strictEqual(situacaoRegra('2026-06-15', [{ ...regraValida, status: 'pendente_validacao' }]).estado, 'previa');

const { REGRAS_CHECKLIST_MEI } = require('./regra.js');
const regra2027 = REGRAS_CHECKLIST_MEI.find((r) => r.vigencia_inicio === '2027-01-01');
assert.ok(regra2027, 'regra de 2027 presente');
assert.strictEqual(regra2027.status, 'pendente_validacao');
assert.strictEqual(regra2027.teto_faturamento, 110000);
const itemTeto = regra2027.fases[0].itens.find((i) => i.id === 'teto');
assert.ok(itemTeto.texto.includes('110 mil'), 'item do teto atualizado para 2027');
assert.strictEqual(calcularProgresso(['a1'], regra2027).em_conferencia, true);
assert.strictEqual(situacaoRegra('2026-12-31', REGRAS_CHECKLIST_MEI).estado, 'previa');
assert.strictEqual(situacaoRegra('2027-06-15', REGRAS_CHECKLIST_MEI).estado, 'previa');

console.log('todos os testes passaram');
