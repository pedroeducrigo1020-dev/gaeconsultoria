/* Ethos e Terra: comportamentos básicos do site */
(function () {
  'use strict';

  // Menu do celular: fecha ao clicar fora, ao escolher um link ou ao apertar Esc
  var menu = document.querySelector('.menu');
  if (menu) {
    document.addEventListener('click', function (e) {
      if (menu.open && !menu.contains(e.target)) menu.open = false;
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) menu.open = false;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
    });
  }

  // Ano atual no rodapé
  var ano = document.querySelector('[data-ano]');
  if (ano) ano.textContent = new Date().getFullYear();


  // Zoom em primeiro plano: clique (ou Enter) em qualquer imagem dentro de .fig abre a ampliação
  var figs = document.querySelectorAll('.fig img');
  if (figs.length) {
    var lb = document.createElement('div');
    lb.id = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Imagem ampliada');
    lb.innerHTML = '<button type="button" class="fechar" aria-label="Fechar">&times;</button><img alt="">';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector('img');
    var lbFechar = lb.querySelector('.fechar');
    var origem = null;

    var abrir = function (img) {
      origem = img;
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt || 'Imagem ampliada';
      lb.classList.add('ativo');
      document.body.classList.add('lb-aberto');
      lbFechar.focus();
    };
    var fechar = function () {
      if (!lb.classList.contains('ativo')) return;
      lb.classList.remove('ativo');
      document.body.classList.remove('lb-aberto');
      lbImg.removeAttribute('src');
      if (origem) origem.focus({ preventScroll: true });
    };

    figs.forEach(function (img) {
      img.classList.add('zoom-img');
      img.setAttribute('tabindex', '0');
      img.setAttribute('role', 'button');
      img.addEventListener('click', function (e) {
        e.preventDefault(); // imagens dentro de links ampliam em vez de navegar
        e.stopPropagation();
        abrir(img);
      });
      img.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(img); }
      });
    });
    lb.addEventListener('click', fechar);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') fechar();
    });
  }

  // Se alguma imagem não carregar, avisa em vez de deixar um espaço vazio
  document.querySelectorAll('img').forEach(function (img) {
    img.addEventListener('error', function () {
      var aviso = document.createElement('span');
      aviso.textContent = 'Imagem indisponível: ' + (img.getAttribute('alt') || img.getAttribute('src'));
      aviso.style.cssText = 'display:block;padding:12px;color:#555;font-size:.9rem';
      if (img.parentNode) img.parentNode.replaceChild(aviso, img);
      if (window.console) console.warn('Imagem não carregou:', img.getAttribute('src'));
    });
  });
})();
