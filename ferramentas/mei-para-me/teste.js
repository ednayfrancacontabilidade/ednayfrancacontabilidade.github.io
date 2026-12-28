const assert = require('assert');
const { simularMeiParaMe, sanitizarEntrada, situacaoRegra } = require('./calculo.js');

assert.strictEqual(sanitizarEntrada('6500', 10), '6500');
assert.strictEqual(sanitizarEntrada('6500,50', 10), '6500.50');
assert.strictEqual(sanitizarEntrada('6.500,50', 10), '6500.50');
assert.strictEqual(sanitizarEntrada('1.234,56', 10), '1234.56');
assert.strictEqual(sanitizarEntrada('1234.567', 10), '1234.56');
assert.strictEqual(sanitizarEntrada('99999999999', 10), '9999999999');
assert.strictEqual(sanitizarEntrada('12a3!@#', 10), '123');
assert.strictEqual(sanitizarEntrada('abc', 10), '');
assert.strictEqual(sanitizarEntrada(null, 10), '');

const regraValida = {
  vigencia_inicio: '2026-01-01',
  vigencia_fim: '2026-12-31',
  teto_mei: 81000,
  margem_excesso_pct: 20,
  teto_2027: 110000,
  teto_2028: 140000,
  teto_me_simples: 360000,
  limite_simulacao_mensal: 1000000,
  status: 'validado',
  revisado_por: 'Ednay França'
};

const noLimite = simularMeiParaMe(1000000, regraValida);
assert.strictEqual(noLimite.estado, 'estourou');
assert.strictEqual(noLimite.anual, 12000000);

const acimaLimite = simularMeiParaMe(1000001, regraValida);
assert.strictEqual(acimaLimite.acima_limite, true);
assert.strictEqual(acimaLimite.mensal, 1000001);

assert.strictEqual(simularMeiParaMe(5000000, regraValida).acima_limite, true);
assert.strictEqual(simularMeiParaMe(1000001, { ...regraValida, limite_simulacao_mensal: null }).acima_limite, undefined);

const dentro = simularMeiParaMe(5000, regraValida);
assert.strictEqual(dentro.estado, 'dentro');
assert.strictEqual(dentro.anual, 60000);
assert.strictEqual(dentro.pct_teto, 74.1);
assert.strictEqual(dentro.diferenca, -21000);
assert.strictEqual(dentro.pct_teto_2027, 54.5);

const noTeto = simularMeiParaMe(6750, regraValida);
assert.strictEqual(noTeto.estado, 'dentro');
assert.strictEqual(noTeto.anual, 81000);
assert.strictEqual(noTeto.pct_teto, 100);
assert.strictEqual(noTeto.diferenca, 0);

const atencao = simularMeiParaMe(7000, regraValida);
assert.strictEqual(atencao.estado, 'atencao');
assert.strictEqual(atencao.anual, 84000);
assert.strictEqual(atencao.diferenca, 3000);
assert.strictEqual(atencao.teto_excesso, 97200);

const limiteAtencao = simularMeiParaMe(8100, regraValida);
assert.strictEqual(limiteAtencao.estado, 'atencao');
assert.strictEqual(limiteAtencao.anual, 97200);

const estourou = simularMeiParaMe(8101, regraValida);
assert.strictEqual(estourou.estado, 'estourou');
assert.strictEqual(estourou.anual, 97212);
assert.strictEqual(estourou.diferenca, 16212);
assert.strictEqual(estourou.pct_teto, 120);

assert.strictEqual(simularMeiParaMe(0, regraValida).estado, 'dentro');
assert.strictEqual(simularMeiParaMe(0, regraValida).anual, 0);
assert.strictEqual(simularMeiParaMe(-5, regraValida).invalido, true);
assert.strictEqual(simularMeiParaMe('abc', regraValida).invalido, true);

const previa = simularMeiParaMe(5000, { ...regraValida, status: 'pendente_validacao' });
assert.strictEqual(previa.pendente, false);
assert.strictEqual(previa.em_conferencia, true);
assert.strictEqual(previa.estado, 'dentro');

assert.strictEqual(simularMeiParaMe(5000, { ...regraValida, status: 'pendente' }).pendente, true);
assert.strictEqual(simularMeiParaMe(5000, { ...regraValida, teto_mei: null }).pendente, true);
assert.strictEqual(simularMeiParaMe(5000, null).pendente, true);

assert.strictEqual(situacaoRegra('2026-06-15', [regraValida]).estado, 'valida');
assert.strictEqual(situacaoRegra('2027-01-05', [regraValida]).estado, 'expirada');
assert.strictEqual(situacaoRegra('2025-06-15', [regraValida]).estado, 'sem-regra');
assert.strictEqual(situacaoRegra('2026-06-15', [{ ...regraValida, status: 'pendente' }]).estado, 'pendente');
assert.strictEqual(situacaoRegra('2026-06-15', [{ ...regraValida, status: 'pendente_validacao' }]).estado, 'previa');

const { REGRAS_MEI_PARA_ME } = require('./regra.js');
const regra2027 = REGRAS_MEI_PARA_ME.find((r) => r.vigencia_inicio === '2027-01-01');
assert.ok(regra2027, 'regra de 2027 presente');
assert.strictEqual(regra2027.status, 'pendente_validacao');
assert.strictEqual(regra2027.teto_mei, 110000);
assert.strictEqual(regra2027.teto_2028, 140000);
assert.strictEqual(simularMeiParaMe(9166, regra2027).estado, 'dentro');
assert.strictEqual(simularMeiParaMe(9166, regra2027).em_conferencia, true);
assert.strictEqual(simularMeiParaMe(11000, regra2027).estado, 'atencao');
assert.strictEqual(situacaoRegra('2026-12-31', REGRAS_MEI_PARA_ME).estado, 'valida');
assert.strictEqual(situacaoRegra('2027-06-15', REGRAS_MEI_PARA_ME).estado, 'previa');

console.log('todos os testes passaram');
