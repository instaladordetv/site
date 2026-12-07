// Menu responsivo do site-itv (extraído dos scripts inline em 2026-12-07).
// Mesmo comportamento do script inline original; carregado com defer.
// Em instalar-suporte.html o inline não tinha o fecho do submenu ao clicar
// num link dele — esta versão inclui esse comportamento (superset).
(function () {
  var menuToggle = document.querySelector('.menu-toggle');
  var headerRight = document.getElementById('header-right');
  var submenuToggle = document.querySelector('.submenu-toggle');
  var submenu = document.getElementById('submenu-servicos');

  if (menuToggle && headerRight && submenuToggle && submenu) {
    menuToggle.addEventListener('click', function () {
      var isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      menuToggle.setAttribute('aria-label', isExpanded ? 'Abrir menu de navegação' : 'Fechar menu de navegação');
      headerRight.classList.toggle('is-open', !isExpanded);
    });

    submenuToggle.addEventListener('click', function (event) {
      event.stopPropagation();
      var isExpanded = submenuToggle.getAttribute('aria-expanded') === 'true';
      submenuToggle.setAttribute('aria-expanded', String(!isExpanded));
      submenu.classList.toggle('is-open', !isExpanded);
    });

    submenu.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        submenuToggle.setAttribute('aria-expanded', 'false');
        submenu.classList.remove('is-open');
        headerRight.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menu de navegação');
      }
    });

    document.addEventListener('click', function (event) {
      if (!event.target.closest('.has-submenu')) {
        submenuToggle.setAttribute('aria-expanded', 'false');
        submenu.classList.remove('is-open');
      }
      if (!event.target.closest('.site-header')) {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menu de navegação');
        headerRight.classList.remove('is-open');
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        submenuToggle.setAttribute('aria-expanded', 'false');
        submenu.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menu de navegação');
        headerRight.classList.remove('is-open');
        menuToggle.focus();
      }
    });
  }
})();
