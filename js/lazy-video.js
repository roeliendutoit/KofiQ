// Load the coffee video only when it scrolls near the screen, and not on Data Saver.
(function () {
  var v = document.querySelector("video[data-src]");
  if (!v) return;
  var c = navigator.connection;
  if ((c && c.saveData) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  function start() {
    v.src = v.dataset.src;
    v.play().catch(function () {});
  }
  if (!("IntersectionObserver" in window)) return start();
  var io = new IntersectionObserver(
    function (e) {
      if (e[0].isIntersecting) {
        io.disconnect();
        start();
      }
    },
    { rootMargin: "200px" },
  );
  io.observe(v);
})();
