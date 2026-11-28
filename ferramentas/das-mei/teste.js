const assert = require('assert');
const { calcularDasMei, situacaoRegra } = require('./calculo.js');

const regraValida = {
  vigencia_inicio: '2026-01-01',
  vigencia_fim: '2026-12-31',
  salario_minimo: 1518,
  percentual_inss: 5,
  irpj: 1,
  icms: 5,
  iss: 5,
  status: 'validado',
  revisado_por: 'Ednay França'
};

assert.strictEqual(calcularDasMei('comercio', regraValida).mensal, 81.90);
assert.strictEqual(calcularDasMei('comercio', regraValida).anual, 982.80);
assert.strictEqual(calcularDasMei('servicos', regraValida).mensal, 81.90);
assert.strictEqual(calcularDasMei('ambos', regraValida).mensal, 86.90);
assert.strictEqual(calcularDasMei('ambos', regraValida).anual, 1042.80);
assert.strictEqual(calcularDasMei('ambos', regraValida).componentes.length, 4);

assert.strictEqual(calcularDasMei('ambos', { ...regraValida, status: 'pendente' }).pendente, true);
assert.strictEqual(calcularDasMei('ambos', { ...regraValida, salario_minimo: null }).pendente, true);
assert.strictEqual(calcularDasMei('ambos', null).pendente, true);

assert.strictEqual(situacaoRegra('2026-06-15', [regraValida]).estado, 'valida');
assert.strictEqual(situacaoRegra('2026-01-01', [regraValida]).estado, 'valida');
assert.strictEqual(situacaoRegra('2026-12-31', [regraValida]).estado, 'valida');
assert.strictEqual(situacaoRegra('2027-01-05', [regraValida]).estado, 'expirada');
assert.strictEqual(situacaoRegra('2025-06-15', [regraValida]).estado, 'sem-regra');
assert.strictEqual(situacaoRegra('2026-06-15', [{ ...regraValida, status: 'pendente' }]).estado, 'pendente');

console.log('todos os testes passaram');
