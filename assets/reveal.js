// Scroll reveal: each block inside a section floats up as it scrolls into view.
(function () {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var st = document.createElement("style");
  st.textContent =
    ".rv{opacity:0;transform:translateY(40px);transition:opacity .7s ease,transform .8s cubic-bezier(.2,.7,.2,1)}" +
    ".rv.in{opacity:1;transform:none}";
  document.head.appendChild(st);

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });

  // Hero/page header stays put: it is already on screen at load.
  document.querySelectorAll("section:not(.hero):not(.ph) > .wrap > *").forEach(function (el) {
    var i = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.style.transitionDelay = Math.min(i, 4) * 90 + "ms";
    el.classList.add("rv");
    // Drop the classes once shown so the element's own hover transitions work again.
    el.addEventListener("transitionend", function done(ev) {
      if (ev.target !== el || ev.propertyName !== "transform") return;
      el.classList.remove("rv", "in");
      el.style.transitionDelay = "";
      el.removeEventListener("transitionend", done);
    });
    io.observe(el);
  });
})();
