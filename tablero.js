"use strict";
const c = window.CAMPANA;
const cat = window.CATALOGO;
const id = VT.id;
const e = VT.esc;
const requested = new URLSearchParams(location.search).get("lang");
const lang = ["es", "zh", "en", "de"].includes(requested) ? requested : "es";
const locale = {es:"es-PE", zh:"zh-Hans", en:"en-GB", de:"de-DE"}[lang];
const words = window.IDIOMAS[lang];
function t(key, values = {}) {
  return words[key].replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
}
const number = (n, decimals = 0) => Number(n).toLocaleString(locale, {maximumFractionDigits:decimals});
const dateFormat = new Intl.DateTimeFormat(locale, {day:"numeric", month:"short", year:"numeric", timeZone:"UTC"});
const date = s => s ? dateFormat.format(new Date(s.slice(0, 10) + "T12:00:00Z")) : t("sinFecha");
document.documentElement.lang = locale;
document.title = t("titulo");
document.querySelectorAll("[data-t]").forEach(el => {el.textContent = t(el.dataset.t);});
document.querySelectorAll("[data-aria]").forEach(el => {el.setAttribute("aria-label", t(el.dataset.aria));});
document.querySelectorAll("[data-ph]").forEach(el => {el.placeholder = t(el.dataset.ph);});
document.querySelectorAll("img[data-alt]").forEach(img => { img.alt = t(img.dataset.alt); });
const activeLanguage = document.querySelector('.languages [hreflang="' + lang + '"]');
activeLanguage.setAttribute("aria-current", "page");
id("avisoChino").hidden = lang !== "zh";
if (lang === "zh") {
  const title = document.querySelector("h1");
  title.replaceChildren(title.querySelector("em"), document.createElement("br"), title.querySelector("span"));
}
if (lang !== "es") document.querySelector(".profile h3").textContent = {en:"Dr Jaqueline Garcia Yi", de:"Dr. Jaqueline Garcia Yi", zh:"Jaqueline Garcia Yi 博士"}[lang];
for (const el of document.querySelectorAll("[data-contact]")) {
  const link = VT.pagina(window.CONTACTO[el.dataset.contact]);
  if (link) el.href = link;
  else el.hidden = true;
  const profile = el.closest(".profile");
  if (profile) el.setAttribute("aria-label", t("perfil", {nombre:profile.querySelector("h3").textContent}));
}
const email = window.CONTACTO.correo.trim();
const mailto = "mailto:" + encodeURIComponent(email).replace("%40", "@");
id("correo").textContent = email;
id("correo").href = mailto;
id("enviarFoto").href = mailto + "?subject=" + encodeURIComponent(t("asuntoFoto")) +
  "&body=" + encodeURIComponent(t("cuerpoFoto", {salto:"\r\n"}));

function translated(s, field) {
  const original = cat[s]?.[field] || "";
  const item = window.AVES_IDIOMAS[s]?.[field];
  // A freshly edited Spanish field takes precedence until its translations are updated.
  return item && item.es === original ? (item[lang] || original) : original;
}
function narrative(s, field, emptyKey) {
  const value = translated(s, field);
  if (!value) return e(t(emptyKey));
  const local = window.AVES_IDIOMAS[s]?.[field];
  if (lang !== "es" && !(local?.[lang] && local.es === cat[s]?.[field])) {
    return '<span lang="es">' + e(value) + ' <small>(ES)</small></span>';
  }
  return e(value);
}
const nombre = s => translated(s, "comun") || s;
const aves = [...c.especiesPublicadas].sort((a, b) => nombre(a).localeCompare(nombre(b), locale));
const vulnerables = aves.filter(s => cat[s]?.uicn === "VU").length;
id("totalEspecies").textContent = number(aves.length);
id("totalEquipos").textContent = number(c.equiposInstalados);
id("totalHoras").textContent = number(c.esfuerzo.segundos / 3600, 2);
id("totalVu").textContent = number(vulnerables);
id("totalVu").nextElementSibling.textContent = t(vulnerables === 1 ? "metVu" : "metVuPlural");
const audios = Object.fromEntries(Object.entries(window.AUDIOS_PUBLICOS)
  .filter(([, registro]) => registro.calidad === 5));
const paises = new Intl.DisplayNames([locale], {type: "region"});
function photo(f, name, cls = "") {
  const path = VT.recurso(f.foto, "fotos") || VT.pagina(f.fotoExterna);
  return path ? '<img class="' + cls + '" loading="' + (cls === "cover-photo" ? "eager" : "lazy") + '" src="' + e(window.archivoIncluido?.(path) || path) + '" alt="' + e(name) + '">' :
    '<span class="placeholder">' + e(t("fotoPendiente")) + '</span>';
}
function credito(f) {
  return [VT.link(f.origen, f.autor || t("fuenteFoto")) || e(f.autor),
    VT.link(f.urlLicencia, f.licencia) || e(f.licencia)].filter(Boolean).join(" · ");
}
const portada = aves.find(s => s === "Burhinus superciliaris" && VT.recurso(cat[s]?.foto, "fotos")) ||
  aves.find(s => VT.recurso(cat[s]?.foto, "fotos"));
