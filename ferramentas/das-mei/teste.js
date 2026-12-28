const assert = require('assert');
const { calcularDasMei, situacaoRegra } = require('./calculo.js');

const regraValida = {
  vigencia_inicio: '2026-01-01',
  vigencia_fim: '2026-12-31',
  salario_minimo: 1621,
  percentual_inss: 5,
  percentual_inss_caminhoneiro: 12,
  icms: 1,
  iss: 5,
  status: 'validado',
  revisado_por: 'Ednay França'
};

assert.strictEqual(calcularDasMei('comercio', regraValida).mensal, 82.05);
assert.strictEqual(calcularDasMei('comercio', regraValida).anual, 984.60);
assert.strictEqual(calcularDasMei('servicos', regraValida).mensal, 86.05);
assert.strictEqual(calcularDasMei('servicos', regraValida).anual, 1032.60);
assert.strictEqual(calcularDasMei('ambos', regraValida).mensal, 87.05);
assert.strictEqual(calcularDasMei('ambos', regraValida).anual, 1044.60);
assert.strictEqual(calcularDasMei('ambos', regraValida).componentes.length, 3);

const caminhoneiro = calcularDasMei('caminhoneiro', regraValida);
assert.strictEqual(caminhoneiro.mensal, 195.52);
assert.strictEqual(caminhoneiro.anual, 2346.24);
assert.strictEqual(caminhoneiro.componentes.length, 2);

const previa = calcularDasMei('comercio', { ...regraValida, status: 'pendente_validacao' });
assert.strictEqual(previa.pendente, false);
assert.strictEqual(previa.em_conferencia, true);
assert.strictEqual(previa.mensal, 82.05);

assert.strictEqual(calcularDasMei('ambos', { ...regraValida, status: 'pendente' }).pendente, true);
assert.strictEqual(calcularDasMei('ambos', { ...regraValida, salario_minimo: null }).pendente, true);
assert.strictEqual(calcularDasMei('ambos', null).pendente, true);

assert.strictEqual(situacaoRegra('2026-06-15', [regraValida]).estado, 'valida');
assert.strictEqual(situacaoRegra('2026-01-01', [regraValida]).estado, 'valida');
assert.strictEqual(situacaoRegra('2026-12-31', [regraValida]).estado, 'valida');
assert.strictEqual(situacaoRegra('2027-01-05', [regraValida]).estado, 'expirada');
assert.strictEqual(situacaoRegra('2025-06-15', [regraValida]).estado, 'sem-regra');
assert.strictEqual(situacaoRegra('2026-06-15', [{ ...regraValida, status: 'pendente' }]).estado, 'pendente');
assert.strictEqual(situacaoRegra('2026-06-15', [{ ...regraValida, status: 'pendente_validacao' }]).estado, 'previa');

const { REGRAS_DAS_MEI } = require('./regra.js');
const regra2027 = REGRAS_DAS_MEI.find((r) => r.vigencia_inicio === '2027-01-01');
assert.ok(regra2027, 'regra de 2027 presente');
assert.strictEqual(regra2027.status, 'pendente_validacao');
assert.strictEqual(calcularDasMei('comercio', regra2027).mensal, 89.15);
assert.strictEqual(calcularDasMei('servicos', regra2027).mensal, 93.15);
assert.strictEqual(calcularDasMei('ambos', regra2027).mensal, 94.15);
assert.strictEqual(calcularDasMei('caminhoneiro', regra2027).mensal, 211.16);
assert.strictEqual(calcularDasMei('comercio', regra2027).em_conferencia, true);
assert.strictEqual(situacaoRegra('2026-12-31', REGRAS_DAS_MEI).estado, 'valida');
assert.strictEqual(situacaoRegra('2027-01-05', REGRAS_DAS_MEI).estado, 'previa');
assert.strictEqual(situacaoRegra('2027-12-31', REGRAS_DAS_MEI).estado, 'previa');

console.log('todos os testes passaram');
