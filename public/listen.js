/* The Listen line. One audio element is made on the first press, never before; nothing is loaded until then. */
(function(){
  var b = document.querySelector('.wp-listen .listen'); if (!b) return;
  var fill = b.querySelector('.listen-fill'), audio = null;
  function set(on){ b.setAttribute('aria-pressed', on ? 'true' : 'false'); }
  b.addEventListener('click', function(){
    if (!audio) {
      audio = new Audio(); audio.preload = 'none'; audio.src = b.getAttribute('data-reading');
      audio.addEventListener('timeupdate', function(){ if (audio.duration) fill.style.width = (audio.currentTime / audio.duration * 100) + '%'; });
      audio.addEventListener('ended', function(){ set(false); fill.style.width = '0'; audio.currentTime = 0; });
      audio.addEventListener('pause', function(){ if (!audio.ended) set(false); });
      audio.addEventListener('play', function(){ set(true); });
      audio.addEventListener('error', function(){ set(false); b.querySelector('.listen-time').textContent = 'the reading is not here yet'; });
    }
    if (audio.paused) audio.play(); else audio.pause();
  });
})();
