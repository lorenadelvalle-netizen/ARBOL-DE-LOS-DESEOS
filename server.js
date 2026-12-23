// Servidor sin dependencias: solo necesita Node.js. Ejecuta:  node server.js
const http = require("http"), fs = require("fs"), path = require("path");
const PORT = process.env.PORT || 3000;
const PUB = path.join(__dirname, "public");
const DATA = path.join(__dirname, "data", "cartas.json");
const TIPOS = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".ico": "image/x-icon" };

fs.mkdirSync(path.dirname(DATA), { recursive: true });
let cartas = [];
try { cartas = JSON.parse(fs.readFileSync(DATA, "utf8")); } catch (e) {}
function guardar() {
  const tmp = DATA + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(cartas, null, 2));
  fs.renameSync(tmp, DATA);
}
function json(res, code, obj) {
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(JSON.stringify(obj));
}

http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/api/cartas") {
    if (req.method === "GET") return json(res, 200, cartas);
    if (req.method === "POST") {
      let body = "";
      req.on("data", c => { body += c; if (body.length > 20000) req.destroy(); });
      req.on("end", () => {
        try {
          const m = JSON.parse(body);
          const id = String(m.id || "").slice(0, 60);
          if (!id) return json(res, 400, { ok: false, error: "id" });
          const i = cartas.findIndex(c => c.id === id);
          if (m.action === "delete") {
            if (i >= 0) { cartas.splice(i, 1); guardar(); }
            return json(res, 200, { ok: true });
          }
          const d = m.d || {};
          const c = {
            id,
            text: String(d.text || "").slice(0, 500),
            name: String(d.name || "").slice(0, 60),
            anonymous: !!d.anonymous,
            createdAt: Number(d.createdAt) || Date.now()
          };
          if (!c.text.trim()) return json(res, 400, { ok: false, error: "vacio" });
          if (i >= 0) cartas[i] = c; else cartas.push(c);
          guardar();
          json(res, 200, { ok: true });
        } catch (e) { json(res, 400, { ok: false, error: "json" }); }
      });
      return;
    }
    return json(res, 405, { ok: false });
  }
  let ruta;
  try { ruta = decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname); }
  catch (e) { res.writeHead(400); return res.end("Solicitud inválida"); }
  const archivo = path.normalize(path.join(PUB, ruta));
  if (!archivo.startsWith(PUB + path.sep)) { res.writeHead(403); return res.end("Prohibido"); }
  fs.readFile(archivo, (err, data) => {
    if (err) { res.writeHead(404); return res.end("No encontrado"); }
    res.writeHead(200, { "Content-Type": TIPOS[path.extname(archivo)] || "application/octet-stream" });
    res.end(data);
  });
}).listen(PORT, "0.0.0.0", () => console.log("Árbol de los deseos listo en http://localhost:" + PORT));
