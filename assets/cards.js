// Project cards: lift on hover, and a click anywhere on the card opens its detail page.
(function () {
  var st = document.createElement("style");
  st.textContent =
    ".pr[data-href]{cursor:pointer;transition:transform .35s cubic-bezier(.2,.7,.2,1)}" +
    ".pr[data-href] .media{transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s}" +
    "@media(hover:hover){.pr[data-href]:hover{transform:translateY(-6px)}" +
    ".pr[data-href]:hover .media{transform:scale(1.02);box-shadow:0 20px 44px rgba(255,255,255,.14)}}";
  document.head.appendChild(st);

  document.querySelectorAll(".pr").forEach(function (card) {
    var detail = card.querySelector('a[href$=".html"]');
    if (!detail) return;
    card.dataset.href = detail.href;
    card.addEventListener("click", function (e) {
      // Real links (GitHub, 문제 해결 과정) keep their own behavior; don't hijack text selection.
      if (e.target.closest("a") || String(getSelection())) return;
      if (e.ctrlKey || e.metaKey) window.open(detail.href, "_blank");
      else location.href = detail.href;
    });
  });
})();
