/* Oráculo da Nayô: interações do site */
(function () {
  'use strict';
  document.documentElement.classList.remove('sem-js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var suave = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  var SEL = { background: '#5B3A73', color: '#f7eedd' };
  var NAO = { background: 'transparent', color: '#2B1533' };
  function pintar(botao, ativo) {
    var c = ativo ? SEL : NAO;
    botao.style.background = c.background; botao.style.color = c.color;
    botao.setAttribute('aria-pressed', String(ativo));
  }

  /* Menu */
  var menuBtn = $('#menu-btn'), menu = $('#menu');
  function fecharMenu() { menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', 'Abrir menu'); }
  menuBtn.addEventListener('click', function () {
    var abrir = menu.hidden;
    menu.hidden = !abrir;
    menuBtn.setAttribute('aria-expanded', String(abrir));
    menuBtn.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
  });
  document.addEventListener('click', function (e) { if (!menu.hidden && !e.target.closest('header')) fecharMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fecharMenu(); });

  /* Cartas da jornada: abrem o painel de cada atendimento */
  function abrirPainel(nome, alternar, rolar) {
    $$('[data-painel]').forEach(function (p) {
      var este = p.dataset.painel === nome;
      var abrir = este && (alternar ? p.hidden : true);
      p.hidden = !abrir;
      var b = $('[data-tab="' + p.dataset.painel + '"]');
      if (b) b.setAttribute('aria-expanded', String(abrir));
    });
    var alvo = document.getElementById('passo-' + nome);
    if (rolar && alvo && !document.getElementById('painel-' + nome).hidden) alvo.scrollIntoView({ behavior: suave, block: 'start' });
  }
  $$('[data-tab]').forEach(function (b) {
    b.addEventListener('click', function () { abrirPainel(b.dataset.tab, true, true); });
  });
  $$('[data-go]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault(); fecharMenu(); abrirPainel(a.dataset.go, false, true);
      history.replaceState(null, '', a.getAttribute('href'));
    });
  });
  $$('#menu a:not([data-go])').forEach(function (a) { a.addEventListener('click', fecharMenu); });
  var inicio = location.hash.match(/^#passo-(\w+)$/);
  if (inicio && $('[data-painel="' + inicio[1] + '"]')) abrirPainel(inicio[1], false, true);

  /* Moedas */
  var PRECOS = {
    brl: { q1: 'R$ 15', q3: 'R$ 40', q5: 'R$ 65', a30: 'R$ 80', v60: 'R$ 140', urg: 'R$ 40', ali: 'R$ 110' },
    eur: { q1: '€ 4,00', q3: '€ 10,00', q5: '€ 15,00', a30: '€ 18,00', v60: '€ 30,00', urg: '€ 9,00', ali: '€ 24,00' },
    gbp: { q1: '£ 3,50', q3: '£ 8,00', q5: '£ 12,00', a30: '£ 15,00', v60: '£ 25,00', urg: '£ 7,50', ali: '£ 20,00' }
  };
  $$('[data-moeda]').forEach(function (b) {
    b.addEventListener('click', function () {
      var m = b.dataset.moeda;
      $$('[data-moeda]').forEach(function (x) { pintar(x, x.dataset.moeda === m); });
      $$('[data-preco]').forEach(function (el) { el.textContent = PRECOS[m][el.dataset.preco]; });
    });
  });

  /* Alinhamento energético x Magia */
  $$('[data-sub]').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('[data-sub]').forEach(function (x) { pintar(x, x === b); });
      $$('[data-subpainel]').forEach(function (p) { p.hidden = p.dataset.subpainel !== b.dataset.sub; });
    });
  });

  /* Agendamento e pagamento */
  $$('[data-regras]').forEach(function (b) {
    b.addEventListener('click', function () {
      var abrir = b.getAttribute('aria-expanded') !== 'true';
      $$('[data-regras]').forEach(function (x) { x.setAttribute('aria-expanded', String(abrir)); });
      $$('[data-regras-icone]').forEach(function (x) { x.textContent = abrir ? '−' : '+'; });
      $$('[data-regras-lista]').forEach(function (x) { x.hidden = !abrir; });
    });
  });

  /* Depoimentos */
  var depoBtn = $('#depo-btn'), depo = $('#depo-lista');
  depoBtn.addEventListener('click', function () {
    var abrir = depo.hidden;
    depo.hidden = !abrir;
    depoBtn.setAttribute('aria-expanded', String(abrir));
    depoBtn.textContent = abrir ? 'Fechar depoimentos' : 'Ler os depoimentos (7)';
  });

  /* Carta do dia */
  var CARTAS = [
    { nome: 'A Estrela', texto: 'Hoje é dia de confiar. A esperança volta quando você se escuta.' },
    { nome: 'A Lua', texto: 'Nem tudo está claro agora. Observe os sinais antes de decidir.' },
    { nome: 'A Força', texto: 'A sua calma é a sua força hoje. Sem pressa e sem se endurecer.' },
    { nome: 'A Temperança', texto: 'Equilíbrio: ajuste o ritmo, ouça o corpo e escolha o meio-termo.' },
    { nome: 'O Sol', texto: 'Clareza e alegria. Mostre-se do jeito que você é.' },
    { nome: 'A Sacerdotisa', texto: 'A resposta já está em você. Silencie um pouco para ouvi-la.' }
  ];
  var ROT = [-9, 0, 9];
  var cartas = $$('[data-carta]'), leitura = $('#carta-leitura');
  function mostrar(aberta) {
    cartas.forEach(function (c, i) {
      var esta = i === aberta;
      c.style.transform = 'rotate(' + (esta ? 0 : ROT[i]) + 'deg) translateY(' + (esta ? '-8px' : '0') + ')';
      c.style.zIndex = esta ? 3 : (i === 1 ? 2 : 1);
      $('[data-face="aberta"]', c).hidden = !esta;
      $('[data-face="fechada"]', c).hidden = esta;
    });
    leitura.hidden = aberta < 0;
  }
  cartas.forEach(function (c, i) {
    c.addEventListener('click', function () {
      var carta = CARTAS[Math.floor(Math.random() * CARTAS.length)];
      $$('[data-carta-nome]').forEach(function (n) { n.textContent = carta.nome; });
      $('#carta-nome').textContent = carta.nome;
      $('#carta-texto').textContent = carta.texto;
      c.setAttribute('aria-label', 'Sua carta do dia: ' + carta.nome);
      mostrar(i);
    });
  });
  $('#embaralhar').addEventListener('click', function () {
    cartas.forEach(function (c, i) { c.setAttribute('aria-label', 'Virar a carta ' + (i + 1)); });
    mostrar(-1);
  });

  /* Botão do WhatsApp: some no topo e na área de contato */
  var whats = $('#whats'), topo = $('#topo'), contato = $('#contato');
  function atualizar() {
    var noTopo = topo.getBoundingClientRect().bottom > 0;
    var noContato = contato.getBoundingClientRect().top < window.innerHeight * 0.75;
    whats.classList.toggle('escondido', noTopo || noContato);
  }
  window.addEventListener('scroll', atualizar, { passive: true });
  window.addEventListener('resize', atualizar);
  atualizar();
})();
