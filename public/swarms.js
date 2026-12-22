/* The Life, Times, and Death of Swarm(s): press the picture to see all of it. */
(function () {
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.sw-open');
    if (!b) return;
    var d = document.createElement('dialog');
    d.className = 'sw-view'; d.setAttribute('aria-label', 'The whole picture');
    var i = new Image(); i.src = b.getAttribute('data-full'); i.alt = 'The whole picture: a dense field of black pen marks on white, inside a drawn border';
    d.appendChild(i); document.body.appendChild(d);
    d.addEventListener('click', function () { d.close(); });
    d.addEventListener('close', function () { d.remove(); b.focus({ preventScroll: true }); });
    d.showModal();
  });
})();
