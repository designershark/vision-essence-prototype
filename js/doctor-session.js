/* Website: when a doctor is signed in (after login) the header becomes the doctor header:
   Training / Check a lot + account menu with Log out. The logo only reloads the current page. */
(function () {
  if (window.name === 've-app') return;
  var header = document.querySelector('.site-header');
  if (!header) return;

  var email = null;
  try { email = window.sessionStorage.getItem('veEmail'); } catch (e) {}
  var hasDoctorMarkup = !!header.querySelector('.account-menu');
  if (!email && !hasDoctorMarkup) return;                 /* public visitor on a public page */

  var MENU =
    '<button type="button" class="account-menu__btn" aria-haspopup="true" aria-expanded="false"><span class="account-email">' + (email || 'doctorname@mail.com') + '</span> &#9662;</button>' +
    '<ul class="account-menu__list" hidden><li><button type="button" class="account-menu__item" data-logout>Log out</button></li></ul>';

  if (!hasDoctorMarkup) {
    var list = header.querySelector('.nav-list');
    if (list) list.innerHTML = '<li><a href="training.html">Training</a></li><li><a href="check-lot.html">Check a lot</a></li>';
    var phone = header.querySelector('.site-header__phone');
    if (phone) {
      var wrap = document.createElement('div');
      wrap.className = 'account-menu site-header__phone';
      wrap.innerHTML = MENU;
      phone.replaceWith(wrap);
    }
    var cta = header.querySelector('.site-header__cta');
    if (cta) cta.remove();
  } else if (email) {
    var label = header.querySelector('.account-email');
    if (label) label.textContent = email;
  }

  /* current page in the menu */
  var page = window.location.pathname.split('/').pop();
  Array.prototype.forEach.call(header.querySelectorAll('.nav-list a'), function (a) {
    var href = a.getAttribute('href');
    if (href === page || (page === 'check-result.html' && href === 'check-lot.html')) a.setAttribute('aria-current', 'page');
  });

  /* logo: a signed-in doctor stays signed in, the logo just reloads this page */
  var logo = header.querySelector('.site-header__logo');
  if (logo) logo.setAttribute('href', window.location.href);

  /* breadcrumbs on the result page */
  var crumbs = document.querySelectorAll('.breadcrumbs__list li');
  if (crumbs.length === 2 && page === 'check-result.html') {
    var first = crumbs[0].querySelector('a');
    if (first) { first.textContent = 'Training'; first.setAttribute('href', 'training.html'); }
    crumbs[1].textContent = 'Check a lot';
  }

  /* account menu */
  var box = header.querySelector('.account-menu');
  var btn = box.querySelector('.account-menu__btn');
  var menu = box.querySelector('.account-menu__list');
  function close() { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
  btn.addEventListener('click', function () {
    var open = menu.hidden;
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('click', function (e) { if (!box.contains(e.target)) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { close(); btn.focus(); } });
  box.querySelector('[data-logout]').addEventListener('click', function () {
    try { window.sessionStorage.removeItem('veEmail'); } catch (e) {}
    window.location.href = 'index.html';
  });
})();