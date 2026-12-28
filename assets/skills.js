// Skill tiles: click a tile to see which projects used it.
// Usage: <div data-skills data-root="./"></div> — renders the grid and the result panel.
(function () {
  var BLOG = "https://yoosoo2217.github.io/my-blog";
  var P = {
    keepsy: "Keepsy · 뷰티샵 CRM",
    ieum: "IEUM · 청소년 사회성 LMS",
    pinder: "pinder · AI 여행 동선",
    matjip: "맛집로그 · Java 콘솔",
    "the-last-record": "THE LAST RECORD · 추리 웹 게임",
    fory: "FORY · 코딩 교육 게임"
  };
  var SK = [
    { ic: "TS", nm: "TypeScript", use: ["keepsy", "ieum", "pinder", "the-last-record"], note: "React로 만든 웹 프로젝트 4개를 모두 TypeScript로 작성했어요." },
    { ic: "R", nm: "React", use: ["keepsy", "ieum", "pinder", "the-last-record"], note: "주력 기술이에요. IEUM에서는 학습자와 교사 화면 20개를 만들었어요." },
    { ic: "N", nm: "Next.js", use: ["keepsy", "pinder", "the-last-record"], note: "Keepsy에서 정적 빌드의 첫 화면 성능을 개선했고, THE LAST RECORD에서 Route Handler로 공공 API를 감쌌어요." },
    { ic: "V", nm: "Vite", use: ["ieum", "fory"], note: "IEUM 프론트엔드를 Vite로 구성했고, FORY를 Vite와 순수 JavaScript 모듈로 나눴어요." },
    { ic: "tw", nm: "Tailwind CSS", use: ["the-last-record"], note: "THE LAST RECORD의 화면 스타일에 썼어요." },
    { ic: "3D", nm: "three.js", use: ["ieum"], note: "IEUM 홈의 3D 마을을 three.js로 구현했어요." },
    { ic: "LH", nm: "Lighthouse", use: ["keepsy"], note: "같은 조건에서 버전을 번갈아 5회씩 측정해 로그인 점수 76에서 93을 확인했어요." },
    { ic: "▲", nm: "Vercel", use: ["ieum", "pinder"], note: "IEUM과 pinder를 Vercel에 배포했어요." },
    { ic: "SB", nm: "Spring Boot", use: ["keepsy"], note: "Keepsy 백엔드 스택이에요(백엔드는 팀원 담당). 부트캠프 실습 내용은 블로그에 정리했어요.", blog: ["Spring 학습 글", BLOG + "/tag/spring/"] },
    { ic: "SQL", nm: "MySQL", use: ["matjip"], note: "맛집로그에서 JDBC로 MySQL을 다루고, 1인 1리뷰를 UNIQUE 제약으로 보장했어요.", blog: ["SQL 학습 글", BLOG + "/tag/sql/"] },
    { ic: "Git", nm: "Git · GitHub", use: ["keepsy", "ieum", "pinder", "matjip", "the-last-record", "fory"], note: "모든 프로젝트를 GitHub로 관리했어요. 병합 전 git merge-tree로 충돌을 확인해요.", blog: ["Git 학습 글", BLOG + "/tag/git/"] },
    { ic: "AI", nm: "Claude Code", use: ["the-last-record"], note: "THE LAST RECORD를 AI 코딩 도구로 하루 만에 구현했어요." }
  ];

  var css =
    ".skw .sk{font:inherit;color:inherit;cursor:pointer;width:100%;border:2px solid #000;background:#fff;transition:background .12s,color .12s}" +
    ".skw .sk:hover{background:#f0f0f0;color:#000}" +
    ".skw .sk[aria-pressed=true]{background:#000;color:#fff}" +
    ".skw .sk:focus-visible{outline:3px solid #000;outline-offset:3px}" +
    ".skw .skr{margin-top:28px;border:2px solid #000;padding:22px 24px;display:grid;grid-template-columns:minmax(0,14em) minmax(0,1fr);gap:8px 28px;align-items:start}" +
    ".skw .skr h3{margin:0;font:800 22px/1.2 'Sora',Pretendard,sans-serif}" +
    ".skw .skr h3 small{display:block;margin-top:6px;font:600 13px 'Sora',Pretendard,sans-serif;color:#5f5f5f}" +
    ".skw .skr p{margin:0 0 12px;color:#333;font-size:15px}" +
    ".skw .skr ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px}" +
    ".skw .skr a{display:inline-block;border:1.5px solid #000;padding:6px 12px;font:700 14px Pretendard,sans-serif;text-decoration:none;color:#000;background:#fff}" +
    ".skw .skr a:hover{background:#000;color:#fff}" +
    ".skw .skr a.bl{border-style:dashed}" +
    ".skw .hint{margin:14px 0 0;font:600 13px 'Sora',Pretendard,sans-serif;color:#5f5f5f;text-align:center}" +
    "@media(max-width:620px){.skw .skr{grid-template-columns:minmax(0,1fr)}}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  document.querySelectorAll("[data-skills]").forEach(function (box) {
    var root = box.getAttribute("data-root") || "./";
    var gridClass = box.getAttribute("data-grid") || "grid";
    box.classList.add("skw");
    box.innerHTML =
      '<div class="' + gridClass + '" role="group" aria-label="기술 선택">' +
      SK.map(function (s, i) {
        return '<button type="button" class="sk" data-i="' + i + '" aria-pressed="false" aria-controls="skr-' + gridClass + '"><span class="ic">' + esc(s.ic) + '</span><span class="nm">' + esc(s.nm) + "</span></button>";
      }).join("") +
      "</div>" +
      '<p class="hint">기술을 누르면 그 기술을 쓴 프로젝트가 아래에 나와요</p>' +
      '<div class="skr" id="skr-' + gridClass + '" aria-live="polite"></div>';
    var out = box.querySelector(".skr");
    function show(i) {
      var s = SK[i];
      box.querySelectorAll(".sk").forEach(function (b) { b.setAttribute("aria-pressed", String(+b.dataset.i === i)); });
      var links = s.use.map(function (k) { return '<li><a href="' + root + "projects/" + k + '.html">' + esc(P[k]) + " →</a></li>"; }).join("");
      if (s.blog) links += '<li><a class="bl" href="' + s.blog[1] + '">' + esc(s.blog[0]) + " ↗</a></li>";
      out.innerHTML = "<h3>" + esc(s.nm) + "<small>프로젝트 " + s.use.length + "개</small></h3><div><p>" + esc(s.note) + "</p><ul>" + links + "</ul></div>";
    }
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".sk");
      if (b) show(+b.dataset.i);
    });
    show(1);
  });
})();
