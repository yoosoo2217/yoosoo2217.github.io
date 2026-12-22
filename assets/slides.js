// Slide viewer: one big slide, previous/next, keyboard arrows, a thumbnail strip.
// Markup: <div class="deck" data-deck> with .deck-stage img, .deck-cap, .deck-n, .deck-prev/.deck-next, .deck-thumbs buttons[data-i]
(function () {
  document.querySelectorAll("[data-deck]").forEach(function (deck) {
    var img = deck.querySelector(".deck-stage img");
    var cap = deck.querySelector(".deck-cap");
    var num = deck.querySelector(".deck-n");
    var thumbs = Array.prototype.slice.call(deck.querySelectorAll(".deck-thumbs button"));
    var i = 0;
    function go(n) {
      i = (n + thumbs.length) % thumbs.length;
      var t = thumbs[i];
      img.src = t.dataset.src;
      img.alt = t.dataset.cap;
      cap.textContent = t.dataset.cap;
      num.textContent = (i + 1) + " / " + thumbs.length;
      thumbs.forEach(function (b, k) { b.setAttribute("aria-current", k === i ? "true" : "false"); });
      t.scrollIntoView({ block: "nearest", inline: "nearest" });
      var nx = thumbs[(i + 1) % thumbs.length];
      var pre = new Image(); pre.src = nx.dataset.src;
    }
    deck.querySelector(".deck-prev").addEventListener("click", function () { go(i - 1); });
    deck.querySelector(".deck-next").addEventListener("click", function () { go(i + 1); });
    thumbs.forEach(function (b, k) { b.addEventListener("click", function () { go(k); }); });
    deck.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { go(i - 1); e.preventDefault(); }
      if (e.key === "ArrowRight") { go(i + 1); e.preventDefault(); }
    });
    deck.querySelector(".deck-stage").addEventListener("click", function () { go(i + 1); });
  });
})();