if (portada) {
  id("portada").innerHTML = photo(cat[portada], nombre(portada), "cover-photo") + '<figcaption>' +
    e(nombre(portada)) + ' · ' + credito(cat[portada]) + '</figcaption>';
}
id("periodo").textContent = c.fechas.length ? t("fechas") + " · " + date(c.fechas[0]) + " – " +
  date(c.fechas.at(-1)) : t("sinFechas");
const updated = lang === "es" && c.fecha
  ? dateFormat.formatToParts(new Date(c.fecha + "T12:00:00Z")).filter(part => part.type !== "literal")
      .map(part => part.type === "month" ? part.value.replace(/\.$/, "") + "." : part.value).join(" ")
  : date(c.fecha);
id("corte").textContent = t("actualizado") + " · " + updated;
let limite = 8;
function mostrar() {
  const q = VT.normal(id("buscar").value);
  const lista = aves.filter(s => VT.normal([s, nombre(s), cat[s]?.comun, cat[s]?.alias].join(" ")).includes(q) &&
    (!id("soloAudio").checked || audios[s]?.archivo));
  id("conteo").textContent = t("conteo", {n:lista.length, total:aves.length});
  id("tarjetas").innerHTML = lista.slice(0, limite).map(s => {
    const f = cat[s] || {};
    return '<article class="card"><button class="bird-button" type="button" data-sp="' + e(s) + '">' +
      photo(f,nombre(s)) + '</button><div class="bird-credit">' + credito(f) + '</div>' +
      '<button class="inside bird-button" type="button" data-sp="' + e(s) + '"><strong>' +
      e(nombre(s)) + '</strong><i>' + e(s) + '</i></button></article>';
  }).join("") || '<p class="empty">' + e(t("sinResultados")) + '</p>';
  id("mas").hidden = lista.length <= limite;
}
id("mas").onclick = () => {limite += 8; mostrar();};
for (const key of ["buscar", "soloAudio"]) id(key).addEventListener("input", () => {limite = 8; mostrar();});
id("tarjetas").onclick = ev => {
  const btn = ev.target.closest("[data-sp]");
  if (btn) ficha(btn.dataset.sp);
};
function conservation(f) {
  const code = f.uicn;
  if (!Object.hasOwn(VT.estados, code)) return e(t("porVerificar"));
  const level = {LC:"nivelLC", NT:"nivelNT", VU:"amenazada", EN:"amenazada", CR:"amenazada"}[code];
  return e(code + " · " + t(code) + ". " + (level ? t(level) : ""));
}
function ficha(s) {
  const f = cat[s] || {};

  const field = (key, html) => '<div><dt>' + e(t(key)) + '</dt><dd>' + html + '</dd></div>';
  const category = key => key && words[key] ? '<strong class="field-category">' + e(t(key)) + '</strong>' : "";
  const ref = audios[s];
  const audioPath = VT.recurso(ref?.archivo, "audio");
  const recordings = audioPath ? '<p>' + e(t("origenAudio")) + ' · ' + e([paises.of(ref.pais), ref.lugar].filter(Boolean).join(" · ")) +
    '</p><audio controls preload="none" aria-label="' + e(nombre(s)) + '" src="' +
    e(window.archivoIncluido?.(audioPath) || audioPath) + '"></audio><p class="footnote">' +
    e(ref.autor) + ' · ' + VT.link(ref.fuente, ref.codigo + ' · xeno-canto') + ' · ' +
    VT.link(ref.urlLicencia,ref.licencia) + '</p>' : '<p>' + e(t("audioPendiente")) + '</p>';
  const localName = lang !== "es" && f.comun ? '<p class="footnote">' + e(t("nombrePE")) +
    ' · <span lang="es-PE">' + e(f.comun) + '</span></p>' : "";
  const tax = f.taxonomia ? '<p class="footnote">' + narrative(s, "taxonomia", "pendiente") + '</p>' : "";
  id("contenido").innerHTML =
    '<div class="dialogbar"><span>' + e(t("ficha")) + '</span><button type="button" id="cerrar" autofocus>' +
    e(t("cerrar")) + ' ×</button></div><div class="sheet"><h2 id="nombreFicha">' + e(nombre(s)) + '</h2><p class="latin">' + e(s) +
    (f.alias ? ' · <span lang="es">' + e(f.alias) + '</span>' : "") + '</p>' + localName +
    '<figure class="species-photo">' + photo(f,nombre(s)) + '<figcaption>' + credito(f) + '</figcaption></figure>' +
    '<p>' + narrative(s,"descripcion","preparacion") + '</p><dl class="speciesgrid">' +
    field("habitat",narrative(s,"ambiente","pendiente")) + field("dieta",category(f.grupoDieta) + narrative(s,"dieta","pendiente")) +
    field("donde",narrative(s,"buscar","pendiente")) + field("actividad",category(f.ritmo) + narrative(s,"actividad","pendiente")) +
    '</dl><div class="audiobox"><h3>' + e(t("escuchar")) + '</h3>' + recordings +
    (f.notaSonido ? '<p class="audio-note">' + narrative(s,"notaSonido","pendiente") + '</p>' : '') +
    '</div>' +
    '<h3 class="small">' + e(t("lista")) + '</h3><p>' + conservation(f) + ' ' +
    VT.link(f.uicnRef,t("evaluacion")) + (f.consulta ? ' <small>· ' + e(t("consulta") + " " + date(f.consulta)) + '</small>' : "") +
    '</p>' + tax + '<h3 class="small">' + e(t("tradicion")) + '</h3><p>' + narrative(s,"cultura","sinTradicion") +
    ' ' + VT.link(f.fuenteCultura,t("fuenteCultura")) + '</p></div>';
  const dialog = id("ficha");
  id("cerrar").onclick = () => dialog.close();
  for (const audio of dialog.querySelectorAll("audio")) audio.addEventListener("error", () => {
    audio.insertAdjacentText("afterend",t("errorAudio"));
  }, {once:true});
  dialog.showModal();
  dialog.scrollTop = 0;
}
id("ficha").addEventListener("close", () => {
  if (id("ficha").open) return;
  for (const a of id("ficha").querySelectorAll("audio")) a.pause();

});
id("ficha").addEventListener("click", ev => {if (ev.target === id("ficha")) id("ficha").close();});
mostrar();


