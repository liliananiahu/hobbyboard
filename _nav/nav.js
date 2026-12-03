/*
 * Навігатор репо: бокове меню зліва, однакове на кожній HTML-сторінці.
 *
 * Підключення (шлях і data-root — відносно сторінки, до кореня репо):
 *   <script src="../_nav/nav.js" data-root="../" defer></script>
 *
 * Сам підтягує _nav/nav.css і _nav/tree.js. Звичайні скрипти, без fetch і
 * без ES-модулів, тож працює і з диска (file://), і на GitHub Pages.
 */
(function () {
  var script = document.currentScript;
  var root = (script && script.getAttribute("data-root")) || "./";
  if (root.slice(-1) !== "/") root += "/";

  var css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = root + "_nav/nav.css";
  document.head.appendChild(css);

  var treeScript = document.createElement("script");
  treeScript.src = root + "_nav/tree.js";
  treeScript.charset = "utf-8";
  treeScript.onload = build;
  treeScript.onerror = function () {
    console.error("[nav] Не вдалося завантажити " + treeScript.src);
  };
  document.head.appendChild(treeScript);

  // Порівнюємо адреси без query і без кінцевого index.html,
  // щоб "/repo/" і "/repo/index.html" вважались однією сторінкою.
  function normalize(href) {
    var u = new URL(href, location.href);
    return (u.origin + u.pathname).replace(/index\.html$/, "");
  }
  var here = normalize(location.href);
  var links = [];

  function pageItem(page) {
    var li = document.createElement("li");
    var a = document.createElement("a");
    a.href = root + page.path;
    a.textContent = page.title;
    links.push({ a: a, li: li });
    li.appendChild(a);
    if (page.children && page.children.length) {
      li.appendChild(pageList(page.children));
    }
    return li;
  }

  function pageList(pages) {
    var ul = document.createElement("ul");
    ul.className = "nav__list";
    pages.forEach(function (p) { ul.appendChild(pageItem(p)); });
    return ul;
  }

  // Поточна сторінка: спершу точний збіг разом з #якорем (стани екрана),
  // інакше — перший збіг за шляхом.
  function markCurrent() {
    var samePath = links.filter(function (l) { return normalize(l.a.href) === here; });
    var exact = samePath.filter(function (l) { return l.a.hash === location.hash; })[0];
    var hit = exact || samePath[0];
    links.forEach(function (l) {
      l.a.removeAttribute("aria-current");
      l.li.classList.remove("nav__item--current");
    });
    if (hit) {
      hit.a.setAttribute("aria-current", "page");
      hit.li.classList.add("nav__item--current");
    }
  }

  function build() {
    var tree = window.NAV_TREE || [];
    var nav = document.createElement("nav");
    nav.className = "nav";
    nav.setAttribute("aria-label", "Навігатор репо");

    var toggle = document.createElement("button");
    toggle.className = "nav__toggle";
    toggle.type = "button";
    toggle.textContent = "Меню";
    toggle.setAttribute("aria-expanded", "false");
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("nav--open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.appendChild(toggle);

    var body = document.createElement("div");
    body.className = "nav__body";

    var top = [];
    tree.forEach(function (node) {
      if (node.branch) {
        if (top.length) { body.appendChild(pageList(top)); top = []; }
        var h = document.createElement("div");
        h.className = "nav__branch";
        h.textContent = node.branch;
        body.appendChild(h);
        body.appendChild(pageList(node.pages || []));
      } else {
        top.push(node);
      }
    });
    if (top.length) body.appendChild(pageList(top));

    nav.appendChild(body);
    markCurrent();
    window.addEventListener("hashchange", markCurrent);
    document.body.insertBefore(nav, document.body.firstChild);
    document.documentElement.classList.add("has-nav");
  }
})();
