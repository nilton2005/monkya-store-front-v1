// Descarga las fotos de un chat de Gemini directo a una carpeta de tu computadora.
//
// Cómo se usa (Chrome o Edge; Firefox no permite elegir carpeta):
//   1. Abre el chat de Gemini donde generaste los polos.
//   2. Sube hasta el primer mensaje del chat, para que carguen todas las imágenes.
//   3. Abre la consola (F12 → Consola). Si Chrome lo pide, escribe "allow pasting" y Enter.
//   4. Pega todo este archivo y presiona Enter. Aparece un botón amarillo arriba a la derecha.
//   5. Haz clic en el botón y elige la carpeta (por ejemplo selling/navidad/fotos-gemini).
//   6. Repite en el chat de la otra cuenta eligiendo la MISMA carpeta.
//
// Nombres: polo-negro-NN-vK.ext (1 a 113), empresa-NNN (162 a 177) y cat-NNN (178 en adelante). NN es el número de prompt que Gemini escribió antes de
// la imagen ("#7", "7.", "Prompt 7:"). vK es la versión: si el mismo número sale varias
// veces (por "Repite solo la #N" o por las dos cuentas), se guardan todas sin sobrescribir.
// Las que no tienen número se guardan como sin-numero-K y se listan en reporte-*.txt.
// Después: pnpm run navidad:importar "<esa carpeta>" (usa la versión más alta de cada número).

(() => {
  const MAX_PROMPT = 299;
  const MIN_SIDE = 200; // ignora avatares e íconos
  const NUMBER_RE =
    /(?:prompt\s*#?\s*|#\s*|(?:^|\n)\s*)(\d{1,3})\s*(?=[.:)\-–—]|\s+[a-záéíóúñ¿"«>/])/gi;

  /** Recorre las respuestas de Gemini y asigna a cada imagen el último número visto antes. */
  function collect(root = document) {
    const responses = root.querySelectorAll("model-response");
    const scopes = responses.length ? [...responses] : [root.querySelector("main") ?? root.body];
    const items = [];
    for (const scope of scopes) {
      let current = null;
      const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (node.nodeType === Node.TEXT_NODE) {
          for (const m of node.textContent.matchAll(NUMBER_RE)) {
            const n = Number(m[1]);
            if (n >= 1 && n <= MAX_PROMPT) current = n;
          }
        } else if (node.tagName === "IMG") {
          const w = node.naturalWidth || node.width;
          const h = node.naturalHeight || node.height;
          if (w >= MIN_SIDE && h >= MIN_SIDE && node.currentSrc) {
            items.push({ n: current, src: node.currentSrc, img: node });
          }
        }
      }
    }
    // La misma imagen puede aparecer dos veces en el DOM (miniatura y vista grande)
    const seen = new Set();
    return items.filter((it) => !seen.has(it.src) && seen.add(it.src));
  }

  /** Pide la versión original en las URLs de Google y si falla usa la que ya se ve. */
  async function fetchImage(item) {
    const candidates = [];
    if (/googleusercontent\.com/.test(item.src)) {
      candidates.push(item.src.replace(/=[^/=]*$/, "") + "=s0");
    }
    candidates.push(item.src);
    for (const url of candidates) {
      for (const credentials of ["omit", "include"]) {
        try {
          const res = await fetch(url, { credentials });
          const blob = res.ok ? await res.blob() : null;
          if (blob && blob.type.startsWith("image/")) return blob;
        } catch {}
      }
    }
    // Último intento: copiar la imagen que ya está en pantalla
    try {
      const c = document.createElement("canvas");
      c.width = item.img.naturalWidth;
      c.height = item.img.naturalHeight;
      c.getContext("2d").drawImage(item.img, 0, 0);
      return await new Promise((r) => c.toBlob(r, "image/png"));
    } catch {
      return null;
    }
  }

  // 1-113 polos de Navidad, 162-177 empresas, 178 en adelante colecciones (import-colecciones.mjs)
  const prefixOf = (n) => (n >= 178 ? "cat" : n >= 162 ? "empresa" : "polo-negro");

  const EXT = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp" };

  async function run(dir) {
    const items = collect();
    const existing = new Set();
    for await (const name of dir.keys()) existing.add(name);
    const nextName = (base, ext) => {
      for (let v = 1; ; v++) {
        const name = `${base}-v${v}.${ext}`;
        const taken = [...existing].some((f) => f.startsWith(`${base}-v${v}.`));
        if (!taken) return name;
      }
    };

    const lines = [];
    let ok = 0;
    let noNumber = 0;
    for (const [i, item] of items.entries()) {
      setLabel(`Guardando ${i + 1} de ${items.length}...`);
      const blob = await fetchImage(item);
      if (!blob) {
        lines.push(`FALLÓ  #${item.n ?? "?"}  ${item.src.slice(0, 120)}`);
        continue;
      }
      const ext = EXT[blob.type] ?? "png";
      const base = item.n ? `${prefixOf(item.n)}-${String(item.n).padStart(item.n < 100 ? 2 : 3, "0")}` : "sin-numero";
      if (!item.n) noNumber++;
      const name = nextName(base, ext);
      const handle = await dir.getFileHandle(name, { create: true });
      const w = await handle.createWritable();
      await w.write(blob);
      await w.close();
      existing.add(name);
      ok++;
      lines.push(`ok     ${name}`);
    }

    const numbers = new Set(items.filter((it) => it.n).map((it) => it.n));
    const missing = [];
    const found = [...numbers];
    for (let n = Math.min(...found); n <= Math.max(...found); n++) if (!numbers.has(n)) missing.push(n);
    const report =
      `Chat: ${location.href}\nImágenes encontradas: ${items.length}\nGuardadas: ${ok}\n` +
      `Sin número: ${noNumber}\nNúmeros que no aparecen en este chat: ${missing.join(", ") || "ninguno"}\n\n` +
      lines.join("\n") + "\n";
    const rh = await dir.getFileHandle(`reporte-${new Date().toISOString().replace(/[:.]/g, "-")}.txt`, { create: true });
    const rw = await rh.createWritable();
    await rw.write(report);
    await rw.close();

    console.log(report);
    setLabel(`Listo: ${ok} guardadas (${noNumber} sin número). Ver reporte en la carpeta.`);
  }

  // Botón: el navegador solo deja elegir carpeta tras un clic
  document.getElementById("monkya-descarga")?.remove();
  const btn = document.createElement("button");
  btn.id = "monkya-descarga";
  Object.assign(btn.style, {
    position: "fixed", top: "12px", right: "12px", zIndex: 99999, padding: "10px 16px",
    background: "#f2cd4e", color: "#272512", border: "0", borderRadius: "8px",
    font: "600 14px system-ui", cursor: "pointer",
  });
  const setLabel = (t) => (btn.textContent = t);
  const found = collect();
  setLabel(`Guardar ${found.length} fotos en una carpeta`);
  btn.onclick = async () => {
    if (!window.showDirectoryPicker) {
      alert("Este navegador no permite elegir carpeta. Usa Chrome o Edge.");
      return;
    }
    let dir;
    try {
      dir = await window.showDirectoryPicker({ id: "monkya-gemini", mode: "readwrite" });
    } catch {
      return; // canceló
    }
    btn.disabled = true;
    try {
      await run(dir);
    } catch (e) {
      setLabel("Error: " + e.message);
      console.error(e);
    }
  };
  document.body.appendChild(btn);
  console.log(`Monkya: ${found.length} fotos encontradas en este chat.`, found.map((f) => f.n));
})();
