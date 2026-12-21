// Selector de idioma (español / English). No usa cookies ni almacenamiento: el idioma
// viaja solo en la dirección (?lang=en) y en los enlaces internos.
(function () {
  var raiz = document.documentElement;
  var pedido = new URLSearchParams(location.search).get("lang");
  var idioma = pedido === "en" || pedido === "es" ? pedido : (navigator.language || "es").toLowerCase().indexOf("es") === 0 ? "es" : "en";

  function aplicar(nuevo) {
    idioma = nuevo;
    raiz.classList.add("js");
    raiz.classList.toggle("en", idioma === "en");
    raiz.lang = idioma;
    var titulo = raiz.getAttribute("data-title-" + idioma);
    if (titulo) document.title = titulo;
    document.querySelectorAll(".idioma button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === idioma));
    });
    document.querySelectorAll("a[data-interno]").forEach(function (a) {
      var u = new URL(a.getAttribute("href"), location.href);
      u.searchParams.set("lang", idioma);
      a.setAttribute("href", (u.pathname.split("/").pop() || "index.html") + u.search + u.hash);
    });
  }

  aplicar(idioma);
  document.addEventListener("DOMContentLoaded", function () {
    aplicar(idioma);
    document.querySelectorAll(".idioma button").forEach(function (b) {
      b.addEventListener("click", function () {
        aplicar(b.getAttribute("data-lang"));
        var url = new URL(location.href);
        url.searchParams.set("lang", idioma);
        history.replaceState(null, "", url);
      });
    });
  });
})();
