// Vidéos : les liens YouTube s'ouvrent dans un lecteur intégré, par-dessus la page.
// Rien n'est chargé depuis YouTube avant le clic. Sans JavaScript, le lien reste valable.
(function () {
  if (!window.HTMLDialogElement) return;
  var css = document.createElement('style');
  css.textContent =
    '.lecteur{border:0;padding:0;margin:auto;background:transparent;overflow:visible;width:min(1100px,calc(100vw - 32px),calc((100dvh - 140px)*16/9));max-width:none}' +
    '.lecteur::backdrop{background:rgba(5,7,15,.88)}' +
    '.lecteur .cadre{aspect-ratio:16/9;background:#000;border-radius:20px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.5)}' +
    '.lecteur iframe{display:block;width:100%;height:100%;border:0}' +
    '.lecteur button{position:absolute;right:0;top:-58px;width:46px;height:46px;border:0;border-radius:50%;background:#fff;color:#0C1430;font:400 28px/1 Inter,system-ui,sans-serif;cursor:pointer}' +
    '.lecteur button:focus-visible{outline:3px solid #7FA6FF;outline-offset:3px}' +
    'html.lecteur-ouvert{overflow:hidden}';
  document.head.appendChild(css);

  var d = document.createElement('dialog');
  d.className = 'lecteur';
  d.innerHTML = '<button type="button" aria-label="Fermer la vidéo">×</button><div class="cadre"></div>';
  document.body.appendChild(d);
  var cadre = d.querySelector('.cadre');

  function vider() { cadre.textContent = ''; document.documentElement.classList.remove('lecteur-ouvert'); }
  function fermer() { d.close(); vider(); }
  d.querySelector('button').addEventListener('click', fermer);
  d.addEventListener('click', function (e) { if (e.target === d) fermer(); });
  d.addEventListener('cancel', vider); // touche Échap ou retour Android
  d.addEventListener('close', function () { if (!d.open) vider(); });

  document.addEventListener('click', function (e) {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest('a[href*="youtu"]'); if (!a) return;
    var m = a.href.match(/(?:youtu\.be\/|[?&]v=)([\w-]{11})/); if (!m) return;
    e.preventDefault();
    var titre = (a.getAttribute('aria-label') || 'Vidéo').replace(/^Regarder la vidéo\s*:?\s*/, '');
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + m[1] + '?autoplay=1&rel=0&playsinline=1&hl=fr';
    f.title = titre;
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    cadre.replaceChildren(f);
    d.setAttribute('aria-label', titre);
    document.documentElement.classList.add('lecteur-ouvert');
    d.showModal();
  });
})();
