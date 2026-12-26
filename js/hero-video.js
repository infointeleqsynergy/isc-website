/* Loads the decorative hero loop for the current screen size.
 * Respects prefers-reduced-motion by leaving the poster image in place. */
(function () {
  var video = document.querySelector('[data-hero-video]');
  if (!video) return;

  var mobile = window.matchMedia('(max-width: 900px)');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  function load() {
    var poster = mobile.matches
      ? video.getAttribute('data-poster-mobile')
      : video.getAttribute('data-poster-desktop');
    if (poster) video.setAttribute('poster', poster);

    if (reduce.matches) {
      video.pause();
      if (video.getAttribute('src')) {
        video.removeAttribute('src');
        video.load();
      }
      return;
    }

    var src = mobile.matches ? video.getAttribute('data-mobile') : video.getAttribute('data-desktop');
    if (!src) return;

    if (video.getAttribute('src') === src) {
      var playing = video.play();
      if (playing && playing.catch) playing.catch(function () {});
      return;
    }

    video.setAttribute('src', src);
    var promise = video.play();
    if (promise && promise.catch) promise.catch(function () {});
  }

  load();

  if (mobile.addEventListener) mobile.addEventListener('change', load);
  if (reduce.addEventListener) reduce.addEventListener('change', load);
})();
