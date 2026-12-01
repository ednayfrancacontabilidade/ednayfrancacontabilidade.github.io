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
