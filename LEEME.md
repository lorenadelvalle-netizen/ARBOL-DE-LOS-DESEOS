# 🎄 El árbol de los deseos

Cada persona escribe una carta, la firma con su nombre o la deja anónima, ve cómo una paloma se la lleva y luego aparece colgada en un árbol de Navidad. No hace falta iniciar sesión en nada.

## Cómo usarlo en Visual Studio Code
1. Instala Node.js (versión LTS) desde https://nodejs.org si no lo tienes.
2. En VS Code: Archivo → Abrir carpeta… y elige `arbol-de-los-deseos`.
3. Abre la terminal (Terminal → Nueva terminal) y escribe: `npm start`
4. Abre http://localhost:3000 en el navegador.

Las cartas se guardan en `data/cartas.json` (se crea solo). Para moderar, abre ese archivo y borra la carta que quieras con el servidor detenido.

## Cómo compartirlo con el grupo
- **Misma red Wi‑Fi:** que entren a `http://TU-IP:3000` (en Windows, tu IP sale con `ipconfig`; busca "Dirección IPv4").
- **Con un link público, desde VS Code:** pestaña **Puertos** (junto a la terminal) → Reenviar un puerto → `3000` → clic derecho en la fila → Visibilidad del puerto → **Público**. Copia la dirección y compártela. Tu computadora debe seguir encendida con el servidor corriendo.
- **Para dejarlo siempre en línea:** súbelo a un servicio como Render o Railway (comando de inicio: `npm start`). Ojo: en los planes gratis el archivo `data/cartas.json` puede borrarse al reiniciar.

## Personalizar
Todo el diseño, los textos y la música están en `public/index.html`.
