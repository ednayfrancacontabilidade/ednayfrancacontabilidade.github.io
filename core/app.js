document.documentElement.classList.add('js');

(function () {
  const CHAVE_TEMA = 'ednay:tema';
  const botao = document.querySelector('[data-tema-botao]');
  const temaAtual = () => (document.documentElement.getAttribute('data-tema') === 'claro' ? 'claro' : 'escuro');

  const aplicarTema = (tema, salvar) => {
    const raiz = document.documentElement;
    raiz.setAttribute('data-tema', tema);
    raiz.style.colorScheme = tema;

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', tema === 'claro' ? '#faf8f1' : '#0f2a04');

    if (botao) {
      botao.setAttribute('aria-pressed', tema === 'claro' ? 'true' : 'false');
      botao.setAttribute('title', tema === 'claro' ? 'Voltar ao modo escuro' : 'Ir para o modo claro');
    }

    if (salvar) {
      try { localStorage.setItem(CHAVE_TEMA, tema); } catch (e) { /* sem armazenamento */ }
    }
  };

  if (botao) {
    aplicarTema(temaAtual(), false);
    botao.addEventListener('click', () => {
      aplicarTema(temaAtual() === 'claro' ? 'escuro' : 'claro', true);
    });
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  const ano = new Date().getFullYear();
  document.querySelectorAll('.ano-atual').forEach((el) => { el.textContent = ano; });

  const alvos = document.querySelectorAll('.secao__cabeca, .grade, .indice, .painel, .contato-final');
  if ('IntersectionObserver' in window) {
    const revelar = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visivel');
          revelar.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.15 });
    alvos.forEach((alvo) => revelar.observe(alvo));
  } else {
    alvos.forEach((alvo) => alvo.classList.add('visivel'));
  }
});

/* ---------- identidade visual do escritório (paleta e fontes) ----------
   A escolha fica em conteudo/tema.json e é feita no Pages CMS.
   As paletas em si estão no core/estilo.css (html[data-paleta="..."]). */

(function () {
  const CHAVE = 'ednay:tema-site';
  const raiz = document.documentElement;

  const aplicar = (dados) => {
    if (!dados || typeof dados !== 'object') return;
    if (dados.paleta) raiz.setAttribute('data-paleta', String(dados.paleta));
    if (dados.fontes) raiz.setAttribute('data-fontes', String(dados.fontes));
  };

  try {
    aplicar(JSON.parse(localStorage.getItem(CHAVE) || 'null'));
  } catch (e) { /* sem cache */ }

  fetch('/conteudo/tema.json', { cache: 'no-cache' })
    .then((resposta) => (resposta.ok ? resposta.json() : null))
    .then((dados) => {
      if (!dados) return;
      try { localStorage.setItem(CHAVE, JSON.stringify(dados)); } catch (e) { /* modo privado */ }
      aplicar(dados);
    })
    .catch(() => { /* offline: mantém a última conhecida */ });
})();

/* ---------- Elminho Contaí na marca do cabeçalho ---------- */
if (document.querySelector('.marca__selo') && !document.querySelector('script[src*="elminho.js"]')) {
  const srcApp = document.currentScript && document.currentScript.src;
  const scriptElminho = document.createElement('script');
  scriptElminho.src = srcApp ? new URL('elminho.js', srcApp).href : '/core/elminho.js';
  document.head.appendChild(scriptElminho);
}

/* ---------- Fase 1 do Pages CMS (escritório, aviso, mensagens, menu, FAQ) ---------- */
if (!document.querySelector('script[src*="cms-fase1.js"]')) {
  const srcCms = document.currentScript && document.currentScript.src;
  const scriptCms = document.createElement('script');
  scriptCms.src = srcCms ? new URL('cms-fase1.js', srcCms).href : '/core/cms-fase1.js';
  document.head.appendChild(scriptCms);
}

/* ---------- Fase 1 do efc.md (medição e textos do teto) ---------- */
['medicao.js', 'teto.js'].forEach((arquivo) => {
  if (document.querySelector('script[src*="' + arquivo + '"]')) return;
  const srcExtra = document.currentScript && document.currentScript.src;
  const scriptExtra = document.createElement('script');
  scriptExtra.src = srcExtra ? new URL(arquivo, srcExtra).href : '/core/' + arquivo;
  document.head.appendChild(scriptExtra);
});
