// Contato e clientes — usado pelas opções 5 e 6.
// ⚠️ PENDENTE: número de WhatsApp da JA. Preencher só com dígitos, com DDI e DDD (ex.: '5548999999999').
// Enquanto estiver vazio, os botões abrem um e-mail para contato.jabrand@gmail.com.
window.JA_WHATS = '';
window.JA_EMAIL = 'contato.jabrand@gmail.com';

// Quem já foi atendido (nome + segmento). "caso" liga ao case em casos.js, quando existe.
window.JA_CLIENTES = [
  {nome:'Liga Brasileira de Padel', seg:'Esporte', caso:'liga-padel'},
  {nome:'VAI', seg:'Tecnologia', caso:'vai'},
  {nome:'Grupo Excel', seg:'Contabilidade', caso:'grupo-excel'},
  {nome:'Shopping Atlântico', seg:'Varejo'},
  {nome:'Milk Shake Hair', seg:'Cosméticos', caso:'milk-shake'},
  {nome:'SDR People', seg:'Vendas B2B', caso:'sdr-people'},
  {nome:'Renova Bag', seg:'Agro', caso:'renova-bag'},
  {nome:'Breton', seg:'Mobiliário', caso:'breton'},
  {nome:'Terracota', seg:'Revestimentos', caso:'terracota'},
  {nome:'J Correa Advogados', seg:'Advocacia'},
  {nome:'Spazio Bolis', seg:'Mobiliário', caso:'spazio-bolis'},
  {nome:'Casa Mais', seg:'Decoração', caso:'casa-mais'},
  {nome:'Venda Corban', seg:'Crédito', caso:'venda-corban'},
  {nome:'Holy Day Revolution', seg:'Eventos', caso:'holy-day'},
  {nome:'Shark', seg:'Bebidas', caso:'shark'},
  {nome:'Perito X Engenharia', seg:'Engenharia', caso:'perito-x'},
  {nome:'FN7 Engenharia', seg:'Engenharia', caso:'fn7'}
];

window.linkContato = function(msg){
  msg = msg || 'Olá! Vim pelo site e quero conversar com a JA.';
  if (window.JA_WHATS) return 'https://wa.me/' + window.JA_WHATS + '?text=' + encodeURIComponent(msg);
  return 'mailto:' + window.JA_EMAIL + '?subject=' + encodeURIComponent('Contato pelo site') + '&body=' + encodeURIComponent(msg);
};
document.addEventListener('DOMContentLoaded', function(){
  document.querySelectorAll('[data-contato]').forEach(function(a){
    a.href = window.linkContato(a.dataset.contato || '');
    if (window.JA_WHATS) { a.target = '_blank'; a.rel = 'noopener'; }
  });
});
