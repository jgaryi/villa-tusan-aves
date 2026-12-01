"use strict";
const VT = {
  id: (id) => document.getElementById(id),
  numero: (n, dec = 0) => Number(n).toLocaleString("es-PE", {maximumFractionDigits:dec}),
  fecha: (s) => s ? new Intl.DateTimeFormat("es-PE",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}).format(new Date(s.slice(0,10)+"T12:00:00Z")) : "Sin fecha",
  esc: (s) => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),
  pagina: (s) => /^https?:\/\//i.test(s || "") ? s : "",
  recurso: (s,carpeta) => (s || "").startsWith(carpeta+"/") && !/[\\?#]/.test(s) && s.split("/").length===2 && !s.split("/").includes("..") ? s : "",
  normal: (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),
  especies: (c) => [...new Set(c.clips.map(r=>r.s))],
  estados: {LC:"Preocupación menor",NT:"Casi amenazada",VU:"Vulnerable",EN:"En peligro",CR:"En peligro crítico",EW:"Extinta en estado silvestre",EX:"Extinta",DD:"Datos insuficientes",NE:"No evaluada"},
  link(url, label) {return this.pagina(url) ? '<a href="'+this.esc(url)+'" target="_blank" rel="noopener">'+this.esc(label)+'</a>' : "";},
  descargar(nombre, texto, tipo) {
    const u=URL.createObjectURL(new Blob([texto],{type:tipo})); const a=document.createElement("a");
    a.href=u; a.download=nombre; a.click(); setTimeout(()=>URL.revokeObjectURL(u),1500);
  }
};
