/* Mobile app prototype: pages opened inside the phone frame (iframe name "ve-app")
   switch to "app mode": no website header / footer / breadcrumbs.
   - signed out: app bar (back arrow only on a patient's result screen); login / Request access get a "Back to Check" link
   - signed in (doctor): no top header, bottom navigation (Training / Check a lot / Profile) */
(function () {
  if (window.name !== 've-app') return;
  var root = document.documentElement;
  root.classList.add('is-app');

  var page = window.location.pathname.split('/').pop() || 'index.html';
  var signedIn = false;
  try { signedIn = !!window.sessionStorage.getItem('veEmail'); } catch (e) {}
  var shell = signedIn && (page === 'training.html' || page === 'check-lot.html' || page === 'check-result.html');
  if (shell) root.classList.add('has-bottom-nav');
  if (page === 'register.html') root.classList.add('has-sticky-actions');

  document.addEventListener('DOMContentLoaded', function () {
    if (document.body.hasAttribute('data-app-root')) return;   /* the start screen has its own header */

    if (!shell) {
      var hasBack = page === 'check-result.html';              /* a patient's result screen */
      var bar = document.createElement('div');
      bar.className = 'app-bar';
      bar.innerHTML =
        (hasBack ? '<button type="button" class="app-bar__back" aria-label="Back"><img src="assets/icons/arrow-back.svg" width="24" height="24" alt=""></button>' : '') +
        '<img class="app-bar__logo" src="assets/img/logo.svg" width="113" height="44" alt="Vision Essence">' +
        '<span class="app-bar__lang"><b>EN</b><span>/</span><span>FR</span></span>';
      document.body.insertBefore(bar, document.body.firstChild);
      var backBtn = bar.querySelector('.app-bar__back');
      if (backBtn) backBtn.addEventListener('click', function () { window.history.back(); });

      if (page === 'login.html' || page === 'register.html') {
        var link = document.createElement('a');
        link.className = 'app-back-link';
        link.setAttribute('href', 'app-start.html');
        link.textContent = 'Back to Check';
        document.body.insertBefore(link, bar.nextSibling);
      }
      return;
    }

    var nav = document.createElement('nav');
    nav.className = 'bottom-nav';
    nav.setAttribute('aria-label', 'App navigation');
    function item(label, icon, href, current) {
      return '<a class="bottom-nav__item"' + (href ? ' href="' + href + '"' : '') + (current ? ' aria-current="page"' : '') + '>' +
        '<span class="bottom-nav__icon" style="-webkit-mask-image:url(assets/icons/' + icon + ');mask-image:url(assets/icons/' + icon + ')"></span><span>' + label + '</span></a>';
    }
    nav.innerHTML =
      item('Training', 'nav-training.svg', 'training.html', page === 'training.html') +
      item('Check a lot', 'nav-check.svg', 'check-lot.html', page === 'check-lot.html' || page === 'check-result.html') +
      '<button type="button" class="bottom-nav__item bottom-nav__profile" aria-haspopup="true" aria-expanded="false">' +
        '<span class="bottom-nav__icon" style="-webkit-mask-image:url(assets/icons/nav-profile.svg);mask-image:url(assets/icons/nav-profile.svg)"></span><span>Profile</span></button>';
    document.body.appendChild(nav);

    /* Profile menu: only "Log out" for now */
    var menu = document.createElement('div');
    menu.className = 'profile-menu';
    menu.hidden = true;
    menu.innerHTML = '<button type="button" class="profile-menu__item">Log out</button>';
    document.body.appendChild(menu);
    var profileBtn = nav.querySelector('.bottom-nav__profile');
    function setMenu(open) {
      menu.hidden = !open;
      profileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    profileBtn.addEventListener('click', function (e) { e.stopPropagation(); setMenu(menu.hidden); });
    document.addEventListener('click', function (e) { if (!menu.contains(e.target)) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    menu.querySelector('.profile-menu__item').addEventListener('click', function () {
      try { window.sessionStorage.removeItem('veEmail'); } catch (err) {}
      window.location.href = 'app-start.html';
    });
  });
})();