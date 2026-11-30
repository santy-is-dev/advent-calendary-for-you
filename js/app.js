(() => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const pad = (n) => String(n).padStart(2, "0");
  const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  const params = new URLSearchParams(location.search);
  const LS_BASE = "adviento-" + CONFIG.anio;
  const LS_TESTER = "adviento-tester-clave";
  let LS_KEY = LS_BASE;
  let tester = false, testerClave = "", testerSeguro = false, claveMala = false;

  const abiertos = new Map(); // dia -> fecha de apertura
  let hoy = null;             // "YYYY-MM-DD"
  let modoPrueba = false;

  /* ---------- Servidor (Apps Script) ---------- */
  async function api(action, extra = {}) {
    if (!CONFIG.scriptUrl) return null;
    const u = new URL(CONFIG.scriptUrl);
    u.searchParams.set("action", action);
    Object.entries(extra).forEach(([k, v]) => u.searchParams.set(k, v));
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 5000);
    try {
      const r = await fetch(u, { cache: "no-store", signal: ctrl.signal });
      return await r.json();
    } catch (e) {
      return null;
    } finally {
      clearTimeout(t);
    }
  }

  function registrar(evento, dia = 0) {
    if (modoPrueba || claveMala || !CONFIG.scriptUrl) return;
    if (tester && !testerSeguro) return; // si el servidor es viejo, mejor no registrar nada
    const u = new URL(CONFIG.scriptUrl);
    if (tester) { u.searchParams.set("tester", "1"); u.searchParams.set("key", testerClave); }
    u.searchParams.set("action", "track");
    u.searchParams.set("evento", evento);
    u.searchParams.set("dia", dia);
    u.searchParams.set("ua", /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? "móvil" : "computadora");
    new Image().src = u.toString(); // baliza: no depende de CORS
  }

  /* ---------- Estado local ---------- */
  function cargarLocal() {
    try {
      const o = JSON.parse(localStorage.getItem(LS_KEY) || "{}");
      Object.entries(o).forEach(([d, t]) => abiertos.set(+d, t));
    } catch (e) {}
  }
  function guardarLocal() {
    if (modoPrueba) return;
    try { localStorage.setItem(LS_KEY, JSON.stringify(Object.fromEntries(abiertos))); } catch (e) {}
  }

  /* ---------- Fechas ---------- */
  const fechaDia = (d) => `${CONFIG.anio}-12-${pad(d)}`;
  const desbloqueado = (d) => hoy >= fechaDia(d);
  const utc = (s) => { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d); };
  const diasEntre = (a, b) => Math.round((utc(b) - utc(a)) / 86400000);

  function fechaLocal() {
    const d = new Date();
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  /* ---------- Orden de puertas ---------- */
  function ordenPuertas() {
    const orden = Array.from({ length: 25 }, (_, i) => i + 1);
    if (!CONFIG.mezclarPuertas) return orden;
    let s = CONFIG.anio; // mezcla determinista: siempre el mismo orden
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = orden.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [orden[i], orden[j]] = [orden[j], orden[i]];
    }
    return orden;
  }

  /* ---------- Render ---------- */
  function pintarTextos() {
    document.title = CONFIG.titulo;
    $("#titulo").textContent = CONFIG.titulo;
    $("#etiqueta").textContent = CONFIG.etiqueta || "";
    $("#lema").textContent = CONFIG.lema || "";
    $("#intro").textContent = CONFIG.intro || "";
    $("#cierre").textContent = CONFIG.cierre || "";
    const av = $("#avisoPrueba");
    av.hidden = !(modoPrueba || tester || claveMala);
    if (claveMala) av.textContent = "Clave de tester incorrecta: no se registra nada";
    if (tester) av.textContent = testerSeguro ? "Modo tester: tus aperturas se registran aparte" : "Modo tester SIN registro: actualizá el código de Apps Script";

    const cuenta = $("#cuenta");
    const falta = diasEntre(hoy, fechaDia(1));
    if (falta > 0) cuenta.textContent = falta === 1 ? "Mañana se abre la primera puerta" : `Faltan ${falta} días para abrir la primera puerta`;
    else if (hoy <= fechaDia(25)) cuenta.textContent = `Hoy toca el día ${+hoy.slice(8)}`;
    else cuenta.textContent = "";
  }

  function pintarGrilla() {
    const g = $("#grilla");
    g.innerHTML = "";
    ordenPuertas().forEach((d) => {
      const b = document.createElement("button");
      const cfg = DIAS[d] || {};
      const libre = desbloqueado(d);
      b.className = "puerta f" + (((d - 1) % 6) + 1) + (abiertos.has(d) ? " abierta" : "") + (!libre ? " bloqueada" : "") + (hoy === fechaDia(d) ? " hoy" : "");
      b.dataset.dia = d;
      b.setAttribute("aria-label", `Día ${d}` + (!libre ? " (todavía bloqueado)" : abiertos.has(d) ? " (abierto)" : ""));
      b.innerHTML = `<div class="fondo">${cfg.icono || "🎁"}</div><div class="fig"><span class="ico">${!libre ? "🔒" : "✦"}</span><span class="num">${String(d).padStart(2, "0")}</span><span class="mes">Diciembre</span></div>`;
      b.addEventListener("click", () => clickPuerta(d, b));
      g.appendChild(b);
    });
  }

  /* ---------- Interacción ---------- */
  function clickPuerta(d, el) {
    if (!desbloqueado(d)) {
      el.classList.remove("sacudir"); void el.offsetWidth; el.classList.add("sacudir");
      aviso(`Todavía no… este día se abre el ${d} de diciembre`);
      return;
    }
    const primera = !abiertos.has(d);
    if (primera) {
      abiertos.set(d, new Date().toISOString());
      guardarLocal();
      el.classList.add("abierta");
      el.setAttribute("aria-label", `Día ${d} (abierto)`);
    }
    registrar(primera ? "abrio" : "reabrio", d);
    setTimeout(() => abrirModal(d), primera ? 450 : 0);
  }

  let tToast;
  function aviso(txt) {
    const t = $("#toast");
    t.textContent = txt; t.classList.add("ver");
    clearTimeout(tToast); tToast = setTimeout(() => t.classList.remove("ver"), 2600);
  }

  /* ---------- Modal de contenido ---------- */
  function el(tag, cls, txt) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  function bloqueMensaje(texto, carta) {
    const w = el("div", "mensaje" + (carta ? " carta" : ""));
    String(texto).split(/\n{2,}/).forEach((par) => {
      const p = el("p");
      par.split("\n").forEach((l, i) => { if (i) p.appendChild(document.createElement("br")); p.appendChild(document.createTextNode(l)); });
      w.appendChild(p);
    });
    return w;
  }

  function bloqueFotos(fotos) {
    const g = el("div", "galeria" + (fotos.length === 1 ? " una" : ""));
    fotos.forEach((src) => {
      const im = document.createElement("img");
      im.src = src; im.loading = "lazy"; im.alt = "";
      im.addEventListener("click", () => { const v = $("#visor"); v.querySelector("img").src = src; v.hidden = false; });
      g.appendChild(im);
    });
    return g;
  }

  function iframe(src, extra = {}) {
    const f = document.createElement("iframe");
    f.src = src; f.loading = "lazy";
    f.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
    f.allowFullscreen = true;
    Object.assign(f, extra);
    return f;
  }

  function bloqueMusica(m) {
    const w = el("div");
    w.appendChild(el("div", "etiqueta", "Música del día"));
    const c = el("div", "musica");
    if (m.archivo) {
      if (m.titulo) c.appendChild(el("div", "tit", m.titulo));
      if (m.artista) c.appendChild(el("div", "art", m.artista));
      const a = document.createElement("audio");
      a.controls = true; a.preload = "none"; a.src = m.archivo;
      c.appendChild(a);
    } else if (m.spotify) {
      const f = iframe(`https://open.spotify.com/embed/${m.spotify}?theme=0`);
      f.style.height = "152px";
      c.appendChild(f);
    } else if (m.youtube) {
      const v = el("div", "video");
      v.appendChild(iframe(`https://www.youtube-nocookie.com/embed/${m.youtube}?rel=0`));
      c.appendChild(v);
    } else if (m.buscar) {
      if (m.titulo) c.appendChild(el("div", "tit", m.titulo));
      if (m.artista) c.appendChild(el("div", "art", m.artista));
      const a = el("a", "boton", "▶ Escuchar en YouTube");
      a.href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(m.buscar);
      a.target = "_blank"; a.rel = "noopener";
      c.appendChild(a);
    }
    w.appendChild(c);
    return w;
  }

  function bloqueVideo(v) {
    const w = el("div");
    w.appendChild(el("div", "etiqueta", "Video"));
    const c = el("div", "video");
    if (v.archivo) {
      const vid = document.createElement("video");
      vid.controls = true; vid.playsInline = true; vid.preload = "metadata"; vid.src = v.archivo;
      vid.addEventListener("loadedmetadata", () => { if (vid.videoHeight > vid.videoWidth) c.classList.add("vertical"); });
      c.appendChild(vid);
    } else if (v.youtube) {
      c.appendChild(iframe(`https://www.youtube-nocookie.com/embed/${v.youtube}?rel=0`));
    }
    w.appendChild(c);
    return w;
  }

  function abrirModal(d) {
    const cfg = DIAS[d] || {};
    $("#modalDia").textContent = `${d} de diciembre`;
    $("#modalTitulo").textContent = cfg.titulo || `Día ${d}`;
    const cuerpo = $("#modalCuerpo");
    cuerpo.innerHTML = "";
    if (cfg.mensaje) cuerpo.appendChild(bloqueMensaje(cfg.mensaje, cfg.carta));
    if (cfg.fotos && cfg.fotos.length) cuerpo.appendChild(bloqueFotos(cfg.fotos));
    if (cfg.musica) cuerpo.appendChild(bloqueMusica(cfg.musica));
    if (cfg.video) cuerpo.appendChild(bloqueVideo(cfg.video));
    if (!cuerpo.children.length) cuerpo.appendChild(bloqueMensaje("Una sorpresa está en camino…"));
    $("#modal").hidden = false;
    document.body.style.overflow = "hidden";
    $(".modal-caja").scrollTop = 0;
  }

  function cerrarModal() {
    $("#modal").hidden = true;
    $("#modalCuerpo").innerHTML = ""; // corta audio/video
    document.body.style.overflow = "";
  }

  document.addEventListener("click", (e) => { if (e.target.closest("[data-cerrar]")) cerrarModal(); });
  $("#visor").addEventListener("click", () => { $("#visor").hidden = true; });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!$("#visor").hidden) $("#visor").hidden = true; else if (!$("#modal").hidden) cerrarModal();
  });

  /* ---------- Nieve ---------- */
  function nieve() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = $("#nieve"), x = c.getContext("2d");
    let w, h, copos = [];
    const ajustar = () => { w = c.width = innerWidth; h = c.height = innerHeight; };
    ajustar(); addEventListener("resize", ajustar);
    const n = innerWidth < 640 ? 35 : 70;
    for (let i = 0; i < n; i++) copos.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2.2 + .6, v: Math.random() * .7 + .25, o: Math.random() * .5 + .25 });
    (function paso() {
      x.clearRect(0, 0, w, h);
      copos.forEach((f) => {
        f.y += f.v; f.x += Math.sin(f.y / 40) * .3;
        if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
        x.beginPath(); x.fillStyle = `rgba(255,255,255,${f.o})`; x.arc(f.x, f.y, f.r, 0, 7); x.fill();
      });
      requestAnimationFrame(paso);
    })();
  }

  /* ---------- Inicio ---------- */
  async function iniciar() {
    nieve();
    // Modo tester: index.html?tester=TU_CLAVE  (se recuerda en este dispositivo; ?tester=off lo desactiva)
    const tParam = params.get("tester");
    try {
      if (tParam === "off") localStorage.removeItem(LS_TESTER);
      else testerClave = tParam || localStorage.getItem(LS_TESTER) || "";
    } catch (e) { testerClave = tParam && tParam !== "off" ? tParam : ""; }
    if (testerClave) {
      const c = await api("check", { key: testerClave });
      if (c && c.ok) {
        tester = true; testerSeguro = (c.v || 0) >= 2; LS_KEY = LS_BASE + "-tester";
        try { localStorage.setItem(LS_TESTER, testerClave); } catch (e) {}
      } else {
        try { localStorage.removeItem(LS_TESTER); } catch (e) {}
        if (tParam) claveMala = true; // clave mal escrita: mejor no registrar nada que contar como ella
      }
    }
    cargarLocal();
    hoy = fechaLocal();

    const srv = await api("now");
    if (srv && srv.hoy) hoy = srv.hoy; // fecha del servidor: no se puede adelantar cambiando el reloj

    // Modo prueba (solo con tu clave): index.html?hoy=2026-12-10&k=TU_CLAVE
    const hoyPrueba = params.get("hoy"), clave = params.get("k");
    if (hoyPrueba && clave && /^\d{4}-\d{2}-\d{2}$/.test(hoyPrueba)) {
      const ok = await api("check", { key: clave });
      if (ok && ok.ok) { hoy = hoyPrueba; modoPrueba = true; }
    }

    // Tester + fecha simulada: ?tester=CLAVE&hoy=2026-12-05 (se registra como tester, sin tocar los datos de ella)
    if (tester && hoyPrueba && /^\d{4}-\d{2}-\d{2}$/.test(hoyPrueba)) hoy = hoyPrueba;

    const r = tester ? null : await api("opened"); // el tester no mezcla su estado con el de ella
    if (r && r.abiertos) {
      Object.entries(r.abiertos).forEach(([d, t]) => { if (!abiertos.has(+d)) abiertos.set(+d, t); });
      guardarLocal();
    }

    pintarTextos();
    pintarGrilla();
    registrar("visita", 0);
  }

  iniciar();
})();
