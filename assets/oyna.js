// The Google Play buttons (their address: ayar.js) and the page the browser demo is played on. No cookies, no tracking.
(function () {
  var play = (window.PUSHLAP_SITE || {}).play;
  if (/^https:\/\//.test(play || ''))
    document.querySelectorAll('[data-play]').forEach(function (el) {
      var a = document.createElement('a');
      a.className = el.className;
      a.href = play;
      a.rel = 'noopener';
      a.target = '_blank';
      a.append(...el.querySelectorAll('svg'), el.dataset.play);
      el.replaceWith(a);
    });

  var game = document.querySelector('.game');
  if (!game) return;
  var start = function () {
    document.body.classList.add('on');
    document.querySelector('.gate').hidden = true;
    game.hidden = false;
    game.src = document.body.dataset.game;
    // the keyboard (Esc, space) belongs to the game
    game.addEventListener('load', function () { game.focus(); });
  };
  // on a phone the app comes first, the browser is one tap further
  var phone = /Android|iPhone|iPod/i.test(navigator.userAgent) || (matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 600);
  if (!phone) start();
  else {
    document.querySelector('.gate').hidden = false;
    document.querySelector('.anyway').addEventListener('click', function (e) {
      e.preventDefault();
      start();
    });
  }
  // a click beside the game must not take the keyboard away from it
  document.addEventListener('pointerup', function (e) {
    if (!game.hidden && !e.target.closest('a')) setTimeout(function () { game.focus(); }, 0);
  });
})();
