// Retorno de Threads: reenvía la autorización a la aplicación, que escucha solo en este mismo equipo.
// No guarda nada ni lo envía a ningún otro sitio. El código es de un solo uso y no sirve sin la clave de la app.
(function () {
  var recibido = new URLSearchParams(location.search);
  if (!/^[A-Za-z0-9_-]{20,64}$/.test(recibido.get("state") || "")) return;
  var envio = new URLSearchParams();
  ["code", "state", "error", "error_description"].forEach(function (k) {
    if (recibido.get(k)) envio.set(k, recibido.get(k));
  });
  location.replace("http://localhost:47821/callback/threads?" + envio.toString());
})();
