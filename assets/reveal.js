// Scroll reveal: each block inside a section floats up as it scrolls into view.
// The <head> of each page adds html.rv-js to hide these blocks before first paint, so nothing flashes
// visible and then disappears; this script takes over with .rv and removes rv-js.
(function () {
  var root = document.documentElement;
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.remove("rv-js");
    return;
  }
  var st = document.createElement("style");
  // !important: card styles (.pr[data-href], .skw .sk) declare their own transition and would otherwise
  // override this one, making the block pop in instead of floating up.
  st.textContent =
    ".rv{opacity:0!important;transform:translateY(64px)!important;transition:opacity .8s ease,transform 1s cubic-bezier(.16,.84,.3,1)!important}" +
    ".rv.in{opacity:1!important;transform:none!important}";
  document.head.appendChild(st);

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });

  // Card containers: their children float up one by one instead of as a single block.
  var GROUPS = ".skw,.skw>.grid,.skuse,.jobs,.cards,.shots,.nums,.body,.links";
  function targets(el) {
    return el.matches(GROUPS) ? [].concat.apply([], [].map.call(el.children, targets)) : [el];
  }
  // Hero/page header stays put: it is already on screen at load.
  var all = [].concat.apply([], [].map.call(document.querySelectorAll("section:not(.hero):not(.ph) > .wrap > *"), targets));
  all.forEach(function (el) {
    var i = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.style.transitionDelay = Math.min(i, 6) * 80 + "ms";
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
  root.classList.remove("rv-js");

  // Count-up: "<s>4.18s</s> 1.89s" counts from the struck value; a plain .nums figure counts from 0.
  var NUM = /^(\s*)(\d+(?:\.\d+)?)([\s\S]*)$/;
  var counters = [];
  document.querySelectorAll("s").forEach(function (s) {
    var n = s.nextSibling, from = parseFloat(s.textContent);
    if (n && n.nodeType === 3 && NUM.test(n.nodeValue) && !isNaN(from)) counters.push([s.parentNode, n, from]);
  });
  document.querySelectorAll(".nums > div").forEach(function (d) {
    var n = d.firstChild;
    if (n && n.nodeType === 3 && NUM.test(n.nodeValue)) counters.push([d, n, 0]);
  });
  var cio = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      cio.unobserve(e.target);
      e.target._count();
    });
  }, { threshold: 0.6 });
  // The hero is painted before this script runs, so resetting its numbers would flash; leave them static.
  counters = counters.filter(function (c) { return !c[0].closest(".hero"); });
  counters.forEach(function (c) {
    var el = c[0], node = c[1], from = c[2], m = node.nodeValue.match(NUM);
    var to = parseFloat(m[2]), dec = (m[2].split(".")[1] || "").length;
    var show = function (v) { node.nodeValue = m[1] + v.toFixed(dec) + m[3]; };
    el.style.fontVariantNumeric = "tabular-nums";
    show(from);
    el._count = function () {
      var t0 = 0;
      requestAnimationFrame(function step(t) {
        t0 = t0 || t;
        var k = Math.min((t - t0) / 1400, 1);
        show(from + (to - from) * (1 - Math.pow(1 - k, 3))); // ease-out
        if (k < 1) requestAnimationFrame(step);
      });
    };
    cio.observe(el);
  });
})();
