/* Oráculo da Nayô: interações do site */
(function () {
  'use strict';
  document.documentElement.classList.remove('sem-js');
  var reduzir = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Menu do celular ---------- */
  var botaoMenu = document.querySelector('.menu-botao');
  var menu = document.getElementById('menu');
  function fecharMenu() {
    menu.classList.remove('aberto');
    botaoMenu.setAttribute('aria-expanded', 'false');
    botaoMenu.setAttribute('aria-label', 'Abrir menu');
  }
  botaoMenu.addEventListener('click', function () {
    var aberto = menu.classList.toggle('aberto');
    botaoMenu.setAttribute('aria-expanded', String(aberto));
    botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fecharMenu(); });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.topo')) fecharMenu();
  });

  /* ---------- Abas de atendimento ---------- */
  var abas = Array.prototype.slice.call(document.querySelectorAll('.opcao'));
  var paineis = Array.prototype.slice.call(document.querySelectorAll('[data-painel]'));
  var idPorAba = {};
  paineis.forEach(function (p) { idPorAba[p.dataset.painel] = p.id; });

  function abrirAba(nome, rolar) {
    abas.forEach(function (a) {
      var ativa = a.dataset.aba === nome;
      a.setAttribute('aria-selected', String(ativa));
      a.tabIndex = ativa ? 0 : -1;
    });
    paineis.forEach(function (p) {
      var ativo = p.dataset.painel === nome;
      if (ativo && p.hidden) {
        p.hidden = false;
        p.classList.remove('entrando'); void p.offsetWidth; p.classList.add('entrando');
      } else if (!ativo) {
        p.hidden = true;
      }
    });
    if (rolar) {
      var alvo = document.getElementById(idPorAba[nome]);
      if (alvo) alvo.scrollIntoView({ behavior: reduzir.matches ? 'auto' : 'smooth', block: 'start' });
    }
  }
  abas.forEach(function (a, i) {
    a.addEventListener('click', function () {
      abrirAba(a.dataset.aba, window.innerWidth < 760);
      history.replaceState(null, '', '#' + idPorAba[a.dataset.aba]);
    });
    a.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      var prox = abas[(i + d + abas.length) % abas.length];
      prox.focus(); abrirAba(prox.dataset.aba, false);
    });
  });

  /* Links do menu (e do endereço #raizes, #energia...) abrem a aba certa */
  function porEndereco(hash, rolar) {
    var id = (hash || '').replace('#', '');
    if (id === 'alinhamento' || id === 'magia') { abrirSub(id === 'magia' ? 'mag' : 'ali'); id = 'energia'; }
    var p = document.getElementById(id);
    if (p && p.dataset.painel) {
      abrirAba(p.dataset.painel, false);
      if (rolar) p.scrollIntoView({ behavior: reduzir.matches ? 'auto' : 'smooth', block: 'start' });
      return true;
    }
    return false;
  }
  document.querySelectorAll('.menu a').forEach(function (link) {
    link.addEventListener('click', function (e) {
      fecharMenu();
      if (porEndereco(link.getAttribute('href'), true)) {
        e.preventDefault();
        history.replaceState(null, '', link.getAttribute('href'));
      }
    });
  });
  window.addEventListener('hashchange', function () { porEndereco(location.hash, true); });

  /* ---------- Sub-abas: alinhamento x magia ---------- */
  var subs = Array.prototype.slice.call(document.querySelectorAll('[data-sub]'));
  function abrirSub(nome) {
    subs.forEach(function (b) {
      var ativa = b.dataset.sub === nome;
      b.setAttribute('aria-selected', String(ativa));
      b.tabIndex = ativa ? 0 : -1;
    });
    document.querySelectorAll('[data-subpainel]').forEach(function (p) { p.hidden = p.dataset.subpainel !== nome; });
  }
  subs.forEach(function (b, i) {
    b.addEventListener('click', function () { abrirSub(b.dataset.sub); });
    b.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var prox = subs[(i + 1) % subs.length]; prox.focus(); abrirSub(prox.dataset.sub);
    });
  });

  /* ---------- Moedas ---------- */
  var PRECOS = {
    brl: { q1: 'R$ 15', q3: 'R$ 40', q5: 'R$ 65', a30: 'R$ 80', v60: 'R$ 140', urg: 'R$ 40', ali: 'R$ 110' },
    eur: { q1: '€ 4,00', q3: '€ 10,00', q5: '€ 15,00', a30: '€ 18,00', v60: '€ 30,00', urg: '€ 9,00', ali: '€ 24,00' },
    gbp: { q1: '£ 3,50', q3: '£ 8,00', q5: '£ 12,00', a30: '£ 15,00', v60: '£ 25,00', urg: '£ 7,50', ali: '£ 20,00' }
  };
  function trocarMoeda(moeda) {
    document.querySelectorAll('[data-moeda]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.moeda === moeda)); });
    document.querySelectorAll('[data-preco]').forEach(function (el) {
      el.textContent = PRECOS[moeda][el.dataset.preco];
      el.classList.remove('troca'); void el.offsetWidth; el.classList.add('troca');
    });
    try { localStorage.setItem('nayo-moeda', moeda); } catch (e) { /* sem armazenamento */ }
  }
  document.querySelectorAll('[data-moeda]').forEach(function (b) {
    b.addEventListener('click', function () { trocarMoeda(b.dataset.moeda); });
  });
  try { var salva = localStorage.getItem('nayo-moeda'); if (salva && PRECOS[salva] && salva !== 'brl') trocarMoeda(salva); } catch (e) { /* ok */ }

  /* ---------- Carta do dia ---------- */
  var CARTAS = [
    { id: 'estrela', nome: 'A Estrela', texto: 'Hoje é dia de confiar. A esperança volta quando você se escuta.' },
    { id: 'lua', nome: 'A Lua', texto: 'Nem tudo está claro agora. Observe os sinais antes de decidir.' },
    { id: 'forca', nome: 'A Força', texto: 'A sua calma é a sua força hoje. Sem pressa e sem se endurecer.' },
    { id: 'temperanca', nome: 'A Temperança', texto: 'Equilíbrio: ajuste o ritmo, ouça o corpo e escolha o meio-termo.' },
    { id: 'sol', nome: 'O Sol', texto: 'Clareza e alegria. Mostre-se do jeito que você é.' },
    { id: 'sacerdotisa', nome: 'A Sacerdotisa', texto: 'A resposta já está em você. Silencie um pouco para ouvi-la.' }
  ];
  var baralho = document.getElementById('baralho');
  var cartas = Array.prototype.slice.call(baralho.querySelectorAll('.carta'));
  var leitura = document.getElementById('leitura');
  var dica = document.getElementById('dica');
  var rotulos = ['Virar a primeira carta', 'Virar a segunda carta', 'Virar a terceira carta'];
  var mao = [];

  function distribuir() {
    mao = CARTAS.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 3);
    cartas.forEach(function (c, i) {
      var img = c.querySelector('.frente img');
      img.src = 'assets/img/cartas/' + mao[i].id + '.webp';
      img.alt = mao[i].nome;
    });
  }
  distribuir();

  cartas.forEach(function (c, i) {
    c.addEventListener('click', function () {
      if (baralho.classList.contains('virado')) return;
      c.classList.add('escolhida');
      baralho.classList.add('virado');
      c.setAttribute('aria-label', 'Sua carta do dia: ' + mao[i].nome);
      cartas.forEach(function (o) { if (o !== c) o.tabIndex = -1; });
      document.getElementById('leitura-nome').textContent = mao[i].nome;
      document.getElementById('leitura-texto').textContent = mao[i].texto;
      leitura.hidden = false;
      dica.hidden = true;
    });
  });
  document.getElementById('embaralhar').addEventListener('click', function () {
    leitura.hidden = true;
    dica.hidden = false;
    cartas.forEach(function (c, i) { c.classList.remove('escolhida'); c.tabIndex = 0; c.setAttribute('aria-label', rotulos[i]); });
    baralho.classList.remove('virado');
    baralho.classList.add('embaralhando');
    setTimeout(function () { distribuir(); baralho.classList.remove('embaralhando'); }, reduzir.matches ? 0 : 700);
  });

  /* ---------- Revelar ao rolar ---------- */
  var itens = document.querySelectorAll('.revelar');
  if ('IntersectionObserver' in window) {
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('visivel'); observador.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    itens.forEach(function (el) { observador.observe(el); });
  } else {
    itens.forEach(function (el) { el.classList.add('visivel'); });
  }

  /* ---------- Botão flutuante do WhatsApp ---------- */
  var whats = document.getElementById('whats');
  var contato = document.getElementById('contato');
  var hero = document.getElementById('inicio');
  function atualizarWhats() {
    var depoisDoTopo = hero.getBoundingClientRect().bottom < 0;
    var noContato = contato.getBoundingClientRect().top < window.innerHeight * 0.7;
    whats.classList.toggle('escondido', !depoisDoTopo || noContato);
  }
  window.addEventListener('scroll', atualizarWhats, { passive: true });
  window.addEventListener('resize', atualizarWhats);
  atualizarWhats();

  /* ---------- Ano no rodapé e endereço inicial ---------- */
  document.getElementById('ano').textContent = new Date().getFullYear();
  if (location.hash) porEndereco(location.hash, false);
})();
