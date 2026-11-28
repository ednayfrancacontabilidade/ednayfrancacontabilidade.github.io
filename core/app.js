document.addEventListener('DOMContentLoaded', () => {
  const ano = new Date().getFullYear();
  document.querySelectorAll('.ano-atual').forEach((el) => { el.textContent = ano; });
});