if (c.mapa) {
  const {centro, radio} = c.mapa;
  const base = window.BASE_VILLA_TUSAN;
  const mapa = L.map("mapa", {preferCanvas: true, scrollWheelZoom: false, zoomControl:false, maxZoom: 18}).setView(centro, 15);
  L.control.zoom({zoomInTitle:t("acercar"), zoomOutTitle:t("alejar")}).addTo(mapa);
  mapa.attributionControl.setPrefix(false);
  mapa.attributionControl.addAttribution('© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL</a>');

  const rellenos = {urbano:"#e9e3d8", ladera:"#e4dac0", verde:"#ceddc0", club:"#b4cea8", agua:"#a9d0d4"};
  for (const [tipo, color] of Object.entries(rellenos)) {
    const poligonos = base.capas[tipo].map(anillo => [anillo]);
    L.polygon(poligonos, {interactive:false, fillColor:color, fillOpacity:1,
      stroke:tipo === "club", color:"#78916f", weight:1}).addTo(mapa);
  }
  const lineas = [
    ["senda", "#c4bca9", 0.8], ["calle", "#fffdf5", 1.4], ["avenida", "#cfb899", 2.2],
    ["carretera", "#c79869", 3.2], ["ferrea", "#9c9384", 1.1],
    ["canal", "#91bec4", 1], ["rio", "#7fb6c2", 4]
  ];
  for (const [tipo, color, weight] of lineas) {
    L.polyline(base.capas[tipo], {color, weight, opacity:0.95, interactive:false}).addTo(mapa);
  }
  for (const [nombre, punto] of base.lugares) {
    L.tooltip({permanent:true, direction:"center", className:"lugar-mapa", interactive:false})
      .setLatLng(punto).setContent(e(nombre)).addTo(mapa);
  }
  const zona = L.circle(centro, {radius:radio, color:"#934426", weight:3,
    fillColor:"#e28f54", fillOpacity:0.49}).addTo(mapa);
  zona.bindTooltip(t("zona"), {permanent:true, direction:"bottom", offset:[0,8], className:"nombre-zona"});
  mapa.fitBounds(zona.getBounds().pad(.65), {maxZoom:15});
  const entorno = L.latLngBounds(base.limites);
  const limites = L.latLngBounds(base.limites).extend(zona.getBounds());
  mapa.setMaxBounds(limites);
  mapa.setMinZoom(Math.min(14, mapa.getZoom()));
  L.control.scale({imperial:false, position:"bottomleft"}).addTo(mapa);
  const sinFondo = entorno.contains(zona.getBounds()) ? "" : " " + t("sinFondo");
  id("pieMapa").textContent = t("pieMapa", {n:number(radio)}) + sinFondo;
  const [lat, lon] = centro;
  id("enlaceMapa").innerHTML = VT.link("https://www.openstreetmap.org/#map=16/"+lat.toFixed(5)+"/"+lon.toFixed(5), t("abrirMapa")) + " · " + lat.toFixed(5) + ", " + lon.toFixed(5);
} else {
  id("mapa").textContent = t("sinMapa");
}
