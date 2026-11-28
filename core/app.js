document.documentElement.classList.add('js');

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
