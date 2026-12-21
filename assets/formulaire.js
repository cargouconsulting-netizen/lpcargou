// Formulaires « Rappelez-moi » : copie de la demande par e-mail (FormSubmit),
// puis redirection vers le WhatsApp d'Antoine avec le message déjà rédigé.
// Sans JavaScript, le formulaire part normalement par e-mail puis affiche /merci.
(function () {
  var WHATSAPP = '33684497511';
  var form = document.querySelector('form[action*="formsubmit.co"]');
  if (!form || !navigator.sendBeacon) return;
  form.addEventListener('submit', function (e) {
    var d = new FormData(form);
    if (d.get('_honey')) return; // robot
    e.preventDefault();
    var lignes = ['Bonjour Antoine, je souhaite que vous me rappeliez.', ''];
    form.querySelectorAll('label').forEach(function (l) {
      var champ = l.querySelector('input'), v = champ && champ.value.trim();
      if (v) lignes.push(l.firstChild.textContent.trim() + ' : ' + v);
    });
    lignes.push('Page du site : ' + d.get('page'));
    navigator.sendBeacon(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), d);
    location.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(lignes.join('\n'));
  });
})();
