/* ===== base.js ===== */
/* SEG Fiscalización Pro — SEG Smart Engineering. Partes reutilizadas de SEG Fiscalización */
'use strict';
// =====================================================================  ÍCONOS
const IC = {
  cubo: '<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/>',
  capas: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  calendario: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  usuario: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  copiar: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 012-2h10"/>',
  inicio:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
  plano:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
  crono:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M7 13h2M11 13h2M15 13h2M7 17h2M11 17h2"/>',
  bloque:'<path d="M4 21V8l5-3v16M9 21V3l11 4v14M4 21h17"/><path d="M12 9h2M12 12h2M12 15h2M16 10h1M16 13h1M16 16h1"/>',
  casco:'<path d="M3 17h18M5 17v-3a7 7 0 0114 0v3"/><path d="M10 7V5h4v2"/><path d="M12 7v4"/>',
  engrane:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1A1.7 1.7 0 009 19.4a1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1A1.7 1.7 0 004.6 9a1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
  check:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 12l3 3 5-6"/>',
  pdf:'<path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6M9 9h1"/>',
  camara:'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
  grafico:'<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
  equipo:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.2c3 .2 5.5 2.6 5.5 5.8"/>',
  ajustes:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  sync:'<path d="M20 12a8 8 0 01-14.3 4.9M4 12A8 8 0 0118.3 7.1"/><path d="M18.5 3v4.3h-4.3M5.5 21v-4.3h4.3"/>',
  buscar:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  cerrar:'<path d="M6 6l12 12M18 6L6 18"/>',
  der:'<path d="M9 5l7 7-7 7"/>', izq:'<path d="M15 5l-7 7 7 7"/>',
  bajar:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  compartir:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>',
  abrir:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>',
  alerta:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h0"/>',
  lista:'<path d="M9 6h12M9 12h12M9 18h12M4 6h0M4 12h0M4 18h0"/>',
  partidas:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  dinero:'<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/><path d="M6 9.5v5M18 9.5v5"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>', mas:'<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
  salir:'<path d="M15 4h4a1 1 0 011 1v14a1 1 0 01-1 1h-4M10 16l-4-4 4-4M6 12h10"/>',
  filtro:'<path d="M3 5h18l-7 8v6l-4 2v-8z"/>', zoomMas:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M8 11h6M11 8v6"/>',
  carpeta:'<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',
  archivo:'<path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5"/>',
  subir:'<path d="M12 16V5M7 10l5-5 5 5M5 20h14"/>',
  reporte:'<path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5M9 17v-3M12 17v-6M15 17v-4"/>',
  imprimir:'<path d="M7 9V3h10v6M7 17H5a2 2 0 01-2-2v-4a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2h-2"/><rect x="7" y="14" width="10" height="7"/>',
  excel:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 8l8 8M16 8l-8 8"/>',
  zoomMenos:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M8 11h6"/>', imagen:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-5-5-9 8"/>'
};
const ic = (n, c) => `<svg class="ic ${c || ''}" viewBox="0 0 24 24">${IC[n] || ''}</svg>`;

// =====================================================================  BLOQUES DEL PLANO
// poly / pins en coordenadas del plano (618 × 500). excel = nombres de bloque en el Excel maestro.
const BLOQUES = [
  { id: 1, nombre: 'Bloque Acceso', excel: ['Bloque Portal de Ingreso'], re: 'ingreso|acceso|portal', poly: [[[345,400],[400,397],[402,424],[346,428]]], pins: [[375,411]] },
  { id: 2, nombre: 'Bloque Administración', excel: ['Bloque Administración'], re: 'administraci|\\badm\\b|\\badm\\.', poly: [[[364,328],[398,325],[403,395],[371,398]]], pins: [[383,353]] },
  { id: 3, nombre: 'Bloque Taller Automotriz', excel: ['Taller de Mecánica Automotriz'], re: 'taller', poly: [[[401,320],[512,305],[520,385],[410,394]]], pins: [[472,333]] },
  { id: 4, nombre: 'Bloque Sala de Profesores', excel: ['Bloque Sala de Profesores'], re: 'profesores', poly: [[[356,260],[443,252],[448,298],[361,304]]], pins: [[407,276]] },
  { id: 5, nombre: 'Bloque Sala de Uso Múltiple', excel: ['Bloque Sala de Uso Múltiple - Comedor'], re: 'uso multiple - comedor|sala de uso multiple|comedor', poly: [[[362,135],[438,128],[443,250],[375,255]]], pins: [[404,186]] },
  { id: 6, nombre: 'Bloque Vestidores', excel: ['Bloque Vestidor - Bodega'], re: 'vestidor', poly: [[[440,72],[480,69],[483,103],[444,106]]], pins: [[461,89]] },
  { id: 7, nombre: 'Bloque Bar', excel: ['Bloque de Bar'], re: '\\bbar\\b', poly: [[[352,95],[392,90],[395,116],[356,119]]], pins: [[370,103]] },
  { id: 8, nombre: 'Bloque Inicial', excel: ['Bloque Educación Inicial 1', 'Bloque Educación Inicial 2', 'Bloque Educación Inicial 3'], re: 'inicial', poly: [[[167,150],[205,147],[210,222],[173,225]], [[200,124],[274,118],[277,160],[204,165]], [[276,128],[316,124],[320,197],[282,201]]], pins: [[188,187],[240,143],[297,166]] },
  { id: 9, nombre: 'Bloque Aulas Existentes', excel: ['Bloque de Aulas - Repotenciación'], re: 'existentes|repotenciaci', poly: [[[160,100],[250,93],[252,121],[164,127]]], pins: [[203,107]] },
  { id: 10, nombre: 'Bloque Laboratorio de Química - Física', excel: ['Bloque Laboratorios de Química y Física'], re: 'quimica|fisica', poly: [[[22,30],[60,28],[68,100],[34,104]]], pins: [[38,47]] },
  { id: 11, nombre: 'Bloque Laboratorios de Tecnología e Idiomas', excel: ['Bloque Laboratorios de Tecnología e Idiomas'], re: 'tecnologia|idiomas', poly: [[[73,72],[148,59],[151,91],[78,99]]], pins: [[130,77]] },
  { id: 12, nombre: 'Bloque 12 Aulas', excel: ['Bloque 12 Aulas A', 'Bloque 12 Aulas B'], re: '12 aulas', poly: [[[60,143],[150,133],[178,345],[104,350]]], pins: [[125,152]] },
  { id: 13, nombre: 'Bloque Gradas 12 Aulas', excel: ['Bloque de Gradas (2U)'], re: 'gradas', poly: [[[78,113],[112,110],[113,128],[80,132]]], pins: [[95,122]] },
  { id: 14, nombre: 'Bloque Cuarto de Bombas', excel: ['Bloque Cuarto de Bombas y Cisterna', 'Bloque Cuarto de Máquinas'], re: 'bombas|cisterna|maquinas', poly: [[[72,372],[100,370],[101,397],[74,399]]], pins: [[84,389]] },
  { id: 15, nombre: 'Bloque Transformador', excel: ['Bloque Generador y Transformador'], re: 'transformador|generador', poly: [[[78,400],[118,398],[120,425],[80,428]]], pins: [[99,411]] },
  { id: 16, nombre: 'Bloque Biblioteca', excel: ['Bloque Biblioteca'], re: 'biblioteca', poly: [[[156,382],[274,371],[278,450],[166,456]]], pins: [[211,411]] },
  { id: 17, nombre: 'Áreas Exteriores y Obras Generales', excel: ['Canchas (Uso Múltiple y Fulbito)', 'Áreas Exteriores y Obras Complementarias', 'Obras generales del proyecto'],
    re: 'exterior|cancha|cerramiento|parqueadero|plaza|altar|patio|implantaci|topograf|cuadro de areas|obras generales', poly: [], pins: [], fuera: true }
];
const BLOQUE = {}; BLOQUES.forEach(b => { BLOQUE[b.id] = b; b.rx = new RegExp(b.re, 'i'); });

const ESTADOS = {
  fin: { t: 'Terminado', c: '#0E7C3A' }, ok: { t: 'Conforme', c: '#1E9E4A' }, aten: { t: 'Atención', c: '#F2C31B' },
  mod: { t: 'Retraso moderado', c: '#F28C28' }, crit: { t: 'Retraso crítico', c: '#E30613' }, sin: { t: 'Sin iniciar', c: '#BDBDBD' }
};

// =====================================================================  UTILIDADES
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = (s) => String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const fmtN = (v, d = 2) => (isFinite(v) ? v : 0).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const fmt$ = (v, d = 0) => '$ ' + fmtN(v, d);
const fmtP = (v, d = 1) => (isFinite(v) ? (v * 100) : 0).toFixed(d).replace(/\.0+$/, '') + '%';
const A = [];   // acciones para onclick sin texto libre dentro del atributo
const act = (fn) => { A.push(fn); return 'A[' + (A.length - 1) + ']()'; };
const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
const MESES_ES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const MESES_C = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
// Nota: Google Apps Script borra lo que sigue a dos barras dentro de plantillas de texto,
// por eso las direcciones se arman por partes.
const DOBLE_BARRA = String.fromCharCode(47, 47);
const DRIVE = 'https:' + DOBLE_BARRA + 'drive.google.com';
const urlMini = (id, w) => DRIVE + '/thumbnail?id=' + id + '&sz=w' + (w || 600);
const urlVer = (id) => DRIVE + '/file/d/' + id + '/view';
const urlBajar = (id) => DRIVE + '/uc?export=download&id=' + id;
const urlPdf = (id) => DRIVE + '/file/d/' + id + '/preview';
function espKey(s) {
  const k = norm(s).replace(/^\d+[.\-)]\s*/, '');
  if (k.startsWith('arquitect')) return 'arquitectonico';
  if (k.startsWith('estruct')) return 'estructural';
  if (k.startsWith('electron')) return 'electronico';
  if (k.startsWith('electri')) return 'electrico';
  if (k.startsWith('hidro') || k.startsWith('sanit')) return 'hidrosanitario';
  if (k.startsWith('mecan')) return 'mecanico';
  if (k.startsWith('ambient')) return 'ambiental';
  return k;
}
function aviso(t, ms) {
  const a = $('#aviso'); a.textContent = t; a.classList.add('ver');
  clearTimeout(aviso._t); aviso._t = setTimeout(() => a.classList.remove('ver'), ms || 2600);
}
function abrirUrl(u) { window.open(u, '_blank', 'noopener'); }
// ---------------------------------------------------------------- Tipo oración para descripciones de rubros
const SIGLAS = new Set('PVC HG HD PEAD PE INEN EMT THHN THW TTU AWG NEC MDF UPS LED TV CCTV UTP STP GLP AC DC ASTM ACI AISC AWS CNEL EEQ MT BT ATS IP UV SFP POE POE+ RJ45 RJ11 FO ODF PDU NVR DVR HDMI USB VGA WIFI LAN WAN SAT FAT HVAC VRF EPP SSHH SS.HH GPS PB PA NPT ANSI ISO NFPA API IPC CAT6 CAT6A SO-SO E/C TDP TPD UF CFM HP KVA KW BTU PSI RPM II III IV VI VII VIII IX XI XII'.split(' '));
function tipoOracion(t) {
  if (typeof t !== 'string' || !t.trim()) return t;
  const lim = t.replace(/\s+/g, ' ').trim();
  const letras = lim.replace(/[^A-Za-zÁÉÍÓÚÑÜáéíóúñü]/g, '');
  const mayus = letras.replace(/[^A-ZÁÉÍÓÚÑÜ]/g, '').length;
  const todoMayus = letras.length > 3 && mayus / letras.length > 0.75;
  let r = lim.split(' ').map(w => {
    const l = w.replace(/[^A-Za-zÁÉÍÓÚÑÜáéíóúñü]/g, '');
    const limpio = w.replace(/^[("'“¿¡]+|[)"'”.,;:!?\-]+$/g, '').toUpperCase();
    if (SIGLAS.has(limpio)) return w.toUpperCase();
    if (todoMayus && /^[YAOEU]$/.test(w)) return w.toLowerCase();  // conjunciones y preposiciones sueltas
    if (l.length <= 1) return w;                                   // Ø12, A36, 3/4", x
    if (!todoMayus && /[A-ZÁÉÍÓÚÑÜ]/.test(l.slice(1))) return w;  // siglas o unidades escritas a propósito: MPa, FAT/SAT
    return w.toLowerCase();
  }).join(' ');
  r = r.replace(/^([^A-Za-zÁÉÍÓÚÑÜáéíóúñü]*)([a-záéíóúñü])/, (m, a, b) => a + b.toUpperCase());
  r = r.replace(/([.!?]\s+)([a-záéíóúñü])/g, (m, a, b) => a + b.toUpperCase());
  return r;
}

/* ===== nucleo.js ===== */
// =====================================================================  ÍCONOS ADICIONALES
Object.assign(IC, {
  campana: '<path d="M6 16V11a6 6 0 0112 0v5l2 2H4z"/><path d="M10 20a2 2 0 004 0"/>',
  libro: '<path d="M4 4h11a3 3 0 013 3v13H7a3 3 0 01-3-3z"/><path d="M4 17a3 3 0 013-3h11M8 8h6"/>',
  apu: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 9v12M13 13h4M13 17h4"/>',
  notas: '<path d="M4 4h16v12H9l-5 4z"/><path d="M8 8h8M8 12h5"/>',
  usuario: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>',
  nube: '<path d="M7 18h10a4 4 0 00.5-8 6 6 0 00-11.5 1.5A3.3 3.3 0 007 18z"/>',
  offline: '<path d="M7 18h10a4 4 0 001.6-.3M20.6 15A4 4 0 0017.5 10a6 6 0 00-8.8-4.4M5.3 8.3A6 6 0 006 11.5 3.3 3.3 0 007 18"/><path d="M3 3l18 18"/>',
  punto: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  flecha: '<path d="M5 19L19 5M10 5h9v9"/>', rect: '<rect x="4" y="6" width="16" height="12" rx="1"/>',
  nubeo: '<path d="M6 16a3 3 0 01-.5-6 4 4 0 017.5-2 3.5 3.5 0 015.5 3 3 3 0 01-.5 5z"/>',
  texto: '<path d="M5 6V4h14v2M12 4v16M9 20h6"/>', audio: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
  firma: '<path d="M3 17c3 0 4-7 6-7s1 6 3 6 2-3 3-3 1 2 3 2h3"/><path d="M3 21h18"/>',
  capas: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>', galeria: '<rect x="3" y="5" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 012 2v12"/><path d="M3 15l4-4 4 4 3-3 3 3"/>',
  ubicacion: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  whatsapp: '<path d="M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-4-1z"/><path d="M9 9c0 3 2 5 5 6l1.2-1.4-2-1-1 .8c-.8-.4-1.4-1-1.8-1.8l.8-1-1-2z"/>',
  word: '<path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5M8 12l1.5 5 2.5-5 2.5 5 1.5-5"/>',
  deshacer: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/>', lapiz: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
  circulo: '<circle cx="12" cy="12" r="8"/>', guardar: '<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v6h8V3M8 21v-7h8v7"/>',
  agregar: '<path d="M12 5v14M5 12h14"/>', ojo: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  borrar: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>', clima: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  candado: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>', ia: '<path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M19 15l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/>'
});

const IMG_LOGO = 'img/logo.png';
const IMG_PLANO = 'img/plano.jpg';
// Círculos numerados de la imagen del proyecto (coordenadas en píxeles de img/plano.jpg, 1751 × 898)
const PINES = { 1: [[1019, 702]], 2: [[1093, 601]], 3: [[1309, 569]], 4: [[1188, 424]], 5: [[1148, 259]], 6: [[1370, 132]], 7: [[1082, 141]], 8: [[695, 221], [862, 262], [547, 288]], 9: [[606, 166]], 10: [[162, 118]], 11: [[341, 127]], 12: [[380, 292], [224, 307], [423, 483], [262, 493]], 13: [[285, 217]], 14: [[176, 623]], 15: [[157, 684]], 16: [[571, 668]] };
/** Etiquetas del cuadro de áreas para cada círculo (mismo orden que PINES). [número del cuadro, nombre, nombre completo, posición] */
const ETIQUETAS = {
  1: [['20', 'Portal de ingreso', 'Bloque (20) Portal de ingreso', 'i']],
  2: [['20', 'Administración', 'Bloque (20) Administración', 'a']],
  3: [['19', 'Taller automotriz', 'Bloque (19) Taller de mecánica automotriz', 'b']],
  4: [['18', 'Sala de profesores', 'Bloque (18) Sala de profesores', 'd']],
  5: [['17', 'SUM - Comedor', 'Bloque (17) Sala de uso múltiple - Comedor', 'b']],
  6: [['16', 'Vestidor - Bodega', 'Bloque (16) Vestidor - Bodega', 'b']],
  7: [['15', 'Bar', 'Bloque (15) de Bar', 'b']],
  8: [['13', 'Ed. Inicial 2', 'Bloque (13) Educación inicial 2', 'b'], ['12', 'Ed. Inicial 3', 'Bloque (12) Educación inicial 3', 'b'], ['14', 'Ed. Inicial 1', 'Bloque (14) Educación inicial 1', 'b']],
  9: [['10 y 11', 'Aulas repotenciación', 'Bloque (10 y 11) de aulas - Repotenciación', 'a']],
  10: [['9', 'Lab. Química y Física', 'Bloque (9) Laboratorios de química y física', 'l', [120, 118]]],
  11: [['8', 'Lab. Tecnología e Idiomas', 'Bloque (8) Laboratorios de tecnología e idiomas', 'a']],
  12: [['5', '12 Aulas A', 'Bloque (5) 12 aulas A', 'b', [302, 300]], ['5', '', 'Bloque (5) 12 aulas A'], ['6', '12 Aulas B', 'Bloque (6) 12 aulas B', 'b', [342, 488]], ['6', '', 'Bloque (6) 12 aulas B']],
  13: [['4 y 7', 'Gradas (2U)', 'Bloque (4 y 7) de gradas (2U)', 'd']],
  14: [['3', 'Bombas y cisterna', 'Bloque (3) Cuarto de bombas y cisterna · Cuarto de máquinas', 'd']],
  15: [['2', 'Generador y transf.', 'Bloque (2) Generador y transformador', 'd']],
  16: [['1', 'Biblioteca', 'Bloque (1) Biblioteca', 'b']]
};
const VERSION_APP = '1.0.0';

// =====================================================================  ESTADO
const S = {
  api: '', token: '', yo: null, permisos: [], roles: [], cfg: {}, datos: null, archivos: null, planos: [], fotos: [], docs: [],
  exp: new Set(), rep: null, R: [], porN: {}, porOf: {}, bloqueDeExcel: {}, agB: {}, agE: {}, agT: null, meses: [], corte: 1,
  filtros: {}, pag: 1, tablas: {}, apu: null, sincronizando: false, pendientes: 0, version: '', apuVersion: '', categoriasDoc: []
};
const LS = {
  get(k) { try { return localStorage.getItem('segpro_' + k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem('segpro_' + k, v); } catch (e) { } },
  del(k) { try { localStorage.removeItem('segpro_' + k); } catch (e) { } }
};
const puede = (p) => S.permisos.indexOf(p) >= 0;
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'id-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
const hoyISO = (d) => { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const fechaLarga = (d) => new Date(d).toLocaleDateString('es-EC', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });
const fechaCorta = (d) => new Date(d).toLocaleDateString('es-EC', { day: '2-digit', month: 'short', year: 'numeric' });
const deISO = (s) => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, m - 1, d); };
function semanaDel(d) { const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const n = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - n); const a = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return Math.ceil(((t - a) / 86400000 + 1) / 7); }

// =====================================================================  ALMACENAMIENTO LOCAL (IndexedDB: funciona sin internet)
const BD = {
  db: null,
  abrir() {
    if (this.db) return Promise.resolve(this.db);
    return new Promise((ok, mal) => {
      const r = indexedDB.open('seg-fiscalizacion-pro', 2);
      r.onupgradeneeded = () => {
        const db = r.result;
        ['kv', 'reg', 'cola', 'archivos', 'fotos', 'adjuntos'].forEach(n => { if (!db.objectStoreNames.contains(n)) db.createObjectStore(n); });
      };
      r.onsuccess = () => { this.db = r.result; ok(this.db); };
      r.onerror = () => mal(r.error);
    });
  },
  async op(store, modo, fn) {
    const db = await this.abrir();
    return new Promise((ok, mal) => {
      const tx = db.transaction(store, modo), st = tx.objectStore(store);
      let res; const q = fn(st);
      if (q) q.onsuccess = () => { res = q.result; };
      tx.oncomplete = () => ok(res); tx.onerror = () => mal(tx.error); tx.onabort = () => mal(tx.error);
    });
  },
  get(s, k) { return this.op(s, 'readonly', st => st.get(k)); },
  put(s, v, k) { return this.op(s, 'readwrite', st => st.put(v, k)); },
  del(s, k) { return this.op(s, 'readwrite', st => st.delete(k)); },
  claves(s) { return this.op(s, 'readonly', st => st.getAllKeys()); },
  todos(s) { return this.op(s, 'readonly', st => st.getAll()); },
  limpiar(s) { return this.op(s, 'readwrite', st => st.clear()); }
};

// =====================================================================  SERVIDOR
const DISPOSITIVO = (/iPhone|iPad|Android/.exec(navigator.userAgent) || ['Computadora'])[0] + (matchMedia('(display-mode: standalone)').matches ? ' · app' : ' · navegador');
async function api(accion, datos) {
  if (!S.api) throw new Error('Falta la dirección del servidor (Configuración).');
  if (!navigator.onLine) throw new Error('Sin internet');
  let r;
  try {
    r = await fetch(S.api, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(Object.assign({ accion: accion, token: S.token, disp: DISPOSITIVO, pend: S.fotosPend || 0, perr: (S.errFotos || '').slice(0, 150) }, datos || {})) });
  } catch (e) { throw new Error('No hay conexión con el servidor'); }
  let j;
  try { j = await r.json(); } catch (e) { throw new Error('Respuesta inesperada del servidor (' + r.status + ')'); }
  if (j.sesion === false) { aviso('Su sesión venció. Ingrese de nuevo.', 5000); salir(true); throw new Error(j.error); }
  if (!j.ok && !j.sinIA && !j.sinCambios) throw new Error(j.error || 'Error del servidor');
  return j;
}
// Compatibilidad con módulos heredados
function llamar(fn) { return Promise.reject(new Error('No disponible: ' + fn)); }
const aBase64 = (blob) => new Promise((ok, mal) => { const fr = new FileReader(); fr.onload = () => ok(String(fr.result).split(',')[1]); fr.onerror = mal; fr.readAsDataURL(blob); });
const deBase64 = (b64, tipo) => { const bin = atob(b64); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new Blob([u], { type: tipo || 'application/octet-stream' }); };

// =====================================================================  REGISTROS (base de datos local + cola de envío)
/** Corrige registros antiguos: fechas que la hoja de cálculo convirtió en número o fecha. */
function normReg(t, r) {
  if (!r) return r;
  if (t === 'Libro_Obra') {
    const iso = (v) => { if (v === null || v === undefined || v === '') return ''; if (typeof v === 'number' || /^\d{10,}$/.test(String(v))) return hoyISO(new Date(Number(v))); return String(v).slice(0, 10); };
    const f = iso(r.fecha) || iso(r.id);
    if (f) { r.fecha = f; r.id = f; }
    ['personal', 'equipos', 'actividades'].forEach(k => { if (typeof r[k] === 'string') { try { r[k] = JSON.parse(r[k]); } catch (e) { r[k] = []; } } if (!Array.isArray(r[k])) r[k] = []; });
  }
  return r;
}
function tabla(t) { return S.tablas[t] || (S.tablas[t] = new Map()); }
function registros(t) { return [...tabla(t).values()].filter(r => !r.eliminado); }
async function guardarReg(t, r, sinCola) {
  r.actualizado = Date.now(); r.por = S.yo ? S.yo.email : '';
  tabla(t).set(r.id, r);
  await BD.put('reg', r, t + '|' + r.id);
  if (!sinCola) { await BD.put('cola', { t: t, id: r.id, a: r.actualizado }, t + '|' + r.id); contarPendientes(); programarSync(); }
  return r;
}
async function eliminarReg(t, id) { const r = tabla(t).get(id); if (!r) return; r.eliminado = true; await guardarReg(t, r); }
async function cargarRegistrosLocales() {
  const claves = await BD.claves('reg'), vals = await BD.todos('reg');
  S.tablas = {};
  claves.forEach((k, i) => { const t = String(k).split('|')[0]; delete vals[i]._local; normReg(t, vals[i]); tabla(t).set(vals[i].id, vals[i]); });
  await cargarFotosLocales(); await cargarCacheados();
}
async function contarPendientes() {
  S.fotosPend = (await BD.claves('fotos')).length;
  const n = (await BD.claves('cola')).length + S.fotosPend + (await BD.claves('adjuntos')).length;
  S.pendientes = n; pintarEstadoSync();
  return n;
}

let _tSync;
function programarSync(ms) { clearTimeout(_tSync); _tSync = setTimeout(() => sincronizar(true), ms || 2500); }

/** Envía lo pendiente (fotos, adjuntos, registros) y recibe lo nuevo. Si hay conflicto gana la versión más reciente. */
async function sincronizar(silencioso, forzarDatos) {
  if (S.sincronizando || !S.token) return;
  if (!navigator.onLine) { pintarEstadoSync(); if (!silencioso) aviso('Sin internet: los cambios quedan guardados en el equipo y se enviarán solos.', 4000); return; }
  S.sincronizando = true; pintarEstadoSync();
  let error = null;
  try {
    await subirFotosPendientes();
    await subirAdjuntosPendientes();
    const cola = await BD.todos('cola'), claves = await BD.claves('cola');
    const cambios = [];
    cola.forEach(c => { const r = tabla(c.t).get(c.id); if (r) cambios.push({ t: c.t, r: limpiarReg(r) }); });
    const desde = (await BD.get('kv', 'desde')) || 0;
    const res = await api('sync', { desde: desde, cambios: cambios });
    // Quitar de la cola lo enviado (si no se volvió a modificar mientras tanto)
    for (let i = 0; i < claves.length; i++) {
      const c = cola[i], r = tabla(c.t).get(c.id);
      if (!r || r.actualizado === c.a) await BD.del('cola', claves[i]);
    }
    const pend = new Set(await BD.claves('cola'));
    for (const t of Object.keys(res.registros || {})) {
      for (const reg of res.registros[t]) {
        normReg(t, reg);
        const local = tabla(t).get(reg.id);
        if (local && pend.has(t + '|' + reg.id) && Number(local.actualizado) > Number(reg.actualizado)) continue;
        if (local && local._local) reg._local = local._local;
        tabla(t).set(reg.id, reg);
        await BD.put('reg', reg, t + '|' + reg.id);
      }
    }
    if (res.permisos && res.permisos.join() !== S.permisos.join()) {   // el administrador cambió los permisos de su cargo
      S.permisos = res.permisos; const ses = await BD.get('kv', 'sesion'); if (ses) { ses.permisos = res.permisos; await BD.put('kv', ses, 'sesion'); }
      menuLateral();
    }
    if ((res.rechazados || []).length) aviso(res.rechazados.length + ' cambio(s) no se aplicaron por permisos de su rol.', 5000);
    await BD.put('kv', res.ahora, 'desde');
    aplicarProyecto();
    await actualizarDatosObra(forzarDatos);
    LS.set('ultimaSync', String(Date.now()));
  } catch (e) { error = e; }
  S.sincronizando = false;
  await contarPendientes();
  prepararFotos(); prepararNotas();
  if (puedeRedibujar()) mostrar(); else pintarCabecera();
  if (!error) descargaAutomatica();
  if (error && !silencioso) aviso('No se pudo sincronizar: ' + error.message, 5000);
  else if (!silencioso) aviso('Sincronizado', 1800);
}
/** La sincronización en segundo plano solo redibuja listas: nunca formularios, menús abiertos ni el visor. */
function puedeRedibujar() {
  if (document.querySelector('#modal, #editor, #captura, .visor-pdf, #panel.ver')) return false;
  const a = document.activeElement;
  if (a && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName)) return false;
  const r = rutaActual();
  return !/^(libro\/|fotos\/nueva|config|reportes\/)/.test(r);
}
function limpiarReg(r) { const o = {}; Object.keys(r).forEach(k => { if (k[0] !== '_') o[k] = r[k]; }); return o; }
window.addEventListener('online', () => { pintarEstadoSync(); programarSync(500); });
window.addEventListener('offline', pintarEstadoSync);
setInterval(() => { if (navigator.onLine && S.token && document.visibilityState === 'visible') sincronizar(true); }, 5 * 60000);

/** Descarga datos de obra (cronograma, cantidades, planos, documentos) y APU solo si cambiaron. */
async function actualizarDatosObra(forzar) {
  const r = await api('datos', { version: forzar ? '' : S.version, forzar: !!forzar });
  if (!r.sinCambios) {
    const obra = { version: r.version, datos: r.datos, archivos: r.archivos, apuVersion: r.apuVersion, categoriasDoc: r.documentosCategorias };
    await BD.put('kv', obra, 'obra');
    aplicarObra(obra);
  }
  if (S.apuVersion && (!S.apu || S.apu._v !== S.apuVersion)) {
    const a = await api('apu', { version: S.apu ? S.apu._v : '' });
    if (a.apu) { a.apu._v = a.version; S.apu = a.apu; await BD.put('kv', a.apu, 'apu'); }
  }
}
function aplicarObra(o) {
  S.version = o.version; S.datos = o.datos; S.archivos = o.archivos || { planos: [], documentos: [], plantillas: [] };
  S.apuVersion = o.apuVersion || ''; S.categoriasDoc = o.categoriasDoc || [];
  preparar();
}
function aplicarProyecto() {
  const c = {}; registros('Proyecto').forEach(r => { c[r.campo] = r.valor; });
  S.cfg = Object.assign({}, c, { obra: c.nombre || 'Unidad Educativa Aloag', obra_desc: c.obra || c.nombre || '', contratista: c.contratista || '', fiscalizacion: c.fiscalizacion || 'SEG Smart Engineering' });
}

// =====================================================================  CÁLCULOS ADICIONALES
function prepararUnificados() {
  S.U = []; S.uniDe = {};
  (S.datos.unificados || []).forEach(a => {
    const rub = (a[6] || []).map(n => S.porOf[String(n)]).filter(Boolean);
    const caps = {}; rub.forEach(r => { caps[r.c] = (caps[r.c] || 0) + r.monto + 1e-6; });
    const c = Object.keys(caps).sort((x, y) => caps[y] - caps[x])[0] || 'Sin capítulo';
    const u = { n: a[0], e: a[1], cod: a[2], d: a[3], u: a[4], pu: a[5], obs: a[7], c: c, rub: rub,
      q: rub.reduce((s, r) => s + r.q, 0), ea: rub.reduce((s, r) => s + r.ea, 0), monto: rub.reduce((s, r) => s + r.monto, 0) };
    u.k = norm(u.cod + ' ' + u.d + ' ' + u.c + ' ' + u.n);
    S.U.push(u); rub.forEach(r => { S.uniDe[r.n] = u; });
  });
}
function prepararPlanos() {
  const esps = ['Arquitectura', 'Estructura', 'Eléctrico', 'Electrónico', 'Hidrosanitario', 'Mecánico', 'Especial'];
  const espDePlano = (txt) => {
    const k = norm(txt);
    if (/arquitect|^arq\b/.test(k)) return 'Arquitectura';
    if (/estruct|^est\b/.test(k)) return 'Estructura';
    if (/electron|datos|voz|cctv|alarma/.test(k)) return 'Electrónico';
    if (/electri|^ie\b/.test(k)) return 'Eléctrico';
    if (/hidro|sanit|agua|^hs\b/.test(k)) return 'Hidrosanitario';
    if (/mecan|climat|ventil|^im\b/.test(k)) return 'Mecánico';
    return '';
  };
  S.planos = ((S.archivos && S.archivos.planos) || []).map(p => {
    const titulo = p.n.replace(/\.pdf$/i, '').replace(/(-signed)+/gi, '').replace(/\s{2,}/g, ' ').trim();
    const ruta = p.r || [];
    let bid = 0, esp = '';
    for (const parte of ruta) {
      const m = String(parte).match(/^(\d{1,2})\s/);
      if (m && +m[1] >= 1 && +m[1] <= 17) bid = +m[1];
      esp = esp || espDePlano(parte);
    }
    const n = norm(titulo);
    if (!bid) { for (const b of BLOQUES) { if (!b.fuera && b.rx.test(n)) { bid = b.id; break; } } }
    if (!bid && BLOQUE[17].rx.test(n)) bid = 17;
    esp = esp || espDePlano(titulo) || 'Especial';
    return { id: p.id, n: p.n, titulo: titulo, ruta: ruta, t: p.t, a: p.a, bid: bid, esp: esp, ek: espKey(esp) };
  }).sort((a, b) => a.titulo.localeCompare(b.titulo, 'es', { numeric: true }));
  S.espPlanos = esps;
  S.docs = (S.archivos && S.archivos.documentos) || [];
}
const FASES = ['Fase 1 · Análisis de diseños iniciales', 'Fase 2 · Construcción', 'Fase 3 · Recepción'];
function prepararFotos() {
  if (!S.datos) return;
  S.fotos = registros('Fotografias').map(f => {
    const r = f.fase == 2 ? S.porOf[String(f.rubro)] : null;
    return Object.assign(f, { fecha: new Date(Number(f.fecha) || f.actualizado), bid: Number(f.bloque_id) || 0, rub: r, esp: f.especialidad || '', desc: f.descripcion || (r ? r.d : f.capitulo || '') });
  }).sort((a, b) => b.fecha - a.fecha);
}
const ES_MEDIDA = (n) => ['cota', 'escala', 'enlace', 'trazo'].includes(n.herramienta);
function prepararNotas() {
  const todas = registros('Observaciones');
  S.notas = todas.filter(n => !ES_MEDIDA(n)).sort((a, b) => (b.actualizado || 0) - (a.actualizado || 0));
  S.cotas = todas.filter(ES_MEDIDA);
}
// Miniaturas de fotos de otros usuarios: las entrega el servidor (la cuenta del proyecto tiene acceso en Drive)
// y se guardan en el equipo, así se ven en cualquier celular y también sin internet.
const MINI = {}, MINI_COLA = new Set(), MINI_VACIA = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 3"><rect width="4" height="3" fill="#E9EDF1"/></svg>');
const tamMini = (w) => (w || 600) >= 900 ? 1600 : 360;
function urlFoto(f, w) {
  if (f._local) return f._local;
  if (!f.archivo_id) return '';
  const t = tamMini(w), k = f.archivo_id + ':' + t;
  if (MINI[k]) return MINI[k];
  if (t === 1600 && MINI[f.archivo_id + ':360']) { pedirMini(k); return MINI[f.archivo_id + ':360']; }   // mientras llega la grande
  pedirMini(k); return MINI_VACIA + '#m=' + k;
}
let miniTemp = null;
function pedirMini(k) { if (MINI[k] || MINI_COLA.has(k)) return; MINI_COLA.add(k); clearTimeout(miniTemp); miniTemp = setTimeout(procesarMinis, 30); }
function ponerMini(k, url) {
  MINI[k] = url; const id = k.split(':')[0];
  document.querySelectorAll('img').forEach(im => {
    const s = im.getAttribute('src') || '';
    if (s.endsWith('#m=' + k) || (k.endsWith(':1600') && s === MINI[id + ':360'] && im.closest('.visor-foto'))) im.src = url;
  });
  document.querySelectorAll('[style*="#m=' + k + '"]').forEach(el => { el.style.backgroundImage = `url('${url}')`; });
}
let miniTrabajando = false;
async function procesarMinis() {
  if (miniTrabajando) return; miniTrabajando = true;
  try {
    while (MINI_COLA.size) {
      const todos = [...MINI_COLA], faltan = [];
      for (const k of todos) {                         // 1) lo que ya está guardado en el equipo
        const [id, t] = k.split(':'); const c = await BD.get('archivos', 'mini:' + id + ':' + t);
        if (c && c.blob) { MINI_COLA.delete(k); ponerMini(k, URL.createObjectURL(c.blob)); } else faltan.push(k);
      }
      if (!faltan.length) break;
      if (!navigator.onLine || !S.token) { faltan.forEach(k => MINI_COLA.delete(k)); break; }
      for (const t of ['360', '1600']) {               // 2) el resto, en grupos, desde el servidor
        const grupo = faltan.filter(k => k.endsWith(':' + t)).slice(0, t === '360' ? 12 : 2);
        if (!grupo.length) continue;
        grupo.forEach(k => MINI_COLA.delete(k));
        try {
          const r = await api('miniaturas', { ids: grupo.map(k => k.split(':')[0]), ancho: +t });
          for (const k of grupo) {
            const b64 = r.imagenes && r.imagenes[k.split(':')[0]]; if (!b64) continue;
            const blob = deBase64(b64, 'image/jpeg');
            await BD.put('archivos', { blob, a: Date.now() }, 'mini:' + k.split(':')[0] + ':' + t);
            ponerMini(k, URL.createObjectURL(blob));
          }
        } catch (e) { break; }
      }
    }
  } finally { miniTrabajando = false; if (MINI_COLA.size && navigator.onLine) setTimeout(procesarMinis, 1500); }
}
/** Guarda en el equipo las miniaturas de todas las fotos (para verlas sin internet). */
async function guardarMinisTodas() {
  for (const f of S.fotos || []) if (f.archivo_id && !f._local) pedirMini(f.archivo_id + ':360');
  await procesarMinis();
}

// =====================================================================  SESIÓN
async function iniciar() {
  menuLateral();
  S.api = (typeof SERVIDOR !== 'undefined' && SERVIDOR) || LS.get('api') || '';
  try { await BD.abrir(); } catch (e) { pantallaError('Este navegador no permite guardar datos (modo privado). Ábralo en modo normal.'); return; }
  const ses = await BD.get('kv', 'sesion');
  if (ses && ses.token && ses.vence > Date.now()) {
    Object.assign(S, { token: ses.token, yo: ses.yo, permisos: ses.permisos, roles: ses.roles || [] });
    if (ses.api) S.api = ses.api;
    await cargarRegistrosLocales();
    aplicarProyecto();
    const obra = await BD.get('kv', 'obra');
    S.apu = (await BD.get('kv', 'apu')) || null;
    if (obra) {
      aplicarObra(obra); prepararNotas(); entrarApp();
      contarPendientes(); programarSync(800);
      return;
    }
    return primeraCarga();
  }
  pantallaIngreso();
}
function pantallaError(t) { $('#carga').innerHTML = `<img src="${IMG_LOGO}" class="logo-carga"><div class="nota" style="max-width:420px;text-align:center">${esc(t)}</div>`; $('#carga').classList.remove('oculto'); }

function pantallaIngreso(msg) {
  $('#carga').classList.add('oculto'); $('#app').classList.add('oculto');
  const p = $('#ingreso'); p.classList.remove('oculto');
  p.innerHTML = `<form class="caja-ingreso" id="f-ing" autocomplete="on">
    <img src="${IMG_LOGO}" alt="SEG">
    <h1>SEG Fiscalización Pro</h1><div class="sub">Unidad Educativa Aloag · Fiscalización de obra</div>
    <label>Usuario (correo)<input id="i-usu" type="email" required autocomplete="username" value="${esc(LS.get('usuario') || '')}"></label>
    <label>Clave<input id="i-cla" type="password" required autocomplete="current-password"></label>
    <details ${S.api ? '' : 'open'}><summary>Servidor</summary><label>Dirección del servidor (Apps Script)<input id="i-api" placeholder="https://script.google.com/macros/s/…/exec" value="${esc(S.api)}"></label></details>
    <div id="i-err" class="error">${esc(msg || '')}</div>
    <button class="btn grande" type="submit">${ic('candado')} Ingresar</button>
    <div class="nota">Comprometidos con un mejor futuro · v${VERSION_APP}</div></form>`;
  $('#f-ing').addEventListener('submit', async (e) => {
    e.preventDefault();
    const b = $('#f-ing button'); b.disabled = true; $('#i-err').textContent = '';
    S.api = $('#i-api').value.trim() || S.api;
    try {
      const usuario = $('#i-usu').value.trim(), clave = $('#i-cla').value;
      const r = await api('entrar', { usuario: usuario, clave: clave });
      LS.set('usuario', usuario); LS.set('api', S.api);
      Object.assign(S, { token: r.token, yo: r.usuario, permisos: r.permisos, roles: r.roles });
      await BD.put('kv', { token: r.token, yo: r.usuario, permisos: r.permisos, roles: r.roles, vence: r.vence, api: S.api }, 'sesion');
      p.classList.add('oculto');
      await primeraCarga();
    } catch (err) { $('#i-err').textContent = err.message; b.disabled = false; }
  });
}

async function primeraCarga() {
  const c = $('#carga'); c.classList.remove('oculto');
  const paso = (t) => { c.innerHTML = `<img src="${IMG_LOGO}" class="logo-carga"><div class="girando"></div><div class="nota">${esc(t)}</div>`; };
  try {
    paso('Descargando datos de la obra (cronograma, cantidades, planos y documentos)…');
    await cargarRegistrosLocales();
    const r = await api('sync', { desde: 0, cambios: [] });
    for (const t of Object.keys(r.registros || {})) for (const reg of r.registros[t]) { normReg(t, reg); tabla(t).set(reg.id, reg); await BD.put('reg', reg, t + '|' + reg.id); }
    await BD.put('kv', r.ahora, 'desde');
    aplicarProyecto();
    S.version = '';
    paso('Descargando la obra… la primera vez puede tardar hasta un minuto.');
    await actualizarDatosObra(false);
    prepararNotas();
    entrarApp();
  } catch (e) {
    paso('');
    c.innerHTML = `<img src="${IMG_LOGO}" class="logo-carga"><div class="error" style="max-width:440px;text-align:center">${esc(e.message)}</div>
      <button class="btn" onclick="primeraCarga()">Reintentar</button><button class="btn claro" onclick="salir()">Cambiar de usuario</button>`;
  }
}

function entrarApp() {
  $('#carga').classList.add('oculto'); $('#ingreso').classList.add('oculto'); $('#app').classList.remove('oculto');
  menuLateral(); pintarCabecera(); prepararFotos(); prepararNotas();
  if (!location.hash || location.hash === '#/') location.hash = '#/inicio'; else mostrar();
}

async function salir(vencida) {
  if (!vencida) {
    const n = await contarPendientes();
    if (n && !confirm('Hay ' + n + ' cambio(s) sin enviar. Si sale ahora se perderán. ¿Salir de todas formas?')) return;
  }
  await BD.del('kv', 'sesion');
  if (!vencida) { await BD.limpiar('cola'); await BD.limpiar('fotos'); await BD.limpiar('adjuntos'); await BD.limpiar('reg'); await BD.del('kv', 'desde'); }
  S.token = ''; location.hash = ''; location.reload();
}

// =====================================================================  CABECERA Y NAVEGACIÓN
const MENU = [
  ['inicio', 'Inicio', 'inicio'], ['cronograma', 'Cronogramas', 'crono'], ['planos', 'Planos', 'pdf'], ['modelo', 'Modelo 3D', 'cubo'], ['documentos', 'Documentos', 'carpeta'],
  ['apus', 'APUs', 'apu'], ['libro', 'Libro de Obra', 'libro'], ['reportes', 'Reportes', 'reporte'],
  ['fotos', 'Fotografías', 'camara'], ['bloques', 'Bloques', 'bloque'], ['presupuesto', 'Presupuesto', 'dinero'], ['cantidades', 'Cantidades', 'check'],
  ['montos', 'Montos', 'dinero'], ['busqueda', 'Búsqueda de rubros', 'buscar'], ['unificacion', 'Unificación de rubros', 'lista'],
  ['config', 'Configuración', 'ajustes']
];
function ir(ruta) { cerrarPanel(); if (location.hash === '#/' + ruta) mostrar(); else location.hash = '#/' + ruta; }
function rutaActual() { return (location.hash || '#/inicio').replace(/^#\/?/, '') || 'inicio'; }
window.addEventListener('hashchange', () => { mostrar(); window.scrollTo(0, 0); });

function menuLateral() {
  const m = $('#menu'); if (!m) return;
  m.innerHTML = MENU.map(x => `<a data-r="${x[0]}" onclick="ir('${x[0]}');cerrarLateral()">${ic(x[2])}<span>${x[1]}</span></a>`).join('');
  $('#nav-inf').innerHTML = [['inicio', 'Inicio', 'inicio'], ['planos', 'Planos', 'pdf'], ['fotos/nueva', 'Foto', 'camara'], ['reportes', 'Reportes', 'reporte'], ['mas', 'Más', 'mas']]
    .map(x => `<a data-r="${x[0]}" class="${x[0] === 'fotos/nueva' ? 'central' : ''}" onclick="${x[0] === 'mas' ? 'abrirLateral()' : `ir('${x[0]}')`}">${ic(x[2])}<span>${x[1]}</span></a>`).join('');
}
function abrirLateral() { $('#lateral').classList.add('ver'); $('#velo').classList.add('ver'); }
function cerrarLateral() { $('#lateral').classList.remove('ver'); if (!$('#panel').classList.contains('ver')) $('#velo').classList.remove('ver'); }

function pintarCabecera() {
  const h = new Date();
  $('#cab-fecha').innerHTML = `${ic('crono')}<div><span>Fecha: ${h.toLocaleDateString('es-EC', { day: '2-digit', month: 'short', year: 'numeric' })}</span><b>Semana ${semanaDel(h)}</b></div>`;
  const y = S.yo || {};
  $('#cab-usuario').innerHTML = `<div class="avatar">${esc((y.nombre || y.email || '?').split(/\s+/).map(p => p[0]).slice(0, 2).join('').toUpperCase())}</div><div class="solo-escritorio"><b>${esc(y.nombre || y.email || '')}</b><span>${esc(y.rol || '')}</span></div>`;
  pintarEstadoSync(); pintarCampana();
}
function pintarEstadoSync() {
  const b = $('#cab-sync'); if (!b) return;
  const off = !navigator.onLine;
  b.className = 'cab-sync' + (off ? ' off' : '') + (S.sincronizando ? ' girando-ic' : '') + (S.pendientes ? ' pend' : '');
  b.innerHTML = `${ic(off ? 'offline' : 'sync')}<span class="solo-escritorio">${off ? 'Sin internet' : S.sincronizando ? 'Sincronizando…' : S.pendientes ? S.pendientes + ' por enviar' : 'Sincronizado'}</span>${S.pendientes ? `<i class="burbuja">${S.pendientes}</i>` : ''}`;
  b.title = off ? 'Sin internet: todo se guarda en el equipo y se enviará al volver la conexión' : 'Sincronizar ahora';
}
function misPendientes() {
  if (!S.yo) return [];
  return (S.notas || []).filter(n => n.estado !== 'Cerrada' && (norm(n.asignado) === norm(S.yo.email) || norm(n.asignado) === norm(S.yo.nombre) || (S.yo.rol === 'Contratista' && n.estado === 'Abierta')));
}
function pintarCampana() {
  const n = misPendientes().length;
  $('#cab-campana').innerHTML = ic('campana') + (n ? `<i class="burbuja">${n}</i>` : '');
}

function mostrar() {
  if (!S.datos || !S.token) return;
  A.length = 0;
  const partes = rutaActual().split('?')[0].split('/');
  const raiz = partes[0];
  $$('#menu a, #nav-inf a').forEach(a => a.classList.toggle('activo', a.dataset.r === raiz || (raiz === 'bloque' && a.dataset.r === 'bloques') || (raiz === 'plano' && a.dataset.r === 'planos') || a.dataset.r === rutaActual()));
  const c = $('#contenido');
  const vistas = {
    inicio: vInicio, cronograma: vCronograma, bloques: vBloques, bloque: vBloque, especialidades: vEspecialidades, capitulos: vCapitulos,
    cantidades: vCantidades, presupuesto: vPresupuesto, montos: vMontos, busqueda: vBusqueda, unificacion: vUnificacion, planos: vPlanos, plano: vVisorPlano, modelo: vModelo,
    fotos: vFotos, notas: vNotas, documentos: vDocumentos, apus: vApus, libro: vLibro, reportes: vReportes, config: vConfig
  };
  document.body.classList.toggle('modo-reporte', raiz === 'reportes' && partes[1] === 'avance');
  document.body.dataset.vista = raiz;
  if (raiz !== 'modelo') document.body.classList.remove('con-visor3d');
  (vistas[raiz] || vInicio)(c, partes.slice(1));
  pintarCampana();
}
const migas = (items) => `<div class="migas">${items.map((it, i) => i < items.length - 1 ? `<a onclick="ir('${it[1]}')">${esc(it[0])}</a>${ic('der')}` : `<span>${esc(it[0])}</span>`).join('')}</div>`;
function cerrarModal() { const m = $('#modal'); if (m) m.remove(); }
function modal(titulo, sub, cuerpo, ancho) {
  cerrarModal();
  const m = document.createElement('div'); m.id = 'modal';
  m.innerHTML = `<div class="modal-caja" style="${ancho ? 'width:min(' + ancho + 'px,100%)' : ''}"><div class="panel-cab"><div class="franja"></div><div><h3 style="font-size:1.08rem">${titulo}</h3>${sub ? `<div class="sub" style="text-transform:none">${sub}</div>` : ''}</div><button class="cerrar" onclick="cerrarModal()">${ic('cerrar')}</button></div><div class="modal-cuerpo">${cuerpo}</div></div>`;
  m.addEventListener('click', e => { if (e.target === m) cerrarModal(); });
  document.body.appendChild(m);
  return m;
}

// =====================================================================  INICIO: PLANO INTERACTIVO DEL PROYECTO
function planoSVG(selId) {
  let mk = '', et = '';
  const verEt = LS.get('nombresPlano') === '1';
  const num = (e) => !e ? '' : e[0] ? 'B' + e[0].replace(/ y /, '-') : 'Taller';
  for (const b of BLOQUES) {
    if (b.fuera) continue;
    const col = ESTADOS[S.agB[b.id].estado].c;
    (PINES[b.id] || []).forEach((p, i) => {
      const e = (ETIQUETAS[b.id] || [])[i], q = e && e[4] || p;
      if (e && e[1]) et += `<span class="et-pin et-${e[3]}" data-b="${b.id}" style="left:${(q[0] / 17.51).toFixed(2)}%;top:${(q[1] / 8.98).toFixed(2)}%" title="${esc(e[2])}">${esc(e[1])}</span>`;
      mk += `<span class="pin-b mk ${selId === b.id ? 'sel' : ''}" data-b="${b.id}" style="left:${(p[0] / 17.51).toFixed(2)}%;top:${(p[1] / 8.98).toFixed(2)}%;--c:${col}" title="${esc(e ? e[2] : b.nombre)}">${esc(num(e) || 'B' + b.id)}</span>`;
    });
  }
  return `<div class="plano-caja ${verEt ? '' : 'sin-etiquetas'}"><img src="${IMG_PLANO}" alt="Plano general del proyecto">${mk}${et}</div>
    <div class="leyenda">${['ok', 'aten', 'mod', 'crit', 'sin'].map(k => `<span><i style="background:${ESTADOS[k].c}"></i>${ESTADOS[k].t}</span>`).join('')}
    <label class="check et-interruptor"><input type="checkbox" ${verEt ? 'checked' : ''} onchange="LS.set('nombresPlano', this.checked ? '1' : '0'); this.closest('.tarjeta').querySelector('.plano-caja').classList.toggle('sin-etiquetas', !this.checked)"> Mostrar nombres</label></div>`;
}
function activarPlano(cont) {
  $$('[data-b]', cont).forEach(el => el.addEventListener('click', (e) => { e.stopPropagation(); seleccionarBloque(+el.dataset.b); }));
}
function seleccionarBloque(id) {
  S.bloqueSel = id;
  const lado = $('#ini-bloque');
  if (lado && window.innerWidth >= 1100) { lado.innerHTML = fichaBloque(id); $$('.plano-caja .pin-b').forEach(p => p.classList.toggle('sel', +p.dataset.b === id)); }
  else abrirPanel(id);
}
function fichaBloque(id) {
  const b = BLOQUE[id], ag = S.agB[id];
  const fotos = S.fotos.filter(f => f.bid === id);
  const R = S.R.filter(r => r.b === id);
  const esps = S.datos.especialidades.filter(e => R.some(r => r.e === e));
  const notasAb = (S.notas || []).filter(n => +n.bloque_id === id && n.estado !== 'Cerrada').length;
  const acc = [['cronograma', 'Ver Cronograma', 'grafico', true], ['planos', 'Ver Planos', 'pdf'], ['fotos', 'Ver Fotografías', 'camara'], ['cantidades', 'Ver Cantidades', 'lista'], ['notas', 'Notas' + (notasAb ? ' (' + notasAb + ' abiertas)' : ''), 'notas'], ['reportes', 'Reportes del Bloque', 'reporte']];
  return `<div class="ficha-bloque"><div class="fb-cab"><div class="franja"></div><div><h3>${b.fuera ? 'Exteriores' : 'Bloque ' + id}</h3><div class="sub">${esc(b.nombre.replace(/^Bloque /, ''))}</div>${[...new Set((ETIQUETAS[id] || []).map(e => e[2]))].map(t => `<div class="fb-cuadro">${esc(t)}</div>`).join('')}</div></div>
    <div class="fb-foto" ${fotos[0] ? `style="background-image:url('${urlFoto(fotos[0], 700)}')"` : ''}>${fotos[0] ? '' : ic('imagen') + '&nbsp;Sin fotografías aún'}</div>
    <div class="datos-bloque">
      <div>Avance físico</div><div class="rojo">${fmtP(ag.realF)}</div>
      <div>Avance económico</div><div class="rojo">${fmtP(ag.realV)}</div>
      <div>Programado al corte</div><div>${fmtP(ag.progF)}</div>
      <div>Monto ejecutado</div><div>${fmt$(ag.rV)}</div>
      <div>Monto del bloque</div><div>${fmt$(ag.monto)}</div>
      <div>Partidas ejecutadas</div><div>${ag.ejecutadas}</div>
      <div>Total de rubros</div><div>${ag.n}</div>
      <div>Fotografías</div><div>${fotos.length}</div>
    </div>
    ${esps.length ? `<div class="fb-esps">${esps.map(e => { const a = agregar(R.filter(r => r.e === e)); return `<div><span>${esc(e)}</span><b>${fmtP(a.realF, 0)}</b></div>`; }).join('')}</div>` : ''}
    <div class="fb-acc">${acc.map(a => `<button class="btn ${a[3] ? '' : 'gris'}" onclick="ir('bloque/${id}/${a[0]}')">${ic(a[2])} ${a[1]}</button>`).join('')}</div></div>`;
}
function abrirPanel(id) {
  $('#panel').innerHTML = `<button class="cerrar flotante" onclick="cerrarPanel()">${ic('cerrar')}</button>` + fichaBloque(id);
  $('#panel').classList.add('ver'); $('#velo').classList.add('ver');
  $$('.plano-caja .pin-b').forEach(p => p.classList.toggle('sel', +p.dataset.b === id));
}
function cerrarPanel() { const p = $('#panel'); if (!p) return; p.classList.remove('ver'); $('#velo').classList.remove('ver'); $('#lateral').classList.remove('ver'); $$('.plano-caja .pin-b.sel').forEach(p => p.classList.remove('sel')); }

function vInicio(c) {
  const T = S.agT;
  const bl = BLOQUES.filter(b => !b.fuera);
  const atras = BLOQUES.filter(b => ['mod', 'crit'].includes(S.agB[b.id].estado));
  const sel = S.bloqueSel || 3;
  const mods = [['cronograma', 'Cronogramas', 'grafico'], ['planos', 'Planos', 'pdf'], ['modelo', 'Modelo 3D', 'cubo'], ['documentos', 'Documentos', 'carpeta'], ['apus', 'APUs', 'apu'],
    ['libro', 'Libro de Obra', 'libro'], ['reportes', 'Reportes', 'reporte'], ['fotos', 'Fotografías', 'camara'], ['presupuesto', 'Presupuesto', 'dinero'], ['cantidades', 'Cantidades', 'check']];
  c.innerHTML = `
    <div class="solo-movil ini-movil">
      <div class="mosaico-mod">${mods.map((m, i) => `<a class="${i === 0 ? 'principal' : ''}" onclick="ir('${m[0]}')">${ic(m[2])}<span>${m[1]}</span></a>`).join('')}</div>
      <div class="tarjeta"><h2>Avance del Proyecto<span class="der" onclick="ir('cronograma')">${ic('der')}</span></h2>
        <div class="dos-donas"><div>${donut(T.realF, '#1E9E4A', 86)}<b>Físico</b></div><div>${donut(T.realV, '#2F6FDE', 86)}<b>Valorado</b></div></div></div>
    </div>
    <div class="rejilla g-kpi">
      <div class="tarjeta kpi">${donut(T.realF, '#1E9E4A')}<div><div class="lbl t">Avance Físico</div><div class="det">Programado: <b>${fmtP(T.progF)}</b><br>Ejecutado: <b>${fmtP(T.realF)}</b></div></div></div>
      <div class="tarjeta kpi">${donut(T.realV, '#2F6FDE')}<div><div class="lbl t">Avance Valorado</div><div class="det">Ejecutado:<br><b class="grande">${fmt$(T.rV)}</b><br>de ${fmt$(T.monto)}</div></div></div>
      <div class="tarjeta kpi clic" onclick="ir('bloques')"><div class="ico-k">${ic('bloque')}</div><div><div class="num">${bl.length}</div><div class="lbl">Bloques</div></div></div>
      <div class="tarjeta kpi clic" onclick="ir('cantidades')"><div class="ico-k">${ic('partidas')}</div><div><div class="num">${S.R.length.toLocaleString('en-US')}</div><div class="lbl">Partidas</div></div></div>
      <div class="tarjeta kpi alerta clic" onclick="ir('bloques')"><div class="ico-k">${ic('alerta')}</div><div><div class="num">${atras.length}</div><div class="lbl">Bloques en atraso</div></div></div>
    </div>
    <div class="ini-plano">
      <div class="tarjeta"><h2>Plano General del Proyecto<span class="der"><button class="btn mini" onclick="ir('bloques')">Ver bloques</button></span></h2><div id="plano-ini">${planoSVG(sel)}</div>
        <div class="nota" style="margin-top:6px">Toque un bloque para ver su avance y sus accesos rápidos.</div></div>
      <div class="tarjeta" id="ini-bloque">${fichaBloque(sel)}</div>
    </div>
    <div class="rejilla g-2" style="margin-top:16px">
      <div class="tarjeta"><h2>Curva S — avance físico<span class="der">${esc(S.meses[S.corte - 1].l)} (corte)</span></h2>${curvaS(T, 'F')}</div>
      <div class="tarjeta"><h2>Actividad reciente</h2>${actividadReciente()}</div>
    </div>`;
  activarPlano($('#plano-ini'));
}
function actividadReciente() {
  const ev = [];
  S.fotos.slice(0, 6).forEach(f => ev.push({ t: +f.fecha, h: `${ic('camara')}<div><b>Foto ${esc(f.nombre || '')}</b><span>${esc(f.bloque || '')} · ${esc(f.especialidad || '')}</span></div>` }));
  (S.notas || []).slice(0, 6).forEach(n => ev.push({ t: n.actualizado, h: `${ic('notas')}<div><b>${esc(n.titulo || 'Observación')}</b><span>${esc(n.estado)} · ${esc(n.origen_nombre || '')}</span></div>` }));
  registros('Libro_Obra').slice(-4).forEach(l => ev.push({ t: deISO(l.fecha).getTime() + 43200000, h: `${ic('libro')}<div><b>Libro de obra ${esc(fechaCorta(deISO(l.fecha)))}</b><span>${esc((l.descripcion || '').slice(0, 80))}</span></div>` }));
  ev.sort((a, b) => b.t - a.t);
  return ev.length ? `<div class="actividad">${ev.slice(0, 8).map(e => `<div>${e.h}<i>${new Date(e.t).toLocaleDateString('es-EC', { day: '2-digit', month: 'short' })}</i></div>`).join('')}</div>` : '<div class="vacio">Aún no hay fotos, notas ni registros del libro de obra.</div>';
}

// =====================================================================  ARRANQUE
document.addEventListener('DOMContentLoaded', () => {
  $('#cab-sync').addEventListener('click', () => sincronizar(false));
  $('#cab-campana').addEventListener('click', () => { S.filtros.notas = { mias: true }; ir('notas'); });
  $('#cab-usuario').addEventListener('click', () => ir('config/cuenta'));
  $('#velo').addEventListener('click', () => { cerrarPanel(); cerrarLateral(); });
  iniciar();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').then(reg => {
      reg.addEventListener('updatefound', () => {
        const n = reg.installing;
        n && n.addEventListener('statechange', () => { if (n.state === 'installed' && navigator.serviceWorker.controller) aviso('Hay una versión nueva de la app. Ciérrela y vuelva a abrirla para actualizar.', 8000); });
      });
    }).catch(() => { });
  }
});
let _instalar = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); _instalar = e; });
async function instalarApp() {
  if (_instalar) { _instalar.prompt(); _instalar = null; return; }
  modal('Instalar SEG en este equipo', '', `<div class="pasos-inst">
    <p><b>Android (Chrome):</b> menú ⋮ → <b>Instalar aplicación</b> o «Agregar a pantalla principal».</p>
    <p><b>iPhone / iPad (Safari):</b> botón Compartir <b>⬆</b> → <b>Agregar a pantalla de inicio</b>.</p>
    <p><b>Computadora (Chrome o Edge):</b> ícono de instalar ⊕ al final de la barra de direcciones.</p>
    <p>La app queda con el ícono de SEG y funciona sin internet.</p></div>`, 460);
}

/* ===== obra.js ===== */
// =====================================================================  CÁLCULOS
function bloqueIdDeNombre(nombre) {
  const n = norm(nombre);
  for (const b of BLOQUES) if (b.excel.some(e => norm(e) === n)) return b.id;
  for (const b of BLOQUES) if (!b.fuera && b.rx.test(n)) return b.id;
  return 17;
}

function preparar() {
  const D = S.datos; if (!D) return;
  if (!D._oracion) {                       // todas las descripciones y capítulos con el mismo formato (tipo oración)
    D.capitulos = D.capitulos.map(tipoOracion);
    D.rubros.forEach(a => { a[5] = tipoOracion(a[5]); });
    (D.unificados || []).forEach(a => { a[3] = tipoOracion(a[3]); });
    D._oracion = true;
  }
  const nM = D.meses;
  S.corte = Math.min(nM, Math.max(1, D.mesCorte || 1));
  S.meses = [];
  for (let i = 0; i < nM; i++) {
    if (D.fechaInicio) { const f = new Date(D.fechaInicio); f.setMonth(f.getMonth() + i); S.meses.push({ c: MESES_C[f.getMonth()] + ' ' + String(f.getFullYear()).slice(2), l: MESES_ES[f.getMonth()] + ' ' + f.getFullYear() }); }
    else S.meses.push({ c: 'Mes ' + (i + 1), l: 'Mes ' + (i + 1) });
  }
  S.bloqueDeExcel = {};
  D.bloques.forEach((nb, i) => { S.bloqueDeExcel[i] = bloqueIdDeNombre(nb); });
  S.R = D.rubros.map(a => {
    const q = a[7], pu = a[9];
    const prog = a[10], ejec = a[11];
    let pa = 0; for (let m = 0; m < S.corte; m++) pa += prog[m] || 0;
    pa = Math.min(1, pa / 100);
    const ea = ejec.reduce((s, v) => s + (v || 0), 0);
    const av = q > 0 ? ea / q : 0;
    return {
      n: a[0], bx: D.bloques[a[1]], b: S.bloqueDeExcel[a[1]], e: D.especialidades[a[2]], ek: espKey(D.especialidades[a[2]]), c: D.capitulos[a[3]],
      cod: a[4], d: a[5], u: a[6], q: q, peso: a[8], pu: pu, monto: q * pu, prog: prog, ejec: ejec, pa: pa, ea: ea, av: av, avc: Math.min(1, Math.max(0, av)),
      of: a[16] || a[0], obs: a[12], act: a[13] >= 0 ? D.actuaciones[a[13]] : '', ens: a[14] >= 0 ? D.ensayos[a[14]] : '', resp: a[15],
      k: norm(a[4] + ' ' + a[5] + ' ' + D.capitulos[a[3]] + ' ' + a[0])
    };
  });
  S.porN = {}; S.porOf = {}; S.R.forEach(r => { S.porN[String(r.n)] = r; S.porOf[String(r.of)] = r; });
  S.agT = agregar(S.R);
  S.agB = {}; BLOQUES.forEach(b => { S.agB[b.id] = agregar(S.R.filter(r => r.b === b.id)); });
  S.agE = {}; D.especialidades.forEach(e => { S.agE[e] = agregar(S.R.filter(r => r.e === e)); });
  prepararUnificados(); prepararFotos(); prepararPlanos();
}

/** Agrega avance físico (por peso) y valorado (por monto) de una lista de rubros. */
function agregar(lista) {
  const nM = S.datos.meses;
  const a = { n: lista.length, peso: 0, monto: 0, pF: 0, rF: 0, pV: 0, rV: 0, ejecutadas: 0,
    cpF: new Array(nM).fill(0), crF: new Array(nM).fill(0), cpV: new Array(nM).fill(0), crV: new Array(nM).fill(0), ultMesReal: 0 };
  for (const r of lista) {
    a.peso += r.peso; a.monto += r.monto;
    a.pF += r.peso * r.pa; a.rF += r.peso * r.avc;
    a.pV += r.monto * r.pa; a.rV += Math.min(r.ea, r.q) * r.pu;
    if (r.ea > 0) a.ejecutadas++;
    let accP = 0, accE = 0;
    for (let m = 0; m < nM; m++) {
      accP += (r.prog[m] || 0); accE += (r.ejec[m] || 0);
      const fp = Math.min(1, accP / 100), fe = r.q > 0 ? Math.min(1, accE / r.q) : 0;
      a.cpF[m] += r.peso * fp; a.crF[m] += r.peso * fe;
      a.cpV[m] += r.monto * fp; a.crV[m] += r.monto * fe;
      if ((r.ejec[m] || 0) > 0 && m + 1 > a.ultMesReal) a.ultMesReal = m + 1;
    }
  }
  a.progF = a.peso ? a.pF / a.peso : 0; a.realF = a.peso ? a.rF / a.peso : 0;
  a.progV = a.monto ? a.pV / a.monto : 0; a.realV = a.monto ? a.rV / a.monto : 0;
  a.estado = estadoDe(a.progF, a.realF);
  return a;
}
function estadoDe(prog, real) {
  if (real >= 0.999) return 'fin';
  if (prog <= 1e-6) return real > 0 ? 'ok' : 'sin';
  const r = real / prog;
  return r >= 0.9 ? 'ok' : r >= 0.7 ? 'aten' : r >= 0.5 ? 'mod' : 'crit';
}
const pillEstado = (e) => `<span class="estado e-${e}">${ESTADOS[e].t}</span>`;
const colorAv = (av) => av >= 0.9 ? 'p-verde' : av >= 0.7 ? 'p-amar' : 'p-rojo';

// =====================================================================  GRÁFICOS
function donut(v, color, size) {
  const r = 30, c = 2 * Math.PI * r, p = Math.max(0, Math.min(1, v));
  return `<svg class="donut" viewBox="0 0 76 76"${size ? ` style="width:${size}px;height:${size}px"` : ''}><circle cx="38" cy="38" r="${r}" fill="none" stroke="#EEE" stroke-width="9"/>
    ${p > 0.004 ? `<circle cx="38" cy="38" r="${r}" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${c * p} ${c}" transform="rotate(-90 38 38)"/>` : ''}
    <text x="38" y="39" text-anchor="middle" dominant-baseline="middle">${Math.round(p * 100)}%</text></svg>`;
}

function curvaS(ag, tipo) {
  const nM = S.datos.meses, W = 640, H = 250, L = 44, R = 14, T = 14, B = 34;
  const tot = tipo === 'V' ? ag.monto : ag.peso;
  if (!tot) return '<div class="vacio">Sin datos</div>';
  const prog = (tipo === 'V' ? ag.cpV : ag.cpF).map(v => v / tot);
  const real = (tipo === 'V' ? ag.crV : ag.crF).map(v => v / tot);
  const hasta = Math.max(S.corte, ag.ultMesReal);
  const x = (i) => L + (W - L - R) * (i / nM), y = (v) => T + (H - T - B) * (1 - v);
  let g = '';
  for (let k = 0; k <= 4; k++) { const v = k / 4; g += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="#EEE"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${v * 100}%</text>`; }
  for (let i = 0; i <= nM; i++) g += `<text x="${x(i)}" y="${H - 12}" text-anchor="middle">${i === 0 ? 'Inicio' : S.meses[i - 1].c}</text>`;
  g += `<rect x="${x(S.corte - 1)}" y="${T}" width="${x(S.corte) - x(S.corte - 1)}" height="${H - T - B}" fill="#E30613" opacity=".05"/>`;
  g += `<line x1="${x(S.corte)}" x2="${x(S.corte)}" y1="${T}" y2="${H - B}" stroke="#E30613" stroke-dasharray="4 4"/><text x="${x(S.corte) + 4}" y="${T + 10}" fill="#E30613" style="fill:#E30613">Corte</text>`;
  const pp = [[x(0), y(0)]].concat(prog.map((v, i) => [x(i + 1), y(v)]));
  const pr = [[x(0), y(0)]].concat(real.slice(0, hasta).map((v, i) => [x(i + 1), y(v)]));
  const linea = (pts, col, w, dash) => `<polyline fill="none" stroke="${col}" stroke-width="${w}" ${dash ? `stroke-dasharray="${dash}"` : ''} points="${pts.map(p => p.join(',')).join(' ')}"/>` +
    pts.slice(1).map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#fff" stroke="${col}" stroke-width="2"/>`).join('');
  g += `<polygon fill="#4A4A4A" opacity=".06" points="${pp.map(p => p.join(',')).join(' ')} ${x(nM)},${y(0)}"/>`;
  g += linea(pp, '#4A4A4A', 2.5, '6 4') + linea(pr, '#E30613', 3);
  const ult = prog[S.corte - 1], ur = real[S.corte - 1];
  return `<div class="grafico"><svg viewBox="0 0 ${W} ${H}">${g}</svg></div>
    <div class="leyenda-g"><span><i style="background:#4A4A4A"></i>Programado (${fmtP(ult)} al corte)</span><span><i style="background:#E30613"></i>Ejecutado (${fmtP(ur)} al corte)</span></div>`;
}

function barras(ag) {
  return `<div class="barra-av" title="Programado ${fmtP(ag.progF)} · Ejecutado ${fmtP(ag.realF)}"><i class="p" style="width:${Math.min(100, ag.progF * 100)}%"></i><i style="width:${Math.min(100, ag.realF * 100)}%;background:${ESTADOS[ag.estado].c}"></i></div>`;
}

function listaBloques() {
  return BLOQUES.map(b => {
    const a = S.agB[b.id], col = ESTADOS[a.estado].c;
    return `<div class="item-bloque" onclick="abrirPanel(${b.id})"><div class="nb" style="background:${a.estado === 'sin' ? '#4A4A4A' : col}">${b.fuera ? 'EX' : b.id}</div>
      <div class="info"><b>${esc(b.nombre)}</b>${barras(a)}</div><div class="v">${fmtP(a.realF, 0)}</div></div>`;
  }).join('');
}

function tablaCriticas(lista, n) {
  const crit = lista.filter(r => r.pa > r.avc + 1e-9).map(r => ({ r, d: r.peso * (r.pa - r.avc) })).sort((a, b) => b.d - a.d).slice(0, n);
  if (!crit.length) return `<div class="vacio">${ic('check')}<div>No hay partidas atrasadas al corte.</div></div>`;
  return `<div class="tabla-cont"><table class="tabla tabla-movil"><thead><tr><th>N°</th><th>Rubro</th><th class="solo-escritorio">Bloque</th><th class="n">Programado</th><th class="n">Ejecutado</th><th class="n">Impacto en obra</th></tr></thead><tbody>
    ${crit.map(({ r, d }) => `<tr class="fila" onclick="detalleRubro(${r.n})"><td class="c-cod">${r.n}</td><td class="c-desc">${esc(r.d)}<div class="nota">${esc(r.e)} · ${esc(r.c)}</div></td><td class="c-oculta solo-escritorio">${esc(r.bx)}</td>
      <td class="n c-cant">${fmtP(r.pa)}</td><td class="n c-oculta">${fmtP(r.avc)}</td><td class="n c-pct"><span class="pill p-rojo">−${fmtP(d, 2)}</span></td></tr>`).join('')}</tbody></table></div>`;
}

// =====================================================================  VISTA: POR BLOQUE
function vBloques(c) {
  c.innerHTML = migas([['Inicio', 'inicio'], ['Por bloque']]) + `<div class="tarjetas-lista">${BLOQUES.map(b => {
    const a = S.agB[b.id];
    const nf = S.fotos.filter(f => f.bid === b.id).length;
    return `<div class="t-item" onclick="ir('bloque/${b.id}')"><div class="cab"><div class="nb" style="width:34px;height:34px;border-radius:50%;background:${a.estado === 'sin' ? '#4A4A4A' : ESTADOS[a.estado].c};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800">${b.fuera ? 'EX' : b.id}</div><b>${esc(b.nombre)}</b></div>
      ${barras(a)}<div class="cifras"><span>Físico <b>${fmtP(a.realF)}</b> / ${fmtP(a.progF)}</span><span>Valorado <b>${fmtP(a.realV)}</b></span></div>
      <div class="cifras"><span>${a.n} rubros · ${fmt$(a.monto)}</span><span>${nf} fotos</span></div>${pillEstado(a.estado)}</div>`;
  }).join('')}</div>`;
}

// =====================================================================  CANTIDADES
function vCantidades(c) { c.innerHTML = migas([['Inicio', 'inicio'], ['Verificación de cantidades']]) + '<div id="tc"></div>'; vTablaCantidades($('#tc'), {}); }
function filtrarRubros(base, F) {
  const q = norm(F.q || ''); const pal = q.split(/\s+/).filter(Boolean);
  return S.R.filter(r => (base.b === undefined || r.b === base.b) && (!F.b || String(r.b) === F.b) && (!F.e || r.e === F.e) && (!F.c || r.c === F.c) && (!F.r || String(r.n) === F.r)
    && (!F.av || (F.av === 'v' ? r.avc >= .9 : F.av === 'a' ? r.avc >= .7 && r.avc < .9 : r.avc < .7)) && pal.every(p => r.k.includes(p)));
}
function selectoresRubros(F, base, clave, sinCap) {
  const enBase = S.R.filter(r => base.b === undefined || r.b === base.b);
  const esps = S.datos.especialidades.filter(e => enBase.some(r => r.e === e));
  const caps = [...new Set(enBase.filter(r => !F.e || r.e === F.e).map(r => r.c))].filter(Boolean).sort();
  const cambio = (k) => `onchange="S.filtros.${clave}.${k}=this.value;${k === 'e' ? `S.filtros.${clave}.c='';` : ''}S.pag=1;mostrar()"`;
  return `${base.b === undefined ? `<select ${cambio('b')}><option value="">Todos los bloques</option>${BLOQUES.map(b => `<option value="${b.id}" ${F.b === String(b.id) ? 'selected' : ''}>${b.fuera ? 'EX' : b.id} · ${esc(b.nombre)}</option>`).join('')}</select>` : ''}
    <select ${cambio('e')}><option value="">Todas las especialidades</option>${esps.map(e => `<option ${F.e === e ? 'selected' : ''}>${esc(e)}</option>`).join('')}</select>
    ${sinCap ? '' : `<select ${cambio('c')} style="max-width:260px"><option value="">Todos los capítulos / sistemas</option>${caps.map(x => `<option ${F.c === x ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>`}`;
}
function vTablaCantidades(c, base) {
  const F = S.filtros.cant = S.filtros.cant || {};
  const lista = filtrarRubros(base, F);
  const porPag = 50, pags = Math.max(1, Math.ceil(lista.length / porPag));
  S.pag = Math.min(S.pag || 1, pags);
  const ver = lista.slice((S.pag - 1) * porPag, S.pag * porPag);
  const ag = agregar(lista);
  c.innerHTML = `<div class="tarjeta"><h2>${base.b !== undefined ? 'Cantidades del bloque' : 'Verificación de cantidades'}<span class="der">${lista.length} rubros · ${fmt$(ag.monto)} · ejecutado ${fmtP(ag.realV)}</span></h2>
    <div class="filtros"><div class="buscar">${ic('buscar')}<input id="q-cant" placeholder="Buscar por palabra, código o N° de rubro…" value="${esc(F.q || '')}"></div>
      ${selectoresRubros(F, base, 'cant')}
      <select onchange="S.filtros.cant.av=this.value;S.pag=1;mostrar()"><option value="">Todo % avance</option><option value="v" ${F.av === 'v' ? 'selected' : ''}>Verde ≥ 90%</option><option value="a" ${F.av === 'a' ? 'selected' : ''}>Amarillo 70–89%</option><option value="r" ${F.av === 'r' ? 'selected' : ''}>Rojo &lt; 70%</option></select>
    </div>
    <div class="tabla-cont"><table class="tabla tabla-movil t-cant"><thead><tr><th>N°</th><th>Código</th><th>Descripción</th><th>Und</th><th class="n">Contractual</th><th class="n">Ejecutado</th><th class="n">Pendiente</th><th class="n">Cantidad real</th><th class="n">% Avance</th></tr></thead><tbody>
    ${ver.map(r => { const cr = cantReal(r); return `<tr class="fila" onclick="detalleRubro(${r.n})"><td class="c-oculta">${r.n}</td><td class="c-cod">${esc(r.cod)}<span class="solo-movil"> · N° ${r.n}</span></td><td class="c-desc">${esc(r.d)}<div class="nota">${esc(r.bx)} · ${esc(r.c)}</div></td><td class="c-oculta">${esc(r.u)}</td>
      <td class="n c-cant">${fmtN(r.q)} ${esc(r.u)}<div class="valor">${fmt$(r.q * r.pu, 2)}</div></td><td class="n c-oculta">${fmtN(r.ea)}<div class="valor">${fmt$(r.ea * r.pu, 2)}</div></td>
      <td class="n c-oculta ${r.q - r.ea > 1e-9 ? 'saldo-mal' : 'saldo-ok'}">${fmtN(Math.max(0, r.q - r.ea))}<div class="valor">${fmt$(Math.max(0, r.q - r.ea) * r.pu, 2)}</div></td>
      <td class="n c-real" onclick="event.stopPropagation()">${puede('notas') ? `<input type="number" step="any" min="0" class="in-real" data-n="${r.n}" value="${cr === null ? '' : cr}" placeholder="—">` : (cr === null ? '–' : fmtN(cr))}<div class="valor">${cr === null ? '' : fmt$(cr * r.pu, 2)}</div>${cr !== null && Math.abs(cr - r.q) > 1e-9 ? `<div class="nota ${cr > r.q ? 'saldo-mal' : 'saldo-ok'}">${cr > r.q ? '+' : ''}${fmtN(cr - r.q)}</div>` : ''}</td>
      <td class="n c-pct"><span class="pill ${colorAv(r.avc)}">${fmtP(r.av, 0)}</span></td></tr>`; }).join('') || `<tr><td colspan="9"><div class="vacio">Sin rubros con estos filtros</div></td></tr>`}
    </tbody>${lista.length ? totalesCantidades(lista) : ''}</table></div>
    ${pags > 1 ? `<div class="paginas">${paginas(pags)}</div>` : ''}
    <div class="nota" style="margin-top:10px">Colores: verde ≥ 90% · amarillo 70–89% · rojo &lt; 70% de la cantidad contractual ejecutada. Toque un rubro para ver programación, ejecución, fotos y actuación de fiscalización.</div></div>`;
  $$('.in-real', c).forEach(i => i.addEventListener('change', async () => {
    const r = S.porN[i.dataset.n], v = i.value === '' ? null : Math.max(0, +i.value);
    const reg = Object.assign(tabla('Cantidades_Reales').get(String(r.n)) || { id: String(r.n) }, { rubro: r.n, codigo: r.cod, cantidad: v === null ? '' : v, eliminado: v === null });
    await guardarReg('Cantidades_Reales', reg); const pos = c.querySelector('.tabla-cont').scrollLeft; vTablaCantidades(c, base); const t = c.querySelector('.tabla-cont'); if (t) t.scrollLeft = pos;
    const sig = c.querySelector(`.in-real[data-n="${r.n}"]`); if (sig) { const fila = sig.closest('tr').nextElementSibling; const x = fila && fila.querySelector('.in-real'); if (x) x.focus(); }
  }));
  const inp = $('#q-cant');
  inp.addEventListener('input', debounce(() => { F.q = inp.value; S.pag = 1; const pos = inp.selectionStart; mostrar(); const n = $('#q-cant'); n.focus(); n.setSelectionRange(pos, pos); }, 300));
}
/** Cantidad real medida en obra (ingresada por fiscalización); null si no se ha medido. */
function cantReal(r) { const x = tabla('Cantidades_Reales').get(String(r.n)); return x && !x.eliminado && x.cantidad !== '' && x.cantidad !== null && x.cantidad !== undefined ? +x.cantidad : null; }
/** Fila de totales: valores siempre; cantidades solo si todos son el mismo rubro (mismo rubro unificado, o mismo código y unidad). */
function totalesCantidades(lista) {
  const claveRub = (r) => S.uniDe && S.uniDe[r.n] ? 'U' + S.uniDe[r.n].n : r.cod + '|' + norm(r.d) + '|' + r.u;
  const mismo = new Set(lista.map(claveRub)).size === 1, u = lista[0].u;
  const sum = (f) => lista.reduce((s, r) => s + f(r), 0);
  const reales = lista.filter(r => cantReal(r) !== null);
  const q = sum(r => r.q), e = sum(r => r.ea || 0), p = sum(r => Math.max(0, r.q - (r.ea || 0))), qr = sum(r => cantReal(r) || 0);
  const celda = (cant, val) => `<td class="n">${mismo ? `<b>${fmtN(cant)} ${esc(u)}</b>` : ''}<div class="valor"><b>${fmt$(val, 2)}</b></div></td>`;
  return `<tfoot><tr class="fila-total"><td class="c-oculta"></td><td class="c-cod"></td><td class="c-desc"><b>TOTAL (${lista.length} rubro${lista.length > 1 ? 's' : ''})</b>${mismo ? `<div class="nota">Mismo rubro en ${lista.length} ubicación(es)</div>` : '<div class="nota">Rubros distintos: solo se suman los valores</div>'}</td><td class="c-oculta"></td>
    ${celda(q, sum(r => r.q * r.pu))}${celda(e, sum(r => (r.ea || 0) * r.pu)).replace('<td class="n">', '<td class="n c-oculta">')}${celda(p, sum(r => Math.max(0, r.q - (r.ea || 0)) * r.pu)).replace('<td class="n">', '<td class="n c-oculta">')}
    ${reales.length ? celda(qr, sum(r => (cantReal(r) || 0) * r.pu)) : '<td class="n">–</td>'}<td class="c-pct"></td></tr></tfoot>`;
}
function paginas(n) {
  const p = S.pag, set = new Set([1, n, p - 1, p, p + 1, p - 2, p + 2].filter(x => x >= 1 && x <= n));
  const arr = [...set].sort((a, b) => a - b); let h = `<button onclick="S.pag=Math.max(1,S.pag-1);mostrar()">‹</button>`, prev = 0;
  arr.forEach(x => { if (x - prev > 1) h += '<button disabled>…</button>'; h += `<button class="${x === p ? 'activo' : ''}" onclick="S.pag=${x};mostrar()">${x}</button>`; prev = x; });
  return h + `<button onclick="S.pag=Math.min(${n},S.pag+1);mostrar()">›</button>`;
}

function detalleRubro(n) {
  const r = S.porN[String(n)]; if (!r) return;
  const fotos = S.fotos.filter(f => f.fase == 2 && f.rub === r);
  const nM = S.datos.meses;
  const fila = (lbl, arr, f) => `<div class="l">${lbl}</div>${arr.map(v => `<div>${f(v)}</div>`).join('')}`;
  const pq = r.prog.map(v => r.q * (v || 0) / 100);
  cerrarModal();
  const m = document.createElement('div'); m.id = 'modal';
  m.innerHTML = `<div class="modal-caja"><div class="panel-cab"><div class="franja"></div><div><h3 style="font-size:1.1rem">Rubro N° ${r.n} · ${esc(r.cod)}${r.of !== r.n ? `<span class="nota" style="font-weight:500"> · N° oferta / APU ${r.of}</span>` : ''}</h3><div class="sub" style="text-transform:none">${esc(r.d)}</div></div><button class="cerrar" onclick="cerrarModal()">${ic('cerrar')}</button></div>
    <div class="modal-cuerpo">
      <div class="datos-bloque" style="grid-template-columns:1fr auto 1fr auto">
        <div>Bloque</div><div>${esc(r.bx)}</div><div>Especialidad</div><div>${esc(r.e)}</div>
        <div>Capítulo</div><div>${esc(r.c)}</div><div>Unidad</div><div>${esc(r.u)}</div>
        <div>Cantidad contractual</div><div>${fmtN(r.q)}</div><div>P.U.</div><div>${fmt$(r.pu, 2)}</div>
        <div>Ejecutado</div><div class="rojo">${fmtN(r.ea)} (${fmtP(r.av)})</div><div>Monto</div><div>${fmt$(r.monto, 2)}</div>
        <div>Programado al corte</div><div>${fmtP(r.pa)}</div><div>Estado</div><div>${pillEstado(estadoDe(r.pa, r.avc))}</div>
      </div>
      <div class="meses-mini" style="--m:${nM}"><div class="h l">Mes</div>${S.meses.map((x, i) => `<div class="h" ${i === S.corte - 1 ? 'style="color:var(--rojo)"' : ''}>${x.c}</div>`).join('')}
        ${fila('Programado cant.', pq, v => v ? fmtN(v) : '–')}${fila('Ejecutado cant.', r.ejec, v => v ? fmtN(v) : '–')}</div>
      <div class="tit-sec" style="margin-top:14px;font-size:.98rem">Especificación técnica</div>
      ${seccionEspecificacion(r)}
      ${r.obs ? `<b>Observaciones</b><div class="bloque-texto">${esc(r.obs)}</div>` : ''}
      ${r.resp ? `<div class="nota">Responsable: ${esc(r.resp)}</div>` : ''}
      ${S.uniDe[r.n] && S.uniDe[r.n].rub.length > 1 ? `<div class="nota" style="margin-top:6px">Rubro unificado U-${S.uniDe[r.n].n}: este rubro está en ${S.uniDe[r.n].rub.length} ubicaciones, total ${fmtN(S.uniDe[r.n].q)} ${esc(r.u)} · ${fmt$(S.uniDe[r.n].monto, 2)}. <a style="color:var(--rojo);font-weight:700;cursor:pointer" onclick="cerrarModal();detalleUnificado(${S.uniDe[r.n].n})">Ver ubicaciones ›</a></div>` : ''}
      <div class="tit-sec" style="margin-top:14px;font-size:.98rem">Análisis de precio unitario (APU)</div>
      ${seccionApu(r.of)}
      <div class="tit-sec" style="margin-top:14px;font-size:.98rem">Fotografías del rubro (${fotos.length})</div>
      ${fotos.length ? `<div class="galeria" style="columns:3 120px">${fotos.map((f, i) => `<div class="foto" onclick="${act(() => { S._galeria = fotos; cerrarModal(); verFoto(i); })}"><img loading="lazy" src="${urlFoto(f, 360)}"><div class="pie"><b>${f.fecha.toLocaleDateString('es-EC')}</b></div></div>`).join('')}</div>` : '<div class="nota">Aún no hay fotos de este rubro.</div>'}
    </div></div>`;
  m.addEventListener('click', e => { if (e.target === m) cerrarModal(); });
  document.body.appendChild(m);
}
function cerrarModal() { const m = $('#modal'); if (m) m.remove(); }

// =====================================================================  CRONOGRAMA
function vCronograma(c) { c.innerHTML = migas([['Inicio', 'inicio'], ['Cronograma']]) + '<div id="cr"></div>'; vCrono($('#cr'), {}); }
/** Rubros con programación: monto y % programado mayores a 0. */
function conDatos(r) { return r.monto > 0 && r.prog.some(v => v > 0); }

/** Filtros en cascada del cronograma: solo muestran opciones que tienen datos. */
function selectoresCrono(F, base) {
  const val = S.R.filter(r => conDatos(r) && (base.b === undefined || r.b === base.b));
  const bls = BLOQUES.filter(b => val.some(r => r.b === b.id));
  if (F.b && !bls.some(b => String(b.id) === F.b)) F.b = '';
  const enB = val.filter(r => !F.b || String(r.b) === F.b);
  const esps = S.datos.especialidades.filter(e => enB.some(r => r.e === e));
  if (F.e && !esps.includes(F.e)) F.e = '';
  const enE = enB.filter(r => !F.e || r.e === F.e);
  const caps = [...new Set(enE.map(r => r.c))].filter(Boolean).sort((a, b) => a.localeCompare(b, 'es'));
  if (F.c && !caps.includes(F.c)) F.c = '';
  const enC = enE.filter(r => !F.c || r.c === F.c).sort((a, b) => a.n - b.n);
  if (F.r && !enC.some(r => String(r.n) === F.r)) F.r = '';
  const cambio = (k, limpiar) => `onchange="S.filtros.cro.${k}=this.value;${limpiar.map(x => `S.filtros.cro.${x}='';`).join('')}mostrar()"`;
  const corto = (t, n) => t.length > n ? t.slice(0, n - 1) + '…' : t;
  return `${base.b === undefined ? `<select ${cambio('b', ['e', 'c', 'r'])}><option value="">Todos los bloques (${bls.length})</option>${bls.map(b => `<option value="${b.id}" ${F.b === String(b.id) ? 'selected' : ''}>${b.fuera ? 'EX' : b.id} · ${esc(b.nombre)}</option>`).join('')}</select>` : ''}
    <select ${cambio('e', ['c', 'r'])}><option value="">Todas las especialidades (${esps.length})</option>${esps.map(e => `<option ${F.e === e ? 'selected' : ''}>${esc(e)}</option>`).join('')}</select>
    <select ${cambio('c', ['r'])} style="max-width:260px"><option value="">Todos los capítulos (${caps.length})</option>${caps.map(x => `<option ${F.c === x ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>
    <select ${cambio('r', [])} style="max-width:320px"><option value="">Todos los rubros (${enC.length})</option>${enC.map(r => `<option value="${r.n}" ${F.r === String(r.n) ? 'selected' : ''}>N° ${r.n} · ${esc(corto(r.d, 55))}</option>`).join('')}</select>`;
}

function vCrono(c, base) {
  const F = S.filtros.cro = S.filtros.cro || {};
  const tipo = F.tipo || 'F', vista = F.vista || 'project';
  const sel = selectoresCrono(F, base);
  const lista = filtrarRubros(base, F).filter(conDatos);
  const ag = agregar(lista);
  c.innerHTML = `<div class="tarjeta"><h2>${base.b !== undefined ? 'Cronograma del bloque' : 'Cronograma'}<span class="der">${lista.length} rubros con programación · corte: ${esc(S.meses[S.corte - 1].l)}</span></h2>
    <div class="filtros">${sel}</div>
    <div style="display:flex;gap:10px;flex-wrap:wrap">
      <div class="pestanas"><button class="${tipo === 'F' ? 'activo' : ''}" onclick="S.filtros.cro.tipo='F';mostrar()">Físico</button><button class="${tipo === 'V' ? 'activo' : ''}" onclick="S.filtros.cro.tipo='V';mostrar()">Valorado</button></div>
      <div class="pestanas" title="Orden de agrupación"><span class="pest-tit">Ordenar por:</span>${[['b', 'Bloque'], ['e', 'Especialidad'], ['c', 'Capítulo']].map(([k, t]) => `<button class="${(F.orden || 'b') === k ? 'activo' : ''}" onclick="S.filtros.cro.orden='${k}';mostrar()">${t}</button>`).join('')}</div>
      <div class="pestanas"><button class="${vista === 'project' ? 'activo' : ''}" onclick="S.filtros.cro.vista='project';mostrar()">Diagrama de Gantt (Project)</button><button class="${vista === 'curva' ? 'activo' : ''}" onclick="S.filtros.cro.vista='curva';mostrar()">Curva S</button><button class="${vista === 'tabla' ? 'activo' : ''}" onclick="S.filtros.cro.vista='tabla';mostrar()">Tabla</button></div>
      <button class="btn claro" style="margin-bottom:14px" onclick="compartirPdf('#cr','${vista === 'curva' ? 'Curva S' : vista === 'tabla' ? 'Cronograma' : 'Diagrama de Gantt'} ${tipo === 'V' ? 'valorado' : 'fisico'}')">${ic('compartir')} PDF / Compartir</button>
      <button class="btn claro" style="margin-bottom:14px" onclick="${act(() => { const F = S.filtros.cro || {}; S.rep = { tipo: F.b ? 'bloque' : F.e ? 'especialidad' : 'general', b: F.b || '', e: F.e || '', ym: '', fase: '' }; ir('reportes/avance'); })}">${ic('reporte')} Crear reporte</button>
    </div>
    <div class="rejilla g-kpi" style="margin-bottom:14px">
      <div class="tarjeta kpi" style="box-shadow:none;border:1px solid var(--borde)">${donut(tipo === 'V' ? ag.realV : ag.realF, tipo === 'V' ? '#2F6FDE' : '#1E9E4A', 58)}<div><div class="lbl">Ejecutado ${tipo === 'V' ? 'valorado' : 'físico'}</div><div class="det">Programado al corte: <b>${fmtP(tipo === 'V' ? ag.progV : ag.progF)}</b></div></div></div>
      <div class="tarjeta kpi" style="box-shadow:none;border:1px solid var(--borde)"><div class="ico-k">${ic('dinero')}</div><div><div class="num" style="font-size:1.15rem">${fmt$(ag.rV)}</div><div class="lbl">ejecutado de ${fmt$(ag.monto)}</div></div></div>
      <div class="tarjeta kpi" style="box-shadow:none;border:1px solid var(--borde)"><div class="ico-k">${ic('alerta')}</div><div>${pillEstado(ag.estado)}<div class="det">Desviación: <b>${fmtP((tipo === 'V' ? ag.realV - ag.progV : ag.realF - ag.progF), 2)}</b></div></div></div>
    </div>
    <div id="cr-vista"></div></div>`;
  const v = $('#cr-vista');
  if (!lista.length) { v.innerHTML = '<div class="vacio">No hay rubros con programación para estos filtros.</div>'; return; }
  if (vista === 'curva') v.innerHTML = curvaS(ag, tipo);
  else if (vista === 'tabla') v.innerHTML = tablaCrono(lista, F, base, tipo);
  else v.innerHTML = proyecto(lista, F, base, tipo);
}

// ---------------------------------------------------------------- Gantt estilo Microsoft Project
function fechaMes(i, fin) {
  const D = S.datos;
  if (!D.fechaInicio) return null;
  const f = new Date(D.fechaInicio); f.setDate(1);
  f.setMonth(f.getMonth() + i + (fin ? 1 : 0));
  if (fin) f.setDate(0);
  if (!fin && i === 0) return new Date(D.fechaInicio);
  return f;
}
const fmtF = (d) => d ? d.toLocaleDateString('es-EC', { weekday: 'short', day: '2-digit', month: '2-digit', year: '2-digit' }).replace('.', '') : '';
/** Niveles de agrupación según el botón «Ordenar por» (bloque, especialidad o capítulo primero). */
const ORDEN_CRONO = { b: ['b', 'e', 'c'], e: ['e', 'b', 'c'], c: ['c', 'b'] };
const NIVEL_CRONO = { b: ['b', r => 'b' + r.b, r => BLOQUE[r.b].nombre], e: ['e', r => 'e' + r.e, r => r.e], c: ['c', r => 'c' + r.c, r => r.c] };
function nivelesCrono(F, base) {
  const fijo = { b: base.b !== undefined || F.b, e: F.e, c: F.c };
  return ORDEN_CRONO[F.orden || 'b'].filter(k => !fijo[k]).map(k => NIVEL_CRONO[k]);
}
function arbolProyecto(lista, F, base) {
  const niveles = nivelesCrono(F, base);
  const crear = (rubros, nivel, prefijo) => {
    if (nivel >= niveles.length) return rubros.slice().sort((a, b) => a.n - b.n).map(r => ({ clave: prefijo + '|r' + r.n, nombre: 'N° ' + r.n + ' · ' + r.d, rubros: [r], hoja: true, r: r }));
    const [, k, n] = niveles[nivel];
    const g = new Map();
    rubros.forEach(r => { const kk = k(r); if (!g.has(kk)) g.set(kk, { clave: prefijo + '|' + kk, nombre: n(r), rubros: [] }); g.get(kk).rubros.push(r); });
    return [...g.values()].map(x => Object.assign(x, { hijos: crear(x.rubros, nivel + 1, x.clave) }));
  };
  return crear(lista, 0, 'raiz');
}
function proyecto(lista, F, base, tipo) {
  const nM = S.datos.meses;
  const raices = arbolProyecto(lista, F, base);
  // Por defecto: primer nivel abierto
  const clave = JSON.stringify([base.b, F.b, F.e, F.c, F.r, F.orden]);
  if (S.expClave !== clave) { S.expClave = clave; S.exp = new Set(raices.length === 1 ? [raices[0].clave] : []); }
  const filas = [];
  const recorrer = (nodos, nivel) => nodos.forEach(n => {
    filas.push({ n: n, nivel: nivel });
    if (!n.hoja && S.exp.has(n.clave)) recorrer(n.hijos, nivel + 1);
  });
  recorrer(raices, 0);
  const todas = [];
  const juntar = (nodos) => nodos.forEach(n => { if (!n.hoja) { todas.push(n.clave); juntar(n.hijos); } });
  juntar(raices);
  const anchoMes = 100 / nM;
  const xCorte = S.corte * anchoMes;
  const fila = (it, i) => {
    const n = it.n, a = agregar(n.rubros);
    let ini = nM, fin = -1;
    n.rubros.forEach(r => r.prog.forEach((v, m) => { if (v > 0) { if (m < ini) ini = m; if (m > fin) fin = m; } }));
    if (fin < 0) { ini = 0; fin = 0; }
    const dI = fechaMes(ini, false), dF = fechaMes(fin, true);
    const dur = dI && dF ? Math.round((dF - dI) / 86400000) + 1 + ' días' : (fin - ini + 1) + (fin - ini ? ' meses' : ' mes');
    const real = tipo === 'V' ? a.realV : a.realF, prog = tipo === 'V' ? a.progV : a.progF;
    const left = ini * anchoMes, width = (fin - ini + 1) * anchoMes;
    const atraso = prog > 1e-6 && real < prog * 0.9;
    const barra = (n.hoja
      ? `<div class="pj-barra${atraso ? ' atraso' : ''}" style="left:${left}%;width:${width}%"><i style="width:${Math.min(100, real * 100)}%"></i></div>`
      : `<div class="pj-resumen" style="left:${left}%;width:${width}%"><i style="width:${Math.min(100, real * 100)}%"></i></div>`) + valoresMes(n, tipo, anchoMes);
    const tog = n.hoja ? '' : `<span class="pj-tog">${S.exp.has(n.clave) ? '▾' : '▸'}</span>`;
    const accion = n.hoja ? `detalleRubro(${n.r.n})` : act(() => { S.exp.has(n.clave) ? S.exp.delete(n.clave) : S.exp.add(n.clave); mostrar(); });
    return `<tr class="${n.hoja ? 'pj-tarea' : 'pj-res'}${atraso ? ' pj-atr' : ''}"><td class="pj-id">${i + 1}</td>
      <td class="pj-nom" style="padding-left:${8 + it.nivel * 16}px" onclick="${accion}" title="${esc(n.nombre)}">${tog}${esc(n.nombre)}</td>
      <td class="pj-c">${dur}</td><td class="pj-c">${dI ? fmtF(dI) : esc(S.meses[ini].c)}</td><td class="pj-c">${dF ? fmtF(dF) : esc(S.meses[fin].c)}</td>
      <td class="pj-c"><b>${tipo === 'V' ? fmtP(real, 0) : ejecutadoQ(n)}</b></td><td class="pj-t"><div class="pj-lin">${barra}</div></td></tr>`;
  };
  return `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px">
      <button class="btn claro" onclick="${act(() => { S.exp = new Set(todas); mostrar(); })}">Expandir todo</button>
      <button class="btn claro" onclick="${act(() => { S.exp = new Set(); mostrar(); })}">Contraer todo</button>
      <span class="nota" style="align-self:center">Toque una tarea resumen para abrirla; toque un rubro para ver su detalle.</span></div>
    <div class="tabla-cont pj"><table class="pj-tabla" style="--corte:${xCorte}%;--mw:${anchoMes}%">
      <thead><tr><th class="pj-id">Id</th><th class="pj-nom">Nombre de tarea</th><th class="pj-c">Duración</th><th class="pj-c">Comienzo</th><th class="pj-c">Fin</th><th class="pj-c">${tipo === 'V' ? '% compl.' : 'Ejecutado'}</th>
        <th class="pj-t"><div class="pj-meses">${S.meses.map((m, i) => `<div class="${i === S.corte - 1 ? 'corte' : ''}">${esc(m.l)}</div>`).join('')}</div></th></tr></thead>
      <tbody>${filas.map(fila).join('')}</tbody></table></div>
    <div class="leyenda-g"><span><i style="background:#1F2937;height:6px"></i>Tarea resumen</span><span><i style="background:#8DB4E2;height:8px"></i>Tarea programada</span>
      <span><i style="background:#1F4E79;height:8px"></i>Avance ejecutado</span><span><i style="background:#F4B6B9;height:8px"></i>Tarea atrasada</span>
      <span><i style="background:#E30613;width:2px;height:12px"></i>Fecha de corte</span><span><b style="font-size:.75rem;color:#1F4E79">${tipo === 'V' ? '$ 1,234' : '12.5 m2'}</b> ${tipo === 'V' ? 'Valor programado del mes' : 'Cantidad programada del mes (en resúmenes, solo si todos sus rubros tienen la misma unidad)'}</span>${S.datos.fechaInicio ? '' : '<span class="nota">Ingrese la fecha de inicio en el Excel para ver fechas reales.</span>'}</div>`;
}

/** Unidad común de un grupo de rubros (para sumar cantidades); '' si mezcla unidades. */
function unidadComun(rubros) { const us = new Set(rubros.map(r => norm(String(r.u || '').trim()))); return us.size === 1 ? rubros[0].u : ''; }
const fmtQ = (x, u) => fmtN(x, x < 10 ? 2 : x < 1000 ? 1 : 0) + (u ? ' ' + u : '');
/** Valor programado de cada mes sobre la barra: $ en valorado; cantidad y unidad en físico (o % del grupo en tareas resumen). */
function valoresMes(n, tipo, anchoMes) {
  const nM = S.datos.meses, v = new Array(nM).fill(0);
  let peso = 0;
  const u = n.hoja ? n.r.u : unidadComun(n.rubros);
  if (tipo !== 'V' && !u) return '';                          // físico: solo cantidades (no se suman unidades distintas)
  n.rubros.forEach(r => { peso += r.peso; r.prog.forEach((p, m) => { if (p > 0) v[m] += tipo === 'V' ? r.q * p / 100 * r.pu : r.q * p / 100; }); });
  return v.map((x, m) => {
    if (x <= 0) return '';
    const t = tipo === 'V' ? fmt$(x, x < 100 ? 2 : 0) : fmtQ(x, u);
    return `<span class="pj-val${tipo === 'V' ? ' v' : ''}" style="left:${m * anchoMes}%;width:${anchoMes}%" title="${esc(S.meses[m].l)}: ${esc(t)}">${esc(t)}</span>`;
  }).join('');
}
function ejecutadoQ(n) {
  const u = n.hoja ? n.r.u : unidadComun(n.rubros);
  if (!u) return '<span class="nota">—</span>';
  const e = n.rubros.reduce((s, r) => s + (r.ea || 0), 0), q = n.rubros.reduce((s, r) => s + r.q, 0);
  return `${fmtQ(e, u)}<div class="nota">de ${fmtQ(q, '')}</div>`;
}
function gruposCrono(lista, F, base) {
  // Agrupa por el siguiente nivel: bloque → especialidad → capítulo → rubro
  let clave, nombre;
  const niv = nivelesCrono(F, base)[0];
  if (niv) { clave = niv[1]; nombre = niv[2]; }
  else { clave = r => 'r' + r.n; nombre = r => 'N° ' + r.n + ' · ' + r.d; }
  const g = new Map();
  lista.forEach(r => { const k = clave(r); if (!g.has(k)) g.set(k, { nombre: nombre(r), rubros: [] }); g.get(k).rubros.push(r); });
  return [...g.values()].map(x => Object.assign(x, { ag: agregar(x.rubros) })).sort((a, b) => b.ag.monto - a.ag.monto);
}
function tablaCrono(lista, F, base, tipo) {
  if (tipo !== 'V') return tablaCronoCantidades(lista, F, base);
  const grupos = gruposCrono(lista, F, base);
  const tot = (a) => tipo === 'V' ? a.monto : a.peso;
  const parc = (arr, m) => m === 0 ? arr[0] : arr[m] - arr[m - 1];
  const celda = (v) => tipo === 'V' ? fmt$(v) : fmtP(v, 2);
  const filaG = (g, cls) => {
    const a = g.ag, t = tot(a) || 1, p = tipo === 'V' ? a.cpV : a.cpF, r = tipo === 'V' ? a.crV : a.crF;
    const val = (arr, m) => tipo === 'V' ? parc(arr, m) : parc(arr, m) / t;
    return `<tr class="${cls || ''}"><td>${esc(g.nombre)}</td><td class="n">${tipo === 'V' ? fmt$(a.monto) : fmtP(a.peso / (S.agT.peso || 1), 2)}</td>${S.meses.map((x, m) => `<td class="n">${val(p, m) ? celda(val(p, m)) : '–'}<div class="nota" style="color:${m < S.corte ? '#E30613' : '#bbb'}">${m < Math.max(S.corte, a.ultMesReal) ? celda(val(r, m)) : ''}</div></td>`).join('')}<td class="n"><b>${fmtP(tipo === 'V' ? a.realV : a.realF)}</b></td></tr>`;
  };
  const agT = agregar(lista);
  return `<div class="tabla-cont"><table class="tabla"><thead><tr><th>Actividad</th><th class="n">${tipo === 'V' ? 'Monto' : 'Peso obra'}</th>${S.meses.map((x, i) => `<th class="n ${i === S.corte - 1 ? 'rojo' : ''}">${x.c}</th>`).join('')}<th class="n">Ejec.</th></tr></thead>
    <tbody>${grupos.map(g => filaG(g)).join('')}${filaG({ nombre: 'TOTAL', ag: agT }, 'grupo')}</tbody></table></div>
    <div class="nota" style="margin-top:8px">Cada celda: programado del mes (arriba) y ejecutado del mes (abajo, en rojo) ${tipo === 'V' ? 'en dólares' : 'como % del grupo'}.</div>`;
}

/** Cronograma físico en cantidades: grupos desplegables y, dentro, cada rubro con su cantidad programada y ejecutada por mes. */
function tablaCronoCantidades(lista, F, base) {
  const grupos = gruposCrono(lista, F, base);
  S.expT = S.expT || new Set();
  const unoSolo = grupos.length === 1;
  const celdas = (rubros, u) => S.meses.map((x, m) => {
    if (!u) return '<td class="n">–</td>';
    const p = rubros.reduce((s, r) => s + r.q * (r.prog[m] || 0) / 100, 0), e = rubros.reduce((s, r) => s + (r.ejec[m] || 0), 0);
    return `<td class="n">${p ? fmtQ(p, '') : '–'}<div class="nota" style="color:${m < S.corte ? '#E30613' : '#bbb'}">${e ? fmtQ(e, '') : ''}</div></td>`;
  }).join('');
  let h = '';
  grupos.forEach((g, gi) => {
    const u = unidadComun(g.rubros), abierto = unoSolo || S.expT.has(g.nombre);
    const q = g.rubros.reduce((s, r) => s + r.q, 0), e = g.rubros.reduce((s, r) => s + (r.ea || 0), 0);
    h += `<tr class="grupo fila" onclick="${act(() => { S.expT.has(g.nombre) ? S.expT.delete(g.nombre) : S.expT.add(g.nombre); mostrar(); })}"><td>${unoSolo ? '' : abierto ? '▾ ' : '▸ '}${esc(g.nombre)} <span class="nota">(${g.rubros.length} rubros)</span></td>
      <td class="n">${u ? fmtQ(q, u) : '<span class="nota">varias unidades</span>'}</td>${celdas(g.rubros, u)}<td class="n"><b>${u ? fmtQ(e, '') : '–'}</b></td></tr>`;
    if (abierto) g.rubros.slice().sort((a, b) => a.n - b.n).forEach(r => {
      h += `<tr class="fila" onclick="detalleRubro(${r.n})"><td style="padding-left:22px">N° ${r.n} · ${esc(r.d)}</td><td class="n">${fmtQ(r.q, r.u)}</td>${celdas([r], r.u)}<td class="n"><b>${fmtQ(r.ea || 0, '')}</b></td></tr>`;
    });
  });
  return `<div class="tabla-cont"><table class="tabla t-crono-q"><thead><tr><th>Actividad</th><th class="n">Cantidad total</th>${S.meses.map((x, i) => `<th class="n ${i === S.corte - 1 ? 'rojo' : ''}">${x.c}</th>`).join('')}<th class="n">Ejecutado</th></tr></thead>
    <tbody>${h}</tbody></table></div>
    <div class="nota" style="margin-top:8px">Cada celda: cantidad programada del mes (arriba) y cantidad ejecutada del mes (abajo, en rojo), en la unidad del rubro. Toque un grupo para ver sus rubros. Los grupos con rubros de distintas unidades no se suman.</div>`;
}

// =====================================================================  POR ESPECIALIDAD / CAPÍTULO
function vEspecialidades(c) {
  c.innerHTML = migas([['Inicio', 'inicio'], ['Por especialidad']]) + `<div class="tarjetas-lista">${S.datos.especialidades.map(e => {
    const a = S.agE[e], np = S.planos.filter(p => p.esp === e).length, nf = S.fotos.filter(f => espKey(f.especialidad) === espKey(e)).length;
    return `<div class="t-item" onclick="S.filtros.cant={e:'${esc(e)}'};S.pag=1;ir('cantidades')"><div class="cab"><div class="ico-k" style="width:40px;height:40px;border-radius:10px;background:#FDECEE;color:var(--rojo);display:flex;align-items:center;justify-content:center">${ic('casco')}</div><b>${esc(e)}</b></div>
      ${barras(a)}<div class="cifras"><span>Físico <b>${fmtP(a.realF)}</b> / ${fmtP(a.progF)}</span><span>Valorado <b>${fmtP(a.realV)}</b></span></div>
      <div class="cifras"><span>${a.n} rubros · ${fmt$(a.monto)}</span><span>${np} planos · ${nf} fotos</span></div>
      <div style="display:flex;gap:8px;align-items:center;justify-content:space-between">${pillEstado(a.estado)}<span class="nota" onclick="event.stopPropagation();S.filtros.cro={e:'${esc(e)}',vista:'project'};ir('cronograma')" style="color:var(--rojo);font-weight:700">Cronograma ›</span></div></div>`;
  }).join('')}</div>`;
}
function vCapitulos(c) {
  const F = S.filtros.cap = S.filtros.cap || {};
  const lista = filtrarRubros({}, F);
  const g = new Map();
  lista.forEach(r => { const k = r.e + '|' + r.c; if (!g.has(k)) g.set(k, { e: r.e, c: r.c, rubros: [] }); g.get(k).rubros.push(r); });
  const grupos = [...g.values()].map(x => Object.assign(x, { ag: agregar(x.rubros) }));
  grupos.sort((a, b) => S.datos.especialidades.indexOf(a.e) - S.datos.especialidades.indexOf(b.e) || b.ag.monto - a.ag.monto);
  let ultE = '';
  c.innerHTML = migas([['Inicio', 'inicio'], ['Por capítulo / sistema']]) + `<div class="tarjeta"><h2>Avance por capítulo / sistema<span class="der">${grupos.length} capítulos</span></h2>
    <div class="filtros">${selectoresRubros(F, {}, 'cap', true)}</div>
    <div class="tabla-cont"><table class="tabla"><thead><tr><th>Capítulo / sistema</th><th class="n">Rubros</th><th class="n solo-escritorio">Monto</th><th style="min-width:120px">Avance</th><th class="n">Ejec.</th><th class="n solo-escritorio">Prog.</th><th>Estado</th></tr></thead><tbody>
    ${grupos.map(x => { const sep = x.e !== ultE ? `<tr class="grupo"><td colspan="7">${esc(x.e)}</td></tr>` : ''; ultE = x.e;
      return sep + `<tr class="fila" onclick="${act(() => { S.filtros.cant = { e: x.e, c: x.c, b: F.b || '' }; S.pag = 1; ir('cantidades'); })}"><td>${esc(x.c)}</td><td class="n">${x.ag.n}</td><td class="n solo-escritorio">${fmt$(x.ag.monto)}</td><td>${barras(x.ag)}</td><td class="n"><b>${fmtP(x.ag.realF)}</b></td><td class="n solo-escritorio">${fmtP(x.ag.progF)}</td><td>${pillEstado(x.ag.estado)}</td></tr>`; }).join('')}
    </tbody></table></div></div>`;
}

// =====================================================================  MONTOS (rubros de mayor influencia)
function vMontos(c) {
  const F = S.filtros.mon = S.filtros.mon || { modo: 'r' };
  const modo = F.modo || 'r';
  let base = filtrarRubros({}, F).filter(r => r.monto > 0);
  let filas;
  if (modo === 'u') {
    // Rubros agrupados (unificados): suma de todos los bloques
    const g = new Map();
    base.forEach(r => { const u = S.uniDe[r.n]; const k = u ? 'u' + u.n : 'r' + r.n;
      if (!g.has(k)) g.set(k, { u: u, r: r, d: u ? u.d : r.d, cod: u ? u.cod : r.cod, und: r.u, e: r.e, c: r.c, q: 0, monto: 0, ea: 0, rub: [] });
      const x = g.get(k); x.q += r.q; x.monto += r.monto; x.ea += Math.min(r.ea, r.q) * r.pu; x.rub.push(r); });
    filas = [...g.values()];
  } else filas = base.map(r => ({ r: r, d: r.d, cod: r.cod, und: r.u, e: r.e, c: r.c, q: r.q, monto: r.monto, ea: Math.min(r.ea, r.q) * r.pu, rub: [r] }));
  filas.sort((a, b) => b.monto - a.monto);
  const total = filas.reduce((s, x) => s + x.monto, 0);
  let acc = 0;
  filas.forEach(x => { x.pct = total ? x.monto / total : 0; acc += x.pct; x.acum = acc; x.abc = x.acum - x.pct < 0.8 ? 'A' : x.acum - x.pct < 0.95 ? 'B' : 'C'; });
  const cuenta = { A: 0, B: 0, C: 0 }; filas.forEach(x => cuenta[x.abc]++);
  const porPag = 100, pags = Math.max(1, Math.ceil(filas.length / porPag));
  S.pag = Math.min(S.pag || 1, pags);
  const ver = filas.slice((S.pag - 1) * porPag, S.pag * porPag);
  const max = filas.length ? filas[0].monto : 1;
  const rubrosSel = base.slice().sort((a, b) => b.monto - a.monto);
  c.innerHTML = migas([['Inicio', 'inicio'], ['Montos']]) + `<div class="tarjeta" id="mon-cont"><h2>Montos — rubros de mayor influencia<span class="der">${filas.length} ${modo === 'u' ? 'rubros agrupados' : 'rubros'} · ${fmt$(total, 2)}</span></h2>
    <div class="filtros no-pdf">${selectoresRubros(F, {}, 'mon')}
      <select onchange="S.filtros.mon.r=this.value;S.pag=1;mostrar()" style="max-width:300px"><option value="">Todos los rubros</option>${rubrosSel.slice(0, 600).map(r => `<option value="${r.n}" ${F.r === String(r.n) ? 'selected' : ''}>N° ${r.n} · ${esc(r.d.slice(0, 50))}</option>`).join('')}</select></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center" class="no-pdf">
      <div class="pestanas"><button class="${modo === 'r' ? 'activo' : ''}" onclick="S.filtros.mon.modo='r';S.pag=1;mostrar()">Rubro por bloque</button><button class="${modo === 'u' ? 'activo' : ''}" onclick="S.filtros.mon.modo='u';S.pag=1;mostrar()">Rubros agrupados (toda la obra)</button></div>
      <button class="btn claro" style="margin-bottom:14px" onclick="compartirPdf('#mon-cont','Montos - rubros de mayor influencia')">${ic('compartir')} PDF / Compartir</button>
    </div>
    <div class="abc"><div><b class="abc-A">A</b> ${cuenta.A} rubros concentran el 80% del monto</div><div><b class="abc-B">B</b> ${cuenta.B} rubros el siguiente 15%</div><div><b class="abc-C">C</b> ${cuenta.C} rubros el 5% restante</div></div>
    <div class="tabla-cont"><table class="tabla t-montos"><thead><tr><th class="n">#</th><th>N°</th><th>Descripción</th><th class="solo-escritorio">Especialidad</th><th>Und</th><th class="n">Cantidad</th><th class="n solo-escritorio">P.U.</th><th class="n">Monto</th><th class="n">% del total</th><th class="n solo-escritorio">% acum.</th><th class="solo-escritorio" style="min-width:110px"></th></tr></thead><tbody>
    ${ver.map((x, i) => `<tr class="fila" onclick="${x.u && x.rub.length > 1 ? act(() => detalleUnificado(x.u.n)) : `detalleRubro(${x.r.n})`}"><td class="n">${(S.pag - 1) * porPag + i + 1}</td>
      <td>${x.u && x.rub.length > 1 ? `<span class="nota">U-${x.u.n}</span>` : x.r.n}<span class="abc-m abc-${x.abc}">${x.abc}</span></td>
      <td>${esc(x.d)}<div class="nota">${x.u && x.rub.length > 1 ? x.rub.length + ' ubicaciones · ' + esc(x.c) : esc(x.r.bx) + ' · ' + esc(x.c)}</div></td><td class="solo-escritorio">${esc(x.e)}</td><td>${esc(x.und)}</td>
      <td class="n">${fmtN(x.q)}</td><td class="n solo-escritorio">${fmt$(x.rub[0].pu, 2)}</td><td class="n"><b>${fmt$(x.monto, 2)}</b></td><td class="n">${fmtP(x.pct, 2)}</td><td class="n solo-escritorio">${fmtP(x.acum, 1)}</td>
      <td class="solo-escritorio"><div class="barra-m"><i style="width:${Math.max(1, x.monto / max * 100)}%"></i></div></td></tr>`).join('') || '<tr><td colspan="11"><div class="vacio">Sin rubros con estos filtros</div></td></tr>'}
    </tbody><tfoot><tr><td colspan="7">TOTAL (${filas.length})</td><td class="n">${fmt$(total, 2)}</td><td class="n">100%</td><td colspan="2" class="solo-escritorio"></td></tr></tfoot></table></div>
    ${pags > 1 ? `<div class="paginas no-pdf">${paginas(pags)}</div>` : ''}
    <div class="nota" style="margin-top:10px">Ordenado del más costoso al menos costoso. A, B y C es la clasificación de Pareto: los rubros A son los que más influyen en el presupuesto y conviene controlarlos primero. Toque un rubro para ver su detalle y su APU.</div></div>`;
}

// =====================================================================  BÚSQUEDA DE RUBROS
function vBusqueda(c) {
  const F = S.filtros.bus = S.filtros.bus || {};
  const q = norm(F.q || ''), pal = q.split(/\s+/).filter(Boolean);
  const lista = pal.length ? S.R.filter(r => (!F.b || String(r.b) === F.b) && (!F.e || r.e === F.e) && pal.every(p => r.k.includes(p))).sort((a, b) => a.n - b.n) : [];
  const total = lista.reduce((s, r) => s + r.monto, 0);
  const porU = {}; lista.forEach(r => { porU[r.u || '—'] = (porU[r.u || '—'] || 0) + r.q; });
  const ejec = lista.reduce((s, r) => s + Math.min(r.ea, r.q) * r.pu, 0);
  const sel = (k, ph, ops) => `<select onchange="S.filtros.bus.${k}=this.value;mostrar()"><option value="">${ph}</option>${ops}</select>`;
  c.innerHTML = migas([['Inicio', 'inicio'], ['Búsqueda de rubros']]) + `<div class="tarjeta" id="bus-cont"><h2>Búsqueda de rubros${pal.length ? `<span class="der">${lista.length} rubros encontrados</span>` : ''}</h2>
    <div class="filtros no-pdf"><div class="buscar" style="flex:2 1 320px">${ic('buscar')}<input id="q-bus" placeholder="Escriba una palabra: impermeabilización, hormigón, tubería…" value="${esc(F.q || '')}"></div>
      ${sel('b', 'Todos los bloques', BLOQUES.map(b => `<option value="${b.id}" ${F.b === String(b.id) ? 'selected' : ''}>${b.fuera ? 'EX' : b.id} · ${esc(b.nombre)}</option>`).join(''))}
      ${sel('e', 'Todas las especialidades', S.datos.especialidades.map(e => `<option ${F.e === e ? 'selected' : ''}>${esc(e)}</option>`).join(''))}
      ${lista.length ? `<button class="btn claro" onclick="compartirPdf('#bus-cont','Busqueda de rubros - ${esc((F.q || '').replace(/['"\\]/g, ''))}')">${ic('compartir')} PDF / Compartir</button>` : ''}</div>
    ${!pal.length ? `<div class="vacio">${ic('buscar')}<div>Escriba una o varias palabras para ver todos los rubros que las contienen,<br>con su bloque, especialidad, cantidad, valor y totales.</div></div>` : `
    <div class="tabla-cont"><table class="tabla"><thead><tr><th>N°</th><th class="solo-escritorio">Código</th><th>Descripción</th><th>Bloque</th><th class="solo-escritorio">Especialidad</th><th>Und</th><th class="n">Cantidad</th><th class="n solo-escritorio">P.U.</th><th class="n">Valor</th></tr></thead><tbody>
    ${lista.map(r => `<tr class="fila" onclick="detalleRubro(${r.n})"><td>${r.n}</td><td class="solo-escritorio">${esc(r.cod)}</td><td>${resaltar(r.d, pal)}<div class="nota">${esc(r.c)}</div></td><td>${esc(r.bx)}</td><td class="solo-escritorio">${esc(r.e)}</td><td>${esc(r.u)}</td>
      <td class="n">${fmtN(r.q)}</td><td class="n solo-escritorio">${fmt$(r.pu, 2)}</td><td class="n"><b>${fmt$(r.monto, 2)}</b></td></tr>`).join('') || '<tr><td colspan="9"><div class="vacio">No hay rubros que contengan esa palabra</div></td></tr>'}
    </tbody>${lista.length ? `<tfoot><tr><td colspan="6">TOTALES (${lista.length} rubros)</td><td class="n">${Object.keys(porU).map(u => `<div>${fmtN(porU[u])} ${esc(u)}</div>`).join('')}</td><td class="solo-escritorio"></td><td class="n">${fmt$(total, 2)}</td></tr></tfoot>` : ''}</table></div>
    ${lista.length ? `<div class="abc" style="margin-top:12px"><div>Valor total: <b>${fmt$(total, 2)}</b></div><div>Ejecutado: <b>${fmt$(ejec, 2)}</b> (${fmtP(total ? ejec / total : 0)})</div><div>${fmtP(S.agT.monto ? total / S.agT.monto : 0, 2)} del monto de la obra</div></div>` : ''}
    <div class="nota" style="margin-top:10px">Toque un rubro para ver su resumen y el análisis de precio unitario (APU).</div>`}</div>`;
  const inp = $('#q-bus');
  inp.addEventListener('input', debounce(() => { F.q = inp.value; const pos = inp.selectionStart; mostrar(); const n = $('#q-bus'); n.focus(); n.setSelectionRange(pos, pos); }, 350));
  if (!pal.length) inp.focus();
}
function resaltar(texto, pal) {
  let h = esc(texto);
  if (!pal.length) return h;
  // Resalta respetando tildes: compara sobre el texto normalizado letra por letra
  const t = String(texto), n = norm(t);
  const marcas = new Array(t.length).fill(false);
  pal.forEach(p => { let i = n.indexOf(p); while (i >= 0) { for (let k = i; k < i + p.length; k++) marcas[k] = true; i = n.indexOf(p, i + 1); } });
  if (n.length !== t.length) return h;
  let out = '', dentro = false;
  for (let i = 0; i < t.length; i++) { if (marcas[i] && !dentro) { out += '<mark>'; dentro = true; } if (!marcas[i] && dentro) { out += '</mark>'; dentro = false; } out += esc(t[i]); }
  return out + (dentro ? '</mark>' : '');
}

// =====================================================================  UNIFICACIÓN DE RUBROS
function vUnificacion(c) {
  const F = S.filtros.uni = S.filtros.uni || {};
  S.uexp = S.uexp || new Set();
  if (!S.U.length) { c.innerHTML = migas([['Inicio', 'inicio'], ['Unificación de rubros']]) + `<div class="tarjeta"><div class="vacio">El Excel maestro no tiene la hoja «Rubros unificados».</div></div>`; return; }
  const pal = norm(F.q || '').split(/\s+/).filter(Boolean);
  const lista = S.U.filter(u => (!F.e || u.e === F.e) && pal.every(p => u.k.includes(p)));
  const esps = [...new Set(S.U.map(u => u.e))];
  const g = new Map();
  lista.forEach(u => { const k = u.e + '|' + u.c; if (!g.has(k)) g.set(k, { e: u.e, c: u.c, us: [] }); g.get(k).us.push(u); });
  const grupos = [...g.values()].sort((a, b) => esps.indexOf(a.e) - esps.indexOf(b.e) || a.c.localeCompare(b.c, 'es'));
  const porE = {}; grupos.forEach(x => { (porE[x.e] = porE[x.e] || []).push(x); });
  const abierto = (k) => S.uexp.has(k) || pal.length > 0;
  const tog = (k) => act(() => { S.uexp.has(k) ? S.uexp.delete(k) : S.uexp.add(k); mostrar(); });
  const suma = (us, f) => us.reduce((s, u) => s + f(u), 0);
  let h = '';
  Object.keys(porE).forEach(e => {
    const ge = porE[e], usE = [].concat(...ge.map(x => x.us)), kE = 'E|' + e;
    h += `<div class="uni-e"><div class="uni-cab" onclick="${tog(kE)}"><span class="pj-tog">${abierto(kE) ? '▾' : '▸'}</span><b>${esc(e)}</b><span class="der">${usE.length} rubros unificados · ${fmt$(suma(usE, u => u.monto))}</span></div>`;
    if (abierto(kE)) ge.forEach(x => {
      const kC = 'C|' + e + '|' + x.c;
      h += `<div class="uni-c"><div class="uni-cab" onclick="${tog(kC)}"><span class="pj-tog">${abierto(kC) ? '▾' : '▸'}</span>${esc(x.c)}<span class="der">${x.us.length} · ${fmt$(suma(x.us, u => u.monto))}</span></div>`;
      if (abierto(kC)) h += `<div class="tabla-cont"><table class="tabla"><thead><tr><th>N°</th><th class="solo-escritorio">Código</th><th>Rubro unificado</th><th>Und</th><th class="n solo-escritorio">P.U.</th><th class="n">Ubic.</th><th class="n">Cantidad total</th><th class="n solo-escritorio">Ejecutado</th><th class="n">Monto</th></tr></thead><tbody>
        ${x.us.sort((a, b) => a.n - b.n).map(u => { const kU = 'U|' + u.n, ab = S.uexp.has(kU);
          return `<tr class="fila ${ab ? 'uni-ab' : ''}" onclick="${tog(kU)}"><td><span class="pj-tog">${ab ? '▾' : '▸'}</span>${u.n}</td><td class="solo-escritorio">${esc(u.cod)}</td><td>${esc(u.d)}${u.obs ? `<div class="nota">${esc(u.obs)}</div>` : ''}</td><td>${esc(u.u)}</td><td class="n solo-escritorio">${fmt$(u.pu, 2)}</td>
            <td class="n">${u.rub.length}</td><td class="n">${fmtN(u.q)}</td><td class="n solo-escritorio">${fmtN(u.ea)}</td><td class="n"><b>${fmt$(u.monto, 2)}</b></td></tr>` +
            (ab ? `<tr class="uni-det"><td colspan="9"><table class="tabla"><thead><tr><th>N° rubro</th><th>Bloque</th><th class="n">Cantidad</th><th class="n">Ejecutado</th><th class="n">% avance</th><th class="n">Monto</th><th></th></tr></thead><tbody>
              ${u.rub.map(r => `<tr class="fila" onclick="event.stopPropagation();detalleRubro(${r.n})"><td>${r.n}</td><td>${esc(r.bx)}</td><td class="n">${fmtN(r.q)} ${esc(r.u)}</td><td class="n">${fmtN(r.ea)}</td><td class="n"><span class="pill ${colorAv(r.avc)}">${fmtP(r.av, 0)}</span></td><td class="n">${fmt$(r.monto, 2)}</td><td class="nota">ver ›</td></tr>`).join('')}
              </tbody><tfoot><tr><td colspan="2">Total</td><td class="n">${fmtN(u.q)} ${esc(u.u)}</td><td class="n">${fmtN(u.ea)}</td><td class="n">${fmtP(u.q ? u.ea / u.q : 0, 0)}</td><td class="n">${fmt$(u.monto, 2)}</td><td></td></tr></tfoot></table></td></tr>` : '');
        }).join('')}</tbody></table></div>`;
      h += '</div>';
    });
    h += '</div>';
  });
  c.innerHTML = migas([['Inicio', 'inicio'], ['Unificación de rubros']]) + `<div class="tarjeta" id="uni-cont"><h2>Unificación de rubros<span class="der">${lista.length} rubros unificados · ${fmt$(suma(lista, u => u.monto), 2)}</span></h2>
    <div class="filtros no-pdf"><div class="buscar">${ic('buscar')}<input id="q-uni" placeholder="Filtrar por palabra o código…" value="${esc(F.q || '')}"></div>
      <select onchange="S.filtros.uni.e=this.value;mostrar()"><option value="">Todas las especialidades</option>${esps.map(e => `<option ${F.e === e ? 'selected' : ''}>${esc(e)}</option>`).join('')}</select>
      <button class="btn claro" onclick="${act(() => { S.uexp = new Set(); grupos.forEach(x => { S.uexp.add('E|' + x.e); S.uexp.add('C|' + x.e + '|' + x.c); }); mostrar(); })}">Expandir capítulos</button>
      <button class="btn claro" onclick="${act(() => { S.uexp = new Set(); mostrar(); })}">Contraer todo</button></div>
    ${h || '<div class="vacio">Sin rubros con estos filtros</div>'}
    <div class="nota" style="margin-top:10px">Agrupados como en la hoja «Rubros unificados» del Excel maestro: especialidad → capítulo → rubro unificado. Toque un rubro unificado para ver en qué bloques está; toque un bloque para ver el detalle del rubro.</div></div>`;
  const inp = $('#q-uni');
  inp.addEventListener('input', debounce(() => { F.q = inp.value; const pos = inp.selectionStart; mostrar(); const n = $('#q-uni'); n.focus(); n.setSelectionRange(pos, pos); }, 350));
}
function detalleUnificado(n) {
  const u = S.U.find(x => x.n === n); if (!u) return;
  S.filtros.uni = { q: u.cod || '' }; S.uexp = new Set(['U|' + u.n]); ir('unificacion');
}

// =====================================================================  APU
function htmlApu(n) {
  const a = S.apu[n];
  if (!a) return '<div class="nota">Cargando análisis de precio unitario…</div>';
  if (a.error) return `<div class="nota">APU no disponible: ${esc(a.error)}</div>`;
  const num = (v, d) => typeof v === 'number' ? fmtN(v, d) : esc(v);
  const sec = (k, tit, cab, cols) => {
    const L = a.s[k] || [];
    return `<tr class="apu-sec"><td colspan="6">${tit}</td></tr><tr class="apu-cab">${cab.map((x, i) => `<td class="${i ? 'n' : ''}">${x}</td>`).join('')}</tr>
      ${L.map(f => `<tr>${cols.map((ci, i) => `<td class="${i ? 'n' : ''}">${i ? num(f[ci], ci === 5 ? 4 : ci === 2 && k === 'MA' ? 0 : 2) : esc(f[ci])}</td>`).join('')}</tr>`).join('') || '<tr><td colspan="6" class="nota">—</td></tr>'}
      <tr class="apu-sub"><td colspan="5">Subtotal ${tit.toLowerCase()}</td><td class="n">${num(a.st[k] || 0, 4)}</td></tr>`;
  };
  return `<div class="tabla-cont"><table class="apu" style="min-width:560px">
    ${sec('EQ', 'EQUIPOS', ['Descripción', 'Cantidad', 'Tarifa', 'Costo hora', 'Rendimiento', 'Costo'], [0, 1, 2, 3, 4, 5])}
    ${sec('MO', 'MANO DE OBRA', ['Descripción', 'Cantidad', 'Jornal/hr', 'Costo hora', 'Rendimiento', 'Costo'], [0, 1, 2, 3, 4, 5])}
    ${sec('MA', 'MATERIALES', ['Descripción', '', 'Unidad', 'Cantidad', 'P. unitario', 'Costo'], [0, 1, 2, 3, 4, 5])}
    ${sec('TR', 'TRANSPORTE', ['Descripción', 'Unidad', 'Distancia', 'Cantidad', 'Tarifa', 'Costo'], [0, 1, 2, 3, 4, 5])}
    <tr class="apu-tot"><td colspan="5">Total costo directo</td><td class="n">${num(a.cd || 0, 2)}</td></tr>
    <tr class="apu-tot"><td colspan="5">Costo indirecto (${num(a.ip || 0, 0)}%)</td><td class="n">${num(a.ci || 0, 2)}</td></tr>
    ${a.oi ? `<tr class="apu-tot"><td colspan="5">Otros indirectos</td><td class="n">${num(a.oi, 2)}</td></tr>` : ''}
    <tr class="apu-tot"><td colspan="5">Costo total del rubro</td><td class="n">${num(a.ct || 0, 2)}</td></tr>
    <tr class="apu-fin"><td colspan="5">VALOR OFERTADO (${esc(a.u)})</td><td class="n">${fmt$(+a.vo || 0, 2)}</td></tr></table></div>`;
}

// =====================================================================  PDF Y COMPARTIR (WhatsApp / correo)
/** Convierte en PDF el contenido visible (sin barras de desplazamiento) y ofrece compartirlo. */
async function compartirPdf(sel, titulo) {
  const origen = $(sel); if (!origen) return;
  aviso('Generando PDF…', 15000);
  try {
    await librerias();
    const ancho = 1500;
    const caja = document.createElement('div'); caja.className = 'pdf-hoja-cont';
    document.body.appendChild(caja);
    const clon = origen.cloneNode(true);
    $$('.no-pdf, .no-print, button, input, select', clon).forEach(x => x.remove());
    // Líneas de meses y de corte como elementos (html2canvas no dibuja bien los degradados con calc)
    const tpj = $('.pj-tabla', origen);
    if (tpj) {
      const nM = S.datos.meses, mw = 100 / nM, xc = S.corte * mw;
      $$('.pj-lin', clon).forEach(l => {
        l.style.background = 'none';
        let h = '';
        for (let m = 1; m < nM; m++) h += `<b class="pdf-lm" style="left:${m * mw}%"></b>`;
        l.insertAdjacentHTML('afterbegin', h + `<b class="pdf-lc" style="left:${xc}%"></b>`);
      });
    }
    const tabla = $('table', clon);
    const filas = tabla ? $$(':scope > tbody > tr', tabla) : [];
    const porHoja = 24;
    const fecha = new Date().toLocaleDateString('es-EC');
    const sub = filtrosTexto();
    const cab = $('.rep-cab', origen) ? '' : `<div class="pdf-cab"><img src="${IMG_LOGO}"><div><div class="pdf-obra">${esc((S.cfg.obra || '').toUpperCase())}</div><div class="pdf-tit">${esc(titulo)}</div>${sub ? `<div class="nota">${esc(sub)}</div>` : ''}</div>
      <div class="pdf-fecha">Fiscalización: ${esc(S.cfg.fiscalizacion || 'SEG')}<br>Emitido: ${fecha} · Corte: ${esc(S.meses[S.corte - 1].l)}</div></div>`;
    const hojas = [];
    if (filas.length > porHoja + 4) {
      for (let i = 0; i < filas.length; i += porHoja) {
        const c2 = clon.cloneNode(true);
        const t2 = $('table', c2), b2 = $(':scope > tbody', t2);
        $$(':scope > tr', b2).forEach((tr, j) => { if (j < i || j >= i + porHoja) tr.remove(); });
        if (i + porHoja < filas.length) { const tf = $(':scope > tfoot', t2); if (tf) tf.remove(); }
        // en hojas siguientes solo la tabla
        if (i > 0) { const solo = document.createElement('div'); solo.className = clon.className; solo.appendChild(t2.closest('.tabla-cont') || t2); hojas.push(solo); }
        else hojas.push(c2);
      }
    } else hojas.push(clon);
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    const W = 297, H = 210, M = 8;
    for (let i = 0; i < hojas.length; i++) {
      caja.innerHTML = `<div class="pdf-hoja" style="width:${ancho}px">${cab}<div class="pdf-pag">${hojas.length > 1 ? `Hoja ${i + 1} de ${hojas.length}` : ''}</div></div>`;
      $('.pdf-hoja', caja).insertBefore(hojas[i], $('.pdf-pag', caja));
      const lienzo = await html2canvas($('.pdf-hoja', caja), { scale: 1.6, backgroundColor: '#ffffff', useCORS: true, logging: false, windowWidth: ancho + 40 });
      const iw = W - 2 * M, ih = lienzo.height * iw / lienzo.width, alto = H - 2 * M;
      if (ih <= alto * 1.12) {
        if (i) pdf.addPage();
        if (ih <= alto) pdf.addImage(lienzo.toDataURL('image/jpeg', 0.9), 'JPEG', M, M, iw, ih);
        else { const k = alto / ih; pdf.addImage(lienzo.toDataURL('image/jpeg', 0.9), 'JPEG', M + (iw - iw * k) / 2, M, iw * k, alto); }
      } else {
        // Contenido largo: se corta en varias páginas
        const pxPag = Math.floor(lienzo.width * alto / iw);
        for (let y = 0, k = 0; y < lienzo.height; y += pxPag, k++) {
          const h = Math.min(pxPag, lienzo.height - y);
          const tr = document.createElement('canvas'); tr.width = lienzo.width; tr.height = h;
          const cx = tr.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, tr.width, h); cx.drawImage(lienzo, 0, y, lienzo.width, h, 0, 0, lienzo.width, h);
          if (i || k) pdf.addPage();
          pdf.addImage(tr.toDataURL('image/jpeg', 0.9), 'JPEG', M, M, iw, h * iw / lienzo.width);
        }
      }
    }
    caja.remove();
    const nombre = titulo.replace(/[\\/:*?"<>|]+/g, '-') + ' ' + new Date().toISOString().slice(0, 10) + '.pdf';
    const blob = pdf.output('blob');
    aviso('PDF listo', 1500);
    menuCompartir(blob, nombre, titulo);
  } catch (e) {
    $$('.pdf-hoja-cont').forEach(x => x.remove());
    aviso('No se pudo generar el PDF: ' + (e.message || e) + '. Use Imprimir → Guardar como PDF.', 7000);
  }
}
function filtrosTexto() {
  const r = rutaActual().split('/')[0];
  const F = r === 'cronograma' ? S.filtros.cro : r === 'montos' ? S.filtros.mon : r === 'busqueda' ? S.filtros.bus : null;
  if (!F) return '';
  const p = [];
  if (r === 'cronograma') p.push(F.tipo === 'V' ? 'Cronograma valorado' : 'Cronograma físico');
  if (F.b) p.push(BLOQUE[+F.b] ? BLOQUE[+F.b].nombre : F.b);
  if (F.e) p.push(F.e); if (F.c) p.push(F.c); if (F.r) p.push('Rubro N° ' + F.r);
  if (r === 'busqueda' && F.q) p.push('Búsqueda: «' + F.q + '»');
  return p.join(' · ');
}
// =====================================================================  REPORTES
const TIPOS_REP = [
  ['general', 'Informe de avance general de la obra'],
  ['bloque', 'Informe de avance por bloque'],
  ['especialidad', 'Informe de avance por especialidad'],
  ['cantidades', 'Planilla de cantidades ejecutadas'],
  ['criticas', 'Partidas atrasadas (críticas)']
];
function vReportesAvance(c) {
  const R = S.rep = S.rep || { tipo: 'general', b: '', e: '', ym: '', fase: '' };
  const usaB = ['bloque', 'cantidades', 'criticas', 'fotografico'].includes(R.tipo);
  const usaE = ['especialidad', 'cantidades', 'criticas', 'fotografico'].includes(R.tipo);
  if (R.tipo === 'bloque' && !R.b) R.b = '1';
  if (R.tipo === 'especialidad' && !R.e) R.e = S.datos.especialidades[0];
  const meses = [];
  const cambio = (k) => `onchange="S.rep.${k}=this.value;mostrar()"`;
  c.innerHTML = migas([['Inicio', 'inicio'], ['Reportes', 'reportes'], ['Reportes de avance']]) + `
    <div class="tarjeta no-print"><h2>Reportes de avance</h2>
      <div class="filtros">
        <select ${cambio('tipo')} style="min-width:280px">${TIPOS_REP.map(t => `<option value="${t[0]}" ${R.tipo === t[0] ? 'selected' : ''}>${t[1]}</option>`).join('')}</select>
        ${usaB ? `<select ${cambio('b')}>${R.tipo === 'bloque' ? '' : '<option value="">Todos los bloques</option>'}${BLOQUES.map(b => `<option value="${b.id}" ${R.b === String(b.id) ? 'selected' : ''}>${b.fuera ? 'EX' : b.id} · ${esc(b.nombre)}</option>`).join('')}</select>` : ''}
        ${usaE ? `<select ${cambio('e')}>${R.tipo === 'especialidad' ? '' : '<option value="">Todas las especialidades</option>'}${S.datos.especialidades.map(e => `<option ${R.e === e ? 'selected' : ''}>${esc(e)}</option>`).join('')}</select>` : ''}
        ${R.tipo === 'fotografico' ? `<select ${cambio('ym')}><option value="">Todos los meses</option>${meses.map(m => `<option value="${m}" ${R.ym === m ? 'selected' : ''}>${etiquetaMes(m)}</option>`).join('')}</select>
          <select ${cambio('fase')}><option value="">Todas las fases</option><option value="1" ${R.fase === '1' ? 'selected' : ''}>Fase 1</option><option value="2" ${R.fase === '2' ? 'selected' : ''}>Fase 2</option><option value="3" ${R.fase === '3' ? 'selected' : ''}>Fase 3</option></select>` : ''}
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn" onclick="window.print()">${ic('imprimir')} Imprimir / Guardar PDF</button>
        ${R.tipo !== 'fotografico' ? `<button class="btn claro" onclick="compartirPdf('#rep','${esc((TIPOS_REP.find(t => t[0] === R.tipo) || ['', 'Reporte'])[1])}')">${ic('compartir')} PDF / Compartir</button>` : ''}
        ${R.tipo !== 'fotografico' ? `<button class="btn gris" onclick="descargarCsv()">${ic('bajar')} Descargar Excel (CSV)</button>` : ''}
      </div>
      <div class="nota" style="margin-top:8px">Para PDF: en la ventana de impresión elija «Guardar como PDF». La vista previa del reporte está abajo.</div></div>
    <div id="rep" class="reporte">${generarReporte(R)}</div>`;
}

function encabezadoRep(titulo, sub) {
  const fc = S.datos.fechaCorte ? new Date(S.datos.fechaCorte).toLocaleDateString('es-EC') : S.meses[S.corte - 1].l;
  return `<div class="rep-cab"><img src="${IMG_LOGO}" alt="SEG"><div><div class="rep-obra">${esc((S.cfg.obra || '').toUpperCase())}</div>
    <div>Fiscalización: ${esc(S.cfg.fiscalizacion || '')} · Contratista: ${esc(S.cfg.contratista || '')}</div></div>
    <div class="rep-fecha">Emitido: ${new Date().toLocaleDateString('es-EC')}<br>Corte: ${esc(fc)} (mes ${S.corte} de ${S.datos.meses})</div></div>
    <h1 class="rep-tit">${esc(titulo)}</h1>${sub ? `<div class="rep-sub">${esc(sub)}</div>` : ''}`;
}
function kpisRep(a) {
  return `<table class="rep-tabla rep-kpi"><tr><th>Monto contractual</th><th>Monto ejecutado</th><th>Monto pendiente</th><th>Avance físico programado</th><th>Avance físico ejecutado</th><th>Avance valorado</th><th>Estado</th></tr>
    <tr><td>${fmt$(a.monto, 2)}</td><td>${fmt$(a.rV, 2)}</td><td>${fmt$(a.monto - a.rV, 2)}</td><td>${fmtP(a.progF, 2)}</td><td><b>${fmtP(a.realF, 2)}</b></td><td>${fmtP(a.realV, 2)}</td><td>${ESTADOS[a.estado].t}</td></tr></table>`;
}
function tablaGrupoRep(titulo, grupos, colNombre) {
  S._csv = S._csv || [];
  const filas = grupos.map(g => [g.nombre, g.ag.n, g.ag.monto, g.ag.rV, g.ag.progF, g.ag.realF, g.ag.realF - g.ag.progF, ESTADOS[g.ag.estado].t]);
  S._csv.push({ titulo: titulo, cab: [colNombre, 'Rubros', 'Monto contractual', 'Monto ejecutado', '% programado', '% ejecutado', 'Desviación', 'Estado'], filas: filas.map(f => f.map((v, i) => i >= 4 && i <= 6 ? (v * 100).toFixed(2).replace('.', ',') + '%' : v)) });
  return `<h3 class="rep-h3">${esc(titulo)}</h3><table class="rep-tabla"><thead><tr><th>${esc(colNombre)}</th><th class="n">Rubros</th><th class="n">Monto contractual</th><th class="n">Monto ejecutado</th><th class="n">% prog.</th><th class="n">% ejec.</th><th class="n">Desviación</th><th>Estado</th></tr></thead><tbody>
    ${filas.map(f => `<tr><td>${esc(f[0])}</td><td class="n">${f[1]}</td><td class="n">${fmt$(f[2])}</td><td class="n">${fmt$(f[3])}</td><td class="n">${fmtP(f[4], 2)}</td><td class="n"><b>${fmtP(f[5], 2)}</b></td><td class="n ${f[6] < -1e-6 ? 'rojo' : ''}">${fmtP(f[6], 2)}</td><td>${f[7]}</td></tr>`).join('')}</tbody></table>`;
}
function agrupar(lista, clave, nombre) {
  const g = new Map();
  lista.forEach(r => { const k = clave(r); if (!g.has(k)) g.set(k, { nombre: nombre(r), rubros: [] }); g.get(k).rubros.push(r); });
  return [...g.values()].map(x => Object.assign(x, { ag: agregar(x.rubros) }));
}
function tablaRubrosRep(titulo, lista, soloAtraso) {
  let filas = lista;
  if (soloAtraso) filas = lista.filter(r => r.pa > r.avc + 1e-9).sort((a, b) => b.peso * (b.pa - b.avc) - a.peso * (a.pa - a.avc));
  else filas = lista.slice().sort((a, b) => a.n - b.n);
  S._csv = S._csv || [];
  S._csv.push({ titulo: titulo, cab: ['N°', 'Código', 'Descripción', 'Bloque', 'Especialidad', 'Capítulo', 'Unidad', 'Cantidad contractual', 'Cantidad ejecutada', 'Pendiente', '% avance', '% programado al corte', 'P.U.', 'Monto ejecutado'],
    filas: filas.map(r => [r.n, r.cod, r.d, r.bx, r.e, r.c, r.u, r.q, r.ea, Math.max(0, r.q - r.ea), (r.av * 100).toFixed(2).replace('.', ',') + '%', (r.pa * 100).toFixed(2).replace('.', ',') + '%', r.pu, Math.min(r.ea, r.q) * r.pu]) });
  const ver = filas.slice(0, 400);
  return `<h3 class="rep-h3">${esc(titulo)} (${filas.length})</h3><table class="rep-tabla"><thead><tr><th>N°</th><th>Descripción</th><th>Und</th><th class="n">Contractual</th><th class="n">Ejecutado</th><th class="n">Pendiente</th><th class="n">% avance</th>${soloAtraso ? '<th class="n">% prog.</th>' : ''}<th class="n">Monto ejec.</th></tr></thead><tbody>
    ${ver.map(r => `<tr><td>${r.n}</td><td>${esc(r.d)}<div class="nota">${esc(r.bx)} · ${esc(r.c)}</div></td><td>${esc(r.u)}</td><td class="n">${fmtN(r.q)}</td><td class="n">${fmtN(r.ea)}</td><td class="n">${fmtN(Math.max(0, r.q - r.ea))}</td>
      <td class="n"><span class="pill ${colorAv(r.avc)}">${fmtP(r.av, 1)}</span></td>${soloAtraso ? `<td class="n">${fmtP(r.pa, 1)}</td>` : ''}<td class="n">${fmt$(Math.min(r.ea, r.q) * r.pu, 2)}</td></tr>`).join('') || '<tr><td colspan="9">Sin registros</td></tr>'}</tbody></table>
    ${filas.length > 400 ? `<div class="nota">Se muestran 400 de ${filas.length}. El archivo Excel (CSV) incluye todos.</div>` : ''}`;
}
function fotosRep(fotos, max) {
  const ver = fotos.slice(0, max);
  return `<div class="rep-fotos">${ver.map((f, i) => `<figure><img src="${urlFoto(f, 900)}" alt=""><figcaption><b>Foto ${i + 1}.</b> ${f.fecha.toLocaleString('es-EC')} · ${BLOQUE[f.bid] ? esc(BLOQUE[f.bid].nombre) + ' · ' : ''}${esc(f.esp || '')}${f.f === 2 ? ' · Rubro N° ' + esc(f.r) : ''}<br>${esc(f.desc || '')}</figcaption></figure>`).join('')}</div>
    ${fotos.length > max ? `<div class="nota">Se incluyen ${max} de ${fotos.length} fotografías. Use los filtros para acotar.</div>` : ''}`;
}
function generarReporte(R) {
  S._csv = [];
  const D = S.datos;
  if (R.tipo === 'general') {
    const T = S.agT;
    return encabezadoRep('Informe de avance general de la obra') + kpisRep(T) +
      `<div class="rep-graf"><div><h3 class="rep-h3">Curva S — avance físico</h3>${curvaS(T, 'F')}</div><div><h3 class="rep-h3">Curva S — avance valorado</h3>${curvaS(T, 'V')}</div></div>` +
      tablaGrupoRep('Avance por bloque', BLOQUES.map(b => ({ nombre: b.nombre, ag: S.agB[b.id] })).filter(g => g.ag.n), 'Bloque') +
      tablaGrupoRep('Avance por especialidad', D.especialidades.map(e => ({ nombre: e, ag: S.agE[e] })), 'Especialidad') +
      tablaRubrosRep('Partidas atrasadas al corte', S.R, true);
  }
  if (R.tipo === 'bloque') {
    const b = BLOQUE[+R.b] || BLOQUE[1]; const L = S.R.filter(r => r.b === b.id); const a = agregar(L);
    return encabezadoRep('Informe de avance — ' + b.nombre, b.excel.join(' · ')) + kpisRep(a) +
      `<div class="rep-graf"><div><h3 class="rep-h3">Curva S — avance físico</h3>${curvaS(a, 'F')}</div><div><h3 class="rep-h3">Curva S — avance valorado</h3>${curvaS(a, 'V')}</div></div>` +
      tablaGrupoRep('Avance por especialidad', agrupar(L, r => r.e, r => r.e), 'Especialidad') +
      tablaGrupoRep('Avance por capítulo / sistema', agrupar(L, r => r.e + '|' + r.c, r => r.e + ' — ' + r.c), 'Capítulo') +
      tablaRubrosRep('Partidas atrasadas al corte', L, true) +
      `<h3 class="rep-h3">Últimas fotografías del bloque</h3>` + fotosRep(S.fotos.filter(f => f.bid === b.id && f.archivo_id), 8);
  }
  if (R.tipo === 'especialidad') {
    const L = S.R.filter(r => r.e === R.e); const a = agregar(L);
    return encabezadoRep('Informe de avance — ' + R.e) + kpisRep(a) +
      `<div class="rep-graf"><div><h3 class="rep-h3">Curva S — avance físico</h3>${curvaS(a, 'F')}</div><div><h3 class="rep-h3">Curva S — avance valorado</h3>${curvaS(a, 'V')}</div></div>` +
      tablaGrupoRep('Avance por bloque', agrupar(L, r => r.b, r => BLOQUE[r.b].nombre), 'Bloque') +
      tablaGrupoRep('Avance por capítulo / sistema', agrupar(L, r => r.c, r => r.c), 'Capítulo') +
      tablaRubrosRep('Partidas atrasadas al corte', L, true);
  }
  const L = S.R.filter(r => (!R.b || String(r.b) === R.b) && (!R.e || r.e === R.e));
  const sub = [R.b ? BLOQUE[+R.b].nombre : 'Todos los bloques', R.e || 'Todas las especialidades'].join(' · ');
  if (R.tipo === 'cantidades') return encabezadoRep('Planilla de cantidades ejecutadas', sub) + kpisRep(agregar(L)) + tablaRubrosRep('Rubros', L, false);
  if (R.tipo === 'criticas') return encabezadoRep('Partidas atrasadas (críticas) al corte', sub) + tablaRubrosRep('Partidas con avance menor al programado', L, true);
  const F = S.fotos.filter(f => (!R.b || String(f.bid) === R.b) && (!R.e || f.esp === R.e) && (!R.ym || f.ym === R.ym) && (!R.fase || String(f.f) === R.fase));
  return encabezadoRep('Registro fotográfico', sub + (R.ym ? ' · ' + etiquetaMes(R.ym) : '') + (R.fase ? ' · Fase ' + R.fase : '')) + fotosRep(F, 60);
}
function descargarCsv() {
  const partes = S._csv || [];
  if (!partes.length) { aviso('Este reporte no tiene tablas para exportar'); return; }
  const celda = (v) => { let t = typeof v === 'number' ? String(Math.round(v * 100) / 100).replace('.', ',') : String(v === null || v === undefined ? '' : v); return /[;"\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; };
  let txt = '';
  partes.forEach(p => { txt += celda(p.titulo) + '\n' + p.cab.map(celda).join(';') + '\n' + p.filas.map(f => f.map(celda).join(';')).join('\n') + '\n\n'; });
  const blob = new Blob(['\ufeff' + txt], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'Reporte_' + (S.rep.tipo || 'avance') + '_' + new Date().toISOString().slice(0, 10) + '.csv';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

/* ===== fotos.js ===== */
// =====================================================================  FOTOGRAFÍAS (igual que la app «Fotos Aloag»)
// Fases: 1 Bloque → Especialidad · 2 Bloque → Especialidad → Rubro · 3 Bloque → Capítulo
// Sello tipo widget (logo SEG + obra, fase, especialidad, rubro, bloque, fecha), compacto en vertical.
// Drive: 03 FOTOGRAFIAS / <Fase> / <AAAA-MM Mes> / <Día> / <Bloque> / Fase2_ARQ_Rubro2_001_02dic2026.jpg

const FASE_CARPETA = ['Fase 1 - Diseños iniciales', 'Fase 2 - Construcción', 'Fase 3 - Recepción'];
const BLOQUE_GENERAL = 'General (toda la obra)';
const MESES_CORTOS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const sinTildes = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '');
function abreviatura(esp) {
  const k = sinTildes(esp).toLowerCase();
  if (k.startsWith('arquitect')) return 'ARQ';
  if (k.startsWith('estruct')) return 'EST';
  if (k.startsWith('hidro') || k.startsWith('sanit')) return 'HID';
  if (k.startsWith('electron')) return 'ELN';
  if (k.startsWith('electri')) return 'ELE';
  if (k.startsWith('mecan')) return 'MEC';
  if (k.startsWith('ambient')) return 'AMB';
  if (k.startsWith('general')) return 'GEN';
  return sinTildes(esp).toUpperCase().replace(/[^A-Z0-9]+/g, '').slice(0, 3) || 'GEN';
}
const compacto = (s, max) => (sinTildes(s).split(/[^A-Za-z0-9]+/).filter(Boolean).map(w => w[0].toUpperCase() + w.slice(1).toLowerCase()).join('').slice(0, max || 30)) || 'General';
const fechaArchivo = (d) => String(d.getDate()).padStart(2, '0') + MESES_CORTOS[d.getMonth()] + d.getFullYear();
const limpioCarpeta = (s) => String(s).replace(/[\\/:*?"<>|]+/g, '-').trim();
const tituloEsp = (e) => { e = String(e || '').toLowerCase(); return e.charAt(0).toUpperCase() + e.slice(1); };

S.urlLocal = {};
async function cargarFotosLocales() {
  const claves = await BD.claves('archivos');
  for (const k of claves) {
    if (String(k).indexOf('foto:') !== 0) continue;
    const id = String(k).slice(5);
    if (S.urlLocal[id]) continue;
    const v = await BD.get('archivos', k);
    if (v && v.blob) S.urlLocal[id] = URL.createObjectURL(v.blob);
  }
  Object.keys(S.urlLocal).forEach(id => { const f = tabla('Fotografias').get(id); if (f) f._local = S.urlLocal[id]; });
}

// ---------------------------------------------------------------- Galería (Bloque → Año → Mes)
function vFotos(c, p) {
  if (p[0] === 'nueva') return vCaptura(c);
  vGaleria(c, {});
}
function vGaleria(c, base) {
  const F = S.filtros.fotos = S.filtros.fotos || {};
  const enBloque = base.bid !== undefined;
  const bid = enBloque ? base.bid : (F.b ? +F.b : null);
  const diaDe = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const hoy = diaDe(new Date());
  if (F.dia === undefined) F.dia = hoy;                      // por defecto: fotos del día
  let L = S.fotos.filter(f => (bid === null || f.bid === bid) && (!F.dia || diaDe(f.fecha) === F.dia) && (!F.fase || String(f.fase) === F.fase) && (!F.e || f.especialidad === F.e) && (!F.ym || ymDe(f.fecha) === F.ym) && (!F.usr || norm(f.usuario || '') === norm(F.usr)));
  const autores = [...new Set(S.fotos.map(f => norm(f.usuario || '')).filter(Boolean))].sort((a, b) => nombreUsr(a).localeCompare(nombreUsr(b)));
  if (F.q) { const q = norm(F.q); L = L.filter(f => norm([f.nombre, f.descripcion, f.observacion, f.actividad, f.capitulo, f.rubro, f.responsable].join(' ')).includes(q)); }
  const meses = [...new Set(S.fotos.filter(f => bid === null || f.bid === bid).map(f => ymDe(f.fecha)))].sort().reverse();
  const esps = [...new Set(S.fotos.map(f => f.especialidad).filter(Boolean))].sort();
  // Agrupar Bloque → Año → Mes
  const grupos = new Map();
  L.forEach(f => {
    const kb = f.bid || 0, kd = f.fecha.getFullYear() + '|' + (f.fecha.getMonth());
    if (!grupos.has(kb)) grupos.set(kb, new Map());
    const g = grupos.get(kb); if (!g.has(kd)) g.set(kd, []); g.get(kd).push(f);
  });
  S._galeria = L;
  const nombreB = (id) => id === 0 ? 'General (toda la obra)' : BLOQUE[id] ? BLOQUE[id].nombre : 'Bloque ' + id;
  let h = '';
  [...grupos.keys()].sort((a, b) => (a || 99) - (b || 99)).forEach(kb => {
    h += `<div class="gal-bloque"><h3>${ic('bloque')} ${esc(nombreB(kb))}</h3>`;
    const g = grupos.get(kb);
    [...g.keys()].sort((a, b) => { const [ya, ma] = a.split('|').map(Number), [yb, mb] = b.split('|').map(Number); return yb - ya || mb - ma; }).forEach(kd => {
      const [y, m] = kd.split('|').map(Number);
      h += `<div class="gal-mes"><div class="gal-mes-t"><b>${y}</b> · ${MESES_ES[m]} <span class="nota">${g.get(kd).length} fotos</span></div><div class="galeria">${g.get(kd).map(f => miniFoto(f, L.indexOf(f))).join('')}</div></div>`;
    });
    h += '</div>';
  });
  const nDia = (d) => S.fotos.filter(f => (bid === null || f.bid === bid) && diaDe(f.fecha) === d).length;
  const ayer = diaDe(new Date(Date.now() - 864e5));
  const selDia = `<div class="sel-dia">
      <button class="${F.dia === hoy ? 'activo' : ''}" onclick="S.filtros.fotos.dia='${hoy}';mostrar()">Fotos de hoy <i>${nDia(hoy)}</i></button>
      <button class="${F.dia === ayer ? 'activo' : ''}" onclick="S.filtros.fotos.dia='${ayer}';mostrar()">Ayer <i>${nDia(ayer)}</i></button>
      <label class="${F.dia && F.dia !== hoy && F.dia !== ayer ? 'activo' : ''}">${ic('calendario')}<input type="date" value="${F.dia && F.dia !== hoy && F.dia !== ayer ? F.dia : ''}" max="${hoy}" onchange="S.filtros.fotos.dia=this.value||'${hoy}';mostrar()"></label>
      <button class="${!F.dia ? 'activo' : ''}" onclick="S.filtros.fotos.dia='';mostrar()">Todas las fechas <i>${S.fotos.filter(f => bid === null || f.bid === bid).length}</i></button></div>`;
  if (!L.length && F.dia) h = `<div class="vacio">No hay fotos ${F.dia === hoy ? 'de hoy' : 'del ' + F.dia.split('-').reverse().join('/')}${F.usr || F.e || F.fase || F.b ? ' con estos filtros' : ''}.
    <div class="fila-botones" style="justify-content:center"><button class="btn gris" onclick="S.filtros.fotos.dia='';mostrar()">Ver todas las fechas</button></div></div>`;
  const filtros = selDia + `<div class="filtros">
    <div class="buscar">${ic('buscar')}<input id="q-fotos" placeholder="Buscar por rubro, actividad, observación…" value="${esc(F.q || '')}"></div>
    ${enBloque ? '' : `<select onchange="S.filtros.fotos.b=this.value;mostrar()"><option value="">Todos los bloques</option>${BLOQUES.map(b => `<option value="${b.id}" ${F.b === String(b.id) ? 'selected' : ''}>${b.fuera ? 'EX' : b.id} · ${esc(b.nombre)}</option>`).join('')}<option value="0" ${F.b === '0' ? 'selected' : ''}>General (toda la obra)</option></select>`}
    <select onchange="S.filtros.fotos.fase=this.value;mostrar()"><option value="">Todas las fases</option>${FASES.map((t, i) => `<option value="${i + 1}" ${F.fase === String(i + 1) ? 'selected' : ''}>${t}</option>`).join('')}</select>
    <select onchange="S.filtros.fotos.ym=this.value;mostrar()"><option value="">Todos los meses</option>${meses.map(m => `<option value="${m}" ${F.ym === m ? 'selected' : ''}>${etiquetaMes(m)}</option>`).join('')}</select>
    <select onchange="S.filtros.fotos.e=this.value;mostrar()"><option value="">Todas las especialidades</option>${esps.map(e => `<option ${F.e === e ? 'selected' : ''}>${esc(e)}</option>`).join('')}</select>
    <select onchange="S.filtros.fotos.usr=this.value;mostrar()"><option value="">Fotos de todos los usuarios</option>${autores.map(e => `<option value="${esc(e)}" ${norm(F.usr || '') === e ? 'selected' : ''}>${esc(nombreUsr(e))} (${S.fotos.filter(f => norm(f.usuario || '') === e).length})</option>`).join('')}</select></div>`;
  const pend = S.fotos.filter(f => !f.archivo_id).length;
  c.innerHTML = (enBloque ? '' : migas([['Inicio', 'inicio'], ['Fotografías']])) + `<div class="tarjeta"><h2>Fotografías<span class="der">${L.length} de ${S.fotos.length}${pend ? ` · <b style="color:var(--rojo)">${pend} por subir</b>` : ''}</span></h2><div id="fotos-pend"></div>
    ${S.selFotos ? `<div class="barra-sel"><b>${S.selFotos.size} seleccionada(s)</b>
        <button class="btn mini gris" onclick="${act(() => { L.forEach(f => S.selFotos.add(f.id)); mostrar(); })}">Todas (${L.length})</button>
        <button class="btn mini gris" onclick="${act(() => { S.selFotos.clear(); mostrar(); })}">Ninguna</button>
        <button class="btn mini rojo-btn" onclick="${act(() => eliminarFotos(S.fotos.filter(f => S.selFotos.has(f.id))))}">${ic('borrar')} Eliminar</button>
        <button class="btn mini claro" onclick="${act(() => { S.selFotos = null; mostrar(); })}">Cancelar</button></div>`
      : `<div class="acciones-fotos">${puede('fotos') ? `<button class="btn grande" onclick="${act(() => { S.capturaBloque = bid; ir('fotos/nueva'); })}">${ic('camara')} Tomar fotografía</button>` : ''}
        ${esAdmin() && L.length ? `<button class="btn claro" onclick="${act(() => { S.selFotos = new Set(); mostrar(); })}">${ic('borrar')} Eliminar fotos…</button>` : ''}</div>`}
    ${filtros}${h || `<div class="vacio">${ic('camara')}<div>No hay fotografías con estos filtros.</div></div>`}</div>`;
  avisoFotosPendientes();
  const inp = $('#q-fotos');
  inp.addEventListener('input', debounce(() => { F.q = inp.value; const pos = inp.selectionStart; mostrar(); const n = $('#q-fotos'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } }, 350));
}
function marcarFoto(id, el) {
  if (S.selFotos.has(id)) S.selFotos.delete(id); else S.selFotos.add(id);
  el.classList.toggle('marcada', S.selFotos.has(id));
  const b = $('.barra-sel b'); if (b) b.textContent = S.selFotos.size + ' seleccionada(s)';
}
/** Solo el administrador: quita las fotos de la app y envía sus archivos a la papelera de Drive (recuperables 30 días). */
async function eliminarFotos(lista) {
  if (!esAdmin()) return aviso('Solo el administrador puede eliminar fotografías');
  if (!lista.length) return aviso('No hay fotos seleccionadas');
  if (!confirm(`¿Eliminar ${lista.length === 1 ? 'esta fotografía' : lista.length + ' fotografías'}?\n\nSe quitarán de la app en todos los equipos y los archivos irán a la papelera de Drive (se pueden recuperar durante 30 días).`)) return;
  for (const f of lista) {
    await eliminarReg('Fotografias', f.id);
    await BD.del('fotos', f.id); await BD.del('archivos', 'foto:' + f.id);
  }
  S.selFotos = null; cerrarModal(); prepararFotos(); mostrar();
  aviso(lista.length === 1 ? 'Fotografía eliminada' : lista.length + ' fotografías eliminadas', 2500);
  programarSync();
}
const ymDe = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
function etiquetaMes(ym) { const [y, m] = ym.split('-'); return MESES_ES[+m - 1] + ' ' + y; }
const esAdmin = () => !!(S.yo && S.yo.rol === 'Administrador');
function miniFoto(f, i) {
  if (S.selFotos) return `<div class="foto ${S.selFotos.has(f.id) ? 'marcada' : ''}" onclick="marcarFoto('${f.id}', this)"><img loading="lazy" src="${urlFoto(f, 360)}" alt=""><span class="marca">${ic('ok')}</span>
    <div class="pie"><b>${f.fecha.toLocaleDateString('es-EC')} ${f.fecha.toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit' })}</b>${f.fase == 2 && f.rubro ? `Rubro N° ${esc(f.rubro)} · ` : ''}<span>${esc(f.especialidad || '')}</span></div></div>`;
  return `<div class="foto" onclick="verFoto(${i})"><img loading="lazy" src="${urlFoto(f, 360)}" alt="">${f.archivo_id ? '' : `<span class="pend" title="Pendiente de subir">${ic('nube')}</span>`}
    <div class="pie"><b>${f.fecha.toLocaleDateString('es-EC')} ${f.fecha.toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit' })}</b>${f.fase == 2 && f.rubro ? `Rubro N° ${esc(f.rubro)} · ` : ''}<span>${esc(f.especialidad || '')}</span>${f.usuario ? `<span class="autor">${ic('usuario')} ${esc(nombreUsr(f.usuario))}</span>` : ''}</div></div>`;
}

// ---------------------------------------------------------------- Visor de foto con datos y notas
function verFoto(i) {
  const L = S._galeria || S.fotos; const f = L[i]; if (!f) return;
  S._vf = i;
  const notas = (S.notas || []).filter(n => n.origen === 'foto' && n.origen_id === f.id);
  const ub = f.lat && f.lng ? `<a href="https:${'/'}/www.google.com/maps?q=${f.lat},${f.lng}" target="_blank" rel="noopener">${(+f.lat).toFixed(5)}, ${(+f.lng).toFixed(5)}</a>` : '—';
  const dato = (k, v) => v ? `<div>${k}</div><div>${v}</div>` : '';
  modal(esc(f.nombre || 'Fotografía'), esc(FASES[(f.fase || 2) - 1] || ''), `
    <div class="visor-foto"><img src="${urlFoto(f, 1600)}" alt="" onclick="window.open(this.src,'_blank')">
      ${L.length > 1 ? `<button class="vf-ant" onclick="verFoto(${(i - 1 + L.length) % L.length})">${ic('izq')}</button><button class="vf-sig" onclick="verFoto(${(i + 1) % L.length})">${ic('der')}</button>` : ''}</div>
    <div class="datos-bloque" style="margin-top:12px">
      ${dato('Fecha', f.fecha.toLocaleString('es-EC'))}${dato('Bloque', esc(f.bloque))}${dato('Especialidad', esc(f.especialidad))}
      ${dato('Rubro', f.rubro ? 'N° ' + esc(f.rubro) + (f.rub ? ' · ' + esc(f.rub.d) : '') : '')}${dato('Capítulo', esc(f.capitulo))}
      ${dato('Actividad', esc(f.actividad))}${dato('Descripción', esc(f.descripcion))}${dato('Observación', esc(f.observacion))}
      ${dato('Avance', f.avance !== null && f.avance !== '' && f.avance !== undefined ? esc(f.avance) + '%' : '')}${dato('Responsable', esc(f.responsable))}${dato('Tomada por', f.usuario ? esc(nombreUsr(f.usuario)) + ' <span class="nota">' + esc(f.usuario) + '</span>' : '')}
      <div>Ubicación</div><div>${ub}</div><div>Carpeta</div><div class="nota">${esc(f.carpeta || '(pendiente de subir)')}</div>
    </div>
    <div class="fila-botones">
      ${puede('fotos') ? `<button class="btn gris" onclick="${act(() => editarDatosFoto(f))}">${ic('lapiz')} Editar datos</button>` : ''}
      <button class="btn gris" onclick="${act(() => bajarFoto(f))}">${ic('bajar')} Descargar</button>
      ${esAdmin() ? `<button class="btn claro" onclick="${act(() => eliminarFotos([f]))}">${ic('borrar')} Eliminar</button>` : ''}
      ${f.archivo_id ? `<button class="btn wa" onclick="${act(() => compartirWhatsApp(textoFoto(f) + '\n' + urlVer(f.archivo_id)))}">${ic('whatsapp')} WhatsApp</button><button class="btn claro" onclick="abrirUrl('${urlVer(f.archivo_id)}')">${ic('abrir')} Drive</button>` : ''}
    </div>
    <div class="tit-sec">Notas sobre la fotografía (${notas.length})</div>
    ${notas.map(n => itemNota(n)).join('') || '<div class="nota">Sin notas.</div>'}
    ${puede('notas') ? `<button class="btn claro" onclick="${act(() => nuevaNotaFoto(f))}">${ic('agregar')} Agregar nota</button>` : ''}`, 760);
}
function textoFoto(f) {
  return `📷 *${S.cfg.obra}* — ${FASES[(f.fase || 2) - 1]}\n${f.bloque || ''} · ${f.especialidad || ''}${f.rubro ? '\nRubro N° ' + f.rubro + (f.rub ? ' — ' + f.rub.d : '') : ''}${f.capitulo ? '\nCapítulo: ' + f.capitulo : ''}\n${f.fecha.toLocaleString('es-EC')}${f.actividad ? '\nActividad: ' + f.actividad : ''}${f.observacion ? '\nObservación: ' + f.observacion : ''}`;
}
async function bajarFoto(f) {
  const v = await BD.get('archivos', 'foto:' + f.id);
  if (v && v.blob) return bajarBlob(v.blob, f.nombre || 'foto.jpg');
  if (f.archivo_id) abrirUrl(urlBajar(f.archivo_id));
}
function compartirWhatsApp(texto) { window.open('https:' + '/' + '/wa.me/?text=' + encodeURIComponent(texto), '_blank'); }

function formDatosFoto(d) {
  return `<div class="form-rejilla">
    <label class="ancho">Actividad realizada<input id="fd-act" value="${esc(d.actividad || '')}" placeholder="Ej.: Colocación de cerámica en baños"></label>
    <label class="ancho">Descripción<textarea id="fd-desc" rows="2">${esc(d.descripcion || '')}</textarea></label>
    <label class="ancho">Observación<textarea id="fd-obs" rows="2">${esc(d.observacion || '')}</textarea></label>
    <label>Porcentaje de avance (%)<input id="fd-av" type="number" min="0" max="100" step="1" value="${esc(d.avance === null || d.avance === undefined ? '' : d.avance)}"></label>
    <label>Responsable<input id="fd-resp" value="${esc(d.responsable || (S.yo && S.yo.nombre) || '')}"></label></div>`;
}
function leerDatosFoto() {
  const av = $('#fd-av').value;
  return { actividad: $('#fd-act').value.trim(), descripcion: $('#fd-desc').value.trim(), observacion: $('#fd-obs').value.trim(), avance: av === '' ? '' : Math.max(0, Math.min(100, +av)), responsable: $('#fd-resp').value.trim() };
}
function editarDatosFoto(f) {
  modal('Editar datos de la foto', esc(f.nombre || ''), formDatosFoto(f) + `<div class="fila-botones"><button class="btn" onclick="${act(async () => {
    Object.assign(f, leerDatosFoto());
    const reg = tabla('Fotografias').get(f.id); Object.assign(reg, leerDatosFoto());
    await guardarReg('Fotografias', reg); cerrarModal(); prepararFotos(); mostrar(); aviso('Datos guardados');
  })}">${ic('guardar')} Guardar</button></div>`, 560);
}

// ---------------------------------------------------------------- Captura (selección de fase como la app de fotos)
function opcionesFoto() {
  const D = S.datos;
  const bloques = D.bloques.filter((b, i) => S.R.some(r => r.bx === b));
  return { bloques: bloques };
}
function vCaptura(c) {
  if (!puede('fotos')) { c.innerHTML = '<div class="tarjeta"><div class="vacio">Su rol no permite tomar fotografías.</div></div>'; return; }
  const C = S.cap = S.cap || { fase: 2 };
  if (S.capturaBloque && !C.bloque) { const nb = S.datos.bloques.find((b, i) => S.bloqueDeExcel[i] === S.capturaBloque); if (nb) C.bloque = nb; }
  S.capturaBloque = null;
  const { bloques } = opcionesFoto();
  const R = S.R;
  const espsDe = (bl) => [...new Set(R.filter(r => !bl || bl === BLOQUE_GENERAL || r.bx === bl).map(r => r.e))];
  let pasos = `<div class="paso"><div class="paso-n">1</div><div class="paso-c"><label>Fase</label><div class="chips-fase">${FASES.map((t, i) => `<button class="${C.fase === i + 1 ? 'activo' : ''}" onclick="${act(() => { S.cap = { fase: i + 1, bloque: C.bloque }; mostrar(); })}"><b>Fase ${i + 1}</b><span>${['Diseños iniciales', 'Construcción', 'Recepción'][i]}</span></button>`).join('')}</div></div></div>`;
  const sel = (k, ops, ph) => `<select id="cap-${k}" onchange="${act(() => { C[k] = $('#cap-' + k).value; if (k === 'bloque') { C.esp = ''; C.rubro = ''; C.cap = ''; } if (k === 'esp') C.rubro = ''; mostrar(); })}"><option value="">${ph}</option>${ops.map(o => `<option ${C[k] === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
  const bl = C.fase === 1 ? [BLOQUE_GENERAL].concat(bloques) : bloques;
  pasos += `<div class="paso"><div class="paso-n">2</div><div class="paso-c"><label>Bloque</label>${sel('bloque', bl, 'Elija el bloque…')}</div></div>`;
  if (C.fase === 1 && C.bloque) pasos += `<div class="paso"><div class="paso-n">3</div><div class="paso-c"><label>Especialidad</label>${sel('esp', ['GENERAL'].concat(S.datos.especialidades), 'Elija la especialidad…')}</div></div>`;
  if (C.fase === 2 && C.bloque) {
    pasos += `<div class="paso"><div class="paso-n">3</div><div class="paso-c"><label>Especialidad</label>${sel('esp', espsDe(C.bloque), 'Elija la especialidad…')}</div></div>`;
    if (C.esp) {
      const lista = R.filter(r => r.bx === C.bloque && r.e === C.esp);
      const q = norm(C.qr || '');
      const vis = lista.filter(r => !q || norm(r.of + ' ' + r.d + ' ' + r.c).includes(q));
      pasos += `<div class="paso"><div class="paso-n">4</div><div class="paso-c"><label>Rubro (${lista.length})</label>
        <div class="buscar">${ic('buscar')}<input id="cap-qr" placeholder="Buscar N° o descripción…" value="${esc(C.qr || '')}"></div>
        <div class="lista-rubros">${vis.slice(0, 300).map(r => `<div class="${String(C.rubro) === String(r.of) ? 'sel' : ''}" onclick="${act(() => { C.rubro = String(r.of); mostrar(); })}"><b>Rubro N° ${r.of}</b> ${esc(r.d)}<span>${esc(r.c)} · ${esc(r.u)}</span></div>`).join('') || '<div class="nota">Sin coincidencias</div>'}</div></div></div>`;
    }
  }
  if (C.fase === 3 && C.bloque) {
    const caps = [...new Set(R.filter(r => r.bx === C.bloque).map(r => r.c))];
    pasos += `<div class="paso"><div class="paso-n">3</div><div class="paso-c"><label>Capítulo</label>${sel('cap', caps, 'Elija el capítulo…')}</div></div>`;
  }
  const listo = seleccionFoto();
  c.innerHTML = migas([['Inicio', 'inicio'], ['Fotografías', 'fotos'], ['Nueva fotografía']]) + `<div class="captura-rejilla">
    <div class="tarjeta"><h2>Nueva fotografía</h2>${pasos}
      <details class="mas-datos"${C.abierto ? ' open' : ''} ontoggle="S.cap.abierto=this.open"><summary>Datos de la foto (opcional): actividad, observación, % de avance, responsable</summary>${formDatosFoto(C.datos || {})}</details>
      <label class="check"><input type="checkbox" id="cap-gps" ${LS.get('gps') === '0' ? '' : 'checked'} onchange="LS.set('gps',this.checked?'1':'0')"> Guardar ubicación GPS</label>
      <div class="botones-captura">
        <label class="btn grande ${listo ? '' : 'deshab'}">${ic('camara')} Tomar foto<input type="file" accept="image/*" capture="environment" id="cap-cam" ${listo ? '' : 'disabled'} hidden></label>
        <label class="btn grande gris ${listo ? '' : 'deshab'}">${ic('galeria')} Desde galería<input type="file" accept="image/*" multiple id="cap-gal" ${listo ? '' : 'disabled'} hidden></label>
      </div>
      ${listo ? '' : '<div class="nota">Complete la selección para habilitar la cámara.</div>'}</div>
    <div class="tarjeta"><h2>Vista previa del sello</h2><canvas id="cap-prev" class="prev-sello"></canvas>
      ${listo ? `<div class="nota">Se guardará como <b>${esc(listo.base)}_###_${fechaArchivo(new Date())}.jpg</b><br>en Drive: 03 FOTOGRAFIAS / ${esc(carpetasFoto(listo, new Date()).join(' / '))}</div>` : ''}</div></div>`;
  const qr = $('#cap-qr');
  if (qr) qr.addEventListener('input', debounce(() => { C.qr = qr.value; const pos = qr.selectionStart; mostrar(); const n = $('#cap-qr'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } }, 300));
  $$('#fd-act,#fd-desc,#fd-obs,#fd-av,#fd-resp').forEach(el => el.addEventListener('input', () => { C.datos = leerDatosFoto(); }));
  pintarPrevia();
  const alElegir = (inp) => inp && inp.addEventListener('change', () => { const fs = [...inp.files]; inp.value = ''; if (fs.length) procesarArchivos(fs, inp.id === 'cap-gal'); });
  alElegir($('#cap-cam')); alElegir($('#cap-gal'));
}

/** Devuelve la selección completa (o null): datos del sello, base del nombre y metadatos. */
function seleccionFoto() {
  const C = S.cap || {};
  if (!C.bloque) return null;
  const gen = C.bloque === BLOQUE_GENERAL;
  const iB = S.datos.bloques.indexOf(C.bloque);
  const bid = gen ? 0 : (S.bloqueDeExcel[iB] || 0);
  const bloque = gen ? 'General' : C.bloque;
  if (C.fase === 1) {
    if (!C.esp) return null;
    return { fase: 1, bloque, bid, esp: C.esp, sello: { l1: C.esp, l2: '', l3: bloque }, base: 'Fase1_' + abreviatura(C.esp) };
  }
  if (C.fase === 2) {
    const r = C.rubro && S.porOf[C.rubro];
    if (!C.esp || !r) return null;
    return { fase: 2, bloque, bid, esp: r.e, rubro: r.of, cap: r.c, r, sello: { l1: r.e, l2: 'Rubro N° ' + r.of, l3: bloque }, base: 'Fase2_' + abreviatura(r.e) + '_Rubro' + String(r.of).replace(/[^A-Za-z0-9]/g, '') };
  }
  if (C.fase === 3) {
    if (!C.cap) return null;
    const r = S.R.find(x => x.bx === C.bloque && x.c === C.cap);
    const esp = r ? r.e : '';
    return { fase: 3, bloque, bid, esp, cap: C.cap, sello: { l1: bloque, l2: C.cap, l3: C.cap === tituloEsp(esp) ? '' : tituloEsp(esp) }, base: 'Fase3_' + abreviatura(esp) + '_' + compacto(C.cap) };
  }
  return null;
}
function carpetasFoto(s, d) {
  const mes = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + ' ' + MESES_ES[d.getMonth()];
  return [FASE_CARPETA[s.fase - 1], mes, String(d.getDate()).padStart(2, '0'), limpioCarpeta(s.bloque)];
}
function siguienteCorrelativo(base, d) {
  const sufijo = '_' + fechaArchivo(d) + '.jpg';
  let max = 0;
  registros('Fotografias').forEach(f => {
    const n = String(f.nombre || '');
    if (n.indexOf(base + '_') === 0 && n.endsWith(sufijo)) { const k = parseInt(n.slice(base.length + 1), 10); if (k > max) max = k; }
  });
  return String(max + 1).padStart(3, '0');
}

let _logo = null;
function logoImg() {
  if (_logo) return Promise.resolve(_logo);
  return new Promise(ok => { const i = new Image(); i.onload = () => { _logo = i; ok(i); }; i.onerror = () => ok(null); i.src = IMG_LOGO; });
}
async function pintarPrevia() {
  const cv = $('#cap-prev'); if (!cv) return;
  const s = seleccionFoto() || { fase: (S.cap || {}).fase || 2, sello: { l1: 'ESPECIALIDAD', l2: 'Rubro N° —', l3: 'Bloque —' } };
  cv.width = 1200; cv.height = 900;
  const x = cv.getContext('2d');
  const g = x.createLinearGradient(0, 0, 1200, 900); g.addColorStop(0, '#8aa3b8'); g.addColorStop(1, '#5d6d5a');
  x.fillStyle = g; x.fillRect(0, 0, 1200, 900);
  x.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 9; i++) x.fillRect(i * 140, 300 + (i % 3) * 40, 90, 600);
  estampar(cv, datosSello(s, new Date()), await logoImg());
}
function datosSello(s, d) {
  const f = String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear() + ' · ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  return { membrete: S.cfg.obra || 'Unidad Educativa Aloag', fase: FASES[s.fase - 1], l1: s.sello.l1, l2: s.sello.l2, l3: s.sello.l3, fecha: f };
}

/** Sello tipo widget (mismo diseño que la app Android). */
function estampar(cv, d, logo) {
  const c = cv.getContext('2d');
  const w = cv.width, h = cv.height, base = Math.min(w, h), vertical = h > w;
  const k = vertical ? 0.72 : 0.88, e = vertical ? 0.45 : 0.7;
  const margen = base * 0.03, ip = base * 0.022 * e, barra = base * 0.011, radio = base * 0.022;
  const rojo = 'rgb(215,25,32)';
  const fuente = (tam, negrita) => (negrita ? 'bold ' : '') + Math.round(tam * k) + 'px Roboto, "Segoe UI", Arial, sans-serif';
  const P = {
    mem: [fuente(base * 0.036, true), 'rgb(40,40,40)'], fase: [fuente(base * 0.024, true), '#fff'], l1: [fuente(base * 0.044, true), 'rgb(255,213,79)'],
    l2: [fuente(base * 0.042, true), '#fff'], l3: [fuente(base * 0.030, false), 'rgb(230,230,230)'], fec: [fuente(base * 0.029, true), '#fff']
  };
  const tamDe = (p) => parseInt(p[0].match(/(\d+)px/)[1], 10);
  const medir = (t, p) => { c.font = p[0]; return c.measureText(t).width; };
  const cortar = (t, p, ancho, max) => {
    c.font = p[0];
    const pal = String(t).split(/\s+/), out = [];
    let lin = '';
    for (let i = 0; i < pal.length; i++) {
      const prueba = lin ? lin + ' ' + pal[i] : pal[i];
      if (c.measureText(prueba).width <= ancho) { lin = prueba; continue; }
      if (lin) out.push(lin); lin = pal[i];
      if (out.length === max) break;
    }
    if (out.length < max && lin) out.push(lin);
    if (out.length > max) out.length = max;
    const todo = out.join(' ').length < String(t).length;
    if (out.length && (todo || c.measureText(out[out.length - 1]).width > ancho)) {
      let u = out[out.length - 1];
      while (u.length > 1 && c.measureText(u + '…').width > ancho) u = u.slice(0, -1);
      out[out.length - 1] = todo ? u.replace(/\s+$/, '') + '…' : u;
    }
    return out;
  };
  const fase = String(d.fase || '').toUpperCase();
  const lineas = [[String(d.l1 || '').toUpperCase(), P.l1, 1], [d.l2, P.l2, 1], [d.l3, P.l3, 2]].filter(x => String(x[0] || '').trim());
  const altoCab = base * 0.08 * (vertical ? 0.8 : 0.9);
  const altoLogo = altoCab * 0.74;
  const anchoLogo = logo ? altoLogo * logo.width / logo.height : 0;
  const hueco = logo ? base * 0.016 * k : 0;
  const anchoMem = anchoLogo + hueco + medir(d.membrete, P.mem);
  const chipPad = base * 0.009 * k;
  const anchoChip = fase ? medir(fase, P.fase) + 2 * chipPad : 0;
  const necesario = Math.max(...lineas.map(l => medir(l[0], l[1])), medir(d.fecha, P.fec), anchoMem, anchoChip) + 2 * ip + barra;
  const ancho = Math.min(w - 2 * margen, Math.max(base * (vertical ? 0.40 : 0.42), necesario));
  const anchoTexto = ancho - 2 * ip - barra;
  const bloques = lineas.map(l => ({ t: cortar(l[0], l[1], anchoTexto, l[2]), p: l[1] }));
  const altoLinea = (p) => tamDe(p) * 1.18;
  const altoChip = fase ? tamDe(P.fase) * 1.18 + chipPad * 0.9 : 0;
  const sep = base * 0.008 * e, sepLinea = base * 0.018 * e;
  const altoCuerpo = ip + (fase ? altoChip + sep * 1.5 : 0) + bloques.reduce((s, b) => s + b.t.length * altoLinea(b.p), 0) + sep * (bloques.length - 1) + 2 * sepLinea + altoLinea(P.fec) + ip;
  const izq = margen, der = margen + ancho, abajo = h - margen, arriba = abajo - altoCuerpo - altoCab;
  const caja = () => { c.beginPath(); if (c.roundRect) c.roundRect(izq, arriba, ancho, abajo - arriba, radio); else c.rect(izq, arriba, ancho, abajo - arriba); };
  c.save(); c.shadowColor = 'rgba(0,0,0,.43)'; c.shadowBlur = base * 0.018; c.shadowOffsetY = base * 0.005; c.fillStyle = 'rgba(0,0,0,.235)'; caja(); c.fill(); c.restore();
  c.save(); caja(); c.clip();
  c.fillStyle = 'rgba(255,255,255,.882)'; c.fillRect(izq, arriba, ancho, altoCab);
  let x = izq + barra + ip;
  if (logo) { const ly = arriba + (altoCab - altoLogo) / 2; c.drawImage(logo, x, ly, anchoLogo, altoLogo); x += anchoLogo + hueco; c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x - hueco / 2 - 1, arriba + altoCab * 0.22, 2, altoCab * 0.56); }
  c.font = P.mem[0]; c.fillStyle = P.mem[1]; c.textBaseline = 'middle';
  c.fillText(cortar(d.membrete, P.mem, der - ip - x, 1)[0] || '', x, arriba + altoCab / 2);
  const top = arriba + altoCab;
  c.fillStyle = 'rgba(18,18,18,.59)'; c.fillRect(izq, top, ancho, abajo - top);
  c.fillStyle = rojo; c.fillRect(izq, arriba, barra, abajo - arriba);
  x = izq + barra + ip; let y = top + ip;
  c.textBaseline = 'top';
  if (fase) {
    const aw = Math.min(medir(fase, P.fase), anchoTexto - 2 * chipPad) + 2 * chipPad;
    c.fillStyle = rojo; c.beginPath(); if (c.roundRect) c.roundRect(x, y, aw, altoChip, altoChip / 2); else c.rect(x, y, aw, altoChip); c.fill();
    c.font = P.fase[0]; c.fillStyle = '#fff'; c.textBaseline = 'middle'; c.fillText(cortar(fase, P.fase, anchoTexto - 2 * chipPad, 1)[0], x + chipPad, y + altoChip / 2); c.textBaseline = 'top';
    y += altoChip + sep * 1.5;
  }
  bloques.forEach(b => { c.font = b.p[0]; c.fillStyle = b.p[1]; b.t.forEach(t => { c.fillText(t, x, y + tamDe(b.p) * 0.09); y += altoLinea(b.p); }); y += sep; });
  y += sepLinea - sep;
  c.fillStyle = 'rgba(255,255,255,.43)'; c.fillRect(x, y, anchoTexto, Math.max(2, base * 0.0022));
  y += sepLinea;
  c.font = P.fec[0]; c.fillStyle = '#fff'; c.fillText(d.fecha, x, y + tamDe(P.fec) * 0.09);
  c.restore();
}

// ---------------------------------------------------------------- Procesar: editor de dibujo → sello → guardar → cola de subida
async function procesarArchivos(archivos, deGaleria) {
  const s = seleccionFoto(); if (!s) return;
  const datos = $('#fd-act') ? leerDatosFoto() : {};
  let pos = null;
  if ($('#cap-gps') && $('#cap-gps').checked && navigator.geolocation) {
    pos = await new Promise(ok => navigator.geolocation.getCurrentPosition(p => ok({ lat: p.coords.latitude, lng: p.coords.longitude }), () => ok(null), { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }));
  }
  for (let i = 0; i < archivos.length; i++) {
    const a = archivos[i];
    let img;
    try { img = await cargarImagen(a); } catch (e) { aviso('No se pudo leer la imagen ' + a.name); continue; }
    const fecha = deGaleria && a.lastModified ? new Date(a.lastModified) : new Date();
    const r = await editorFoto(img, archivos.length > 1 ? `Foto ${i + 1} de ${archivos.length}` : '');
    if (!r) continue;
    await guardarFoto(r, s, Object.assign({}, datos, r.datos || {}), fecha, pos);
  }
  S.cap.datos = {};
  prepararFotos();
  if (rutaActual() === 'fotos/nueva') mostrar();
}
function cargarImagen(archivo) {
  if (window.createImageBitmap) return createImageBitmap(archivo, { imageOrientation: 'from-image' }).catch(() => cargarImagenEl(archivo));
  return cargarImagenEl(archivo);
}
function cargarImagenEl(archivo) {
  return new Promise((ok, mal) => { const u = URL.createObjectURL(archivo); const i = new Image(); i.onload = () => ok(i); i.onerror = mal; i.src = u; });
}

/** Editor para dibujar sobre la foto: lápiz, flecha, círculo, nube, texto. Devuelve el lienzo final o null. */
function editorFoto(img, titulo) {
  return new Promise(resolver => {
    const lado = 2560, sc = Math.min(1, lado / Math.max(img.width, img.height));
    const W = Math.round(img.width * sc), H = Math.round(img.height * sc);
    const ed = document.createElement('div'); ed.id = 'editor';
    ed.innerHTML = `<div class="ed-barra"><button data-h="lapiz" class="activo" title="Lápiz">${ic('lapiz')}</button><button data-h="flecha" title="Flecha">${ic('flecha')}</button>
      <button data-h="circulo" title="Círculo">${ic('circulo')}</button><button data-h="nube" title="Nube de observación">${ic('nubeo')}</button><button data-h="texto" title="Texto">${ic('texto')}</button>
      <span class="ed-col">${['#E30613', '#FFD54F', '#FFFFFF', '#111111', '#1E9E4A'].map((col, i) => `<i data-c="${col}" class="${i ? '' : 'activo'}" style="background:${col}"></i>`).join('')}</span>
      <button data-a="deshacer" title="Deshacer">${ic('deshacer')}</button><span class="ed-tit">${esc(titulo)}</span>
      <button data-a="cancelar" class="ed-txt">Cancelar</button><button data-a="guardar" class="ed-txt prim">${ic('guardar')} Guardar foto</button></div>
      <div class="ed-lienzo"><canvas></canvas></div><div class="ed-ayuda">Dibuje para marcar la foto (opcional) y pulse «Guardar foto». El sello se agrega al guardar.</div>`;
    document.body.appendChild(ed);
    const cv = $('canvas', ed); cv.width = W; cv.height = H;
    const cx = cv.getContext('2d');
    const trazos = [];
    let herr = 'lapiz', color = '#E30613', act = null;
    const grosor = Math.max(4, Math.min(W, H) * 0.006);
    const redibujar = () => { cx.drawImage(img, 0, 0, W, H); trazos.forEach(t => dibujarTrazo(cx, t, grosor)); if (act) dibujarTrazo(cx, act, grosor); };
    redibujar();
    const punto = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
    cv.addEventListener('pointerdown', e => {
      e.preventDefault(); cv.setPointerCapture(e.pointerId);
      const p = punto(e);
      if (herr === 'texto') {
        const t = prompt('Texto a colocar en la foto:'); if (t) { trazos.push({ h: 'texto', c: color, p: [p], t: t }); redibujar(); }
        return;
      }
      act = { h: herr, c: color, p: [p, p] };
    });
    cv.addEventListener('pointermove', e => { if (!act) return; const p = punto(e); if (act.h === 'lapiz') act.p.push(p); else act.p[1] = p; redibujar(); });
    const soltar = () => { if (act) { trazos.push(act); act = null; redibujar(); } };
    cv.addEventListener('pointerup', soltar); cv.addEventListener('pointercancel', soltar);
    ed.addEventListener('click', e => {
      const b = e.target.closest('button,[data-c]'); if (!b) return;
      if (b.dataset.h) { herr = b.dataset.h; $$('[data-h]', ed).forEach(x => x.classList.toggle('activo', x === b)); }
      if (b.dataset.c) { color = b.dataset.c; $$('[data-c]', ed).forEach(x => x.classList.toggle('activo', x === b)); }
      if (b.dataset.a === 'deshacer') { trazos.pop(); redibujar(); }
      if (b.dataset.a === 'cancelar') { ed.remove(); resolver(null); }
      if (b.dataset.a === 'guardar') { ed.remove(); resolver({ lienzo: cv, anotada: trazos.length > 0 }); }
    });
  });
}
function dibujarTrazo(c, t, g) {
  c.save(); c.strokeStyle = t.c; c.fillStyle = t.c; c.lineWidth = g; c.lineCap = 'round'; c.lineJoin = 'round';
  c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = g * 0.8;
  const [a, b] = t.p;
  if (t.h === 'lapiz') { c.beginPath(); t.p.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); }
  if (t.h === 'flecha') {
    c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), L = g * 5;
    c.beginPath(); c.moveTo(b[0], b[1]); c.lineTo(b[0] - L * Math.cos(ang - 0.45), b[1] - L * Math.sin(ang - 0.45)); c.lineTo(b[0] - L * Math.cos(ang + 0.45), b[1] - L * Math.sin(ang + 0.45)); c.closePath(); c.fill();
  }
  if (t.h === 'circulo') { c.beginPath(); c.ellipse((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.abs(b[0] - a[0]) / 2 + 1, Math.abs(b[1] - a[1]) / 2 + 1, 0, 0, Math.PI * 2); c.stroke(); }
  if (t.h === 'nube' || t.h === 'rect') trazarNube(c, Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]), g * 4, t.h === 'rect');
  if (t.h === 'texto') {
    const tam = g * 6; c.font = 'bold ' + tam + 'px Roboto, Arial, sans-serif'; c.textBaseline = 'top';
    c.shadowBlur = 0; c.lineWidth = tam * 0.16; c.strokeStyle = t.c === '#111111' ? '#fff' : 'rgba(0,0,0,.8)'; c.strokeText(t.t, a[0], a[1]); c.fillText(t.t, a[0], a[1]);
  }
  c.restore();
}
/** Nube de revisión (contorno con arcos) o rectángulo. */
function trazarNube(c, x, y, w, h, r, recto) {
  if (recto) { c.strokeRect(x, y, w, h); return; }
  r = Math.max(4, Math.min(r, Math.min(w, h) / 2));
  const lado = (x1, y1, x2, y2) => {
    const L = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.round(L / (r * 1.6)));
    const ang = Math.atan2(y2 - y1, x2 - x1);
    for (let i = 0; i < n; i++) {
      const cxp = x1 + (x2 - x1) * (i + 0.5) / n, cyp = y1 + (y2 - y1) * (i + 0.5) / n, rr = L / n / 2;
      c.arc(cxp, cyp, rr, ang + Math.PI, ang + 2 * Math.PI);
    }
  };
  c.beginPath(); lado(x, y, x + w, y); lado(x + w, y, x + w, y + h); lado(x + w, y + h, x, y + h); lado(x, y + h, x, y); c.stroke();
}

async function guardarFoto(r, s, datos, fecha, pos) {
  const cv = r.lienzo;
  estampar(cv, datosSello(s, fecha), await logoImg());
  const blob = await new Promise(ok => cv.toBlob(ok, 'image/jpeg', 0.88));
  const id = uid();
  const nombre = s.base + '_' + siguienteCorrelativo(s.base, fecha) + '_' + fechaArchivo(fecha) + '.jpg';
  const carpetas = carpetasFoto(s, fecha);
  const reg = {
    id, archivo_id: '', nombre, carpeta: '', fase: s.fase, bloque_id: s.bid, bloque: s.bloque, especialidad: s.fase === 1 && s.esp === 'GENERAL' ? 'GENERAL' : s.esp,
    rubro: s.rubro || '', capitulo: s.cap || '', descripcion: datos.descripcion || (s.r ? s.r.d : ''), observacion: datos.observacion || '', actividad: datos.actividad || '',
    avance: datos.avance === undefined ? '' : datos.avance, responsable: datos.responsable || (S.yo && S.yo.nombre) || '', fecha: fecha.getTime(),
    lat: pos ? pos.lat : '', lng: pos ? pos.lng : '', usuario: S.yo.email, anotada: r.anotada ? 'SI' : ''
  };
  await BD.put('archivos', { blob, nombre, t: Date.now() }, 'foto:' + id);
  S.urlLocal[id] = URL.createObjectURL(blob); reg._local = S.urlLocal[id];
  await BD.put('fotos', { id, nombre, carpetas, reg: Object.assign({}, reg, { _local: undefined }) }, id);
  await guardarReg('Fotografias', reg, true);
  contarPendientes(); programarSync(1500);
  aviso('Foto guardada: ' + nombre + (navigator.onLine ? '. Subiendo a Drive…' : '. Se subirá cuando haya internet.'), 3500);
}

/** Sube al Drive las fotos guardadas en el equipo. Si una falla, sigue con las demás y guarda el motivo. */
async function subirFotosPendientes() {
  const ids = await BD.claves('fotos'); let subidas = 0, fallas = 0, ultimoError = '';
  for (const id of ids) {
    const p = await BD.get('fotos', id), arch = await BD.get('archivos', 'foto:' + id);
    if (!p) continue;
    if (!arch || !arch.blob) { await BD.del('fotos', id); continue; }              // sin imagen no hay nada que subir
    let reg = tabla('Fotografias').get(id);
    if (!reg && p.reg) { reg = p.reg; await guardarReg('Fotografias', reg, true); }  // se recupera el registro si se perdió
    if (!reg) reg = { id, nombre: p.nombre, fecha: arch.t || Date.now(), usuario: S.yo.email };
    if (reg.eliminado) { await BD.del('fotos', id); continue; }
    if (!navigator.onLine) break;
    try {
      const res = await api('subirFoto', { nombre: p.nombre, carpetas: p.carpetas, datos: await aBase64(arch.blob), registro: limpiarReg(reg) });
      const nuevo = Object.assign({}, reg, res.registro, { _local: reg._local });
      tabla('Fotografias').set(id, nuevo); await BD.put('reg', nuevo, 'Fotografias|' + id);
      await BD.del('fotos', id); subidas++;
    } catch (e) {
      fallas++; ultimoError = e.message || String(e);
      await BD.put('fotos', Object.assign(p, { error: ultimoError, intentos: (p.intentos || 0) + 1, ultimo: Date.now() }), id);
      if (/permiso|sesi[oó]n|token|vencid/i.test(ultimoError)) break;               // no tiene sentido seguir intentando
    }
  }
  S.fotosPend = (await BD.claves('fotos')).length; S.errFotos = S.fotosPend ? ultimoError : '';
  if (fallas && subidas === 0) aviso('No se pudieron subir ' + S.fotosPend + ' foto(s) al Drive: ' + ultimoError, 7000);
  if (subidas) prepararFotos();
}
/** Aviso en Fotografías cuando hay fotos de este equipo que aún no llegan al Drive. */
async function avisoFotosPendientes() {
  const ps = (await BD.todos('fotos')) || [];
  const caja = $('#fotos-pend'); if (!caja) return;
  if (!ps.length) { caja.innerHTML = ''; return; }
  const err = ps.map(p => p.error).filter(Boolean).pop();
  caja.innerHTML = `<div class="aviso-pend">${ic('nube')}<div><b>${ps.length} foto(s) de este equipo aún no se suben al Drive.</b>
    <div class="nota">${err ? 'Motivo: ' + esc(err) + (/permiso/i.test(err) ? ' Pida al administrador que active «Fotos» en su cargo; las fotos se subirán solas.' : '') : navigator.onLine ? 'Se están subiendo…' : 'Se subirán cuando haya internet.'}</div></div>
    <button class="btn mini" onclick="${act(async () => { aviso('Subiendo fotos…', 2000); await sincronizar(false); avisoFotosPendientes(); })}">${ic('sync')} Subir ahora</button></div>`;
}

/* ===== planos.js ===== */
// =====================================================================  ARCHIVOS SIN INTERNET
S.cacheados = new Set();
async function cargarCacheados() { (await BD.claves('archivos')).forEach(k => { if (String(k).indexOf('f:') === 0) S.cacheados.add(String(k).slice(2)); }); }
/** Devuelve el archivo desde el equipo; si no está (o hay versión nueva) lo descarga y lo guarda. */
async function obtenerArchivo(id, actualizado) {
  const k = 'f:' + id, v = await BD.get('archivos', k);
  if (v && (!actualizado || v.a >= actualizado || !navigator.onLine)) return v.blob;
  if (!navigator.onLine) throw new Error('Sin internet: este archivo todavía no se ha abierto en este equipo.');
  const r = await api('archivo', { id: id });
  if (!r.datos) { const e = new Error(r.error || 'No se pudo descargar'); e.url = r.url; throw e; }
  const blob = deBase64(r.datos, r.tipo);
  await BD.put('archivos', { blob, a: r.actualizado || Date.now(), n: r.nombre }, k);
  S.cacheados.add(id);
  return blob;
}
const marcaOffline = (id) => S.cacheados.has(id) ? `<span class="chip-off" title="Disponible sin internet">${ic('check')} sin internet</span>` : '';

// =====================================================================  PLANOS: Bloque → Especialidad → PDF
function vPlanos(c, p) {
  const bid = p[0] !== undefined && p[0] !== '' ? +p[0] : null;
  const F = S.filtros.planos = S.filtros.planos || {};
  const q = norm(F.q || '');
  const buscar = `<div class="filtros"><div class="buscar">${ic('buscar')}<input id="q-planos" placeholder="Buscar plano por nombre o código (ej.: IE-05, cubierta)…" value="${esc(F.q || '')}"></div></div>`;
  if (q) {
    const L = S.planos.filter(x => norm(x.titulo + ' ' + x.ruta.join(' ')).includes(q));
    c.innerHTML = migas([['Inicio', 'inicio'], ['Planos']]) + `<div class="tarjeta"><h2>Planos<span class="der">${L.length} resultados</span></h2>${buscar}<div class="lista-docs">${L.map(itemPlano).join('') || '<div class="vacio">Sin resultados</div>'}</div></div>`;
  } else if (bid === null) {
    c.innerHTML = migas([['Inicio', 'inicio'], ['Planos']]) + `<div class="tarjeta"><h2>Planos por bloque<span class="der">${S.planos.length} planos</span></h2>${buscar}
      <div class="lista-carpetas">${BLOQUES.map(b => { const n = S.planos.filter(x => x.bid === b.id).length; return `<a onclick="ir('planos/${b.id}')">${ic('carpeta')}<div><b>${String(b.id).padStart(2, '0')}. ${esc(b.nombre)}</b><span>${n} plano${n === 1 ? '' : 's'}</span></div>${ic('der')}</a>`; }).join('')}
      ${S.planos.some(x => !x.bid) ? `<a onclick="ir('planos/0')">${ic('carpeta')}<div><b>Generales (sin bloque)</b><span>${S.planos.filter(x => !x.bid).length} planos</span></div>${ic('der')}</a>` : ''}</div>
      ${S.planos.length ? '' : '<div class="nota">Suba los planos en PDF a Drive: 00. APP UEAloag › 02 PLANOS › &lt;Bloque&gt; › &lt;Especialidad&gt;.</div>'}</div>`;
  } else {
    const b = BLOQUE[bid];
    c.innerHTML = migas([['Inicio', 'inicio'], ['Planos', 'planos'], [b ? b.nombre : 'Generales']]) + `<div class="tarjeta">${listaPlanosBloque(bid)}</div>`;
  }
  const inp = $('#q-planos');
  if (inp) inp.addEventListener('input', debounce(() => { F.q = inp.value; const pos = inp.selectionStart; mostrar(); const n = $('#q-planos'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } }, 300));
}
function listaPlanosBloque(bid) {
  const L = S.planos.filter(x => x.bid === bid || (bid && !x.bid && false));
  const grupos = S.espPlanos.map(e => [e, L.filter(x => x.esp === e)]).filter(g => g[1].length);
  const notasAb = (id) => (S.notas || []).filter(n => n.origen === 'plano' && n.origen_id === id && n.estado !== 'Cerrada').length;
  S._notasPorPlano = notasAb;
  return `<h2>${bid && BLOQUE[bid] ? esc(BLOQUE[bid].nombre) : 'Planos generales'}<span class="der">${L.length} planos</span></h2>
    ${grupos.map(([e, ps]) => `<details class="grupo-esp" open><summary>${ic('carpeta')} ${esc(e)} <span class="nota">${ps.length}</span></summary><div class="lista-docs">${ps.map(itemPlano).join('')}</div></details>`).join('') || `<div class="vacio">${ic('pdf')}<div>No hay planos de este bloque.<br>Súbalos a Drive: 02 PLANOS › ${bid ? esc(String(bid).padStart(2, '0') + ' ' + (BLOQUE[bid] ? BLOQUE[bid].nombre : '')) : ''} › &lt;Especialidad&gt;</div></div>`}`;
}
function itemPlano(p) {
  const n = (S.notas || []).filter(x => x.origen === 'plano' && x.origen_id === p.id && x.estado !== 'Cerrada').length;
  return `<a class="doc" onclick="ir('plano/${p.id}')">${ic('pdf', 'rojo')}<div><b>${esc(p.titulo)}</b><span>${esc(p.esp)} · ${(p.t / 1048576).toFixed(1)} MB ${marcaOffline(p.id)}</span></div>${n ? `<span class="pill p-rojo">${n} notas</span>` : ''}${ic('der')}</a>`;
}

// =====================================================================  VISOR DE PLANOS (pdf.js) CON NOTAS TIPO FIELDWIRE
const COLOR_ESTADO = { 'Abierta': '#E30613', 'En proceso': '#F28C28', 'Corregida': '#2F6FDE', 'Cerrada': '#1E9E4A' };
const ESTADOS_NOTA = ['Abierta', 'En proceso', 'Corregida', 'Cerrada'];
const HERRAMIENTAS = [['mover', 'Mover / seleccionar', 'mano'], ['punto', 'Punto', 'punto'], ['flecha', 'Flecha', 'flecha'], ['rect', 'Rectángulo', 'rect'], ['nube', 'Nube', 'nubeo'],
  ['texto', 'Texto', 'texto'], ['foto', 'Foto', 'camara'], ['audio', 'Audio', 'audio'], ['firma', 'Firma', 'firma'], ['cota', 'Cota (medida)', 'regla'], ['escala', 'Escala', 'escala'], ['enlace', 'Enlace a otro plano', 'enlace'], ['trazo', 'Dibujo libre (colores)', 'lapiz']];
/** 10 colores del dibujo libre (para marcar en obra las cantidades de distintos rubros). */
const COLORES_TRAZO = ['#E30613', '#0A6CD6', '#1E9E4A', '#F2C200', '#F28C28', '#8E44AD', '#E84393', '#00B5D8', '#8B5A2B', '#222222'];
const GROSORES = [[1.5, 'Fino'], [3, 'Medio'], [5, 'Grueso'], [8, 'Muy grueso'], [14, 'Marcador']];
const NOMBRES_COLOR = ['Rojo', 'Azul', 'Verde', 'Amarillo', 'Naranja', 'Morado', 'Rosado', 'Celeste', 'Café', 'Negro'];
IC.enlace = '<path d="M10 14a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1"/><path d="M14 10a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1"/>';
IC.regla = '<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>';
IC.escala = '<path d="M3 12h18M3 8v8M21 8v8M8 10v4M13 10v4M17 11v2"/>';
IC.mano = '<path d="M8 13V5.5a1.5 1.5 0 013 0V12M11 11V4.5a1.5 1.5 0 013 0V12M14 11.5V6a1.5 1.5 0 013 0v8a7 7 0 01-7 7h-.5A6.5 6.5 0 015 17.6L3.4 14a1.5 1.5 0 012.6-1.4L8 15"/>';
const V = { pdf: null, pag: 1, zoom: 1, occ: null, herr: 'mover', texto: null, coincidencias: [], filtroEstados: new Set(ESTADOS_NOTA), notasVisibles: LS.get('verNotas') !== '0', cotasVisibles: LS.get('verCotas') !== '0', enlacesVisibles: LS.get('verEnlaces') !== '0', trazosVisibles: LS.get('verTrazos') !== '0', colorTrazo: +LS.get('colorTrazo') || 0, grosor: +LS.get('grosorTrazo') || 3, coloresOcultos: new Set(JSON.parse(LS.get('coloresOcultos') || '[]')), render: null };

async function vVisorPlano(c, p) {
  const id = p[0], pl = S.planos.find(x => x.id === id);
  if (!pl) { c.innerHTML = '<div class="tarjeta"><div class="vacio">Plano no encontrado.</div></div>'; return; }
  V.plano = pl; V.pag = 1; V.zoom = 0; V.occ = null; V.texto = null; V.coincidencias = []; V.herr = 'mover';
  const qs = new URLSearchParams(location.hash.split('?')[1] || ''), notaIr = qs.get('nota'), pagIr = +qs.get('pag') || 0, desde = qs.get('desde');
  const origen = desde && S.planos.find(x => x.id === desde);
  c.innerHTML = `<div class="visor-pdf">
    <div class="vp-barra">
      <button class="vp-b" onclick="history.length>1?history.back():ir('planos/${pl.bid}')" title="Volver">${ic('izq')}</button>
      ${origen ? `<button class="vp-b txt vp-volver" onclick="history.back()" title="Volver al plano anterior">${ic('izq')}<span>${esc(origen.titulo.slice(0, 28))}</span></button>` : ''}
      ${navPlanos(pl)}
      <div class="vp-grupo"><button class="vp-b" data-a="pagAnt">${ic('izq')}</button><span id="vp-pag">–</span><button class="vp-b" data-a="pagSig">${ic('der')}</button></div>
      <div class="vp-grupo"><button class="vp-b" data-a="zMenos">${ic('zoomMenos')}</button><span id="vp-zoom">–</span><button class="vp-b" data-a="zMas">${ic('zoomMas')}</button><button class="vp-b txt" data-a="ajustar">Ajustar</button></div>
      <div class="vp-grupo"><button class="vp-b" data-a="buscar" title="Buscar en el plano">${ic('buscar')}</button><button class="vp-b" data-a="capas" title="Capas">${ic('capas')}</button><button class="vp-b" data-a="notas" title="Lista de notas">${ic('notas')}<i class="burbuja" id="vp-nn"></i></button>
        <button class="vp-b txt ${V.notasVisibles || V.cotasVisibles ? 'activo' : ''}" data-a="anot" id="vp-anot" title="Encender o apagar las anotaciones">${ic('ojo')}<span id="vp-anot-t">${V.notasVisibles || V.cotasVisibles ? 'Anotaciones: sí' : 'Anotaciones: no'}</span></button></div>
    </div>
    ${puede('notas') ? `<div class="vp-herr">${HERRAMIENTAS.map(h => `<button data-h="${h[0]}" class="${h[0] === 'mover' ? 'activo' : ''}" title="${h[1]}">${ic(h[2])}<span>${h[1].split(' /')[0]}</span></button>`).join('')}</div>
      <div class="vp-paleta oculto" id="vp-paleta"><span class="nota">Color:</span>${COLORES_TRAZO.map((c, i) => `<button data-col="${i}" class="${i === V.colorTrazo ? 'activo' : ''}" style="background:${c}" title="${NOMBRES_COLOR[i]}: ${esc(nombreColor(i))}"></button>`).join('')}
        <span class="vp-sep"></span><span class="nota">Grosor:</span>${GROSORES.map(([g, t]) => `<button data-gr="${g}" class="gr ${g === V.grosor ? 'activo' : ''}" title="${t}"><i style="height:${Math.max(2, Math.min(14, g))}px"></i></button>`).join('')}
        <span class="vp-pal-nom" id="vp-pal-nom">${esc(nombreColor(V.colorTrazo))}</span><button class="btn mini claro" onclick="panelCapas()">${ic('capas')} Ver / ocultar colores</button></div>` : ''}
    <div class="vp-area"><div class="vp-cuerpo" id="vp-cuerpo"><div class="vp-cargando" id="vp-estado"><div class="girando"></div>Abriendo plano…</div><div class="vp-pagina" id="vp-pagina"><canvas id="vp-canvas"></canvas><svg id="vp-svg" viewBox="0 0 1000 1000" preserveAspectRatio="none"></svg></div></div>
    <div class="vp-lado oculto" id="vp-lado"></div></div></div>`;
  $$('.vp-barra [data-a]').forEach(b => b.addEventListener('click', () => accionVisor(b.dataset.a)));
  $$('.vp-herr [data-h]').forEach(b => b.addEventListener('click', () => { V.herr = b.dataset.h; $$('.vp-herr [data-h]').forEach(x => x.classList.toggle('activo', x === b)); $('#vp-cuerpo').classList.toggle('dibujando', V.herr !== 'mover'); const pa = $('#vp-paleta'); if (pa) pa.classList.toggle('oculto', V.herr !== 'trazo'); }));
  $$('#vp-paleta [data-col]').forEach(b => b.addEventListener('click', () => { V.colorTrazo = +b.dataset.col; LS.set('colorTrazo', V.colorTrazo); V.coloresOcultos.delete(V.colorTrazo); $$('#vp-paleta [data-col]').forEach(x => x.classList.toggle('activo', x === b)); $('#vp-pal-nom').textContent = nombreColor(V.colorTrazo); pintarNotasPlano(); }));
  $$('#vp-paleta [data-gr]').forEach(b => b.addEventListener('click', () => { V.grosor = +b.dataset.gr; LS.set('grosorTrazo', V.grosor); $$('#vp-paleta [data-gr]').forEach(x => x.classList.toggle('activo', x === b)); }));
  const sel = $('#vp-ir'); if (sel) sel.addEventListener('change', () => { if (sel.value) ir('plano/' + sel.value); });
  try {
    if (!window.pdfjsLib) throw new Error('No se cargó el visor de PDF');
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'vendor/pdf.worker.min.js';
    const blob = await obtenerArchivo(pl.id, pl.a);
    if (V.plano !== pl) return;
    V.pdf = await pdfjsLib.getDocument({ data: new Uint8Array(await blob.arrayBuffer()) }).promise;
    try { V.occ = await V.pdf.getOptionalContentConfig(); } catch (e) { V.occ = null; }
    $('#vp-estado').remove();
    activarGestos();
    if (notaIr) { const n = (S.notas || []).find(x => x.id === notaIr); if (n) V.pag = +n.pagina || 1; }
    if (pagIr && pagIr <= V.pdf.numPages) V.pag = pagIr;
    await renderPagina();
    if (notaIr) setTimeout(() => detalleNota(notaIr), 300);
  } catch (e) {
    const est = $('#vp-estado');
    if (est) est.innerHTML = `<div class="error">${esc(e.message)}</div>${e.url || pl.id ? `<button class="btn" onclick="abrirUrl('${urlVer(pl.id)}')">${ic('abrir')} Abrir en Google Drive</button>` : ''}`;
  }
}

async function renderPagina() {
  if (!V.pdf) return;
  const page = await V.pdf.getPage(V.pag);
  const cuerpo = $('#vp-cuerpo'); if (!cuerpo) return;
  const base = page.getViewport({ scale: 1 });
  V.base = base;
  if (!V.zoom) V.zoom = Math.min((cuerpo.clientWidth - 16) / base.width, (cuerpo.clientHeight - 16) / base.height);
  const vp = page.getViewport({ scale: V.zoom });
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const maxPx = 16e6, sc = Math.min(dpr, Math.sqrt(maxPx / (vp.width * vp.height)));
  const cv = $('#vp-canvas'), pagina = $('#vp-pagina');
  pagina.style.width = vp.width + 'px'; pagina.style.height = vp.height + 'px';
  cv.width = Math.floor(vp.width * sc); cv.height = Math.floor(vp.height * sc);
  cv.style.width = vp.width + 'px'; cv.style.height = vp.height + 'px';
  $('#vp-svg').setAttribute('viewBox', `0 0 1000 ${1000 * base.height / base.width}`);
  if (V.render) { try { V.render.cancel(); } catch (e) { } }
  const ctx = cv.getContext('2d');
  V.render = page.render({ canvasContext: ctx, viewport: page.getViewport({ scale: V.zoom * sc }), optionalContentConfigPromise: V.occ ? Promise.resolve(V.occ) : undefined });
  try { await V.render.promise; } catch (e) { if (e && e.name === 'RenderingCancelledException') return; }
  $('#vp-pag').textContent = V.pag + ' / ' + V.pdf.numPages;
  $('#vp-zoom').textContent = Math.round(V.zoom * 100) + '%';
  pintarNotasPlano();
}
function accionVisor(a) {
  if (a === 'pagAnt' && V.pag > 1) { V.pag--; renderPagina(); }
  if (a === 'pagSig' && V.pdf && V.pag < V.pdf.numPages) { V.pag++; renderPagina(); }
  if (a === 'zMas') zoomA(V.zoom * 1.4);
  if (a === 'zMenos') zoomA(V.zoom / 1.4);
  if (a === 'ajustar') { V.zoom = 0; renderPagina(); }
  if (a === 'buscar') panelBuscar();
  if (a === 'capas') panelCapas();
  if (a === 'notas') panelNotasPlano();
  if (a === 'anot') {
    const ver = !(V.notasVisibles || V.cotasVisibles || V.trazosVisibles);
    V.notasVisibles = V.cotasVisibles = V.trazosVisibles = ver; LS.set('verNotas', ver ? '1' : '0'); LS.set('verCotas', ver ? '1' : '0'); LS.set('verTrazos', ver ? '1' : '0');
    actualizarBotonAnot(); pintarNotasPlano(); aviso(ver ? 'Anotaciones visibles' : 'Anotaciones ocultas', 1500);
  }
}
function actualizarBotonAnot() {
  const b = $('#vp-anot'); if (!b) return; const ver = V.notasVisibles || V.cotasVisibles || V.trazosVisibles;
  b.classList.toggle('activo', ver); $('#vp-anot-t').textContent = ver ? 'Anotaciones: sí' : 'Anotaciones: no';
}
function zoomA(z, cx, cy) {
  const cu = $('#vp-cuerpo'); if (!cu) return;
  z = Math.max(0.1, Math.min(12, z));
  const r = cu.getBoundingClientRect();
  cx = cx === undefined ? r.width / 2 : cx; cy = cy === undefined ? r.height / 2 : cy;
  const fx = (cu.scrollLeft + cx) / V.zoom, fy = (cu.scrollTop + cy) / V.zoom;
  V.zoom = z;
  renderPagina().then(() => { cu.scrollLeft = fx * z - cx; cu.scrollTop = fy * z - cy; });
}
function activarGestos() {
  const cu = $('#vp-cuerpo');
  const pts = new Map(); let d0 = 0, z0 = 1;
  cu.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); const r = cu.getBoundingClientRect(); zoomA(V.zoom * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  cu.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 2) { const [a, b] = [...pts.values()]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); z0 = V.zoom; } });
  cu.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2 && d0) { const [a, b] = [...pts.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); const pag = $('#vp-pagina'); pag.style.transformOrigin = '0 0'; pag.style.transform = `scale(${d / d0})`; V._pinch = z0 * d / d0; }
  });
  const fin = e => { pts.delete(e.pointerId); if (pts.size < 2 && V._pinch) { $('#vp-pagina').style.transform = ''; zoomA(V._pinch); V._pinch = 0; d0 = 0; } };
  cu.addEventListener('pointerup', fin); cu.addEventListener('pointercancel', fin);
  // Dibujo de notas sobre el plano
  const svg = $('#vp-svg');
  const pt = (e) => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  let tr = null;
  svg.addEventListener('pointerdown', e => {
    if (V.herr === 'mover' || e.pointerType === 'touch' && pts.size > 1) return;
    e.preventDefault(); e.stopPropagation(); svg.setPointerCapture(e.pointerId);
    const p = pt(e);
    if (['punto', 'texto', 'foto', 'audio', 'firma'].includes(V.herr)) { nuevaNotaPlano(V.herr, [p]); return; }
    tr = V.herr === 'trazo' ? { h: 'trazo', p: [p], c: V.colorTrazo, w: V.grosor } : { h: V.herr, p: [p, p] };
  });
  svg.addEventListener('pointermove', e => {
    if (!tr) return; const q = pt(e);
    if (tr.h === 'trazo') { const u = tr.p[tr.p.length - 1]; if (Math.hypot(q[0] - u[0], q[1] - u[1]) > 0.0025 / Math.max(1, V.zoom)) tr.p.push(q); }
    else tr.p[1] = q;
    pintarNotasPlano(tr);
  });
  svg.addEventListener('pointerup', () => {
    if (!tr) return; const t = tr; tr = null;
    if (t.h === 'trazo') {
      if (t.p.length < 2) { const tz = trazoEn(t.p[0]); pintarNotasPlano(); if (tz) editarTrazo(tz); return; }
      return guardarTrazo(t);
    }
    if (Math.hypot(t.p[1][0] - t.p[0][0], t.p[1][1] - t.p[0][1]) < 0.01) {
      const en = t.h === 'enlace' && enlaceEn(t.p[0]); pintarNotasPlano(); if (en) editarEnlace(en); return;
    }
    if (t.h === 'enlace') return elegirDestino(t.p);
    if (t.h === 'cota') return crearCota(t.p);
    if (t.h === 'escala') return calibrarEscala(t.p);
    nuevaNotaPlano(t.h, t.p);
  });
}

function notasDelPlano() { return (S.notas || []).filter(n => n.origen === 'plano' && n.origen_id === V.plano.id).sort((a, b) => (a.creado || 0) - (b.creado || 0)); }
function pintarNotasPlano(temporal) {
  const svg = $('#vp-svg'); if (!svg || !V.base) return;
  const H = 1000 * V.base.height / V.base.width;
  const P = (q) => [q[0] * 1000, q[1] * H];
  const esc2 = 1;   // etiquetas, textos y líneas en unidades del plano: crecen y se achican con el zoom
  const forma = (h, p, col, ancho) => {
    const a = P(p[0]), b = p[1] ? P(p[1]) : a;
    const sw = ancho * esc2;
    if (h === 'flecha') { const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), L = 14 * esc2; return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${col}" stroke-width="${sw}"/><path d="M${b[0]},${b[1]} L${b[0] - L * Math.cos(ang - .45)},${b[1] - L * Math.sin(ang - .45)} L${b[0] - L * Math.cos(ang + .45)},${b[1] - L * Math.sin(ang + .45)}Z" fill="${col}"/>`; }
    if (h === 'enlace') return `<rect x="${Math.min(a[0], b[0])}" y="${Math.min(a[1], b[1])}" width="${Math.abs(b[0] - a[0])}" height="${Math.abs(b[1] - a[1])}" fill="#0A6CD6" fill-opacity=".10" stroke="#0A6CD6" stroke-dasharray="${6 * esc2} ${4 * esc2}" stroke-width="${2 * esc2}"/>`;
    if (h === 'rect') return `<rect x="${Math.min(a[0], b[0])}" y="${Math.min(a[1], b[1])}" width="${Math.abs(b[0] - a[0])}" height="${Math.abs(b[1] - a[1])}" fill="${col}" fill-opacity=".08" stroke="${col}" stroke-width="${sw}"/>`;
    if (h === 'cota' || h === 'escala') return lineaCota(a, b, col, h === 'escala' ? 'escala…' : '', esc2);
    if (h === 'nube') return `<path d="${rutaNube(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]), 9 * esc2)}" fill="${col}" fill-opacity=".06" stroke="${col}" stroke-width="${sw}"/>`;
    return '';
  };
  let h = '';
  if (V.notasVisibles) notasDelPlano().filter(n => (+n.pagina || 1) === V.pag && V.filtroEstados.has(n.estado)).forEach((n, i) => {
    const col = COLOR_ESTADO[n.estado] || '#E30613';
    const g = n.geom || {}; const p = g.p || [[0.5, 0.5]];
    const ancla = P(p[p.length > 1 && n.herramienta === 'flecha' ? 0 : 0]);
    h += `<g class="nota-plano" data-id="${n.id}">${forma(n.herramienta, p, col, 3)}
      ${n.herramienta === 'texto' ? `<text x="${ancla[0] + 16 * esc2}" y="${ancla[1] + 5 * esc2}" font-size="${15 * esc2}" fill="${col}" font-weight="700" stroke="#fff" stroke-width="${3 * esc2}" paint-order="stroke">${esc((n.descripcion || n.titulo || '').slice(0, 60))}</text>` : ''}
      <g transform="translate(${ancla[0]},${ancla[1]}) scale(${esc2})"><path d="M0,0 C-9,-11 -13,-16 -13,-23 A13,13 0 1 1 13,-23 C13,-16 9,-11 0,0Z" fill="${col}" stroke="#fff" stroke-width="2"/>
      <text x="0" y="-19" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">${({ foto: '📷', audio: '🎤', firma: '✍' })[n.herramienta] || (notasDelPlano().indexOf(n) + 1)}</text></g></g>`;
  });
  if (V.cotasVisibles) cotasDelPlano().filter(n => (+n.pagina || 1) === V.pag && n.herramienta === 'cota').forEach(n => {
    const p = (n.geom && n.geom.p) || []; if (p.length < 2) return;
    h += `<g class="cota-plano" data-id="${n.id}">${lineaCota(P(p[0]), P(p[1]), '#1F4E79', n.descripcion || '', esc2)}</g>`;
  });
  if (V.enlacesVisibles) enlacesDelPlano().forEach(n => {
    const p = n.geom.p, x = Math.min(p[0][0], p[1][0]) * 1000, y = Math.min(p[0][1], p[1][1]) * H;
    const dest = S.planos.find(q => q.id === n.geom.destino), tt = dest ? dest.titulo : 'Plano no disponible';
    h += `<g class="enlace-plano" data-id="${n.id}"><title>Ir a: ${esc(tt)}</title>${forma('enlace', p, '', 2)}
      <g transform="translate(${x},${y}) scale(${esc2})"><rect x="0" y="-22" rx="5" width="${Math.min(260, 26 + tt.length * 6.6)}" height="20" fill="#0A6CD6"/>
      <text x="7" y="-8" font-size="11.5" font-weight="700" fill="#fff">↗ ${esc(tt.length > 34 ? tt.slice(0, 33) + '…' : tt)}${n.geom.pag > 1 ? ' · p.' + n.geom.pag : ''}</text></g></g>`;
  });
  if (V.trazosVisibles) trazosDelPlano().filter(n => !V.coloresOcultos.has(+n.geom.c || 0)).forEach(n => {
    h += `<g class="trazo-plano" data-id="${n.id}"><path d="${rutaTrazo(n.geom.p, P)}" fill="none" stroke="${COLORES_TRAZO[+n.geom.c || 0]}" stroke-width="${+n.geom.w || 3.5}" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="${(+n.geom.w || 3.5) >= 14 ? .45 : .9}"/>
      <path d="${rutaTrazo(n.geom.p, P)}" fill="none" stroke="transparent" stroke-width="${Math.max(14, (+n.geom.w || 3.5) + 8)}"/></g>`;
  });
  if (temporal && temporal.h === 'trazo') h += `<path d="${rutaTrazo(temporal.p, P)}" fill="none" stroke="${COLORES_TRAZO[temporal.c]}" stroke-width="${temporal.w || 3.5}" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="${temporal.w >= 14 ? .45 : 1}"/>`;
  else if (temporal) h += forma(temporal.h, temporal.p, temporal.h === 'cota' ? '#1F4E79' : '#E30613', 3);
  (V.coincidencias || []).filter(m => m.pag === V.pag).forEach(m => { h += `<rect x="${m.r[0] * 1000}" y="${m.r[1] * H}" width="${m.r[2] * 1000}" height="${m.r[3] * H}" fill="#FFE600" fill-opacity=".45" stroke="#E3A600" stroke-width="${1.5 * esc2}"/>`; });
  svg.innerHTML = h;
  $$('.nota-plano', svg).forEach(g => g.addEventListener('click', e => { if (V.herr !== 'mover') return; e.stopPropagation(); detalleNota(g.dataset.id); }));
  $$('.trazo-plano', svg).forEach(g => g.addEventListener('click', e => { if (V.herr !== 'mover') return; e.stopPropagation(); editarTrazo(tabla('Observaciones').get(g.dataset.id)); }));
  $$('.enlace-plano', svg).forEach(g => g.addEventListener('click', e => { if (V.herr !== 'mover') return; e.stopPropagation(); seguirEnlace(g.dataset.id); }));
  $$('.cota-plano', svg).forEach(g => g.addEventListener('click', e => { if (V.herr !== 'mover') return; e.stopPropagation(); editarCota(g.dataset.id); }));
  const es = escalaPlano(); const et = $('#vp-escala'); if (et) et.textContent = es ? 'Escala calibrada' : '';
  const nn = $('#vp-nn'); if (nn) { const k = notasDelPlano().filter(n => n.estado !== 'Cerrada').length; nn.textContent = k || ''; nn.style.display = k ? '' : 'none'; }
}
// ---------------------------------------------------------------- Navegación entre planos de todos los bloques
function planosOrdenados() { return S.planos.slice().sort((a, b) => (a.bid - b.bid) || a.esp.localeCompare(b.esp) || a.titulo.localeCompare(b.titulo)); }
function navPlanos(pl) {
  const L = planosOrdenados(), i = L.findIndex(x => x.id === pl.id), ant = L[i - 1], sig = L[i + 1];
  const grupos = new Map(); L.forEach(x => { const k = BLOQUE[x.bid] ? BLOQUE[x.bid].nombre : 'General'; if (!grupos.has(k)) grupos.set(k, []); grupos.get(k).push(x); });
  return `<div class="vp-nav">
      <button class="vp-b" ${ant ? `onclick="ir('plano/${ant.id}')" title="Anterior: ${esc(ant.titulo)}"` : 'disabled'}>${ic('izq')}</button>
      <div class="vp-tit"><b>${esc(pl.titulo)}</b><span>${esc(BLOQUE[pl.bid] ? BLOQUE[pl.bid].nombre : 'General')} · ${esc(pl.esp)} · ${i + 1} de ${L.length}</span>
        <select id="vp-ir" title="Ir a otro plano"><option value="">Ir a otro plano…</option>${[...grupos].map(([g, xs]) => `<optgroup label="${esc(g)}">${xs.map(x => `<option value="${x.id}" ${x.id === pl.id ? 'selected' : ''}>${esc(x.esp)} · ${esc(x.titulo)}</option>`).join('')}</optgroup>`).join('')}</select></div>
      <button class="vp-b" ${sig ? `onclick="ir('plano/${sig.id}')" title="Siguiente: ${esc(sig.titulo)}"` : 'disabled'}>${ic('der')}</button></div>`;
}

// ---------------------------------------------------------------- Dibujo libre con 10 colores (capas por color)
function nombreColor(i) { const n = JSON.parse(LS.get('nombresColor') || '{}'); return n[i] || NOMBRES_COLOR[i]; }
function trazosDelPlano() { return (S.cotas || []).filter(n => n.herramienta === 'trazo' && n.origen_id === V.plano.id && (+n.pagina || 1) === V.pag && !n.eliminado && n.geom && n.geom.p && n.geom.p.length > 1); }
function rutaTrazo(p, P) { return p.map((q, i) => { const a = P(q); return (i ? 'L' : 'M') + a[0].toFixed(1) + ',' + a[1].toFixed(1); }).join(''); }
function largoTrazo(p) { let s = 0; for (let i = 1; i < p.length; i++) s += largoPts([p[i - 1], p[i]]); return s; }
function trazoEn(q) {
  const tol = 0.012 / Math.max(1, V.zoom);
  return trazosDelPlano().filter(n => !V.coloresOcultos.has(+n.geom.c || 0)).find(n => n.geom.p.some((a, i) => {
    const b = n.geom.p[i + 1]; if (!b) return Math.hypot(q[0] - a[0], q[1] - a[1]) < tol;
    const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy || 1e-9, t = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / L2));
    return Math.hypot(q[0] - a[0] - t * dx, q[1] - a[1] - t * dy) < tol;
  }));
}
async function guardarTrazo(t) {
  if (!puede('notas')) { pintarNotasPlano(); return aviso('Su rol no permite dibujar en los planos'); }
  const p = t.p.map(q => [Math.round(q[0] * 1e5) / 1e5, Math.round(q[1] * 1e5) / 1e5]);
  await guardarReg('Observaciones', { id: uid(), origen: 'plano', origen_id: V.plano.id, origen_nombre: V.plano.titulo, pagina: V.pag, herramienta: 'trazo', geom: { p, c: t.c, w: t.w || 3 }, titulo: 'Dibujo', descripcion: '', estado: '', bloque_id: V.plano.bid, especialidad: V.plano.esp, creado: Date.now(), creado_por: S.yo.email, historial: [] });
  prepararNotas(); pintarNotasPlano();
}
function editarTrazo(n) {
  if (!n) return;
  const k = escalaPlano(), c = +n.geom.c || 0;
  modal('Dibujo · ' + nombreColor(c), esc(n.origen_nombre || ''), `<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><i style="width:22px;height:22px;border-radius:50%;background:${COLORES_TRAZO[c]};display:inline-block"></i>
      <div>${k ? `Longitud: <b>${fmtN(largoTrazo(n.geom.p) * k, 2)} m</b>` : '<span class="nota">Calibre la escala del plano para ver la longitud del dibujo.</span>'}</div></div>
    <div class="tit-sec">Cambiar grosor</div><div class="vp-paleta" style="position:static;display:flex">${GROSORES.map(([g, t]) => `<button data-gg="${g}" class="gr ${g === (+n.geom.w || 3.5) ? 'activo' : ''}" title="${t}"><i style="height:${Math.max(2, Math.min(14, g))}px;background:${COLORES_TRAZO[c]}"></i></button>`).join('')}</div>
    <div class="tit-sec">Cambiar color</div><div class="vp-paleta" style="position:static;display:flex">${COLORES_TRAZO.map((x, i) => `<button data-cc="${i}" class="${i === c ? 'activo' : ''}" style="background:${x}" title="${esc(nombreColor(i))}"></button>`).join('')}</div>
    ${puede('notas') ? `<div class="fila-botones"><button class="btn claro" id="tz-del">${ic('borrar')} Eliminar dibujo</button></div>` : ''}`, 440);
  $$('[data-gg]').forEach(b => b.addEventListener('click', async () => { if (!puede('notas')) return; n.geom = Object.assign({}, n.geom, { w: +b.dataset.gg }); await guardarReg('Observaciones', n); prepararNotas(); cerrarModal(); pintarNotasPlano(); }));
  $$('[data-cc]').forEach(b => b.addEventListener('click', async () => { if (!puede('notas')) return; n.geom = Object.assign({}, n.geom, { c: +b.dataset.cc }); await guardarReg('Observaciones', n); prepararNotas(); cerrarModal(); pintarNotasPlano(); }));
  const del = $('#tz-del'); if (del) del.onclick = async () => { await eliminarReg('Observaciones', n.id); prepararNotas(); cerrarModal(); pintarNotasPlano(); };
}
/** Sección del panel Capas: cada color se enciende o apaga por separado, con nombre (rubro) y longitud total. */
function capasColores() {
  const ts = trazosDelPlano(), k = escalaPlano();
  const filas = COLORES_TRAZO.map((col, i) => {
    const mios = ts.filter(n => (+n.geom.c || 0) === i);
    const largo = mios.reduce((s, n) => s + largoTrazo(n.geom.p), 0);
    return `<div class="capa-color"><label class="check"><input type="checkbox" data-vc="${i}" ${V.coloresOcultos.has(i) ? '' : 'checked'}><i style="background:${col}"></i></label>
      <input class="nom-color" data-nc="${i}" value="${esc(nombreColor(i))}" placeholder="${NOMBRES_COLOR[i]}" title="Escriba a qué rubro corresponde este color">
      <span class="nota">${mios.length}${mios.length && k ? ' · ' + fmtN(largo * k, 2) + ' m' : ''}</span><button class="v3-mini" data-solo-c="${i}" title="Ver solo este color">Solo</button></div>`;
  }).join('');
  return `<div class="tit-sec">Dibujos por color</div><label class="check"><input type="checkbox" id="vp-vtrazos" ${V.trazosVisibles ? 'checked' : ''}> Mostrar dibujos (${ts.length})</label>
    <div class="nota" style="margin:2px 0 6px">Escriba en cada color el rubro que marca (ej.: «Enlucido vertical»). ${k ? 'La longitud usa la escala calibrada.' : 'Calibre la escala para ver longitudes.'}</div>${filas}
    <div class="fila-botones" style="margin-top:6px"><button class="btn mini gris" id="vp-todosc">Ver todos los colores</button></div>`;
}
function activarCapasColores() {
  const t = $('#vp-vtrazos'); if (!t) return;
  const guardar = () => { LS.set('coloresOcultos', JSON.stringify([...V.coloresOcultos])); pintarNotasPlano(); };
  t.addEventListener('change', e => { V.trazosVisibles = e.target.checked; LS.set('verTrazos', e.target.checked ? '1' : '0'); actualizarBotonAnot(); pintarNotasPlano(); });
  $$('[data-vc]').forEach(i => i.addEventListener('change', () => { const c = +i.dataset.vc; i.checked ? V.coloresOcultos.delete(c) : V.coloresOcultos.add(c); guardar(); }));
  $$('[data-solo-c]').forEach(b => b.addEventListener('click', () => { const c = +b.dataset.soloC; V.coloresOcultos = new Set(COLORES_TRAZO.map((x, i) => i).filter(i => i !== c)); V.trazosVisibles = true; guardar(); panelCapas(); }));
  $('#vp-todosc').addEventListener('click', () => { V.coloresOcultos.clear(); V.trazosVisibles = true; guardar(); panelCapas(); });
  $$('[data-nc]').forEach(i => i.addEventListener('change', () => { const n = JSON.parse(LS.get('nombresColor') || '{}'); n[i.dataset.nc] = i.value.trim(); LS.set('nombresColor', JSON.stringify(n)); const pn = $('#vp-pal-nom'); if (pn && +i.dataset.nc === V.colorTrazo) pn.textContent = nombreColor(V.colorTrazo); }));
}

// ---------------------------------------------------------------- Enlaces entre planos (implantación → cortes, especialidades, detalles…)
function enlacesDelPlano() { return (S.cotas || []).filter(n => n.herramienta === 'enlace' && n.origen_id === V.plano.id && (+n.pagina || 1) === V.pag && !n.eliminado && n.geom && n.geom.p && n.geom.p.length > 1); }
function enlaceEn(q) {
  return enlacesDelPlano().find(n => { const p = n.geom.p; return q[0] >= Math.min(p[0][0], p[1][0]) && q[0] <= Math.max(p[0][0], p[1][0]) && q[1] >= Math.min(p[0][1], p[1][1]) && q[1] <= Math.max(p[0][1], p[1][1]); });
}
function seguirEnlace(id) {
  const n = tabla('Observaciones').get(id); if (!n) return;
  const d = S.planos.find(q => q.id === n.geom.destino);
  if (!d) return aviso('El plano enlazado ya no está en la carpeta de planos', 3500);
  ir('plano/' + d.id + '?desde=' + V.plano.id + (n.geom.pag > 1 ? '&pag=' + n.geom.pag : ''));
}
/** Lista de planos para elegir el destino del enlace (con buscador). */
function elegirDestino(p, previo) {
  if (!puede('notas')) { pintarNotasPlano(); return aviso('Su rol no permite crear enlaces'); }
  const lista = S.planos.filter(q => q.id !== V.plano.id).sort((a, b) => (a.bid - b.bid) || a.esp.localeCompare(b.esp) || a.titulo.localeCompare(b.titulo));
  const fila = (q) => `<button class="destino ${previo && previo.geom.destino === q.id ? 'sel' : ''}" data-id="${q.id}" data-q="${esc(norm(q.titulo + ' ' + q.esp + ' ' + (BLOQUE[q.bid] ? BLOQUE[q.bid].nombre : 'General')))}">
      <b>${esc(q.titulo)}</b><span>${esc(BLOQUE[q.bid] ? BLOQUE[q.bid].nombre : 'General')} · ${esc(q.esp)}</span></button>`;
  modal(previo ? 'Cambiar enlace' : 'Enlazar a otro plano', 'Elija el plano que se abrirá al tocar el recuadro', `
    <input id="en-q" placeholder="Buscar: corte, fachada, eléctrico, bloque 5…" class="ancho" style="width:100%;margin-bottom:8px">
    <div class="lista-destinos" id="en-l">${lista.map(fila).join('') || '<div class="vacio">No hay otros planos cargados.</div>'}</div>
    <label style="display:block;margin-top:10px">Página del plano destino (opcional)<input id="en-p" type="number" min="1" value="${previo && previo.geom.pag || 1}" style="width:90px;margin-left:8px"></label>
    ${previo ? `<div class="fila-botones"><button class="btn claro" id="en-del">${ic('borrar')} Eliminar enlace</button></div>` : ''}`, 560);
  $('#en-q').addEventListener('input', e => { const q = norm(e.target.value); $$('#en-l .destino').forEach(b => { b.style.display = !q || q.split(' ').every(w => b.dataset.q.includes(w)) ? '' : 'none'; }); });
  $$('#en-l .destino').forEach(b => b.addEventListener('click', async () => {
    const d = S.planos.find(q => q.id === b.dataset.id), pag = Math.max(1, +$('#en-p').value || 1);
    const n = previo || { id: uid(), origen: 'plano', origen_id: V.plano.id, origen_nombre: V.plano.titulo, pagina: V.pag, herramienta: 'enlace', titulo: 'Enlace', estado: '', bloque_id: V.plano.bid, creado: Date.now(), creado_por: S.yo.email, historial: [] };
    n.geom = { p: previo ? previo.geom.p : p, destino: d.id, pag }; n.descripcion = d.titulo;
    await guardarReg('Observaciones', n); prepararNotas(); cerrarModal(); pintarNotasPlano();
    aviso('Enlace creado: con la herramienta «Mover», toque el recuadro para abrir ' + d.titulo, 3500);
  }));
  if (previo) $('#en-del').onclick = async () => { await eliminarReg('Observaciones', previo.id); prepararNotas(); cerrarModal(); pintarNotasPlano(); };
  const cerrar = $('#modal .cerrar'); if (cerrar) cerrar.addEventListener('click', () => pintarNotasPlano());
}
function editarEnlace(n) { elegirDestino(null, n); }

// ---------------------------------------------------------------- Cotas (medidas) y escala
function cotasDelPlano() { return (S.cotas || []).filter(n => n.origen === 'plano' && n.origen_id === V.plano.id && !n.eliminado); }
/** Línea de cota con remates a 45° y el texto de la medida sobre la línea. */
function lineaCota(a, b, col, texto, k) {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), nx = -Math.sin(ang), ny = Math.cos(ang), L = 7 * k, sw = 2 * k;
  const tick = (p) => `<line x1="${p[0] - L * (Math.cos(ang) - nx) * .7}" y1="${p[1] - L * (Math.sin(ang) - ny) * .7}" x2="${p[0] + L * (Math.cos(ang) - nx) * .7}" y2="${p[1] + L * (Math.sin(ang) - ny) * .7}" stroke="${col}" stroke-width="${sw * 1.4}"/>`;
  const ext = (p) => `<line x1="${p[0] - nx * L * 1.6}" y1="${p[1] - ny * L * 1.6}" x2="${p[0] + nx * L * 1.6}" y2="${p[1] + ny * L * 1.6}" stroke="${col}" stroke-width="${sw * .7}"/>`;
  let deg = ang * 180 / Math.PI; if (deg > 90 || deg < -90) deg += 180;
  const mx = (a[0] + b[0]) / 2 + nx * 9 * k, my = (a[1] + b[1]) / 2 + ny * 9 * k;
  return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${col}" stroke-width="${sw}"/>${ext(a)}${ext(b)}${tick(a)}${tick(b)}
    <line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="transparent" stroke-width="${14 * k}"/>
    ${texto ? `<text x="${mx}" y="${my}" transform="rotate(${deg} ${mx} ${my})" text-anchor="middle" dominant-baseline="middle" font-size="${14 * k}" font-weight="800" fill="${col}" stroke="#fff" stroke-width="${4 * k}" paint-order="stroke">${esc(texto)}</text>` : ''}`;
}
/** Longitud en puntos del PDF de un segmento con coordenadas normalizadas. */
function largoPts(p) { return Math.hypot((p[1][0] - p[0][0]) * V.base.width, (p[1][1] - p[0][1]) * V.base.height); }
function escalaPlano() {
  const e = (S.cotas || []).filter(n => n.herramienta === 'escala' && n.origen_id === V.plano.id && (+n.pagina || 1) === V.pag && !n.eliminado).sort((a, b) => b.actualizado - a.actualizado)[0];
  if (!e || !e.geom || !e.geom.p) return null;
  const m = parseFloat(String(e.descripcion).replace(',', '.')), pts = largoPts(e.geom.p);
  return m > 0 && pts > 0 ? m / pts : null;
}
async function crearCota(p) {
  if (!puede('notas')) return aviso('Su rol no permite agregar cotas');
  const k = escalaPlano();
  const sug = k ? (largoPts(p) * k).toFixed(2) + ' m' : '';
  const med = prompt(k ? 'Medida de la cota (calculada con la escala; puede corregirla):' : 'Medida de la cota (ej.: 3,25 m). Para que se calcule sola, calibre antes la escala con la herramienta «Escala».', sug);
  if (med === null || !med.trim()) { pintarNotasPlano(); return; }
  await guardarReg('Observaciones', { id: uid(), origen: 'plano', origen_id: V.plano.id, origen_nombre: V.plano.titulo, pagina: V.pag, herramienta: 'cota', geom: { p }, titulo: 'Cota', descripcion: med.trim(), estado: '', bloque_id: V.plano.bid, especialidad: V.plano.esp, creado: Date.now(), creado_por: S.yo.email, historial: [] });
  prepararNotas(); pintarNotasPlano();
}
async function calibrarEscala(p) {
  if (!puede('notas')) return aviso('Su rol no permite calibrar la escala');
  const med = prompt('Escala: ¿cuántos metros mide la línea que acaba de trazar? (dibújela sobre una cota conocida del plano)', '');
  const m = parseFloat(String(med || '').replace(',', '.'));
  if (!(m > 0)) { pintarNotasPlano(); return; }
  await guardarReg('Observaciones', { id: uid(), origen: 'plano', origen_id: V.plano.id, origen_nombre: V.plano.titulo, pagina: V.pag, herramienta: 'escala', geom: { p }, titulo: 'Escala', descripcion: String(m), estado: '', bloque_id: V.plano.bid, creado: Date.now(), creado_por: S.yo.email, historial: [] });
  prepararNotas(); pintarNotasPlano(); aviso('Escala calibrada: las cotas nuevas se medirán solas', 3500);
}
function editarCota(id) {
  const n = tabla('Observaciones').get(id); if (!n) return;
  if (!puede('notas')) return aviso('Cota: ' + n.descripcion);
  modal('Cota', esc(n.origen_nombre || ''), `<div class="form-rejilla"><label class="ancho">Medida<input id="ct-m" value="${esc(n.descripcion || '')}"></label></div>
    <div class="fila-botones"><button class="btn" id="ct-ok">${ic('guardar')} Guardar</button><button class="btn claro" id="ct-del">${ic('borrar')} Eliminar cota</button></div>`, 420);
  $('#ct-ok').onclick = async () => { n.descripcion = $('#ct-m').value.trim(); await guardarReg('Observaciones', n); prepararNotas(); cerrarModal(); pintarNotasPlano(); };
  $('#ct-del').onclick = async () => { await eliminarReg('Observaciones', id); prepararNotas(); cerrarModal(); pintarNotasPlano(); };
}

function rutaNube(x, y, w, h, r) {
  r = Math.max(3, Math.min(r, Math.min(w, h) / 2));
  let d = `M${x},${y}`;
  const lado = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.round(L / (r * 1.6))); for (let i = 1; i <= n; i++) { const px = x1 + (x2 - x1) * i / n, py = y1 + (y2 - y1) * i / n; d += ` A${L / n / 2},${L / n / 2} 0 0 1 ${px},${py}`; } };
  lado(x, y, x + w, y); lado(x + w, y, x + w, y + h); lado(x + w, y + h, x, y + h); lado(x, y + h, x, y);
  return d;
}

function ladoVisor(html) { const l = $('#vp-lado'); l.innerHTML = `<button class="cerrar" onclick="$('#vp-lado').classList.add('oculto')">${ic('cerrar')}</button>` + html; l.classList.remove('oculto'); }
async function panelBuscar() {
  ladoVisor(`<h3>Buscar en el plano</h3><div class="buscar">${ic('buscar')}<input id="vp-q" placeholder="Texto a buscar…"></div><div id="vp-res" class="nota">Escriba al menos 2 letras.</div>`);
  const inp = $('#vp-q'); inp.focus();
  inp.addEventListener('input', debounce(async () => {
    const q = norm(inp.value); V.coincidencias = [];
    if (q.length < 2) { pintarNotasPlano(); return; }
    if (!V.texto) {
      $('#vp-res').textContent = 'Leyendo el texto del plano…';
      V.texto = [];
      for (let i = 1; i <= V.pdf.numPages; i++) {
        const pg = await V.pdf.getPage(i), vp = pg.getViewport({ scale: 1 }), tc = await pg.getTextContent();
        tc.items.forEach(it => { if (!it.str || !it.str.trim()) return; const [x, y] = vp.convertToViewportPoint(it.transform[4], it.transform[5]); const hgt = Math.hypot(it.transform[2], it.transform[3]) || 8;
          V.texto.push({ pag: i, s: it.str, k: norm(it.str), r: [x / vp.width, (y - hgt) / vp.height, Math.max(it.width, 4) / vp.width, hgt * 1.2 / vp.height] }); });
      }
    }
    V.coincidencias = V.texto.filter(t => t.k.includes(q)).slice(0, 300);
    $('#vp-res').innerHTML = V.coincidencias.length ? `<div class="nota">${V.coincidencias.length} coincidencias</div>` + V.coincidencias.slice(0, 80).map((m, i) => `<a class="res-b" onclick="irCoincidencia(${i})">Pág. ${m.pag} · ${esc(m.s.slice(0, 70))}</a>`).join('') : 'Sin coincidencias' + (V.texto.length ? '' : ' (este PDF no tiene texto: es una imagen escaneada)');
    pintarNotasPlano();
  }, 350));
}
async function irCoincidencia(i) {
  const m = V.coincidencias[i]; if (!m) return;
  if (m.pag !== V.pag) { V.pag = m.pag; await renderPagina(); }
  const cu = $('#vp-cuerpo'), pg = $('#vp-pagina');
  cu.scrollLeft = m.r[0] * pg.offsetWidth - cu.clientWidth / 2; cu.scrollTop = m.r[1] * pg.offsetHeight - cu.clientHeight / 2;
}
function panelCapas() {
  let capas = '';
  if (V.occ) {
    const grupos = V.occ.getGroups ? V.occ.getGroups() : null;
    if (grupos && Object.keys(grupos).length) capas = Object.keys(grupos).map(id => `<label class="check"><input type="checkbox" data-occ="${esc(id)}" ${grupos[id].visible ? 'checked' : ''}> ${esc(grupos[id].name || id)}</label>`).join('');
  }
  ladoVisor(`<h3>Capas</h3>${capasColores()}<div class="tit-sec">Capas del PDF</div>${capas || '<div class="nota">Este plano no tiene capas (CAD exportado sin capas).</div>'}
    <div class="tit-sec">Anotaciones</div><label class="check"><input type="checkbox" id="vp-vnotas" ${V.notasVisibles ? 'checked' : ''}> Mostrar notas de fiscalización</label>
    <label class="check"><input type="checkbox" id="vp-vcotas" ${V.cotasVisibles ? 'checked' : ''}> Mostrar cotas (${cotasDelPlano().filter(n => n.herramienta === 'cota').length})</label>
    <label class="check"><input type="checkbox" id="vp-venl" ${V.enlacesVisibles ? 'checked' : ''}> Mostrar enlaces a otros planos (${enlacesDelPlano().length})</label>
    ${ESTADOS_NOTA.map(e => `<label class="check"><input type="checkbox" data-est="${e}" ${V.filtroEstados.has(e) ? 'checked' : ''}> <i class="punto-c" style="background:${COLOR_ESTADO[e]}"></i> ${e}</label>`).join('')}`);
  activarCapasColores();
  $$('[data-occ]').forEach(ch => ch.addEventListener('change', () => { V.occ.setVisibility(ch.dataset.occ, ch.checked); renderPagina(); }));
  $('#vp-vnotas').addEventListener('change', e => { V.notasVisibles = e.target.checked; LS.set('verNotas', e.target.checked ? '1' : '0'); actualizarBotonAnot(); pintarNotasPlano(); });
  $('#vp-venl').addEventListener('change', e => { V.enlacesVisibles = e.target.checked; LS.set('verEnlaces', e.target.checked ? '1' : '0'); pintarNotasPlano(); });
  $('#vp-vcotas').addEventListener('change', e => { V.cotasVisibles = e.target.checked; LS.set('verCotas', e.target.checked ? '1' : '0'); actualizarBotonAnot(); pintarNotasPlano(); });
  $$('[data-est]').forEach(ch => ch.addEventListener('change', () => { ch.checked ? V.filtroEstados.add(ch.dataset.est) : V.filtroEstados.delete(ch.dataset.est); pintarNotasPlano(); }));
}
function panelNotasPlano() {
  const L = notasDelPlano();
  ladoVisor(`<h3>Notas del plano (${L.length})</h3>${L.map(n => itemNota(n, true)).join('') || '<div class="nota">Aún no hay notas. Elija una herramienta (punto, flecha, nube…) y toque el plano.</div>'}`);
}

// =====================================================================  NOTAS / OBSERVACIONES
function itemNota(n, enVisor) {
  const col = COLOR_ESTADO[n.estado] || '#999';
  return `<div class="item-nota" onclick="${enVisor ? `irANota('${n.id}')` : `detalleNota('${n.id}')`}"><i style="background:${col}"></i><div><b>${esc(n.titulo || 'Observación')}</b>
    <span>${esc(n.estado)} · ${esc(n.especialidad || '')}${n.asignado ? ' · ' + esc(n.asignado) : ''} · ${fechaCorta(n.creado || n.actualizado)}</span></div>${(n.adjuntos || []).length ? `<span class="nota">${(n.adjuntos || []).length} ${ic('archivo')}</span>` : ''}</div>`;
}
async function irANota(id) {
  const n = (S.notas || []).find(x => x.id === id); if (!n) return;
  if ((+n.pagina || 1) !== V.pag) { V.pag = +n.pagina || 1; await renderPagina(); }
  const p = (n.geom && n.geom.p && n.geom.p[0]) || [0.5, 0.5];
  const cu = $('#vp-cuerpo'), pg = $('#vp-pagina');
  cu.scrollLeft = p[0] * pg.offsetWidth - cu.clientWidth / 2; cu.scrollTop = p[1] * pg.offsetHeight - cu.clientHeight / 2;
  detalleNota(id);
}
function usuariosOpciones(sel) {
  const us = registros('Usuarios').filter(u => u.activo !== 'NO');
  return `<option value="">Sin asignar</option>` + us.map(u => `<option value="${esc(u.nombre || u.email)}" ${sel === (u.nombre || u.email) ? 'selected' : ''}>${esc(u.nombre || u.email)} — ${esc(u.rol)}</option>`).join('');
}
function hist(accion, extra) { return Object.assign({ id: uid(), t: Date.now(), u: S.yo.nombre || S.yo.email, accion: accion }, extra || {}); }

function nuevaNotaPlano(herr, puntos) {
  const pl = V.plano;
  formNota({ origen: 'plano', origen_id: pl.id, origen_nombre: pl.titulo, pagina: V.pag, herramienta: herr, geom: { p: puntos }, especialidad: pl.esp, bloque_id: pl.bid }, () => pintarNotasPlano());
}
function nuevaNotaFoto(f) {
  formNota({ origen: 'foto', origen_id: f.id, origen_nombre: f.nombre, pagina: 1, herramienta: 'punto', geom: { p: [[0.5, 0.5]] }, especialidad: f.especialidad, bloque_id: f.bid }, () => verFoto(S._vf));
}
/** Formulario de nota nueva (con foto, audio o firma según la herramienta). */
function formNota(base, alGuardar) {
  const adj = { blob: null, tipo: base.herramienta, mime: '' };
  const esps = [...new Set((S.datos.especialidades || []).concat(S.espPlanos || []))];
  modal('Nueva nota', esc(base.origen_nombre || ''), `<div class="form-rejilla">
    <label class="ancho">Título<input id="n-tit" placeholder="Ej.: Fisura en mampostería eje B" maxlength="120"></label>
    <label class="ancho">${base.herramienta === 'texto' ? 'Texto que se verá en el plano' : 'Descripción / observación'}<textarea id="n-desc" rows="3"></textarea></label>
    <label>Estado<select id="n-est">${ESTADOS_NOTA.map(e => `<option>${e}</option>`).join('')}</select></label>
    <label>Prioridad<select id="n-pri"><option>Media</option><option>Alta</option><option>Baja</option></select></label>
    <label>Especialidad<select id="n-esp">${esps.map(e => `<option ${espKey(e) === espKey(base.especialidad) ? 'selected' : ''}>${esc(e)}</option>`).join('')}</select></label>
    <label>Asignado a<select id="n-asig">${usuariosOpciones('')}</select></label></div>
    <div id="n-adj">${base.herramienta === 'foto' ? `<label class="btn gris">${ic('camara')} Tomar o elegir foto<input type="file" accept="image/*" capture="environment" hidden id="n-foto"></label><img id="n-prev" class="prev-adj oculto">` : ''}
      ${base.herramienta === 'audio' ? grabadorHtml() : ''}${base.herramienta === 'firma' ? `<div class="nota">Firme dentro del recuadro:</div><canvas id="n-firma" class="pad-firma" width="600" height="220"></canvas><button class="btn claro mini" onclick="limpiarFirma()">Limpiar</button>` : ''}</div>
    <div class="fila-botones"><button class="btn" id="n-ok">${ic('guardar')} Guardar nota</button><button class="btn claro" onclick="cerrarModal();pintarNotasPlano&&$('#vp-svg')&&pintarNotasPlano()">Cancelar</button></div>`, 620);
  $('#n-tit').focus();
  if (base.herramienta === 'foto') $('#n-foto').addEventListener('change', async e => { const f = e.target.files[0]; if (!f) return; const img = await cargarImagen(f); const cv = document.createElement('canvas'); const sc = Math.min(1, 1600 / Math.max(img.width, img.height)); cv.width = img.width * sc; cv.height = img.height * sc; cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); adj.blob = await new Promise(ok => cv.toBlob(ok, 'image/jpeg', 0.85)); adj.mime = 'image/jpeg'; const pv = $('#n-prev'); pv.src = URL.createObjectURL(adj.blob); pv.classList.remove('oculto'); });
  if (base.herramienta === 'audio') activarGrabador(adj);
  if (base.herramienta === 'firma') activarFirma();
  $('#n-ok').addEventListener('click', async () => {
    if (base.herramienta === 'firma') { const cv = $('#n-firma'); if (cv._trazos) { adj.blob = await new Promise(ok => cv.toBlob(ok, 'image/png')); adj.mime = 'image/png'; } }
    const n = Object.assign({ id: uid() }, base, {
      titulo: $('#n-tit').value.trim() || ({ texto: 'Texto', foto: 'Foto', audio: 'Nota de voz', firma: 'Firma' }[base.herramienta] || 'Observación'),
      descripcion: $('#n-desc').value.trim(), estado: $('#n-est').value, prioridad: $('#n-pri').value, especialidad: $('#n-esp').value, asignado: $('#n-asig').value,
      color: '', adjuntos: [], creado: Date.now(), creado_por: S.yo.email
    });
    n.historial = [hist('Creó la nota', { estado: n.estado, texto: n.descripcion })];
    if (adj.blob) await agregarAdjunto(n, adj.tipo, adj.blob, adj.mime);
    await guardarReg('Observaciones', n);
    prepararNotas(); cerrarModal(); aviso('Nota guardada');
    if (alGuardar) alGuardar();
  });
}
async function agregarAdjunto(n, tipo, blob, mime) {
  const id = uid(), ext = { 'image/jpeg': 'jpg', 'image/png': 'png', 'audio/webm': 'webm', 'audio/mp4': 'm4a', 'audio/ogg': 'ogg' }[mime.split(';')[0]] || 'bin';
  const nombre = 'Obs_' + (tipo || 'adjunto') + '_' + hoyISO() + '_' + id.slice(0, 6) + '.' + ext;
  n.adjuntos = (n.adjuntos || []).concat([{ id, tipo, nombre, mime: mime.split(';')[0], archivo_id: '' }]);
  await BD.put('archivos', { blob, a: Date.now(), n: nombre }, 'adj:' + id);
  await BD.put('adjuntos', { nota: n.id, id }, id);
}
async function subirAdjuntosPendientes() {
  for (const k of await BD.claves('adjuntos')) {
    const p = await BD.get('adjuntos', k), n = tabla('Observaciones').get(p.nota), a = await BD.get('archivos', 'adj:' + p.id);
    if (!n || !a) { await BD.del('adjuntos', k); continue; }
    const ad = (n.adjuntos || []).find(x => x.id === p.id);
    if (!ad) { await BD.del('adjuntos', k); continue; }
    const r = await api('subirArchivo', { destino: 'adjuntos', nombre: ad.nombre, tipo: ad.mime, datos: await aBase64(a.blob) });
    ad.archivo_id = r.id;
    await guardarReg('Observaciones', n);
    await BD.del('adjuntos', k);
  }
}
async function urlAdjunto(ad) {
  const v = await BD.get('archivos', 'adj:' + ad.id);
  if (v && v.blob) return URL.createObjectURL(v.blob);
  if (!ad.archivo_id) return '';
  if (ad.tipo === 'audio') { try { return URL.createObjectURL(await obtenerArchivo(ad.archivo_id)); } catch (e) { return ''; } }
  return urlMini(ad.archivo_id, 1200);
}

function grabadorHtml() { return `<div class="grabador"><button class="btn gris" id="g-btn">${ic('audio')} Grabar</button><span id="g-t" class="nota">Pulse para grabar una nota de voz</span><audio id="g-aud" controls class="oculto"></audio></div>`; }
function activarGrabador(adj) {
  let rec = null, partes = [], t0 = 0, tim = null;
  $('#g-btn').addEventListener('click', async () => {
    if (rec && rec.state === 'recording') { rec.stop(); return; }
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: true });
      const tipo = ['audio/webm', 'audio/mp4', 'audio/ogg'].find(t => window.MediaRecorder && MediaRecorder.isTypeSupported(t)) || '';
      rec = new MediaRecorder(st, tipo ? { mimeType: tipo } : undefined); partes = [];
      rec.ondataavailable = e => partes.push(e.data);
      rec.onstop = () => { st.getTracks().forEach(t => t.stop()); clearInterval(tim); adj.mime = rec.mimeType || tipo || 'audio/webm'; adj.blob = new Blob(partes, { type: adj.mime }); const a = $('#g-aud'); a.src = URL.createObjectURL(adj.blob); a.classList.remove('oculto'); $('#g-btn').innerHTML = ic('audio') + ' Grabar de nuevo'; $('#g-t').textContent = 'Grabación lista'; };
      rec.start(); t0 = Date.now(); $('#g-btn').innerHTML = '■ Detener';
      tim = setInterval(() => { $('#g-t').textContent = 'Grabando… ' + Math.round((Date.now() - t0) / 1000) + ' s'; }, 500);
    } catch (e) { aviso('No se pudo usar el micrófono: ' + e.message, 4000); }
  });
}
function activarFirma() {
  const cv = $('#n-firma'), c = cv.getContext('2d');
  c.fillStyle = '#fff'; c.fillRect(0, 0, cv.width, cv.height); c.strokeStyle = '#1b2a6b'; c.lineWidth = 3; c.lineCap = 'round'; c.lineJoin = 'round';
  let dib = false;
  const p = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
  cv.addEventListener('pointerdown', e => { dib = true; cv.setPointerCapture(e.pointerId); const q = p(e); c.beginPath(); c.moveTo(q[0], q[1]); cv._trazos = true; });
  cv.addEventListener('pointermove', e => { if (!dib) return; const q = p(e); c.lineTo(q[0], q[1]); c.stroke(); });
  cv.addEventListener('pointerup', () => { dib = false; });
}
function limpiarFirma() { const cv = $('#n-firma'); const c = cv.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, cv.width, cv.height); cv._trazos = false; }

/** Detalle de la nota: historial completo, cambiar estado, comentar, adjuntar. */
async function detalleNota(id) {
  const n = tabla('Observaciones').get(id); if (!n) return;
  const puedeEstado = puede('notas_estado');
  const estados = S.yo.rol === 'Contratista' ? ['En proceso', 'Corregida'] : ESTADOS_NOTA;
  const adjs = n.adjuntos || [];
  modal(esc(n.titulo || 'Observación'), `${esc(n.origen === 'plano' ? 'Plano' : 'Foto')}: ${esc(n.origen_nombre || '')}${n.origen === 'plano' ? ' · pág. ' + (n.pagina || 1) : ''}`, `
    <div class="datos-bloque"><div>Estado</div><div><span class="estado-n" style="background:${COLOR_ESTADO[n.estado]}">${esc(n.estado)}</span></div>
      <div>Prioridad</div><div>${esc(n.prioridad || '')}</div><div>Especialidad</div><div>${esc(n.especialidad || '')}</div>
      <div>Bloque</div><div>${esc(BLOQUE[n.bloque_id] ? BLOQUE[n.bloque_id].nombre : 'General')}</div><div>Asignado a</div><div>${esc(n.asignado || 'Sin asignar')}</div>
      <div>Creada</div><div>${new Date(n.creado || n.actualizado).toLocaleString('es-EC')} · ${esc(n.creado_por || '')}</div></div>
    ${n.descripcion ? `<p class="desc-nota">${esc(n.descripcion)}</p>` : ''}
    <div class="adjuntos" id="n-adjs">${adjs.map(a => `<div class="adj" data-adj="${a.id}">${a.tipo === 'audio' ? ic('audio') : ic('imagen')} ${esc(a.tipo)}${a.archivo_id ? '' : ' (por subir)'}</div>`).join('')}</div>
    ${puedeEstado ? `<div class="tit-sec">Actualizar</div><div class="form-rejilla"><label>Nuevo estado<select id="d-est">${estados.map(e => `<option ${e === n.estado ? 'selected' : ''}>${e}</option>`).join('')}</select></label>
      ${puede('notas') ? `<label>Asignado a<select id="d-asig">${usuariosOpciones(n.asignado)}</select></label>` : ''}
      <label class="ancho">Comentario<textarea id="d-com" rows="2" placeholder="Qué se hizo, qué falta…"></textarea></label></div>
      <div class="fila-botones"><button class="btn" id="d-ok">${ic('guardar')} Guardar</button><label class="btn gris">${ic('camara')} Adjuntar foto<input type="file" accept="image/*" capture="environment" hidden id="d-foto"></label>
      ${n.origen === 'plano' && rutaActual().indexOf('plano/') !== 0 ? `<button class="btn claro" onclick="cerrarModal();ir('plano/${n.origen_id}?nota=${n.id}')">${ic('plano')} Ver en el plano</button>` : ''}
      ${puede('notas') ? `<button class="btn claro" id="d-borrar">${ic('borrar')} Eliminar</button>` : ''}</div>` : ''}
    <div class="tit-sec">Historial</div><div class="historial">${(n.historial || []).slice().reverse().map(h => `<div><i style="background:${COLOR_ESTADO[h.estado] || '#9CA3AF'}"></i><div><b>${esc(h.accion)}</b>${h.estado ? ` → <span style="color:${COLOR_ESTADO[h.estado]}">${esc(h.estado)}</span>` : ''}${h.texto ? `<p>${esc(h.texto)}</p>` : ''}<span>${esc(h.u)} · ${new Date(h.t).toLocaleString('es-EC')}</span></div></div>`).join('')}</div>`, 640);
  // Adjuntos (fotos, audio, firma) con vista previa
  for (const a of adjs) {
    const el = $(`[data-adj="${a.id}"]`); const u = await urlAdjunto(a);
    if (!el || !u) continue;
    el.innerHTML = a.tipo === 'audio' ? `<audio controls src="${u}"></audio>` : `<img src="${u}" onclick="window.open(this.src,'_blank')">`;
  }
  if (!puedeEstado) return;
  let fotoNueva = null;
  $('#d-foto').addEventListener('change', async e => { const f = e.target.files[0]; if (!f) return; const img = await cargarImagen(f); const cv = document.createElement('canvas'); const sc = Math.min(1, 1600 / Math.max(img.width, img.height)); cv.width = img.width * sc; cv.height = img.height * sc; cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); fotoNueva = await new Promise(ok => cv.toBlob(ok, 'image/jpeg', 0.85)); aviso('Foto lista: pulse Guardar'); });
  $('#d-ok').addEventListener('click', async () => {
    const est = $('#d-est').value, com = $('#d-com').value.trim(), asig = $('#d-asig') ? $('#d-asig').value : n.asignado;
    if (est === n.estado && !com && !fotoNueva && asig === n.asignado) { cerrarModal(); return; }
    if (fotoNueva) { await agregarAdjunto(n, 'foto', fotoNueva, 'image/jpeg'); n.historial = (n.historial || []).concat([hist('Adjuntó una foto')]); }
    if (asig !== n.asignado) { n.historial = (n.historial || []).concat([hist('Asignó a ' + (asig || 'nadie'))]); n.asignado = asig; }
    if (est !== n.estado || com) n.historial = (n.historial || []).concat([hist(est !== n.estado ? 'Cambió el estado' : 'Comentó', { estado: est !== n.estado ? est : '', texto: com })]);
    n.estado = est;
    await guardarReg('Observaciones', n); prepararNotas(); cerrarModal(); aviso('Nota actualizada');
    if ($('#vp-svg')) pintarNotasPlano(); else mostrar();
  });
  const bb = $('#d-borrar');
  if (bb) bb.addEventListener('click', async () => { if (!confirm('¿Eliminar esta nota?')) return; await eliminarReg('Observaciones', n.id); prepararNotas(); cerrarModal(); if ($('#vp-svg')) pintarNotasPlano(); else mostrar(); });
}

// Lista general de inspecciones / notas
function vNotas(c) {
  const F = S.filtros.notas = S.filtros.notas || {};
  let L = (S.notas || []).filter(n => (!F.est || n.estado === F.est) && (!F.b || String(n.bloque_id) === F.b) && (!F.o || n.origen === F.o) && (!F.e || espKey(n.especialidad) === espKey(F.e)));
  if (F.mias) { const m = new Set(misPendientes().map(n => n.id)); L = L.filter(n => m.has(n.id)); }
  if (F.q) { const q = norm(F.q); L = L.filter(n => norm(n.titulo + ' ' + n.descripcion + ' ' + n.origen_nombre + ' ' + n.asignado).includes(q)); }
  const cuenta = (e) => (S.notas || []).filter(n => n.estado === e).length;
  c.innerHTML = migas([['Inicio', 'inicio'], ['Inspecciones']]) + `<div class="tarjeta"><h2>Inspecciones y observaciones<span class="der">${L.length} de ${(S.notas || []).length}</span></h2>
    <div class="resumen-estados">${ESTADOS_NOTA.map(e => `<a class="${F.est === e ? 'activo' : ''}" onclick="${act(() => { F.est = F.est === e ? '' : e; mostrar(); })}"><i style="background:${COLOR_ESTADO[e]}"></i><b>${cuenta(e)}</b>${e}</a>`).join('')}</div>
    <div class="filtros"><div class="buscar">${ic('buscar')}<input id="q-notas" placeholder="Buscar…" value="${esc(F.q || '')}"></div>
      <select onchange="S.filtros.notas.b=this.value;mostrar()"><option value="">Todos los bloques</option>${BLOQUES.map(b => `<option value="${b.id}" ${F.b === String(b.id) ? 'selected' : ''}>${esc(b.nombre)}</option>`).join('')}</select>
      <select onchange="S.filtros.notas.o=this.value;mostrar()"><option value="">Planos y fotos</option><option value="plano" ${F.o === 'plano' ? 'selected' : ''}>Sobre planos</option><option value="foto" ${F.o === 'foto' ? 'selected' : ''}>Sobre fotos</option></select>
      <label class="check"><input type="checkbox" ${F.mias ? 'checked' : ''} onchange="S.filtros.notas.mias=this.checked;mostrar()"> Solo las mías</label></div>
    <div class="lista-notas">${L.map(n => itemNota(n)).join('') || `<div class="vacio">${ic('notas')}<div>No hay notas. Ábralas desde un plano (herramientas de la barra) o desde una fotografía.</div></div>`}</div></div>`;
  const inp = $('#q-notas');
  inp.addEventListener('input', debounce(() => { F.q = inp.value; const pos = inp.selectionStart; mostrar(); const n = $('#q-notas'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } }, 350));
}

/* ===== docs.js ===== */
// =====================================================================  DOCUMENTOS (se suben solo desde la web)
const esWeb = () => window.matchMedia('(pointer:fine)').matches && window.innerWidth >= 900;
function iconoDoc(m, n) { return /pdf/i.test(m) || /\.pdf$/i.test(n) ? 'pdf' : /image/.test(m) ? 'imagen' : /sheet|excel|csv/.test(m) || /\.xlsx?$/i.test(n) ? 'excel' : /word|document/.test(m) || /\.docx?$/i.test(n) ? 'word' : 'archivo'; }
function vDocumentos(c, p) {
  const cat = p[0] ? decodeURIComponent(p[0]) : '';
  const F = S.filtros.docs = S.filtros.docs || {};
  const cats = S.categoriasDoc.length ? S.categoriasDoc : [...new Set(S.docs.map(d => d.c))];
  const q = norm(F.q || '');
  let h;
  const subir = puede('documentos') ? (esWeb() ? `<div class="subida"><b>${ic('subir')} Cargar documentos</b>
      <select id="d-cat">${cats.map(x => `<option ${x === cat ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>
      <label class="btn">${ic('archivo')} Elegir archivos (PDF, Word, Excel, imágenes)<input type="file" id="d-arch" multiple hidden accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.jpg,.jpeg,.png,.dwg,.zip,.ppt,.pptx,.txt"></label>
      <span class="nota">Máximo 30 MB por archivo. Se guardan en Drive, en la carpeta de su categoría.</span></div>`
    : '<div class="nota">Los documentos se cargan desde la versión web (computadora).</div>') : '';
  if (q || cat) {
    const L = S.docs.filter(d => (!cat || d.c === cat) && (!q || norm(d.n + ' ' + d.s).includes(q))).sort((a, b) => b.a - a.a);
    h = `<div class="lista-docs">${L.map(itemDoc).join('') || '<div class="vacio">Sin documentos</div>'}</div>`;
  } else {
    h = `<div class="lista-carpetas">${cats.map(x => { const n = S.docs.filter(d => d.c === x).length; return `<a onclick="ir('documentos/${encodeURIComponent(x)}')">${ic('carpeta')}<div><b>${esc(x)}</b><span>${n} archivo${n === 1 ? '' : 's'}</span></div>${ic('der')}</a>`; }).join('')}</div>`;
  }
  c.innerHTML = migas(cat ? [['Inicio', 'inicio'], ['Documentos', 'documentos'], [cat]] : [['Inicio', 'inicio'], ['Documentos']]) + `<div class="tarjeta"><h2>${cat ? esc(cat) : 'Documentos'}<span class="der">${S.docs.length} archivos</span></h2>
    ${subir}<div class="filtros"><div class="buscar">${ic('buscar')}<input id="q-docs" placeholder="Buscar documentos…" value="${esc(F.q || '')}"></div></div>${h}</div>`;
  const inp = $('#q-docs');
  inp.addEventListener('input', debounce(() => { F.q = inp.value; const pos = inp.selectionStart; mostrar(); const n = $('#q-docs'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } }, 350));
  const ar = $('#d-arch'); if (ar) ar.addEventListener('change', () => subirDocumentos([...ar.files], $('#d-cat').value));
}
function itemDoc(d) {
  return `<div class="doc">${ic(iconoDoc(d.m, d.n), 'rojo')}<div onclick="verDoc('${d.id}')" style="cursor:pointer"><b>${esc(d.n)}</b><span>${esc(d.c)}${d.s ? ' / ' + esc(d.s) : ''} · ${fechaCorta(d.a)} · ${(d.t / 1048576).toFixed(2)} MB ${marcaOffline(d.id)}</span></div>
    <button class="btn mini claro" title="Guardar para ver sin internet" onclick="${act(() => guardarOffline(d))}">${ic('bajar')}</button><button class="btn mini claro" onclick="verDoc('${d.id}')">${ic('abrir')}</button></div>`;
}
async function guardarOffline(d) {
  try { aviso('Descargando ' + d.n + '…', 8000); await obtenerArchivo(d.id, d.a); aviso('Disponible sin internet: ' + d.n); mostrar(); }
  catch (e) { aviso(e.message, 5000); }
}
async function verDoc(id) {
  const d = S.docs.find(x => x.id === id) || { id, n: '', m: '' };
  if (S.cacheados.has(id) || !navigator.onLine) {
    try { const b = await obtenerArchivo(id, navigator.onLine ? d.a : 0); const u = URL.createObjectURL(b); if (/pdf|image/.test(b.type)) window.open(u, '_blank'); else bajarBlob(b, d.n); return; }
    catch (e) { aviso(e.message, 5000); return; }
  }
  abrirUrl(urlVer(id));
}
async function subirDocumentos(archivos, cat) {
  if (!archivos.length) return;
  if (!navigator.onLine) return aviso('Se necesita internet para cargar documentos.', 4000);
  let ok = 0;
  for (const a of archivos) {
    if (a.size > 30 * 1048576) { aviso(a.name + ' supera 30 MB: súbalo directamente a Drive.', 5000); continue; }
    aviso(`Subiendo ${a.name} (${ok + 1} de ${archivos.length})…`, 60000);
    try { await api('subirArchivo', { destino: 'documentos', categoria: cat, nombre: a.name, tipo: a.type || 'application/octet-stream', datos: await aBase64(a) }); ok++; }
    catch (e) { aviso('Error con ' + a.name + ': ' + e.message, 6000); }
  }
  aviso(ok + ' documento(s) cargados. Actualizando lista…', 3000);
  try { await actualizarDatosObra(true); } catch (e) { }
  mostrar();
}

// =====================================================================  APUS (base maestra, funciona sin internet)
function indiceApu() {
  if (S._apuIdx && S._apuIdx.v === S.apu) return S._apuIdx.L;
  const L = [];
  Object.keys(S.apu || {}).forEach(k => {
    if (k[0] === '_') return;
    const a = S.apu[k], r = S.porOf[k];
    L.push({ n: +k, cod: r ? r.cod : '', d: tipoOracion(a.d || (r ? r.d : '')), u: a.u || (r ? r.u : ''), pu: +a.vo || (r ? r.pu : 0), e: r ? r.e : '', c: r ? r.c : '', bx: r ? r.bx : '', r });
  });
  L.forEach(x => { x.k = norm([x.n, x.cod, x.d, x.u, x.e, x.c].join(' ')); });
  L.sort((a, b) => a.n - b.n);
  S._apuIdx = { v: S.apu, L };
  return L;
}
function vApus(c) {
  const F = S.filtros.apu = S.filtros.apu || { unicos: true };
  if (!S.apu) {
    c.innerHTML = migas([['Inicio', 'inicio'], ['APUs']]) + `<div class="tarjeta"><div class="vacio">${ic('apu')}<div>${S.apuVersion ? 'Los APU se están descargando… vuelva en un momento.' : 'Aún no hay APU. Suba el libro de APU (archivo que empiece con «APUS») a Drive: 00. APP UEAloag › 05 APUS.'}</div>
      ${S.apuVersion && navigator.onLine ? `<button class="btn" onclick="${act(async () => { aviso('Descargando APU…', 20000); try { await actualizarDatosObra(false); aviso('APU listos'); } catch (e) { aviso(e.message); } mostrar(); })}">Descargar ahora</button>` : ''}</div></div>`;
    return;
  }
  let L = indiceApu();
  const pal = norm(F.q || '').split(/\s+/).filter(Boolean);
  L = L.filter(x => (!F.e || x.e === F.e) && (!F.c || x.c === F.c) && (!F.u || x.u === F.u) && pal.every(p => x.k.includes(p)));
  if (F.unicos) { const vis = new Set(); L = L.filter(x => { const k = x.cod + '|' + norm(x.d) + '|' + x.pu; if (vis.has(k)) return false; vis.add(k); return true; }); }
  const todos = indiceApu();
  const esps = [...new Set(todos.map(x => x.e).filter(Boolean))], caps = [...new Set(todos.filter(x => !F.e || x.e === F.e).map(x => x.c).filter(Boolean))].sort(), unis = [...new Set(todos.map(x => x.u).filter(Boolean))].sort();
  const porPag = 100, pags = Math.max(1, Math.ceil(L.length / porPag)); S.pag = Math.min(S.pag || 1, pags);
  c.innerHTML = migas([['Inicio', 'inicio'], ['APUs']]) + `<div class="tarjeta"><h2>Análisis de precios unitarios<span class="der">${L.length} APU</span></h2>
    <div class="filtros"><div class="buscar" style="flex:2 1 300px">${ic('buscar')}<input id="q-apu" placeholder="Buscar por código, descripción, N° de rubro…" value="${esc(F.q || '')}"></div>
      <select onchange="S.filtros.apu.e=this.value;S.filtros.apu.c='';S.pag=1;mostrar()"><option value="">Todas las especialidades</option>${esps.map(e => `<option ${F.e === e ? 'selected' : ''}>${esc(e)}</option>`).join('')}</select>
      <select onchange="S.filtros.apu.c=this.value;S.pag=1;mostrar()"><option value="">Todos los capítulos</option>${caps.map(e => `<option ${F.c === e ? 'selected' : ''}>${esc(e)}</option>`).join('')}</select>
      <select onchange="S.filtros.apu.u=this.value;S.pag=1;mostrar()"><option value="">Todas las unidades</option>${unis.map(e => `<option ${F.u === e ? 'selected' : ''}>${esc(e)}</option>`).join('')}</select>
      <label class="check"><input type="checkbox" ${F.unicos ? 'checked' : ''} onchange="S.filtros.apu.unicos=this.checked;S.pag=1;mostrar()"> Sin repetidos (mismo código en varios bloques)</label></div>
    <div class="tabla-cont"><table class="tabla"><thead><tr><th>N°</th><th>Código</th><th>Descripción</th><th>Unidad</th><th class="n">P. unitario</th><th class="solo-escritorio">Especialidad</th><th class="solo-escritorio">Capítulo</th></tr></thead><tbody>
    ${L.slice((S.pag - 1) * porPag, S.pag * porPag).map(x => `<tr class="fila" onclick="verApu(${x.n})"><td>${x.n}</td><td>${esc(x.cod)}</td><td>${esc(x.d)}</td><td>${esc(x.u)}</td><td class="n">${fmt$(x.pu, 2)}</td><td class="solo-escritorio">${esc(x.e)}</td><td class="solo-escritorio">${esc(x.c)}</td></tr>`).join('') || '<tr><td colspan="7"><div class="vacio">Sin resultados</div></td></tr>'}
    </tbody></table></div>${pags > 1 ? `<div class="paginas">${paginas(pags)}</div>` : ''}</div>`;
  const inp = $('#q-apu');
  inp.addEventListener('input', debounce(() => { F.q = inp.value; S.pag = 1; const pos = inp.selectionStart; mostrar(); const n = $('#q-apu'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } }, 300));
}
function verApu(n) {
  const a = S.apu && S.apu[n], r = S.porOf[n];
  if (!a) return aviso('No hay APU para el rubro ' + n);
  modal(`APU · Rubro N° ${n}${r ? ' · ' + esc(r.cod) : ''}`, esc(a.d) + ' · ' + esc(a.u), `${r ? `<div class="nota" style="margin-bottom:8px">${esc(r.e)} · ${esc(r.c)} · ${esc(r.bx)}</div>` : ''}
    <div class="resumen-apu"><div><span>Equipos</span><b>${fmtN(+a.st.EQ || 0, 4)}</b></div><div><span>Mano de obra</span><b>${fmtN(+a.st.MO || 0, 4)}</b></div><div><span>Materiales</span><b>${fmtN(+a.st.MA || 0, 4)}</b></div><div><span>Transporte</span><b>${fmtN(+a.st.TR || 0, 4)}</b></div><div class="t"><span>Precio unitario</span><b>${fmt$(+a.vo || 0, 2)}</b></div></div>
    ${htmlApu(n)}${r ? `<div class="fila-botones"><button class="btn claro" onclick="cerrarModal();detalleRubro(${r.n})">${ic('lista')} Ver rubro en cantidades</button></div>` : ''}`, 820);
}
function seccionApu(n) { return `<div id="apu-${n}">${S.apu && S.apu[n] ? htmlApu(n) : '<div class="nota">APU no disponible para este rubro.</div>'}</div>`; }

/* ===== libro.js ===== */
// =====================================================================  LIBRO DE OBRA DIGITAL
const CARGOS = ['Ingenieros', 'Arquitectos', 'Topógrafos', 'Maestros', 'Oficiales', 'Ayudantes', 'Subcontratistas', 'Otros'];
const EQUIPOS = ['Retroexcavadora', 'Excavadora', 'Volqueta', 'Concretera', 'Compactador', 'Camión Grúa', 'Herramienta menor', 'Otros'];
const CLIMA = { B: ['Bueno', '#1E9E4A'], R: ['Regular', '#F28C28'], M: ['Malo', '#E30613'] };
const totalDe = (l, k) => (l || []).reduce((s, x) => s + (Number(x[k]) || 0), 0);

function vLibro(c, p) {
  if (p[0]) return formLibro(c, p[0]);
  const F = S.filtros.libro = S.filtros.libro || {};
  const L = registros('Libro_Obra').sort((a, b) => b.fecha.localeCompare(a.fecha));
  const meses = [...new Set(L.map(l => l.fecha.slice(0, 7)))];
  const ym = F.ym || meses[0] || hoyISO().slice(0, 7);
  const delMes = L.filter(l => l.fecha.slice(0, 7) === ym);
  const hoy = hoyISO(), yaHoy = L.some(l => l.fecha === hoy);
  // Calendario del mes
  const [y, m] = ym.split('-').map(Number);
  const primero = new Date(y, m - 1, 1), dias = new Date(y, m, 0).getDate();
  const porDia = {}; delMes.forEach(l => { porDia[+l.fecha.slice(8)] = l; });
  let cal = ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(d => `<b>${d}</b>`).join('') + '<i></i>'.repeat((primero.getDay() + 6) % 7);
  for (let d = 1; d <= dias; d++) {
    const f = ym + '-' + String(d).padStart(2, '0'), l = porDia[d];
    cal += `<a class="${l ? 'con' : ''} ${f === hoy ? 'hoy' : ''}" onclick="ir('libro/${f}')">${d}${l ? `<i style="background:${(CLIMA[l.clima] || CLIMA.B)[1]}"></i>` : ''}</a>`;
  }
  const mesesSel = [...new Set(meses.concat([hoy.slice(0, 7)]))].sort().reverse();
  c.innerHTML = migas([['Inicio', 'inicio'], ['Libro de obra']]) + `<div class="rejilla libro-rejilla">
    <div class="tarjeta"><h2>Libro de obra<span class="der"><select onchange="S.filtros.libro.ym=this.value;mostrar()">${mesesSel.map(x => `<option value="${x}" ${x === ym ? 'selected' : ''}>${etiquetaMes(x)}</option>`).join('')}</select></span></h2>
      ${puede('libro') ? `<button class="btn grande" onclick="ir('libro/${hoy}')">${ic(yaHoy ? 'lapiz' : 'agregar')} ${yaHoy ? 'Editar el registro de hoy' : 'Registro de hoy'}</button>` : ''}
      <div class="calendario">${cal}</div>
      <div class="leyenda">${Object.keys(CLIMA).map(k => `<span><i style="background:${CLIMA[k][1]}"></i>${CLIMA[k][0]}</span>`).join('')}</div>
      <div class="resumen-mes"><div><b>${delMes.length}</b><span>días registrados</span></div><div><b>${delMes.length ? Math.round(delMes.reduce((s, l) => s + totalDe(l.personal, 'cantidad'), 0) / delMes.length) : 0}</b><span>personas / día (promedio)</span></div>
        <div><b>${delMes.filter(l => l.clima === 'M').length}</b><span>días de clima malo</span></div></div></div>
    <div class="tarjeta"><h2>Registros de ${etiquetaMes(ym)}</h2>${delMes.map(l => `<div class="item-libro" onclick="ir('libro/${l.fecha}')"><div class="fecha-l"><b>${+l.fecha.slice(8)}</b><span>${deISO(l.fecha).toLocaleDateString('es-EC', { weekday: 'short' })}</span></div>
      <div><span class="clima-chip" style="background:${(CLIMA[l.clima] || CLIMA.B)[1]}">${(CLIMA[l.clima] || CLIMA.B)[0]}</span> <b>${totalDe(l.personal, 'cantidad')}</b> personas · <b>${totalDe(l.equipos, 'cantidad')}</b> equipos
      <p>${esc((l.descripcion || '').slice(0, 160))}</p></div></div>`).join('') || '<div class="vacio">Sin registros este mes.</div>'}</div></div>`;
}

function formLibro(c, fecha) {
  const prev = tabla('Libro_Obra').get(fecha);
  const L = prev && !prev.eliminado ? JSON.parse(JSON.stringify(prev)) : { id: fecha, fecha, clima: 'B', clima_manana: '', clima_tarde: '', clima_noche: '', personal: CARGOS.map(x => ({ cargo: x, cantidad: 0 })), equipos: EQUIPOS.map(x => ({ equipo: x, cantidad: 0 })), actividades: [] };
  const ed = puede('libro');
  const fotos = S.fotos.filter(f => hoyISO(f.fecha) === fecha);
  const notasDia = (S.notas || []).filter(n => (n.historial || []).some(h => hoyISO(new Date(h.t)) === fecha));
  const sel = (k) => `<div class="clima-sel" data-k="${k}">${Object.keys(CLIMA).map(x => `<button type="button" class="${L[k] === x ? 'activo' : ''}" data-v="${x}" style="--c:${CLIMA[x][1]}" ${ed ? '' : 'disabled'}><b>${x}</b> ${CLIMA[x][0]}</button>`).join('')}</div>`;
  const filas = (lista, k) => lista.map((x, i) => `<tr><td>${ed ? `<input data-l="${k}" data-i="${i}" data-c="${k === 'personal' ? 'cargo' : 'equipo'}" value="${esc(x[k === 'personal' ? 'cargo' : 'equipo'])}">` : esc(x[k === 'personal' ? 'cargo' : 'equipo'])}</td><td class="n"><input type="number" min="0" step="1" data-l="${k}" data-i="${i}" data-c="cantidad" value="${Number(x.cantidad) || 0}" ${ed ? '' : 'disabled'}></td></tr>`).join('');
  const d = deISO(fecha);
  const ant = new Date(d.getTime() - 86400000), sig = new Date(d.getTime() + 86400000);
  c.innerHTML = migas([['Inicio', 'inicio'], ['Libro de obra', 'libro'], [fechaCorta(d)]]) + `<div class="tarjeta form-libro">
    <h2><span><button class="btn mini claro" onclick="ir('libro/${hoyISO(ant)}')">${ic('izq')}</button> ${esc(fechaLarga(d))} <button class="btn mini claro" onclick="ir('libro/${hoyISO(sig)}')">${ic('der')}</button></span>
      <span class="der">${prev ? 'Registrado por ' + esc(prev.usuario || prev.por || '') : 'Nuevo registro'}</span></h2>
    <div class="libro-sec"><div class="tit-sec">1. Condiciones del día — Clima</div>${sel('clima')}
      <details ${L.clima_manana || L.clima_tarde ? 'open' : ''}><summary>Clima por jornada (mañana, tarde y noche)</summary>
        <div class="form-rejilla"><label>Mañana${sel('clima_manana')}</label><label>Tarde${sel('clima_tarde')}</label><label>Noche${sel('clima_noche')}</label>
        <label class="ancho">Incidencias del clima<input id="l-inc" value="${esc(L.incidencias_clima || '')}" placeholder="Ej.: Llovizna de 08h00 a 12h00" ${ed ? '' : 'disabled'}></label></div></details></div>
    <div class="libro-sec"><div class="tit-sec">2. Descripción general</div><textarea id="l-desc" rows="3" ${ed ? '' : 'disabled'} placeholder="Resumen de lo ocurrido en la obra durante el día">${esc(L.descripcion || '')}</textarea></div>
    <div class="libro-sec"><div class="tit-sec">3. Avance del día</div><textarea id="l-av" rows="3" ${ed ? '' : 'disabled'} placeholder="Trabajos ejecutados, frentes de trabajo, cantidades aproximadas">${esc(L.avance_dia || '')}</textarea>
      <div class="tabla-cont"><table class="tabla t-act"><thead><tr><th>Actividad</th><th>Bloque</th><th class="n">Cantidad</th><th>Unid.</th>${ed ? '<th></th>' : ''}</tr></thead><tbody id="l-acts">${(L.actividades || []).map((a, i) => filaAct(a, i, ed)).join('')}</tbody></table></div>
      ${ed ? `<button class="btn mini claro" id="l-addact">${ic('agregar')} Agregar actividad</button>` : ''}</div>
    <div class="libro-sec dos"><div><div class="tit-sec">4. Personal en obra</div><table class="tabla t-libro"><thead><tr><th>Cargo</th><th class="n">Cantidad</th></tr></thead><tbody>${filas(L.personal, 'personal')}</tbody><tfoot><tr><td>Total</td><td class="n" id="t-per">${totalDe(L.personal, 'cantidad')}</td></tr></tfoot></table>${ed ? `<button class="btn mini claro" data-add="personal">${ic('agregar')} Otro cargo</button>` : ''}</div>
      <div><div class="tit-sec">5. Equipos en obra</div><table class="tabla t-libro"><thead><tr><th>Equipo</th><th class="n">Cantidad</th></tr></thead><tbody>${filas(L.equipos, 'equipos')}</tbody><tfoot><tr><td>Total</td><td class="n" id="t-eq">${totalDe(L.equipos, 'cantidad')}</td></tr></tfoot></table>${ed ? `<button class="btn mini claro" data-add="equipos">${ic('agregar')} Otro equipo</button>` : ''}</div></div>
    <div class="libro-sec"><div class="tit-sec">6. Observaciones</div><textarea id="l-obs" rows="3" ${ed ? '' : 'disabled'} placeholder="Instrucciones al contratista, novedades, seguridad, calidad…">${esc(L.observaciones || '')}</textarea></div>
    <div class="libro-sec"><div class="tit-sec">Fotografías del día (${fotos.length})</div>${fotos.length ? `<div class="galeria mini">${fotos.map(f => `<div class="foto" onclick="${act(() => { S._galeria = fotos; verFoto(fotos.indexOf(f)); })}"><img loading="lazy" src="${urlFoto(f, 300)}"></div>`).join('')}</div>` : '<div class="nota">No hay fotos tomadas este día.</div>'}
      ${notasDia.length ? `<div class="tit-sec">Notas con movimiento este día (${notasDia.length})</div>${notasDia.map(n => itemNota(n)).join('')}` : ''}</div>
    <div class="fila-botones">${ed ? `<button class="btn grande" id="l-ok">${ic('guardar')} Guardar registro</button><button class="btn gris" id="l-copiar">${ic('deshacer')} Copiar personal y equipos del día anterior</button>` : ''}
      <button class="btn claro" onclick="ir('reportes/diario/${fecha}')">${ic('reporte')} Reporte diario</button></div></div>`;
  if (!ed) return;
  $$('.clima-sel').forEach(g => g.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const k = g.dataset.k; L[k] = L[k] === b.dataset.v && k !== 'clima' ? '' : b.dataset.v; $$('button', g).forEach(x => x.classList.toggle('activo', L[k] === x.dataset.v)); }));
  const leerTablas = () => { $$('[data-l]').forEach(i => { const lista = L[i.dataset.l]; const o = lista[+i.dataset.i]; if (!o) return; o[i.dataset.c] = i.dataset.c === 'cantidad' ? Math.max(0, +i.value || 0) : i.value; }); };
  c.addEventListener('input', e => { if (e.target.dataset.l) { leerTablas(); $('#t-per').textContent = totalDe(L.personal, 'cantidad'); $('#t-eq').textContent = totalDe(L.equipos, 'cantidad'); } });
  $$('[data-add]').forEach(b => b.addEventListener('click', () => { guardarBorrador(); const k = b.dataset.add; const n = prompt(k === 'personal' ? 'Cargo:' : 'Equipo:'); if (!n) return; L[k].push(k === 'personal' ? { cargo: n, cantidad: 0 } : { equipo: n, cantidad: 0 }); S._borradorLibro = L; formLibroRepintar(c, fecha, L); }));
  const leerActs = () => { L.actividades = $$('#l-acts tr').map(tr => ({ descripcion: $('[data-a=d]', tr).value.trim(), bloque: $('[data-a=b]', tr).value, cantidad: $('[data-a=q]', tr).value === '' ? '' : +$('[data-a=q]', tr).value, unidad: $('[data-a=u]', tr).value.trim() })).filter(a => a.descripcion); };
  $('#l-addact').addEventListener('click', () => { const tb = $('#l-acts'); tb.insertAdjacentHTML('beforeend', filaAct({}, tb.children.length, true)); });
  $('#l-acts').addEventListener('click', e => { const b = e.target.closest('[data-borrar]'); if (b) b.closest('tr').remove(); });
  function guardarBorrador() { leerTablas(); leerActs(); L.incidencias_clima = $('#l-inc').value; L.descripcion = $('#l-desc').value; L.avance_dia = $('#l-av').value; L.observaciones = $('#l-obs').value; }
  $('#l-copiar').addEventListener('click', () => {
    const anterior = registros('Libro_Obra').filter(x => x.fecha < fecha).sort((a, b) => b.fecha.localeCompare(a.fecha))[0];
    if (!anterior) return aviso('No hay un registro anterior');
    guardarBorrador(); L.personal = JSON.parse(JSON.stringify(anterior.personal || [])); L.equipos = JSON.parse(JSON.stringify(anterior.equipos || []));
    formLibroRepintar(c, fecha, L); aviso('Copiado del ' + fechaCorta(deISO(anterior.fecha)));
  });
  $('#l-ok').addEventListener('click', async () => {
    guardarBorrador();
    L.usuario = L.usuario || S.yo.email;
    await guardarReg('Libro_Obra', L);
    S._borradorLibro = null; aviso('Registro del libro de obra guardado'); ir('libro');
  });
}
function formLibroRepintar(c, fecha, L) { const k = 'Libro_Obra'; const real = tabla(k).get(fecha); tabla(k).set(fecha, Object.assign({}, L, { eliminado: false, _temp: true })); formLibro(c, fecha); if (real) tabla(k).set(fecha, real); else tabla(k).delete(fecha); }
function filaAct(a, i, ed) {
  if (!ed) return `<tr><td>${esc(a.descripcion)}</td><td>${esc(a.bloque || '')}</td><td class="n">${esc(a.cantidad)}</td><td>${esc(a.unidad || '')}</td></tr>`;
  return `<tr><td><input data-a="d" value="${esc(a.descripcion || '')}" placeholder="Ej.: Enlucido de paredes eje 3-5"></td><td><select data-a="b"><option value="">—</option>${BLOQUES.map(b => `<option ${a.bloque === b.nombre ? 'selected' : ''}>${esc(b.nombre)}</option>`).join('')}</select></td>
    <td class="n"><input data-a="q" type="number" step="any" value="${esc(a.cantidad === undefined ? '' : a.cantidad)}"></td><td><input data-a="u" value="${esc(a.unidad || '')}" size="4"></td><td><button class="btn mini claro" data-borrar>${ic('borrar')}</button></td></tr>`;
}

/* ===== reportes.js ===== */
// =====================================================================  REPORTES E INFORMES (PDF · Word · WhatsApp)
// - Reporte diario: libro de obra + fotos del día + notas → resumen técnico automático.
// - Informe mensual de consultoría y de aprobación de planilla: plantillas Word (docxtemplater) editables.
// - Reportes personalizados: inspección, fotográfico, personal y equipo, cantidades, avance.

async function librerias() {
  const cargar = (u) => new Promise((ok, mal) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = () => mal(new Error('No se pudo cargar ' + u)); document.head.appendChild(s); });
  if (!(window.jspdf && window.jspdf.jsPDF)) await cargar('vendor/jspdf.umd.min.js');
  if (!(window.jspdf && window.jspdf.jsPDF && window.jspdf.jsPDF.API.autoTable)) await cargar('vendor/jspdf.plugin.autotable.min.js');
  if (!window.html2canvas) await cargar('vendor/html2canvas.min.js');
  if (!window.PizZip) await cargar('vendor/pizzip.min.js');
  if (!window.docxtemplater) await cargar('vendor/docxtemplater.js');
}

// ---------------------------------------------------------------- Imágenes para los documentos
async function imagenFoto(f, ancho) {
  const loc = await BD.get('archivos', 'foto:' + f.id);
  if (loc && loc.blob) return reducirImagen(loc.blob, ancho || 1000);
  const k = 'mini:' + f.archivo_id + ':' + (ancho || 1000), c = await BD.get('archivos', k);
  if (c && c.blob) return c.blob;
  if (!f.archivo_id || !navigator.onLine) return null;
  try {
    const r = await api('miniaturas', { ids: [f.archivo_id], ancho: ancho || 1000 });
    const b64 = r.imagenes && r.imagenes[f.archivo_id]; if (!b64) return null;
    const blob = deBase64(b64, 'image/jpeg'); await BD.put('archivos', { blob, a: Date.now() }, k); return blob;
  } catch (e) { return null; }
}
async function reducirImagen(blob, ancho) {
  const img = await cargarImagen(blob); const sc = Math.min(1, ancho / img.width);
  const cv = document.createElement('canvas'); cv.width = Math.round(img.width * sc); cv.height = Math.round(img.height * sc);
  cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
  return new Promise(ok => cv.toBlob(ok, 'image/jpeg', 0.85));
}
const blobADataUrl = (b) => new Promise(ok => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.readAsDataURL(b); });
async function dimensiones(blob) { const i = await cargarImagen(blob); return [i.width, i.height]; }
async function fotosParaDoc(fotos, max) {
  const out = [];
  for (const f of fotos.slice(0, max || 40)) {
    const b = await imagenFoto(f, 1000); if (!b) continue;
    out.push({ blob: b, dim: await dimensiones(b), pie: piePie(f, out.length + 1) });
  }
  return out;
}
function piePie(f, i) {
  return `Fotografía ${i}. ${f.actividad || f.descripcion || (f.rub ? f.rub.d : f.capitulo) || ''} — ${f.especialidad || ''} · ${f.bloque || ''} · ${f.fecha.toLocaleString('es-EC', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}${f.rubro ? ' · Rubro N° ' + f.rubro : ''}`;
}

// ---------------------------------------------------------------- Word desde bloques (sin plantilla)
const xmlEsc = (s) => String(s === null || s === undefined ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const W_NS = 'xmlns:wpc="http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture" xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
function runXml(t, o) {
  o = o || {};
  const pr = (o.b ? '<w:b/>' : '') + (o.i ? '<w:i/>' : '') + (o.color ? `<w:color w:val="${o.color}"/>` : '') + (o.sz ? `<w:sz w:val="${o.sz}"/><w:szCs w:val="${o.sz}"/>` : '');
  return String(t).split('\n').map((l, i) => (i ? '<w:r><w:br/></w:r>' : '') + `<w:r>${pr ? `<w:rPr>${pr}</w:rPr>` : ''}<w:t xml:space="preserve">${xmlEsc(l)}</w:t></w:r>`).join('');
}
function parXml(t, o) {
  o = o || {};
  const ppr = (o.estilo ? `<w:pStyle w:val="${o.estilo}"/>` : '') + (o.al ? `<w:jc w:val="${o.al}"/>` : '') + (o.salto ? '<w:pageBreakBefore/>' : '') + (o.esp !== undefined ? `<w:spacing w:after="${o.esp}"/>` : '');
  return `<w:p>${ppr ? `<w:pPr>${ppr}</w:pPr>` : ''}${t ? runXml(t, o) : ''}</w:p>`;
}
function imgXml(rid, n, cx, cy) {
  return `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="${n}" name="Imagen ${n}"/>
    <wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
    <pic:pic><pic:nvPicPr><pic:cNvPr id="${n}" name="img${n}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="${rid}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>
    <pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;
}
function tablaXml(cab, filas, anchos, total) {
  const tw = 9638, an = anchos || cab.map(() => 1), sum = an.reduce((s, x) => s + x, 0), w = an.map(x => Math.round(tw * x / sum));
  const celda = (t, i, o) => `<w:tc><w:tcPr><w:tcW w:w="${w[i]}" w:type="dxa"/>${o.fondo ? `<w:shd w:val="clear" w:color="auto" w:fill="${o.fondo}"/>` : ''}<w:vAlign w:val="center"/></w:tcPr><w:p><w:pPr><w:spacing w:before="20" w:after="20"/>${o.der ? '<w:jc w:val="right"/>' : ''}</w:pPr>${runXml(t, { b: o.b, color: o.color, sz: 17 })}</w:p></w:tc>`;
  const esNum = (v) => typeof v === 'number' || /^[\$\-]?\s?[\d.,]+\s?%?$/.test(String(v).trim());
  return `<w:tbl><w:tblPr><w:tblW w:w="${tw}" w:type="dxa"/><w:tblBorders>${['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(b => `<w:${b} w:val="single" w:sz="4" w:color="BFBFBF"/>`).join('')}</w:tblBorders><w:tblCellMar><w:left w:w="70" w:type="dxa"/><w:right w:w="70" w:type="dxa"/></w:tblCellMar></w:tblPr>
    <w:tblGrid>${w.map(x => `<w:gridCol w:w="${x}"/>`).join('')}</w:tblGrid>
    <w:tr><w:trPr><w:tblHeader/></w:trPr>${cab.map((t, i) => celda(t, i, { b: true, color: 'FFFFFF', fondo: 'E30613' })).join('')}</w:tr>
    ${filas.map((f, j) => `<w:tr>${f.map((t, i) => celda(t, i, { der: i > 0 && esNum(t), fondo: total && j === filas.length - 1 ? 'FDECEE' : (j % 2 ? 'F7F7F7' : ''), b: total && j === filas.length - 1 })).join('')}</w:tr>`).join('')}</w:tbl>${parXml('', { esp: 80 })}`;
}
async function docxBloques(doc) {
  await librerias();
  const zip = new PizZip();
  const rels = [], medios = [];
  let nImg = 1;
  const agregarImg = async (blob, ancho, alto) => {
    const rid = 'rIdImg' + nImg, n = nImg++;
    const ext = blob.type === 'image/png' ? 'png' : 'jpeg';
    medios.push({ n: `media/img${n}.${ext}`, blob });
    rels.push(`<Relationship Id="${rid}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/img${n}.${ext}"/>`);
    return imgXml(rid, n, Math.round(ancho * 9525), Math.round(alto * 9525));
  };
  let body = '';
  body += parXml(doc.titulo, { estilo: 'Title' });
  if (doc.subtitulo) body += parXml(doc.subtitulo, { estilo: 'Subtitle' });
  for (const b of doc.bloques) {
    if (b.t === 'h1') body += parXml(b.x, { estilo: 'Heading1', salto: b.salto });
    else if (b.t === 'h2') body += parXml(b.x, { estilo: 'Heading2' });
    else if (b.t === 'p') String(b.x || '').split(/\n{2,}/).forEach(par => { body += parXml(par, { al: 'both' }); });
    else if (b.t === 'lista') b.x.forEach(it => { body += parXml('•  ' + it, {}); });
    else if (b.t === 'kv') body += tablaXml(['Dato', 'Valor'], b.x, [1, 2]);
    else if (b.t === 'tabla') body += tablaXml(b.cab, b.filas, b.anchos, b.total);
    else if (b.t === 'fotos') {
      // Fotos de dos en dos con su pie
      for (let i = 0; i < b.x.length; i += 2) {
        let fila = '<w:tbl><w:tblPr><w:tblW w:w="9638" w:type="dxa"/></w:tblPr><w:tblGrid><w:gridCol w:w="4819"/><w:gridCol w:w="4819"/></w:tblGrid><w:tr>';
        for (let j = 0; j < 2; j++) {
          const f = b.x[i + j];
          if (!f) { fila += '<w:tc><w:tcPr><w:tcW w:w="4819" w:type="dxa"/></w:tcPr><w:p/></w:tc>'; continue; }
          const ancho = 300, alto = Math.round(ancho * f.dim[1] / f.dim[0]);
          const altoMax = 300, k = alto > altoMax ? altoMax / alto : 1;
          fila += `<w:tc><w:tcPr><w:tcW w:w="4819" w:type="dxa"/></w:tcPr><w:p><w:pPr><w:jc w:val="center"/></w:pPr>${await agregarImg(f.blob, ancho * k, alto * k)}</w:p>${parXml(f.pie, { estilo: 'Caption', al: 'center' })}</w:tc>`;
        }
        body += fila + '</w:tr></w:tbl>' + parXml('', { esp: 60 });
      }
    }
    else if (b.t === 'img') { const k = Math.min(1, 620 / b.dim[0]); body += `<w:p><w:pPr><w:jc w:val="center"/></w:pPr>${await agregarImg(b.blob, b.dim[0] * k, b.dim[1] * k)}</w:p>` + (b.pie ? parXml(b.pie, { estilo: 'Caption', al: 'center' }) : ''); }
    else if (b.t === 'firmas') {
      body += parXml('', { esp: 600 });
      body += `<w:tbl><w:tblPr><w:tblW w:w="9638" w:type="dxa"/></w:tblPr><w:tblGrid>${b.x.map(() => `<w:gridCol w:w="${Math.round(9638 / b.x.length)}"/>`).join('')}</w:tblGrid><w:tr>${b.x.map(f => `<w:tc><w:tcPr><w:tcW w:w="${Math.round(9638 / b.x.length)}" w:type="dxa"/></w:tcPr>${parXml('______________________________', { al: 'center', esp: 0 })}${parXml(f[0], { al: 'center', b: true, esp: 0 })}${parXml(f[1], { al: 'center', esp: 0 })}</w:tc>`).join('')}</w:tr></w:tbl>`;
    }
  }
  // Encabezado con logo
  const logo = await (await fetch(IMG_LOGO)).blob();
  const encabezado = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:hdr ${W_NS}><w:tbl><w:tblPr><w:tblW w:w="9638" w:type="dxa"/><w:tblBorders><w:bottom w:val="single" w:sz="12" w:color="E30613"/></w:tblBorders></w:tblPr><w:tblGrid><w:gridCol w:w="2000"/><w:gridCol w:w="7638"/></w:tblGrid><w:tr>
    <w:tc><w:tcPr><w:tcW w:w="2000" w:type="dxa"/></w:tcPr><w:p>${imgXml('rIdLogo', 900, Math.round(88 * 9525), Math.round(51 * 9525))}</w:p></w:tc>
    <w:tc><w:tcPr><w:tcW w:w="7638" w:type="dxa"/><w:vAlign w:val="center"/></w:tcPr><w:p><w:pPr><w:jc w:val="right"/><w:spacing w:after="0"/></w:pPr>${runXml((S.cfg.obra || '').toUpperCase(), { b: true, sz: 18, color: '4A4A4A' })}</w:p><w:p><w:pPr><w:jc w:val="right"/></w:pPr>${runXml(doc.titulo, { sz: 16, color: 'E30613' })}</w:p></w:tc></w:tr></w:tbl><w:p/></w:hdr>`;
  const pie = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:ftr ${W_NS}><w:p><w:pPr><w:jc w:val="center"/></w:pPr>${runXml('SEG Smart Engineering · Fiscalización ' + (S.cfg.obra || '') + ' · Página ', { sz: 15, color: '777777' })}<w:r><w:rPr><w:sz w:val="15"/></w:rPr><w:fldSimple w:instr="PAGE"/></w:r><w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:rPr><w:sz w:val="15"/><w:color w:val="777777"/></w:rPr><w:instrText xml:space="preserve"> PAGE </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:rPr><w:sz w:val="15"/><w:color w:val="777777"/></w:rPr><w:t>1</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r>${runXml(' de ', { sz: 15, color: '777777' })}<w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:rPr><w:sz w:val="15"/><w:color w:val="777777"/></w:rPr><w:instrText xml:space="preserve"> NUMPAGES </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:rPr><w:sz w:val="15"/><w:color w:val="777777"/></w:rPr><w:t>1</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r></w:p></w:ftr>`;
  const documento = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ${W_NS}><w:body>${body}<w:sectPr><w:headerReference w:type="default" r:id="rIdHdr"/><w:footerReference w:type="default" r:id="rIdFtr"/><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1700" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  const estilos = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
    <w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial" w:eastAsia="Arial"/><w:sz w:val="20"/><w:szCs w:val="20"/><w:lang w:val="es-EC"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>
    <w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>
    <w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:after="60"/></w:pPr><w:rPr><w:b/><w:color w:val="E30613"/><w:sz w:val="34"/></w:rPr></w:style>
    <w:style w:type="paragraph" w:styleId="Subtitle"><w:name w:val="Subtitle"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:after="240"/></w:pPr><w:rPr><w:color w:val="4A4A4A"/><w:sz w:val="22"/></w:rPr></w:style>
    <w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:keepNext/><w:pBdr><w:left w:val="single" w:sz="24" w:space="6" w:color="E30613"/></w:pBdr><w:spacing w:before="280" w:after="120"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:color w:val="4A4A4A"/><w:sz w:val="26"/></w:rPr></w:style>
    <w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="200" w:after="80"/><w:outlineLvl w:val="1"/></w:pPr><w:rPr><w:b/><w:color w:val="E30613"/><w:sz w:val="22"/></w:rPr></w:style>
    <w:style w:type="paragraph" w:styleId="Caption"><w:name w:val="caption"/><w:basedOn w:val="Normal"/><w:rPr><w:i/><w:color w:val="555555"/><w:sz w:val="16"/></w:rPr></w:style></w:styles>`;
  zip.file('[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpeg" ContentType="image/jpeg"/>
    <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
    <Override PartName="/word/header1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/><Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/></Types>`);
  zip.file('_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`);
  zip.file('word/_rels/document.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rIdSty" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rIdHdr" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="header1.xml"/><Relationship Id="rIdFtr" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/>${rels.join('')}</Relationships>`);
  zip.file('word/_rels/header1.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rIdLogo" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/logo.png"/></Relationships>`);
  zip.file('word/document.xml', documento); zip.file('word/styles.xml', estilos); zip.file('word/header1.xml', encabezado); zip.file('word/footer1.xml', pie);
  zip.file('word/media/logo.png', await logo.arrayBuffer());
  for (const m of medios) zip.file('word/' + m.n, await m.blob.arrayBuffer());
  return zip.generate({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
}

// ---------------------------------------------------------------- Word desde plantilla (docxtemplater)
/**
 * Llena una plantilla .docx con etiquetas {campo}, bucles {#lista}…{/lista} e imágenes {imagen}.
 * Las imágenes se insertan después: la etiqueta deja una marca [[IMG:n]] que se cambia por la foto.
 */
async function docxPlantilla(plantilla, datos, imagenes) {
  await librerias();
  const zip = new PizZip(await plantilla.arrayBuffer());
  const doc = new window.docxtemplater(zip, { paragraphLoop: true, linebreaks: true, nullGetter: () => '' });
  doc.render(datos);
  const z = doc.getZip();
  if (imagenes && imagenes.length) {
    let xml = z.file('word/document.xml').asText();
    let rels = z.file('word/_rels/document.xml.rels').asText();
    let tipos = z.file('[Content_Types].xml').asText();
    if (!/Extension="jpeg"/i.test(tipos)) tipos = tipos.replace('<Default ', '<Default Extension="jpeg" ContentType="image/jpeg"/><Default ');
    if (!/Extension="png"/i.test(tipos)) tipos = tipos.replace('<Default ', '<Default Extension="png" ContentType="image/png"/><Default ');
    for (let i = 0; i < imagenes.length; i++) {
      const im = imagenes[i], marca = '[[IMG:' + i + ']]';
      if (xml.indexOf(marca) < 0) continue;
      const ext = im.blob.type === 'image/png' ? 'png' : 'jpeg';
      const rid = 'rIdSeg' + i, ruta = 'media/seg_img' + i + '.' + ext;
      z.file('word/' + ruta, await im.blob.arrayBuffer());
      rels = rels.replace('</Relationships>', `<Relationship Id="${rid}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="${ruta}"/></Relationships>`);
      const ancho = im.ancho || 290, alto = Math.round(ancho * im.dim[1] / im.dim[0]), k = alto > (im.altoMax || 300) ? (im.altoMax || 300) / alto : 1;
      const re = new RegExp('<w:r>(?:(?!<w:r>)[\\s\\S])*?' + marca.replace(/[\[\]]/g, '\\$&') + '[\\s\\S]*?</w:r>');
      xml = xml.replace(re, imgXml(rid, 5000 + i, Math.round(ancho * k * 9525), Math.round(alto * k * 9525)));
    }
    // Asegura los espacios de nombres que usan las imágenes (las plantillas hechas en Word a veces no los declaran)
    xml = xml.replace(/<w:document\b([^>]*)>/, (m, at) => {
      const ns = { 'xmlns:wp': 'http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing', 'xmlns:a': 'http://schemas.openxmlformats.org/drawingml/2006/main',
        'xmlns:pic': 'http://schemas.openxmlformats.org/drawingml/2006/picture', 'xmlns:r': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships' };
      Object.keys(ns).forEach(k => { if (at.indexOf(k + '=') < 0) at += ' ' + k + '="' + ns[k] + '"'; });
      return '<w:document' + at + '>';
    });
    z.file('word/document.xml', xml); z.file('word/_rels/document.xml.rels', rels); z.file('[Content_Types].xml', tipos);
  }
  return z.generate({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
}
/** Plantilla: primero la que esté en Drive (16 CONFIGURACION/Plantillas), si no la que trae la app. */
async function obtenerPlantilla(nombre) {
  const enDrive = ((S.archivos && S.archivos.plantillas) || []).find(p => norm(p.n) === norm(nombre));
  if (enDrive) { try { return await obtenerArchivo(enDrive.id, enDrive.a); } catch (e) { } }
  const r = await fetch('plantillas/' + nombre); if (!r.ok) throw new Error('No se encontró la plantilla ' + nombre);
  return r.blob();
}

// ---------------------------------------------------------------- PDF desde bloques (jsPDF, funciona sin internet)
async function pdfBloques(doc) {
  await librerias();
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF({ unit: 'mm', format: 'a4' });
  const W = 210, H = 297, M = 15, top = 30;
  const logo = await blobADataUrl(await (await fetch(IMG_LOGO)).blob());
  let y = top;
  const nueva = () => { pdf.addPage(); y = top; };
  const espacio = (h) => { if (y + h > H - 18) nueva(); };
  pdf.setFont('helvetica', 'bold'); pdf.setFontSize(17); pdf.setTextColor(227, 6, 19);
  pdf.splitTextToSize(doc.titulo, W - 2 * M).forEach(l => { pdf.text(l, M, y); y += 7; });
  if (doc.subtitulo) { pdf.setFont('helvetica', 'normal'); pdf.setFontSize(10.5); pdf.setTextColor(74, 74, 74); pdf.splitTextToSize(doc.subtitulo, W - 2 * M).forEach(l => { pdf.text(l, M, y); y += 5; }); }
  y += 4;
  const texto = (t, tam, estilo, color) => {
    pdf.setFont('helvetica', estilo || 'normal'); pdf.setFontSize(tam); pdf.setTextColor(...(color || [34, 34, 34]));
    String(t || '').split(/\n{2,}/).forEach(par => {
      pdf.splitTextToSize(par.replace(/\n/g, ' '), W - 2 * M).forEach(l => { espacio(tam * 0.45); pdf.text(l, M, y); y += tam * 0.45; });
      y += 2;
    });
  };
  const tabla = (cab, filas, total) => {
    pdf.autoTable({ startY: y, head: [cab], body: filas, margin: { left: M, right: M, top: top }, theme: 'grid',
      styles: { fontSize: 8, cellPadding: 1.6, lineColor: [210, 210, 210], lineWidth: 0.1, overflow: 'linebreak' },
      headStyles: { fillColor: [227, 6, 19], textColor: 255, fontStyle: 'bold' }, alternateRowStyles: { fillColor: [247, 247, 247] },
      didParseCell: (d) => { if (d.section === 'body' && d.column.index > 0 && /^[\$\-]?\s?[\d.,]+\s?%?$/.test(String(d.cell.raw).trim())) d.cell.styles.halign = 'right'; if (total && d.section === 'body' && d.row.index === filas.length - 1) { d.cell.styles.fontStyle = 'bold'; d.cell.styles.fillColor = [253, 236, 238]; } } });
    y = pdf.lastAutoTable.finalY + 5;
  };
  for (const b of doc.bloques) {
    if (b.t === 'h1') { if (b.salto) nueva(); espacio(14); pdf.setFillColor(227, 6, 19); pdf.rect(M, y - 4.2, 1.6, 6, 'F'); pdf.setFont('helvetica', 'bold'); pdf.setFontSize(12.5); pdf.setTextColor(74, 74, 74); pdf.text(String(b.x), M + 4, y); y += 7; }
    else if (b.t === 'h2') { espacio(10); pdf.setFont('helvetica', 'bold'); pdf.setFontSize(10.5); pdf.setTextColor(227, 6, 19); pdf.text(String(b.x), M, y); y += 5.5; }
    else if (b.t === 'p') texto(b.x, 9.5);
    else if (b.t === 'lista') b.x.forEach(it => texto('•  ' + it, 9.5));
    else if (b.t === 'kv') tabla(['Dato', 'Valor'], b.x);
    else if (b.t === 'tabla') tabla(b.cab, b.filas, b.total);
    else if (b.t === 'fotos') {
      const cw = (W - 2 * M - 6) / 2;
      for (let i = 0; i < b.x.length; i += 2) {
        const par = b.x.slice(i, i + 2).map(f => { const h = Math.min(cw * f.dim[1] / f.dim[0], 85); return { f, w: h * f.dim[0] / f.dim[1], h }; });
        const hmax = Math.max(...par.map(p => p.h));
        pdf.setFontSize(7.5);
        const lp = par.map(p => pdf.splitTextToSize(p.f.pie, cw));
        const hp = Math.max(...lp.map(l => l.length)) * 3.2;
        espacio(hmax + hp + 6);
        for (let j = 0; j < par.length; j++) {
          const x0 = M + j * (cw + 6), p = par[j];
          pdf.addImage(await blobADataUrl(p.f.blob), 'JPEG', x0 + (cw - p.w) / 2, y, p.w, p.h);
          pdf.setFont('helvetica', 'italic'); pdf.setTextColor(85, 85, 85); pdf.text(lp[j], x0 + cw / 2, y + hmax + 4, { align: 'center' });
        }
        y += hmax + hp + 6;
      }
    }
    else if (b.t === 'img') { const w = W - 2 * M, h = Math.min(w * b.dim[1] / b.dim[0], 150); espacio(h + 8); pdf.addImage(await blobADataUrl(b.blob), 'JPEG', M + (w - h * b.dim[0] / b.dim[1]) / 2, y, h * b.dim[0] / b.dim[1], h); y += h + 6; }
    else if (b.t === 'firmas') {
      espacio(40); y += 22; const cw = (W - 2 * M) / b.x.length;
      b.x.forEach((f, i) => { const cx = M + cw * i + cw / 2; pdf.setDrawColor(80); pdf.line(cx - 32, y, cx + 32, y); pdf.setFont('helvetica', 'bold'); pdf.setFontSize(9); pdf.setTextColor(34); pdf.text(f[0], cx, y + 5, { align: 'center' }); pdf.setFont('helvetica', 'normal'); pdf.text(f[1], cx, y + 9.5, { align: 'center' }); });
      y += 16;
    }
  }
  const n = pdf.getNumberOfPages();
  for (let i = 1; i <= n; i++) {
    pdf.setPage(i);
    pdf.addImage(logo, 'PNG', M, 8, 26, 15);
    pdf.setFont('helvetica', 'bold'); pdf.setFontSize(9); pdf.setTextColor(74, 74, 74); pdf.text((S.cfg.obra || '').toUpperCase(), W - M, 13, { align: 'right' });
    pdf.setFont('helvetica', 'normal'); pdf.setFontSize(8.5); pdf.setTextColor(227, 6, 19); pdf.text(pdf.splitTextToSize(doc.titulo, 120)[0], W - M, 18, { align: 'right' });
    pdf.setDrawColor(227, 6, 19); pdf.setLineWidth(0.6); pdf.line(M, 24, W - M, 24);
    pdf.setFontSize(7.5); pdf.setTextColor(120); pdf.text(`SEG Smart Engineering · Fiscalización ${S.cfg.obra || ''} · Página ${i} de ${n}`, W / 2, H - 8, { align: 'center' });
  }
  return pdf.output('blob');
}

// ---------------------------------------------------------------- Vista previa HTML de los bloques
function htmlBloques(doc) {
  let h = `<div class="rep-cab"><img src="${IMG_LOGO}"><div><div class="rep-obra">${esc(S.cfg.obra || '')}</div><div class="rep-tit">${esc(doc.titulo)}</div>${doc.subtitulo ? `<div class="nota">${esc(doc.subtitulo)}</div>` : ''}</div></div>`;
  doc.bloques.forEach(b => {
    if (b.t === 'h1') h += `<h3 class="rep-h1">${esc(b.x)}</h3>`;
    else if (b.t === 'h2') h += `<h4 class="rep-h2">${esc(b.x)}</h4>`;
    else if (b.t === 'p') h += String(b.x || '').split(/\n{2,}/).map(p => `<p class="rep-p">${esc(p)}</p>`).join('');
    else if (b.t === 'lista') h += `<ul>${b.x.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`;
    else if (b.t === 'kv') h += `<div class="tabla-cont"><table class="tabla rep-t"><tbody>${b.x.map(f => `<tr><td><b>${esc(f[0])}</b></td><td>${esc(f[1])}</td></tr>`).join('')}</tbody></table></div>`;
    else if (b.t === 'tabla') h += `<div class="tabla-cont"><table class="tabla rep-t"><thead><tr>${b.cab.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${b.filas.map((f, i) => `<tr class="${b.total && i === b.filas.length - 1 ? 'total' : ''}">${f.map((x, j) => `<td class="${j && /^[\$\-]?\s?[\d.,]+\s?%?$/.test(String(x).trim()) ? 'n' : ''}">${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    else if (b.t === 'fotos') h += `<div class="rep-fotos">${b.x.map(f => `<figure><img src="${f.url}"><figcaption>${esc(f.pie)}</figcaption></figure>`).join('')}</div>`;
    else if (b.t === 'firmas') h += `<div class="rep-firmas">${b.x.map(f => `<div><i></i><b>${esc(f[0])}</b><span>${esc(f[1])}</span></div>`).join('')}</div>`;
  });
  return h;
}

// ---------------------------------------------------------------- Guardar y compartir
async function salidaInforme(R, formato) {
  try {
    aviso(formato === 'docx' ? 'Generando Word…' : 'Generando PDF…', 60000);
    const doc = await R.construir();
    let blob, nombre = R.nombre + (formato === 'docx' ? '.docx' : '.pdf');
    if (formato === 'docx') blob = R.plantilla ? await docxPlantilla(await obtenerPlantilla(R.plantilla), await R.datosPlantilla(doc), doc._imagenes || []) : await docxBloques(doc);
    else blob = await pdfBloques(doc);
    aviso(formato === 'docx' ? 'Word listo' : 'PDF listo', 1500);
    menuCompartir(blob, nombre, R.titulo, R);
  } catch (e) { console.error(e); aviso('No se pudo generar: ' + e.message, 7000); }
}
function menuCompartir(blob, nombre, titulo, R) {
  const C = { blob, nombre, url: '' };
  const tipo = /\.docx$/.test(nombre) ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' : 'application/pdf';
  const archivo = typeof File !== 'undefined' ? new File([blob], nombre, { type: tipo }) : null;
  const nativo = !!(archivo && navigator.canShare && navigator.canShare({ files: [archivo] }));
  const destino = (R && R.destino) || 'reportes';
  const mensaje = () => ((R && R.whatsapp) ? R.whatsapp() : titulo + ' — ' + (S.cfg.obra || '')) + (C.url ? '\n\n📄 ' + nombre + ':\n' + C.url : '');
  modal(/\.docx$/.test(nombre) ? 'Documento Word listo' : 'PDF listo', `${esc(nombre)} · ${(blob.size / 1024).toFixed(0)} KB`, `<div class="comp">
    <button class="btn" onclick="${act(() => bajarBlob(C.blob, C.nombre))}">${ic('bajar')} Descargar</button>
    ${nativo ? `<button class="btn gris" onclick="${act(() => navigator.share({ files: [archivo], title: titulo, text: R && R.whatsapp ? R.whatsapp() : titulo }).catch(() => { }))}">${ic('compartir')} Compartir el archivo (WhatsApp, correo…)</button>` : ''}
    <button class="btn wa" onclick="${act(() => conEnlace(() => compartirWhatsApp(mensaje())))}">${ic('whatsapp')} Enviar por WhatsApp</button>
    <button class="btn claro" onclick="${act(() => conEnlace(() => window.open('https:' + '/' + '/mail.google.com/mail/?view=cm&fs=1&su=' + encodeURIComponent(titulo + ' - ' + (S.cfg.obra || '')) + '&body=' + encodeURIComponent(mensaje()), '_blank')))}">${ic('abrir')} Enviar por correo (Gmail)</button>
    <button class="btn claro" onclick="${act(() => conEnlace(() => { location.href = 'mailto:?subject=' + encodeURIComponent(titulo) + '&body=' + encodeURIComponent(mensaje()); }))}">${ic('abrir')} Otro correo</button>
    <button class="btn claro" onclick="${act(() => conEnlace(() => aviso('Guardado en Drive'), true))}">${ic('nube')} Guardar en Drive</button>
    <div class="nota" id="comp-est">WhatsApp y correo envían un enlace de solo lectura al archivo guardado en Drive.</div></div>`, 470);
  async function conEnlace(hacer, soloGuardar) {
    try {
      if (!C.url) {
        if (!navigator.onLine) { if (!soloGuardar && R && R.whatsapp) { hacer(); return; } throw new Error('Sin internet: descargue el archivo o use «Compartir el archivo».'); }
        $('#comp-est').textContent = 'Guardando en Drive…';
        const r = await api('subirArchivo', { destino: destino, sub: R && R.sub, nombre: C.nombre, tipo: tipo, datos: await aBase64(C.blob), reemplazar: true });
        C.url = r.url;
        if (R && R.registrar) await R.registrar(r, /\.docx$/.test(nombre) ? 'docx' : 'pdf');
        $('#comp-est').innerHTML = `Guardado en Drive: <a href="${esc(C.url)}" target="_blank" rel="noopener">abrir</a>`;
      }
      hacer();
    } catch (e) { $('#comp-est').textContent = e.message; }
  }
}
function bajarBlob(blob, nombre) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 8000); }
async function registrarReporte(tipo, titulo, periodo, r, formato) {
  const id = tipo + '-' + periodo;
  const reg = tabla('Reportes').get(id) || { id, tipo, titulo, periodo, fecha: Date.now(), usuario: S.yo.email };
  reg.titulo = titulo; reg.fecha = Date.now();
  if (formato === 'docx') { reg.docx_id = r.id; reg.url_docx = r.url; } else { reg.pdf_id = r.id; reg.url_pdf = r.url; }
  await guardarReg('Reportes', reg);
}

// ---------------------------------------------------------------- Listado de reportes
const REPORTES = [
  ['diario', 'Reporte Diario de Obra', 'Libro de obra, personal, equipo, clima, fotos del día y resumen técnico', 'reporte', 'Diarios'],
  ['mensual', 'Informe Mensual de Consultoría', 'Avance físico y económico, problemas, recomendaciones, anexos (Word editable)', 'reporte', 'Mensuales'],
  ['planilla', 'Informe de Aprobación de Planilla', 'Cuadro de cantidades, estado contractual y económico, recomendación', 'dinero', 'Mensuales'],
  ['inspeccion', 'Reporte de Inspección', 'Hallazgos y observaciones sobre planos y fotos', 'notas', 'Personalizados'],
  ['fotografico', 'Reporte Fotográfico', 'Evidencias por bloque, fase y fecha', 'camara', 'Personalizados'],
  ['personal', 'Reporte de Personal y Equipo', 'Del libro de obra, por mes', 'equipo', 'Personalizados'],
  ['cantidades', 'Reporte de Cantidades', 'Por bloque y especialidad', 'lista', 'Personalizados'],
  ['avance', 'Reportes de avance (imprimir)', 'General, por bloque, por especialidad, partidas críticas', 'grafico', 'Personalizados']
];
function vReportes(c, p) {
  const sub = p[0];
  if (sub === 'avance') return vReportesAvance(c);
  if (sub && REPORTES.some(r => r[0] === sub)) return vInforme(c, sub, p.slice(1));
  const grupo = S.filtros.repG || 'Diarios';
  const hechos = registros('Reportes').sort((a, b) => b.fecha - a.fecha).slice(0, 30);
  c.innerHTML = migas([['Inicio', 'inicio'], ['Reportes']]) + `<div class="rejilla g-2 rep-inicio"><div class="tarjeta"><h2>Reportes</h2>
    <div class="pestanas">${['Diarios', 'Mensuales', 'Personalizados'].map(g => `<button class="${g === grupo ? 'activo' : ''}" onclick="S.filtros.repG='${g}';mostrar()">${g}</button>`).join('')}</div>
    <div class="lista-rep">${REPORTES.filter(r => r[4] === grupo).map(r => `<a onclick="ir('reportes/${r[0]}')"><i>${ic(r[3])}</i><div><b>${r[1]}</b><span>${r[2]}</span></div>${ic('der')}</a>`).join('')}</div></div>
    <div class="tarjeta"><h2>Generados recientemente</h2>${hechos.map(h => `<div class="doc">${ic('reporte', 'rojo')}<div><b>${esc(h.titulo)}</b><span>${new Date(h.fecha).toLocaleString('es-EC')} · ${esc(h.usuario || '')}</span></div>
      ${h.url_pdf ? `<button class="btn mini claro" onclick="abrirUrl('${esc(h.url_pdf)}')">PDF</button>` : ''}${h.url_docx ? `<button class="btn mini claro" onclick="abrirUrl('${esc(h.url_docx)}')">Word</button>` : ''}</div>`).join('') || '<div class="nota">Los reportes que guarde en Drive aparecerán aquí.</div>'}</div></div>`;
}

// ---------------------------------------------------------------- Pantalla común de cada informe
function vInforme(c, tipo, p) {
  if (!puede('reportes') && !puede('informes')) { c.innerHTML = '<div class="tarjeta"><div class="vacio">Su rol no permite generar reportes.</div></div>'; return; }
  const def = REPORTES.find(r => r[0] === tipo);
  const R = INFORMES[tipo](p);
  S._inf = R;
  c.innerHTML = migas([['Inicio', 'inicio'], ['Reportes', 'reportes'], [def[1]]]) + `<div class="tarjeta no-print"><h2>${def[1]}</h2>${R.controles || ''}
    <div class="fila-botones">
      <button class="btn" onclick="salidaInforme(S._inf,'pdf')">${ic('pdf')} PDF</button><button class="btn gris" onclick="salidaInforme(S._inf,'docx')">${ic('word')} Word</button>
      ${R.whatsapp ? `<button class="btn wa" onclick="${R.fotos ? 'whatsappConFotos(S._inf)' : 'compartirWhatsApp(S._inf.whatsapp())'}">${ic('whatsapp')} WhatsApp${R.fotos ? ' (mensaje + fotos)' : ' (mensaje)'}</button>` : ''}
      ${R.ia ? `<button class="btn claro" onclick="redactarIA()">${ic('ia')} Redactar con IA</button>` : ''}</div>
    ${R.editable ? '<div class="nota">Revise y ajuste los textos antes de generar el documento. Los cambios se guardan en este equipo.</div>' : ''}</div>
    ${R.editable ? `<div class="tarjeta no-print" id="inf-textos">${R.editable.map(([k, t]) => `<label class="campo-largo">${t}<textarea data-k="${k}" rows="${(R.textos[k] || '').length > 500 ? 8 : 5}">${esc(R.textos[k] || '')}</textarea></label>`).join('')}</div>` : ''}
    <div class="tarjeta reporte" id="inf-prev"><div class="vacio"><div class="girando"></div>Preparando vista previa…</div></div>`;
  $$('#inf-textos textarea').forEach(t => t.addEventListener('input', debounce(() => { R.textos[t.dataset.k] = t.value; LS.set('txt_' + R.clave, JSON.stringify(R.textos)); }, 400)));
  R.construir(true).then(doc => { const pv = $('#inf-prev'); if (pv && S._inf === R) pv.innerHTML = htmlBloques(doc); }).catch(e => { const pv = $('#inf-prev'); if (pv) pv.innerHTML = `<div class="error">${esc(e.message)}</div>`; });
}
async function redactarIA() {
  const R = S._inf; if (!R || !R.ia) return;
  if (!navigator.onLine) return aviso('La redacción con IA necesita internet.', 4000);
  aviso('Redactando con IA… (puede tardar 1 minuto)', 90000);
  try {
    const r = await api('redactar', { tipo: R.titulo, secciones: R.editable.map(e => e[0]), contexto: R.ia() });
    if (r.sinIA) { aviso('La IA no está activada en el servidor. Se usa la redacción automática. (Vea la guía: ANTHROPIC_API_KEY)', 8000); return; }
    Object.keys(r.secciones || {}).forEach(k => { if (typeof r.secciones[k] === 'string') R.textos[k] = r.secciones[k]; });
    LS.set('txt_' + R.clave, JSON.stringify(R.textos));
    aviso('Texto redactado con IA. Revíselo antes de generar.', 4000); mostrar();
  } catch (e) { aviso(e.message, 6000); }
}

// ---------------------------------------------------------------- Datos comunes
const n2 = (v) => fmtN(v, 2), pc = (v, d) => fmtP(v, d === undefined ? 1 : d);
function datosContrato() {
  const c = S.cfg;
  return [['Obra', c.obra || ''], ['Ubicación', c.ubicacion || ''], ['Entidad contratante', c.contratante || ''], ['Contratista', c.contratista || ''], ['Contrato N°', c.contrato || ''],
    ['Monto del contrato', c.monto_contrato ? fmt$(+c.monto_contrato, 2) : fmt$(S.agT.monto, 2) + ' (según cronograma)'], ['Plazo', c.plazo_dias ? c.plazo_dias + ' días' : S.datos.plazo + ' meses'],
    ['Fecha de inicio', c.fecha_inicio || ''], ['Administrador del contrato', c.administrador || ''], ['Fiscalización', c.fiscalizacion || 'SEG Smart Engineering']].filter(x => x[1]);
}
function resumenPersonal(entradas) {
  const m = {}; entradas.forEach(l => (l.personal || []).forEach(p => { const k = p.cargo; m[k] = m[k] || { s: 0, max: 0 }; m[k].s += +p.cantidad || 0; m[k].max = Math.max(m[k].max, +p.cantidad || 0); }));
  return Object.keys(m).filter(k => m[k].s > 0).map(k => ({ cargo: k, total: m[k].s, promedio: entradas.length ? m[k].s / entradas.length : 0, maximo: m[k].max }));
}
function resumenEquipos(entradas) {
  const m = {}; entradas.forEach(l => (l.equipos || []).forEach(p => { const k = p.equipo; m[k] = m[k] || { s: 0, max: 0 }; m[k].s += +p.cantidad || 0; m[k].max = Math.max(m[k].max, +p.cantidad || 0); }));
  return Object.keys(m).filter(k => m[k].s > 0).map(k => ({ equipo: k, total: m[k].s, promedio: entradas.length ? m[k].s / entradas.length : 0, maximo: m[k].max }));
}
const climaTxt = (k) => (CLIMA[k] || ['—'])[0];
function textosGuardados(clave, def) { try { const t = JSON.parse(LS.get('txt_' + clave) || 'null'); if (t) return Object.assign({}, def, t); } catch (e) { } return def; }
const listaTexto = (arr) => arr.length <= 1 ? arr.join('') : arr.slice(0, -1).join(', ') + ' y ' + arr[arr.length - 1];

// ---------------------------------------------------------------- INFORMES
const INFORMES = {
  // ======================== REPORTE DIARIO
  diario(p) {
    const fecha = p[0] || hoyISO();
    const L = tabla('Libro_Obra').get(fecha);
    const lib = L && !L.eliminado ? L : null;
    const fotos = S.fotos.filter(f => hoyISO(f.fecha) === fecha).sort((a, b) => a.fecha - b.fecha);
    const notas = (S.notas || []).filter(n => (n.historial || []).some(h => hoyISO(new Date(h.t)) === fecha));
    const d = deISO(fecha);
    const per = lib ? (lib.personal || []).filter(x => +x.cantidad > 0) : [], eq = lib ? (lib.equipos || []).filter(x => +x.cantidad > 0) : [];
    const totP = totalDe(per, 'cantidad'), totE = totalDe(eq, 'cantidad');
    const bloquesFotos = [...new Set(fotos.map(f => f.bloque).filter(Boolean))];
    const resumen = () => {
      const t = [];
      t.push(`El ${fechaLarga(d)} ${lib ? 'el clima en obra fue ' + climaTxt(lib.clima).toLowerCase() + (lib.incidencias_clima ? ' (' + lib.incidencias_clima + ')' : '') : 'no se registró el libro de obra'}.`);
      if (lib) t.push(`Se registraron ${totP} personas en obra${per.length ? ' (' + listaTexto(per.map(x => x.cantidad + ' ' + x.cargo.toLowerCase())) + ')' : ''} y ${totE} equipos${eq.length ? ' (' + listaTexto(eq.map(x => x.cantidad + ' ' + x.equipo.toLowerCase())) + ')' : ''}.`);
      const acts = lib ? (lib.actividades || []).filter(a => a.descripcion) : [];
      if (acts.length) t.push('Actividades principales: ' + listaTexto(acts.map(a => a.descripcion + (a.cantidad !== '' && a.cantidad !== undefined ? ' (' + a.cantidad + ' ' + (a.unidad || '') + ')' : '') + (a.bloque ? ' en ' + a.bloque : ''))) + '.');
      else if (lib && lib.avance_dia) t.push('Avance del día: ' + lib.avance_dia.trim());
      if (fotos.length) t.push(`Se tomaron ${fotos.length} fotografías de respaldo${bloquesFotos.length ? ' en ' + listaTexto(bloquesFotos) : ''}.`);
      const nuevas = notas.filter(n => hoyISO(new Date(n.creado || 0)) === fecha);
      if (notas.length) t.push(`Fiscalización registró ${nuevas.length} observación(es) nueva(s) y dio seguimiento a ${notas.length - nuevas.length}; quedan ${(S.notas || []).filter(n => n.estado !== 'Cerrada').length} abiertas en la obra.`);
      if (lib && lib.observaciones) t.push('Observaciones: ' + lib.observaciones.trim());
      return t.join(' ');
    };
    const R = {
      titulo: 'Reporte Diario de Obra — ' + fechaCorta(d), nombre: 'Reporte_Diario_' + fecha, plantilla: 'Reporte_Diario.docx', clave: 'diario-' + fecha, sub: 'Diarios',
      controles: `<div class="filtros"><label>Fecha <input type="date" value="${fecha}" onchange="ir('reportes/diario/'+this.value)"></label>${lib ? '' : `<span class="pill p-amar">No hay registro del libro de obra para este día</span> <button class="btn mini" onclick="ir('libro/${fecha}')">Registrar</button>`}</div>`,
      registrar: (r, f) => registrarReporte('diario', 'Reporte diario ' + fechaCorta(d), fecha, r, f),
      fotos,
      whatsapp: () => {
        // Formato del reporte de campo: título, fecha, actividades sin repetir, observaciones y clima
        const fch = String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear();
        const t = ['REPORTE DIARIO DE ACTIVIDADES', 'Fecha: ' + fch];
        const vistas = new Set(), acts = [];
        const agregarAct = (x) => {
          const s = String(x || '').replace(/^[\s\-•·*]+/, '').trim().replace(/\.$/, '');
          const k = norm(s).replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ');
          if (s && k && !vistas.has(k)) { vistas.add(k); acts.push(s); }
        };
        if (lib) {
          (lib.actividades || []).forEach(a => agregarAct(a.descripcion + (a.bloque ? ' en ' + a.bloque.replace(/^Bloque /i, 'bloque ') : '')));
          String(lib.avance_dia || '').replace(/\.\s+(?=[A-ZÁÉÍÓÚÑ])/g, '.\n').split(/\n+/).forEach(agregarAct);
        }
        const enBloque = (f) => f.bloque && f.bloque !== 'General' ? ' en ' + f.bloque.replace(/^Bloque /i, 'bloque ') : '';
        fotos.forEach(f => agregarAct(f.actividad || f.descripcion && f.fase != 2 && f.descripcion ||
          (f.fase == 2 && f.rub ? f.rub.d + enBloque(f) : f.fase == 3 ? 'Recepción de ' + (f.capitulo || 'obra').toLowerCase() + enBloque(f) : f.fase == 1 ? 'Revisión de diseños' + (f.especialidad && f.especialidad !== 'GENERAL' ? ' de ' + f.especialidad.toLowerCase() : '') + enBloque(f) : '')));
        if (acts.length) acts.forEach(a => t.push('-' + a + '.'));
        else t.push('-Sin actividades registradas.');
        if (lib && lib.observaciones) t.push('OBSERVACIONES:', '-' + lib.observaciones.trim());
        t.push('CLIMA:');
        if (lib) {
          const jor = [['Mañana', lib.clima_manana], ['Tarde', lib.clima_tarde], ['Noche', lib.clima_noche]].filter(x => x[1]);
          if (jor.length) jor.forEach(x => t.push(x[0] + ': ' + climaTxt(x[1])));
          else t.push('General: ' + climaTxt(lib.clima));
          if (lib.incidencias_clima) t.push('Incidencias: ' + lib.incidencias_clima);
        } else t.push('Sin registro en el libro de obra.');
        return t.join('\n');
      },
      async construir(previa) {
        const fdoc = await fotosParaDoc(fotos, 24);
        if (previa) fdoc.forEach(f => { f.url = URL.createObjectURL(f.blob); });
        const b = [{ t: 'kv', x: [['Obra', S.cfg.obra], ['Contratista', S.cfg.contratista], ['Fecha', fechaLarga(d)], ['Elaborado por', (S.yo.nombre || S.yo.email) + ' — ' + (S.yo.cargo || S.yo.rol)]] },
          { t: 'h1', x: '1. Resumen técnico' }, { t: 'p', x: resumen() },
          { t: 'h1', x: '2. Condiciones climáticas' }, { t: 'tabla', cab: ['General', 'Mañana', 'Tarde', 'Noche', 'Incidencias'], filas: [lib ? [climaTxt(lib.clima), climaTxt(lib.clima_manana), climaTxt(lib.clima_tarde), climaTxt(lib.clima_noche), lib.incidencias_clima || '—'] : ['—', '—', '—', '—', '—']], anchos: [1, 1, 1, 1, 3] },
          { t: 'h1', x: '3. Actividades y avance del día' }];
        if (lib && lib.descripcion) b.push({ t: 'p', x: lib.descripcion });
        if (lib && lib.avance_dia) b.push({ t: 'p', x: lib.avance_dia });
        const acts = lib ? (lib.actividades || []).filter(a => a.descripcion) : [];
        if (acts.length) b.push({ t: 'tabla', cab: ['Actividad', 'Bloque', 'Cantidad', 'Unidad'], filas: acts.map(a => [a.descripcion, a.bloque || '', a.cantidad === '' || a.cantidad === undefined ? '' : String(a.cantidad), a.unidad || '']), anchos: [4, 2, 1, 1] });
        b.push({ t: 'h1', x: '4. Personal en obra' }, { t: 'tabla', cab: ['Cargo', 'Cantidad'], filas: per.map(x => [x.cargo, String(x.cantidad)]).concat([['TOTAL', String(totP)]]), total: true, anchos: [3, 1] });
        b.push({ t: 'h1', x: '5. Equipos en obra' }, { t: 'tabla', cab: ['Equipo', 'Cantidad'], filas: eq.map(x => [x.equipo, String(x.cantidad)]).concat([['TOTAL', String(totE)]]), total: true, anchos: [3, 1] });
        b.push({ t: 'h1', x: '6. Observaciones de fiscalización' }, { t: 'p', x: lib && lib.observaciones ? lib.observaciones : 'Sin observaciones registradas en el libro de obra.' });
        if (notas.length) b.push({ t: 'tabla', cab: ['Observación', 'Ubicación', 'Estado', 'Asignado'], filas: notas.map(n => [n.titulo + (n.descripcion ? ': ' + n.descripcion : ''), n.origen_nombre || '', n.estado, n.asignado || '']), anchos: [4, 3, 1, 2] });
        b.push({ t: 'h1', x: '7. Registro fotográfico' });
        if (fdoc.length) b.push({ t: 'fotos', x: fdoc }); else b.push({ t: 'p', x: 'No se tomaron fotografías este día.' });
        b.push({ t: 'firmas', x: [[S.yo.nombre || S.yo.email, S.yo.cargo || S.yo.rol]] });
        const doc = { titulo: 'Reporte Diario de Obra', subtitulo: fechaLarga(d) + ' · ' + (S.cfg.obra || ''), bloques: b };
        doc._fotos = fdoc; doc._imagenes = fdoc.map(f => ({ blob: f.blob, dim: f.dim }));
        return doc;
      },
      async datosPlantilla(doc) {
        return Object.assign(datosComunes(), {
          fecha: fechaLarga(d), resumen: resumen(), clima: lib ? climaTxt(lib.clima) : '', clima_manana: lib ? climaTxt(lib.clima_manana) : '', clima_tarde: lib ? climaTxt(lib.clima_tarde) : '', clima_noche: lib ? climaTxt(lib.clima_noche) : '',
          incidencias: lib ? lib.incidencias_clima || '' : '', descripcion: lib ? lib.descripcion || '' : '', avance_dia: lib ? lib.avance_dia || '' : '', observaciones: lib ? lib.observaciones || '' : '',
          personal: per.map(x => ({ cargo: x.cargo, cantidad: x.cantidad })), total_personal: totP, equipos: eq.map(x => ({ equipo: x.equipo, cantidad: x.cantidad })), total_equipos: totE,
          actividades: lib ? (lib.actividades || []).filter(a => a.descripcion) : [], notas: notas.map(n => ({ titulo: n.titulo, estado: n.estado, descripcion: n.descripcion || '', ubicacion: n.origen_nombre || '' })),
          fotos: doc._fotos.map((f, i) => ({ imagen: '[[IMG:' + i + ']]', pie: f.pie }))
        });
      }
    };
    return R;
  },

  // ======================== INFORME MENSUAL DE CONSULTORÍA
  mensual(p) {
    const ym = p[0] || hoyISO().slice(0, 7);
    const mesObra = +(p[1] || S.corte);
    const [y, m] = ym.split('-').map(Number);
    const ini = new Date(y, m - 1, 1), fin = new Date(y, m, 0);
    const lib = registros('Libro_Obra').filter(l => l.fecha.slice(0, 7) === ym).sort((a, b) => a.fecha.localeCompare(b.fecha));
    const fotos = S.fotos.filter(f => ymDe(f.fecha) === ym);
    const notasMes = (S.notas || []).filter(n => (n.historial || []).some(h => ymDe(new Date(h.t)) === ym));
    const abiertas = (S.notas || []).filter(n => n.estado !== 'Cerrada');
    // Avance al mes de obra elegido
    const T = S.agT, idx = Math.max(0, Math.min(S.datos.meses, mesObra) - 1);
    const progF = T.peso ? T.cpF[idx] / T.peso : 0, realF = T.peso ? T.crF[idx] / T.peso : 0, progV = T.monto ? T.cpV[idx] / T.monto : 0, realV = T.monto ? T.crV[idx] / T.monto : 0;
    const ejecMes = S.R.reduce((s, r) => s + Math.min(r.ejec[idx] || 0, r.q) * r.pu, 0);
    const progMes = S.R.reduce((s, r) => s + r.q * (r.prog[idx] || 0) / 100 * r.pu, 0);
    const desv = realF - progF;
    const porBloque = BLOQUES.map(b => { const R = S.R.filter(r => r.b === b.id); const a = agregar(R); return { b, a, pf: a.peso ? a.cpF[idx] / a.peso : 0, rf: a.peso ? a.crF[idx] / a.peso : 0, rv: a.crV[idx] || 0 }; }).filter(x => x.a.n);
    const porEsp = S.datos.especialidades.map(e => { const a = S.agE[e]; return { e, a, pf: a.peso ? a.cpF[idx] / a.peso : 0, rf: a.peso ? a.crF[idx] / a.peso : 0, rv: a.crV[idx] || 0 }; });
    const criticos = S.R.map(r => { let ap = 0, ae = 0; for (let k = 0; k <= idx; k++) { ap += r.prog[k] || 0; ae += r.ejec[k] || 0; } const pf = Math.min(1, ap / 100), ef = r.q ? Math.min(1, ae / r.q) : 0; return { r, d: r.peso * (pf - ef), pf, ef }; }).filter(x => x.d > 1e-9).sort((a, b) => b.d - a.d).slice(0, 12);
    const per = resumenPersonal(lib), eqs = resumenEquipos(lib);
    const dias = { B: lib.filter(l => l.clima === 'B').length, R: lib.filter(l => l.clima === 'R').length, M: lib.filter(l => l.clima === 'M').length };
    const atrasados = porBloque.filter(x => x.pf > 0 && x.rf / x.pf < 0.7);
    const periodo = `del ${ini.toLocaleDateString('es-EC', { day: '2-digit', month: 'long', year: 'numeric' })} al ${fin.toLocaleDateString('es-EC', { day: '2-digit', month: 'long', year: 'numeric' })}`;
    const def = {
      resumen_ejecutivo: `El presente informe resume las actividades de fiscalización ${periodo}, correspondiente al mes ${mesObra} del cronograma contractual de la obra «${S.cfg.obra}», ejecutada por ${S.cfg.contratista || 'el contratista'}.\n\nAl cierre del período el avance físico acumulado es de ${pc(realF, 2)} frente a un programado de ${pc(progF, 2)}, lo que representa una ${desv >= 0 ? 'diferencia favorable' : 'desviación'} de ${pc(Math.abs(desv), 2)}. El avance económico ejecutado asciende a ${fmt$(T.monto * realV, 2)} (${pc(realV, 2)} del monto contractual de ${fmt$(T.monto, 2)}).\n\nDurante el mes se registraron ${lib.length} días en el libro de obra, con un promedio de ${lib.length ? Math.round(lib.reduce((s, l) => s + totalDe(l.personal, 'cantidad'), 0) / lib.length) : 0} personas por día; se obtuvieron ${fotos.length} fotografías de respaldo y se gestionaron ${notasMes.length} observaciones de fiscalización.`,
      actividades: lib.length ? 'Durante el período, el contratista ejecutó principalmente las siguientes actividades:\n\n' + [...new Set(lib.flatMap(l => (l.actividades || []).map(a => a.descripcion + (a.bloque ? ' (' + a.bloque + ')' : ''))).filter(Boolean))].slice(0, 25).map(a => '• ' + a).join('\n') : 'No se registraron actividades en el libro de obra durante el período.',
      avance_fisico: `El avance físico se calcula ponderando el porcentaje ejecutado de cada rubro por su peso en el presupuesto. Al mes ${mesObra} el avance programado acumulado es ${pc(progF, 2)} y el ejecutado ${pc(realF, 2)}.\n\n` + porEsp.filter(x => x.a.n).map(x => `${x.e}: ${pc(x.rf)} ejecutado frente a ${pc(x.pf)} programado.`).join(' ') + (atrasados.length ? `\n\nLos bloques con mayor retraso respecto a lo programado son: ${listaTexto(atrasados.map(x => x.b.nombre + ' (' + pc(x.rf) + ' de ' + pc(x.pf) + ')'))}.` : '\n\nNingún bloque presenta un retraso mayor al 30 % de lo programado.'),
      avance_economico: `El monto programado para el mes ${mesObra} fue de ${fmt$(progMes, 2)} y el ejecutado (planillable) de ${fmt$(ejecMes, 2)}. El valor acumulado ejecutado es ${fmt$(T.monto * realV, 2)}, equivalente al ${pc(realV, 2)} del monto contractual, frente a ${pc(progV, 2)} programado; el saldo por ejecutar es ${fmt$(T.monto * (1 - realV), 2)}.`,
      problemas: [atrasados.length ? `Retraso en ${atrasados.length} bloque(s): ${listaTexto(atrasados.map(x => x.b.nombre))}.` : '', criticos.length ? `Partidas con mayor atraso ponderado: ${listaTexto(criticos.slice(0, 5).map(x => 'N° ' + x.r.n + ' ' + x.r.d.slice(0, 60)))}.` : '',
        abiertas.length ? `Se mantienen ${abiertas.length} observaciones abiertas (${abiertas.filter(n => n.prioridad === 'Alta').length} de prioridad alta).` : '', dias.M ? `Se registraron ${dias.M} día(s) con clima malo que afectaron los trabajos.` : ''].filter(Boolean).join('\n\n') || 'No se identificaron problemas relevantes durante el período.',
      recomendaciones: [desv < -0.05 ? 'Requerir al contratista un plan de recuperación del cronograma con incremento de frentes de trabajo, personal y equipo en los rubros críticos.' : 'Mantener el ritmo de ejecución conforme al cronograma vigente.',
        abiertas.length ? 'Exigir la corrección de las observaciones abiertas dentro de los plazos establecidos y verificar su cierre en sitio.' : '', 'Continuar con los controles de calidad (ensayos de materiales, verificación de cantidades) previo a la aprobación de planillas.',
        dias.M ? 'Prever medidas de protección para actividades sensibles a la lluvia (hormigonados, enlucidos exteriores, impermeabilizaciones).' : ''].filter(Boolean).map(x => '• ' + x).join('\n'),
      conclusiones: `Al cierre del período, la obra presenta un avance físico de ${pc(realF, 2)} (${desv >= 0 ? 'adelantado' : 'atrasado'} ${pc(Math.abs(desv), 2)} respecto a lo programado) y un avance económico de ${pc(realV, 2)}. La fiscalización ha verificado las cantidades ejecutadas y mantiene el seguimiento de ${abiertas.length} observaciones abiertas.`
    };
    const clave = 'mensual-' + ym + '-' + mesObra;
    const textos = textosGuardados(clave, def);
    const mesesCal = [...new Set(registros('Libro_Obra').map(l => l.fecha.slice(0, 7)).concat(S.fotos.map(f => ymDe(f.fecha))).concat([hoyISO().slice(0, 7)]))].sort().reverse();
    const R = {
      titulo: 'Informe Mensual de Consultoría — ' + etiquetaMes(ym), nombre: 'Informe_Mensual_' + ym, plantilla: 'Informe_Mensual.docx', clave, textos, destino: 'informes',
      controles: `<div class="filtros"><label>Período <select onchange="ir('reportes/mensual/'+this.value+'/${mesObra}')">${mesesCal.map(x => `<option value="${x}" ${x === ym ? 'selected' : ''}>${etiquetaMes(x)}</option>`).join('')}</select></label>
        <label>Mes del cronograma <select onchange="ir('reportes/mensual/${ym}/'+this.value)">${S.meses.map((x, i) => `<option value="${i + 1}" ${i + 1 === mesObra ? 'selected' : ''}>${i + 1} · ${esc(x.l)}</option>`).join('')}</select></label>
        <button class="btn mini claro" onclick="${act(() => { LS.del('txt_' + clave); mostrar(); })}">Restablecer textos automáticos</button></div>`,
      editable: [['resumen_ejecutivo', 'Resumen ejecutivo'], ['actividades', 'Trabajos realizados por el contratista'], ['avance_fisico', 'Avance físico'], ['avance_economico', 'Avance económico'], ['problemas', 'Problemas detectados'], ['recomendaciones', 'Recomendaciones'], ['conclusiones', 'Conclusiones']],
      registrar: (r, f) => registrarReporte('mensual', 'Informe mensual ' + etiquetaMes(ym), ym, r, f),
      ia: () => ({ obra: S.cfg, periodo, mes_cronograma: mesObra, indicadores: { avance_fisico_programado: progF, avance_fisico_ejecutado: realF, avance_economico_programado: progV, avance_economico_ejecutado: realV, monto_contrato: T.monto, ejecutado_mes: ejecMes, programado_mes: progMes },
        por_bloque: porBloque.map(x => ({ bloque: x.b.nombre, programado: x.pf, ejecutado: x.rf })), por_especialidad: porEsp.map(x => ({ especialidad: x.e, programado: x.pf, ejecutado: x.rf })),
        rubros_criticos: criticos.map(x => ({ n: x.r.n, rubro: x.r.d, bloque: x.r.bx, programado: x.pf, ejecutado: x.ef })), libro_de_obra: lib.map(l => ({ fecha: l.fecha, clima: l.clima, descripcion: l.descripcion, avance: l.avance_dia, actividades: l.actividades, observaciones: l.observaciones, personal: totalDe(l.personal, 'cantidad'), equipos: totalDe(l.equipos, 'cantidad') })),
        personal: per, equipos: eqs, clima: dias, observaciones: notasMes.map(n => ({ titulo: n.titulo, estado: n.estado, prioridad: n.prioridad, descripcion: n.descripcion })), fotografias: fotos.length, borrador_actual: R.textos }),
      async construir(previa) {
        const fdoc = await fotosParaDoc(fotos.filter((f, i) => i % Math.max(1, Math.ceil(fotos.length / 30)) === 0), 30);
        if (previa) fdoc.forEach(f => { f.url = URL.createObjectURL(f.blob); });
        const t = R.textos;
        const b = [{ t: 'kv', x: datosContrato().concat([['Período', periodo], ['Mes del cronograma', mesObra + ' de ' + S.datos.meses]]) },
          { t: 'h1', x: '1. Resumen ejecutivo' }, { t: 'p', x: t.resumen_ejecutivo },
          { t: 'h2', x: 'Indicadores del período' }, { t: 'tabla', cab: ['Indicador', 'Programado', 'Ejecutado', 'Diferencia'], filas: [['Avance físico acumulado', pc(progF, 2), pc(realF, 2), pc(desv, 2)], ['Avance económico acumulado', pc(progV, 2), pc(realV, 2), pc(realV - progV, 2)], ['Monto del mes', fmt$(progMes, 2), fmt$(ejecMes, 2), fmt$(ejecMes - progMes, 2)], ['Monto acumulado', fmt$(T.monto * progV, 2), fmt$(T.monto * realV, 2), fmt$(T.monto * (realV - progV), 2)]], anchos: [3, 2, 2, 2] },
          { t: 'h1', x: '2. Trabajos realizados por el contratista' }, { t: 'p', x: t.actividades },
          { t: 'h1', x: '3. Avance físico' }, { t: 'p', x: t.avance_fisico },
          { t: 'tabla', cab: ['Bloque', 'Programado', 'Ejecutado', 'Diferencia', 'Valor ejecutado'], filas: porBloque.map(x => [x.b.nombre, pc(x.pf), pc(x.rf), pc(x.rf - x.pf), fmt$(x.rv, 2)]), anchos: [4, 1.5, 1.5, 1.5, 2] },
          { t: 'tabla', cab: ['Especialidad', 'Programado', 'Ejecutado', 'Diferencia'], filas: porEsp.filter(x => x.a.n).map(x => [x.e, pc(x.pf), pc(x.rf), pc(x.rf - x.pf)]), anchos: [4, 2, 2, 2] },
          { t: 'h1', x: '4. Avance económico' }, { t: 'p', x: t.avance_economico },
          { t: 'h2', x: 'Partidas críticas (mayor atraso ponderado)' }, { t: 'tabla', cab: ['N°', 'Rubro', 'Bloque', 'Prog.', 'Ejec.'], filas: criticos.map(x => [String(x.r.n), x.r.d, x.r.bx, pc(x.pf), pc(x.ef)]), anchos: [0.7, 5, 2.5, 1, 1] },
          { t: 'h1', x: '5. Personal, equipo y clima' },
          { t: 'tabla', cab: ['Cargo', 'Promedio diario', 'Máximo', 'Total jornadas'], filas: per.map(x => [x.cargo, n2(x.promedio), String(x.maximo), String(x.total)]), anchos: [3, 2, 1.5, 1.5] },
          { t: 'tabla', cab: ['Equipo', 'Promedio diario', 'Máximo', 'Total días-equipo'], filas: eqs.map(x => [x.equipo, n2(x.promedio), String(x.maximo), String(x.total)]), anchos: [3, 2, 1.5, 1.5] },
          { t: 'tabla', cab: ['Clima', 'Días', '%'], filas: Object.keys(dias).map(k => [CLIMA[k][0], String(dias[k]), pc(lib.length ? dias[k] / lib.length : 0, 0)]), anchos: [2, 1, 1] },
          { t: 'h1', x: '6. Observaciones de fiscalización' }, { t: 'tabla', cab: ['Observación', 'Ubicación', 'Prioridad', 'Estado'], filas: notasMes.map(n => [n.titulo + (n.descripcion ? ': ' + n.descripcion : ''), n.origen_nombre || '', n.prioridad || '', n.estado]), anchos: [5, 3, 1, 1] },
          { t: 'h1', x: '7. Problemas detectados' }, { t: 'p', x: t.problemas },
          { t: 'h1', x: '8. Recomendaciones' }, { t: 'p', x: t.recomendaciones },
          { t: 'h1', x: '9. Conclusiones' }, { t: 'p', x: t.conclusiones },
          { t: 'firmas', x: [[S.cfg.fiscalizador_residente || S.yo.nombre || '', 'Fiscalizador Residente'], [S.cfg.director_fiscalizacion || '', 'Director de Fiscalización']] },
          { t: 'h1', x: 'Anexo 1. Registro fotográfico', salto: true }];
        if (fdoc.length) b.push({ t: 'fotos', x: fdoc }); else b.push({ t: 'p', x: 'Sin fotografías en el período.' });
        b.push({ t: 'h1', x: 'Anexo 2. Libro de obra del período', salto: true }, { t: 'tabla', cab: ['Fecha', 'Clima', 'Personal', 'Equipos', 'Descripción'], filas: lib.map(l => [l.fecha, climaTxt(l.clima), String(totalDe(l.personal, 'cantidad')), String(totalDe(l.equipos, 'cantidad')), (l.descripcion || '').slice(0, 220)]), anchos: [1.4, 1, 1, 1, 6] });
        const doc = { titulo: 'Informe Mensual de Consultoría', subtitulo: 'Fiscalización · ' + periodo, bloques: b };
        doc._fotos = fdoc; doc._imagenes = fdoc.map(f => ({ blob: f.blob, dim: f.dim })); doc._calc = { porBloque, porEsp, criticos, per, eqs, dias, progF, realF, progV, realV, ejecMes, progMes };
        return doc;
      },
      async datosPlantilla(doc) {
        const k = doc._calc, t = R.textos;
        return Object.assign(datosComunes(), t, {
          periodo, mes_cronograma: mesObra, fisico_programado: pc(k.progF, 2), fisico_ejecutado: pc(k.realF, 2), economico_programado: pc(k.progV, 2), economico_ejecutado: pc(k.realV, 2),
          monto_mes: fmt$(k.ejecMes, 2), monto_programado_mes: fmt$(k.progMes, 2), monto_acumulado: fmt$(S.agT.monto * k.realV, 2), monto_contrato: fmt$(S.agT.monto, 2), saldo: fmt$(S.agT.monto * (1 - k.realV), 2),
          bloques: k.porBloque.map(x => ({ nombre: x.b.nombre, programado: pc(x.pf), ejecutado: pc(x.rf), diferencia: pc(x.rf - x.pf), valor: fmt$(x.rv, 2) })),
          especialidades: k.porEsp.filter(x => x.a.n).map(x => ({ nombre: x.e, programado: pc(x.pf), ejecutado: pc(x.rf), diferencia: pc(x.rf - x.pf) })),
          criticos: k.criticos.map(x => ({ n: x.r.n, rubro: x.r.d, bloque: x.r.bx, programado: pc(x.pf), ejecutado: pc(x.ef) })),
          personal: k.per.map(x => ({ cargo: x.cargo, promedio: n2(x.promedio), maximo: x.maximo, total: x.total })), equipos: k.eqs.map(x => ({ equipo: x.equipo, promedio: n2(x.promedio), maximo: x.maximo, total: x.total })),
          clima: Object.keys(k.dias).map(c => ({ clima: CLIMA[c][0], dias: k.dias[c] })), observaciones: notasMes.map(n => ({ titulo: n.titulo, descripcion: n.descripcion || '', estado: n.estado, prioridad: n.prioridad || '', ubicacion: n.origen_nombre || '' })),
          libro: lib.map(l => ({ fecha: l.fecha, clima: climaTxt(l.clima), personal: totalDe(l.personal, 'cantidad'), equipos: totalDe(l.equipos, 'cantidad'), descripcion: l.descripcion || '' })),
          fotos: doc._fotos.map((f, i) => ({ imagen: '[[IMG:' + i + ']]', pie: f.pie })), residente: S.cfg.fiscalizador_residente || S.yo.nombre || '', director: S.cfg.director_fiscalizacion || ''
        });
      }
    };
    return R;
  },

  // ======================== INFORME DE APROBACIÓN DE PLANILLA
  planilla(p) {
    const num = +(p[0] || S.corte), idx = Math.max(0, Math.min(S.datos.meses, num) - 1);
    const filas = S.R.filter(r => (r.ejec[idx] || 0) > 0).map(r => {
      let ant = 0; for (let k = 0; k < idx; k++) ant += r.ejec[k] || 0;
      const act = r.ejec[idx] || 0, acum = ant + act;
      return { r, ant, act, acum, valor: act * r.pu, exceso: acum > r.q * 1.0001 };
    });
    const total = filas.reduce((s, x) => s + x.valor, 0);
    const anterior = S.R.reduce((s, r) => { let a = 0; for (let k = 0; k < idx; k++) a += r.ejec[k] || 0; return s + a * r.pu; }, 0);
    const monto = +S.cfg.monto_contrato || S.agT.monto;
    const anticipo = (+S.cfg.anticipo_pct || 0) / 100;
    const amort = total * anticipo, liquido = total - amort;
    const progMes = S.R.reduce((s, r) => s + r.q * (r.prog[idx] || 0) / 100 * r.pu, 0);
    const excesos = filas.filter(x => x.exceso);
    const def = {
      antecedentes: `Mediante el contrato ${S.cfg.contrato || 'N° ___'}, ${S.cfg.contratante || 'la entidad contratante'} contrató con ${S.cfg.contratista || 'el contratista'} la ejecución de la obra «${S.cfg.obra_desc || S.cfg.obra}», por un monto de ${fmt$(monto, 2)} sin IVA y un plazo de ${S.cfg.plazo_dias ? S.cfg.plazo_dias + ' días' : S.datos.plazo + ' meses'}. La fiscalización está a cargo de ${S.cfg.fiscalizacion || 'SEG Smart Engineering'}.\n\nEl contratista presentó la planilla de avance de obra N° ${num}, correspondiente al mes ${num} del cronograma (${S.meses[idx].l}), para su revisión y aprobación.`,
      estado_contractual: `Fecha de inicio: ${S.cfg.fecha_inicio || '—'}. Plazo contractual: ${S.cfg.plazo_dias ? S.cfg.plazo_dias + ' días' : S.datos.plazo + ' meses'}. A la fecha de la planilla se encuentra en el mes ${num} de ${S.datos.meses} del cronograma, con un avance físico acumulado de ${pc(S.agT.peso ? S.agT.crF[idx] / S.agT.peso : 0, 2)} frente a ${pc(S.agT.peso ? S.agT.cpF[idx] / S.agT.peso : 0, 2)} programado.`,
      estado_economico: `Monto contractual: ${fmt$(monto, 2)}. Valor planillado en planillas anteriores: ${fmt$(anterior, 2)}. Valor de la presente planilla: ${fmt$(total, 2)}. Valor acumulado: ${fmt$(anterior + total, 2)} (${pc(monto ? (anterior + total) / monto : 0, 2)} del contrato). Saldo por planillar: ${fmt$(monto - anterior - total, 2)}.${anticipo ? ` Amortización del anticipo (${pc(anticipo, 0)}): ${fmt$(amort, 2)}. Valor líquido a pagar: ${fmt$(liquido, 2)} más IVA.` : ''}`,
      analisis: `La fiscalización verificó en sitio y con los registros del libro de obra las cantidades de ${filas.length} rubros incluidos en la planilla. El valor de la planilla (${fmt$(total, 2)}) representa el ${pc(progMes ? total / progMes : 0, 1)} de lo programado para el mes (${fmt$(progMes, 2)}).` + (excesos.length ? `\n\nSe identificaron ${excesos.length} rubro(s) cuya cantidad acumulada supera la contractual (${listaTexto(excesos.slice(0, 6).map(x => 'N° ' + x.r.n))}); estos excedentes deben sustentarse mediante el instrumento contractual correspondiente antes de su pago.` : '\n\nNingún rubro supera la cantidad contractual.'),
      recomendacion: excesos.length ? `Se recomienda aprobar la planilla N° ${num} por el valor de los rubros que no superan la cantidad contractual y suspender el pago de los excedentes hasta su regularización.` : `Revisadas las cantidades ejecutadas, los precios unitarios contractuales y la documentación de respaldo, la fiscalización recomienda la APROBACIÓN de la planilla N° ${num} por un valor de ${fmt$(total, 2)} sin IVA${anticipo ? ', con un valor líquido a pagar de ' + fmt$(liquido, 2) + ' más IVA' : ''}.`
    };
    const clave = 'planilla-' + num;
    const textos = textosGuardados(clave, def);
    const R = {
      titulo: 'Informe de Aprobación de Planilla N° ' + num, nombre: 'Informe_Planilla_' + String(num).padStart(2, '0'), plantilla: 'Informe_Planilla.docx', clave, textos, destino: 'planillas',
      controles: `<div class="filtros"><label>Planilla N° <select onchange="ir('reportes/planilla/'+this.value)">${S.meses.map((x, i) => `<option value="${i + 1}" ${i + 1 === num ? 'selected' : ''}>${i + 1} · ${esc(x.l)}</option>`).join('')}</select></label>
        <span class="pill ${total ? 'p-verde' : 'p-amar'}">${filas.length} rubros · ${fmt$(total, 2)}</span><button class="btn mini claro" onclick="${act(() => { LS.del('txt_' + clave); mostrar(); })}">Restablecer textos automáticos</button></div>
        ${total ? '' : '<div class="nota">No hay cantidades ejecutadas registradas para este mes en el Excel maestro (columnas EJECUTADO).</div>'}`,
      editable: [['antecedentes', 'Antecedentes'], ['estado_contractual', 'Estado contractual'], ['estado_economico', 'Estado económico'], ['analisis', 'Análisis técnico'], ['recomendacion', 'Recomendación de aprobación']],
      registrar: async (r, f) => {
        await registrarReporte('planilla', 'Informe planilla N° ' + num, String(num), r, f);
        const pl = tabla('Planillas').get('planilla-' + num) || { id: 'planilla-' + num, numero: num, mes: num, periodo: S.meses[idx].l, estado: 'En revisión' };
        pl.monto = total; pl.informe_id = r.id; await guardarReg('Planillas', pl);
      },
      ia: () => ({ obra: S.cfg, planilla: num, mes: S.meses[idx].l, monto_contrato: monto, anterior, planilla_valor: total, programado_mes: progMes, anticipo_pct: anticipo, rubros: filas.slice(0, 150).map(x => ({ n: x.r.n, codigo: x.r.cod, rubro: x.r.d, unidad: x.r.u, contractual: x.r.q, anterior: x.ant, actual: x.act, acumulado: x.acum, pu: x.r.pu, valor: x.valor, excede: x.exceso })), borrador_actual: R.textos }),
      async construir() {
        const t = R.textos;
        const doc = { titulo: 'Informe de Aprobación de Planilla N° ' + num, subtitulo: (S.cfg.obra || '') + ' · ' + S.meses[idx].l, bloques: [
          { t: 'kv', x: datosContrato().concat([['Planilla', 'N° ' + num + ' — ' + S.meses[idx].l], ['Fecha del informe', fechaLarga(new Date())]]) },
          { t: 'h1', x: '1. Antecedentes' }, { t: 'p', x: t.antecedentes },
          { t: 'h1', x: '2. Estado contractual' }, { t: 'p', x: t.estado_contractual },
          { t: 'h1', x: '3. Estado económico' }, { t: 'p', x: t.estado_economico },
          { t: 'tabla', cab: ['Concepto', 'Valor (USD)'], filas: [['Monto contractual', fmt$(monto, 2)], ['Planillas anteriores', fmt$(anterior, 2)], ['Presente planilla', fmt$(total, 2)], ['Acumulado', fmt$(anterior + total, 2)], ['Saldo por planillar', fmt$(monto - anterior - total, 2)]].concat(anticipo ? [['Amortización de anticipo', fmt$(amort, 2)], ['Líquido a pagar (sin IVA)', fmt$(liquido, 2)]] : []), anchos: [3, 2] },
          { t: 'h1', x: '4. Cuadro de cantidades' },
          { t: 'tabla', cab: ['N°', 'Código', 'Descripción', 'Unid.', 'Contractual', 'Anterior', 'Actual', 'Acumulado', 'P.U.', 'Valor'], filas: filas.map(x => [String(x.r.n), x.r.cod, x.r.d + (x.exceso ? ' (EXCEDE)' : ''), x.r.u, n2(x.r.q), n2(x.ant), n2(x.act), n2(x.acum), fmt$(x.r.pu, 2), fmt$(x.valor, 2)]).concat([['', '', 'TOTAL PLANILLA', '', '', '', '', '', '', fmt$(total, 2)]]), total: true, anchos: [0.6, 1, 4, 0.7, 1.1, 1.1, 1.1, 1.1, 1, 1.3] },
          { t: 'h1', x: '5. Análisis técnico' }, { t: 'p', x: t.analisis },
          { t: 'h1', x: '6. Recomendación' }, { t: 'p', x: t.recomendacion },
          { t: 'firmas', x: [[S.cfg.fiscalizador_residente || S.yo.nombre || '', 'Fiscalizador Residente'], [S.cfg.director_fiscalizacion || '', 'Director de Fiscalización']] }] };
        doc._filas = filas; return doc;
      },
      async datosPlantilla(doc) {
        return Object.assign(datosComunes(), R.textos, {
          numero: num, mes: S.meses[idx].l, monto_contrato: fmt$(monto, 2), anterior: fmt$(anterior, 2), total_planilla: fmt$(total, 2), acumulado: fmt$(anterior + total, 2), saldo: fmt$(monto - anterior - total, 2),
          amortizacion: fmt$(amort, 2), liquido: fmt$(liquido, 2), cantidades: filas.map(x => ({ n: x.r.n, codigo: x.r.cod, descripcion: x.r.d, unidad: x.r.u, contractual: n2(x.r.q), anterior: n2(x.ant), actual: n2(x.act), acumulado: n2(x.acum), pu: fmt$(x.r.pu, 2), valor: fmt$(x.valor, 2) })),
          firma_nombre: S.cfg.fiscalizador_residente || S.yo.nombre || '', firma_cargo: 'Fiscalizador Residente', director: S.cfg.director_fiscalizacion || ''
        });
      }
    };
    return R;
  },

  // ======================== REPORTES PERSONALIZADOS
  inspeccion() {
    const F = S.filtros.rinsp = S.filtros.rinsp || {};
    const L = (S.notas || []).filter(n => (!F.est || n.estado === F.est) && (!F.b || String(n.bloque_id) === F.b));
    return generico('Reporte de Inspección', 'Reporte_Inspeccion_' + hoyISO(), `<div class="filtros"><select onchange="S.filtros.rinsp.est=this.value;mostrar()"><option value="">Todos los estados</option>${ESTADOS_NOTA.map(e => `<option ${F.est === e ? 'selected' : ''}>${e}</option>`).join('')}</select>
      <select onchange="S.filtros.rinsp.b=this.value;mostrar()"><option value="">Todos los bloques</option>${BLOQUES.map(b => `<option value="${b.id}" ${F.b === String(b.id) ? 'selected' : ''}>${esc(b.nombre)}</option>`).join('')}</select></div>`, async (previa) => {
      const b = [{ t: 'kv', x: [['Obra', S.cfg.obra], ['Fecha', fechaLarga(new Date())], ['Observaciones', String(L.length)]].concat(ESTADOS_NOTA.map(e => [e, String(L.filter(n => n.estado === e).length)])) }];
      for (const n of L) {
        b.push({ t: 'h2', x: n.titulo + ' — ' + n.estado });
        b.push({ t: 'kv', x: [['Ubicación', (n.origen === 'plano' ? 'Plano: ' : 'Foto: ') + (n.origen_nombre || '')], ['Bloque', BLOQUE[n.bloque_id] ? BLOQUE[n.bloque_id].nombre : 'General'], ['Especialidad', n.especialidad || ''], ['Prioridad', n.prioridad || ''], ['Asignado a', n.asignado || ''], ['Creada', new Date(n.creado || n.actualizado).toLocaleString('es-EC')]] });
        if (n.descripcion) b.push({ t: 'p', x: n.descripcion });
        const hs = (n.historial || []).map(h => [new Date(h.t).toLocaleString('es-EC'), h.u, h.accion + (h.estado ? ' → ' + h.estado : ''), h.texto || '']);
        if (hs.length) b.push({ t: 'tabla', cab: ['Fecha', 'Usuario', 'Acción', 'Comentario'], filas: hs, anchos: [2, 2, 2, 4] });
        const fotosN = [];
        for (const a of (n.adjuntos || []).filter(a => a.tipo !== 'audio')) {
          const v = await BD.get('archivos', 'adj:' + a.id); let bl = v && v.blob;
          if (!bl && a.archivo_id) bl = await imagenFoto({ id: 'x', archivo_id: a.archivo_id }, 800);
          if (bl) { bl = bl.type === 'image/jpeg' ? bl : await reducirImagen(bl, 800); fotosN.push({ blob: bl, dim: await dimensiones(bl), pie: a.tipo === 'firma' ? 'Firma' : 'Foto adjunta', url: previa ? URL.createObjectURL(bl) : '' }); }
        }
        if (fotosN.length) b.push({ t: 'fotos', x: fotosN });
      }
      if (!L.length) b.push({ t: 'p', x: 'No hay observaciones con estos filtros.' });
      return b;
    });
  },
  fotografico() {
    const F = S.filtros.rfot = S.filtros.rfot || { ym: hoyISO().slice(0, 7) };
    const L = S.fotos.filter(f => (!F.ym || ymDe(f.fecha) === F.ym) && (!F.b || String(f.bid) === F.b) && (!F.fase || String(f.fase) === F.fase)).sort((a, b) => a.fecha - b.fecha);
    const meses = [...new Set(S.fotos.map(f => ymDe(f.fecha)))].sort().reverse();
    return generico('Reporte Fotográfico', 'Reporte_Fotografico_' + (F.ym || 'todo'), `<div class="filtros"><select onchange="S.filtros.rfot.ym=this.value;mostrar()"><option value="">Todos los meses</option>${meses.map(m => `<option value="${m}" ${F.ym === m ? 'selected' : ''}>${etiquetaMes(m)}</option>`).join('')}</select>
      <select onchange="S.filtros.rfot.b=this.value;mostrar()"><option value="">Todos los bloques</option>${BLOQUES.map(b => `<option value="${b.id}" ${F.b === String(b.id) ? 'selected' : ''}>${esc(b.nombre)}</option>`).join('')}</select>
      <select onchange="S.filtros.rfot.fase=this.value;mostrar()"><option value="">Todas las fases</option>${FASES.map((t, i) => `<option value="${i + 1}" ${F.fase === String(i + 1) ? 'selected' : ''}>${t}</option>`).join('')}</select><span class="nota">${L.length} fotos (máx. 60 por reporte)</span></div>`, async (previa) => {
      const fdoc = await fotosParaDoc(L, 60); if (previa) fdoc.forEach(f => { f.url = URL.createObjectURL(f.blob); });
      return [{ t: 'kv', x: [['Obra', S.cfg.obra], ['Período', F.ym ? etiquetaMes(F.ym) : 'Todo'], ['Bloque', F.b ? BLOQUE[+F.b].nombre : 'Todos'], ['Fotografías', String(L.length)]] }, fdoc.length ? { t: 'fotos', x: fdoc } : { t: 'p', x: 'Sin fotografías.' }];
    });
  },
  personal() {
    const F = S.filtros.rper = S.filtros.rper || { ym: hoyISO().slice(0, 7) };
    const lib = registros('Libro_Obra').filter(l => l.fecha.slice(0, 7) === F.ym).sort((a, b) => a.fecha.localeCompare(b.fecha));
    const meses = [...new Set(registros('Libro_Obra').map(l => l.fecha.slice(0, 7)).concat([hoyISO().slice(0, 7)]))].sort().reverse();
    return generico('Reporte de Personal y Equipo', 'Reporte_Personal_Equipo_' + F.ym, `<div class="filtros"><select onchange="S.filtros.rper.ym=this.value;mostrar()">${meses.map(m => `<option value="${m}" ${F.ym === m ? 'selected' : ''}>${etiquetaMes(m)}</option>`).join('')}</select></div>`, async () => {
      const cargos = [...new Set(lib.flatMap(l => (l.personal || []).filter(p => +p.cantidad > 0).map(p => p.cargo)))], equipos = [...new Set(lib.flatMap(l => (l.equipos || []).filter(p => +p.cantidad > 0).map(p => p.equipo)))];
      const val = (l, k, c, n) => String(((l[k] || []).find(x => x[c] === n) || {}).cantidad || '');
      return [{ t: 'kv', x: [['Obra', S.cfg.obra], ['Mes', etiquetaMes(F.ym)], ['Días registrados', String(lib.length)]] },
        { t: 'h1', x: 'Resumen de personal' }, { t: 'tabla', cab: ['Cargo', 'Promedio', 'Máximo', 'Total'], filas: resumenPersonal(lib).map(x => [x.cargo, n2(x.promedio), String(x.maximo), String(x.total)]) },
        { t: 'h1', x: 'Resumen de equipos' }, { t: 'tabla', cab: ['Equipo', 'Promedio', 'Máximo', 'Total'], filas: resumenEquipos(lib).map(x => [x.equipo, n2(x.promedio), String(x.maximo), String(x.total)]) },
        { t: 'h1', x: 'Personal por día' }, { t: 'tabla', cab: ['Fecha'].concat(cargos).concat(['Total']), filas: lib.map(l => [l.fecha.slice(8)].concat(cargos.map(c => val(l, 'personal', 'cargo', c))).concat([String(totalDe(l.personal, 'cantidad'))])) },
        { t: 'h1', x: 'Equipos por día' }, { t: 'tabla', cab: ['Fecha'].concat(equipos).concat(['Total']), filas: lib.map(l => [l.fecha.slice(8)].concat(equipos.map(c => val(l, 'equipos', 'equipo', c))).concat([String(totalDe(l.equipos, 'cantidad'))])) },
        { t: 'h1', x: 'Clima' }, { t: 'tabla', cab: ['Fecha', 'General', 'Mañana', 'Tarde', 'Noche', 'Incidencias'], filas: lib.map(l => [l.fecha, climaTxt(l.clima), climaTxt(l.clima_manana), climaTxt(l.clima_tarde), climaTxt(l.clima_noche), l.incidencias_clima || '']) }];
    });
  },
  cantidades() {
    const F = S.filtros.rcan = S.filtros.rcan || {};
    const L = S.R.filter(r => (!F.b || String(r.b) === F.b) && (!F.e || r.e === F.e));
    return generico('Reporte de Cantidades', 'Reporte_Cantidades_' + hoyISO(), `<div class="filtros"><select onchange="S.filtros.rcan.b=this.value;mostrar()"><option value="">Todos los bloques</option>${BLOQUES.map(b => `<option value="${b.id}" ${F.b === String(b.id) ? 'selected' : ''}>${esc(b.nombre)}</option>`).join('')}</select>
      <select onchange="S.filtros.rcan.e=this.value;mostrar()"><option value="">Todas las especialidades</option>${S.datos.especialidades.map(e => `<option ${F.e === e ? 'selected' : ''}>${esc(e)}</option>`).join('')}</select><span class="nota">${L.length} rubros</span></div>`, async () => {
      const tot = L.reduce((s, r) => s + r.monto, 0), ej = L.reduce((s, r) => s + Math.min(r.ea, r.q) * r.pu, 0);
      return [{ t: 'kv', x: [['Obra', S.cfg.obra], ['Bloque', F.b ? BLOQUE[+F.b].nombre : 'Todos'], ['Especialidad', F.e || 'Todas'], ['Monto', fmt$(tot, 2)], ['Ejecutado', fmt$(ej, 2) + ' (' + pc(tot ? ej / tot : 0) + ')']] },
        { t: 'tabla', cab: ['N°', 'Código', 'Descripción', 'Unid.', 'Contractual', 'Ejecutado', '%', 'P.U.', 'Monto'], filas: L.map(r => [String(r.n), r.cod, r.d, r.u, n2(r.q), n2(r.ea), pc(r.av, 0), fmt$(r.pu, 2), fmt$(r.monto, 2)]).concat([['', '', 'TOTAL', '', '', '', '', '', fmt$(tot, 2)]]), total: true, anchos: [0.6, 1, 4.5, 0.7, 1.2, 1.2, 0.8, 1, 1.4] }];
    });
  }
};
function generico(titulo, nombre, controles, bloques) {
  return { titulo, nombre, controles, async construir(previa) { return { titulo, subtitulo: (S.cfg.obra || '') + ' · ' + fechaCorta(new Date()), bloques: await bloques(previa) }; }, registrar: (r, f) => registrarReporte(norm(titulo).replace(/\W+/g, '-'), titulo, hoyISO(), r, f) };
}
function datosComunes() {
  return { obra: S.cfg.obra || '', obra_descripcion: S.cfg.obra_desc || S.cfg.obra || '', ubicacion: S.cfg.ubicacion || '', contratante: S.cfg.contratante || '', contratista: S.cfg.contratista || '', contrato: S.cfg.contrato || '',
    fiscalizacion: S.cfg.fiscalizacion || '', administrador: S.cfg.administrador || '', fecha_informe: fechaLarga(new Date()), elaborado: S.yo.nombre || S.yo.email, cargo: S.yo.cargo || S.yo.rol };
}


// ---------------------------------------------------------------- WhatsApp con las fotos del día
/** Prepara las fotos del día y abre el menú del sistema para enviarlas a WhatsApp con el texto del reporte. */
async function whatsappConFotos(R) {
  const texto = R.whatsapp(), fotos = (R.fotos || []).slice(0, 30);
  try { await navigator.clipboard.writeText(texto); } catch (e) { }
  modal('Enviar por WhatsApp', fotos.length + ' foto(s) del día', `<pre class="wa-prev">${esc(texto)}</pre><div id="wa-est" class="nota"><div class="girando" style="display:inline-block;width:16px;height:16px;border-width:3px;vertical-align:-3px"></div> Preparando las fotos…</div><div class="comp" id="wa-acc"></div>`, 520);
  const archivos = [];
  for (let i = 0; i < fotos.length; i++) {
    const f = fotos[i];
    $('#wa-est') && ($('#wa-est').innerHTML = `Preparando foto ${i + 1} de ${fotos.length}…`);
    let b = await BD.get('archivos', 'foto:' + f.id).then(v => v && v.blob).catch(() => null);
    if (!b) b = await imagenFoto(f, 1600);
    if (b) archivos.push(new File([b], f.nombre || ('foto_' + (i + 1) + '.jpg'), { type: 'image/jpeg' }));
  }
  const est = $('#wa-est'), acc = $('#wa-acc'); if (!est) return;
  const conArchivos = archivos.length && navigator.canShare && navigator.canShare({ files: archivos });
  const faltan = fotos.length - archivos.length;
  est.innerHTML = (archivos.length ? `${archivos.length} foto(s) disponibles. Toque una foto para quitarla o incluirla.` : 'No hay fotos disponibles de este día.') + (faltan ? ` ${faltan} no se pudieron obtener (sin internet).` : '') + ' El texto ya está copiado.';
  // Selección de fotos (todas marcadas al inicio)
  const sel = archivos.map(() => true);
  const urls = archivos.map(a => URL.createObjectURL(a));
  const LOTE = 10;
  const compartir = (datos, boton) => navigator.share(datos).then(() => { if (boton) { boton.classList.add('hecho'); if (!/✓$/.test(boton.textContent)) boton.insertAdjacentHTML('beforeend', ' ✓'); } })
    .catch(e => { if (e && e.name !== 'AbortError') aviso('No se pudo compartir: ' + e.message + '. Intente con menos fotos o use «Solo el mensaje».', 6000); });
  const pintar = () => {
    const elegidas = archivos.filter((a, k) => sel[k]);
    const lotes = []; for (let k = 0; k < elegidas.length; k += LOTE) lotes.push(elegidas.slice(k, k + LOTE));
    let h = '';
    if (archivos.length) h += `<div class="wa-sel-cab"><b>${elegidas.length} de ${archivos.length} seleccionadas</b><span><a data-todas="1">Todas</a> · <a data-todas="0">Ninguna</a></span></div>
      <div class="wa-fotos">${archivos.map((a, k) => `<div class="wa-foto ${sel[k] ? 'si' : ''}" data-k="${k}"><img src="${urls[k]}" alt=""><i>${sel[k] ? '✓' : ''}</i></div>`).join('')}</div>`;
    if (conArchivos && elegidas.length) {
      if (lotes.length === 1) h += `<button class="btn wa" data-lote="0" data-texto="1">${ic('whatsapp')} Enviar mensaje y ${elegidas.length} foto(s)</button><button class="btn gris" data-lote="0">${ic('camara')} Enviar solo las fotos</button>`;
      else {
        h += `<div class="nota"><b>WhatsApp recibe máximo 10 fotos por envío.</b> Pulse los botones en orden; cada uno abre WhatsApp con un grupo de fotos.</div>`;
        lotes.forEach((l, k) => { h += `<button class="btn ${k ? 'gris' : 'wa'}" data-lote="${k}" ${k ? '' : 'data-texto="1"'}>${ic(k ? 'camara' : 'whatsapp')} ${k ? 'Fotos' : 'Mensaje + fotos'} ${k * LOTE + 1} a ${k * LOTE + l.length}</button>`; });
      }
      h += `<div class="nota">Elija WhatsApp y el chat del grupo. Si el texto no aparece junto a las fotos, use «Solo el mensaje» o péguelo (ya está copiado).</div>`;
    } else if (elegidas.length) {
      h += `<button class="btn gris" id="wa-bajar">${ic('bajar')} Descargar las ${elegidas.length} fotos</button><div class="nota">Este navegador no permite compartir fotos directamente. Descárguelas y adjúntelas en WhatsApp.</div>`;
    }
    h += `<button class="btn ${conArchivos && elegidas.length ? 'claro' : 'wa'}" id="wa-texto">${ic('whatsapp')} Solo el mensaje</button>`;
    acc.innerHTML = h;
    $$('#wa-acc .wa-foto').forEach(d => d.onclick = () => { sel[+d.dataset.k] = !sel[+d.dataset.k]; pintar(); });
    $$('#wa-acc [data-todas]').forEach(a => a.onclick = () => { sel.fill(a.dataset.todas === '1'); pintar(); });
    $$('#wa-acc [data-lote]').forEach(b => b.onclick = () => { const l = lotes[+b.dataset.lote]; compartir(b.dataset.texto ? { files: l, text: texto, title: 'Reporte diario' } : { files: l }, b); });
    const b3 = $('#wa-bajar'); if (b3) b3.onclick = () => elegidas.forEach((a, k) => setTimeout(() => bajarBlob(a, a.name), k * 400));
    $('#wa-texto').onclick = () => compartirWhatsApp(texto);
  };
  pintar();
}

/* ===== config.js ===== */
// =====================================================================  CONFIGURACIÓN
const CAMPOS_PROYECTO = [['nombre', 'Nombre corto del proyecto'], ['obra', 'Objeto de la obra'], ['ubicacion', 'Ubicación'], ['contratante', 'Entidad contratante'],
  ['contratista', 'Contratista'], ['contrato', 'N° de contrato'], ['monto_contrato', 'Monto del contrato (USD, sin IVA)'], ['plazo_dias', 'Plazo (días)'],
  ['fecha_inicio', 'Fecha de inicio (AAAA-MM-DD)'], ['anticipo_pct', 'Anticipo (%)'], ['administrador', 'Administrador del contrato'], ['fiscalizacion', 'Fiscalización'],
  ['director_fiscalizacion', 'Director de fiscalización'], ['fiscalizador_residente', 'Fiscalizador residente']];

function vConfig(c, p) {
  const sub = p[0] || 'cuenta';
  const tabs = [['cuenta', 'Mi cuenta'], ['proyecto', 'Proyecto'], ['usuarios', 'Usuarios y roles']].concat(esAdmin() ? [['actividad', 'Uso de la app']] : []).concat([['sync', 'Sincronización y almacenamiento']]);
  c.innerHTML = migas([['Inicio', 'inicio'], ['Configuración']]) + `<div class="pestanas">${tabs.map(t => `<button class="${t[0] === sub ? 'activo' : ''}" onclick="ir('config/${t[0]}')">${t[1]}</button>`).join('')}</div><div id="cfg"></div>`;
  const s = $('#cfg');
  if (sub === 'proyecto') return cfgProyecto(s);
  if (sub === 'usuarios') return cfgUsuarios(s);
  if (sub === 'sync') return cfgSync(s);
  if (sub === 'actividad' && esAdmin()) return cfgActividad(s);
  const y = S.yo;
  s.innerHTML = `<div class="rejilla g-2"><div class="tarjeta"><h2>Mi cuenta</h2><div class="datos-bloque"><div>Nombre</div><div>${esc(y.nombre)}</div><div>Correo</div><div>${esc(y.email)}</div><div>Cargo</div><div>${esc(y.cargo || y.rol)}</div><div>Tipo de usuario</div><div>${esc(y.rol)}</div></div>
      <div class="tit-sec">Permisos de su rol</div><div class="chips">${S.permisos.map(x => `<span class="chip">${esc(NOMBRE_PERMISO[x] || x)}</span>`).join('')}</div>
      <div class="fila-botones"><button class="btn" onclick="instalarApp()">${ic('bajar')} Instalar la app en este equipo</button><button class="btn claro" onclick="salir()">${ic('salir')} Cerrar sesión</button></div></div>
    <div class="tarjeta"><h2>Cambiar clave</h2><div class="form-rejilla"><label class="ancho">Clave actual<input type="password" id="c-act" autocomplete="current-password"></label><label class="ancho">Clave nueva (mínimo 6 caracteres)<input type="password" id="c-nue" autocomplete="new-password"></label></div>
      <button class="btn" onclick="${act(async () => { try { await api('cambiarClave', { actual: $('#c-act').value, nueva: $('#c-nue').value }); aviso('Clave cambiada'); $('#c-act').value = $('#c-nue').value = ''; } catch (e) { aviso(e.message, 4000); } })}">${ic('candado')} Cambiar clave</button><div class="nota">Requiere internet.</div></div></div>`;
}
const NOMBRE_PERMISO = { ver: 'Ver información', fotos: 'Tomar fotografías', notas: 'Crear notas e inspecciones', notas_estado: 'Actualizar estado de notas', libro: 'Libro de obra', documentos: 'Cargar documentos', reportes: 'Generar reportes', informes: 'Informes mensuales y de planilla', usuarios: 'Administrar usuarios', config: 'Configurar proyecto' };

function cfgProyecto(s) {
  const ed = puede('config');
  const val = {}; registros('Proyecto').forEach(r => { val[r.campo] = r.valor; });
  s.innerHTML = `<div class="tarjeta"><h2>Datos del proyecto<span class="der">se usan en los informes</span></h2><div class="form-rejilla">${CAMPOS_PROYECTO.map(([k, t]) => `<label class="${k === 'obra' ? 'ancho' : ''}">${t}<input data-campo="${k}" value="${esc(val[k] || '')}" ${ed ? '' : 'disabled'}></label>`).join('')}</div>
    ${ed ? `<button class="btn" onclick="${act(async () => {
      for (const i of $$('[data-campo]')) {
        const r = registros('Proyecto').find(x => x.campo === i.dataset.campo) || { id: 'p-' + i.dataset.campo, campo: i.dataset.campo };
        if (String(r.valor || '') !== i.value) { r.valor = i.value; await guardarReg('Proyecto', r); }
      }
      aplicarProyecto(); aviso('Datos del proyecto guardados');
    })}">${ic('guardar')} Guardar</button>` : '<div class="nota">Solo el administrador o el director pueden editar estos datos.</div>'}</div>`;
}

const PERM_TODOS = ['ver', 'fotos', 'notas', 'notas_estado', 'libro', 'documentos', 'reportes', 'informes', 'usuarios', 'config'];
const ROLES_BASE = { 'Administrador': PERM_TODOS, 'Director de Fiscalización': PERM_TODOS.filter(x => x !== 'usuarios'), 'Fiscalizador Residente': ['ver', 'fotos', 'notas', 'notas_estado', 'libro', 'documentos', 'reportes', 'informes'], 'Especialista': ['ver', 'fotos', 'notas', 'notas_estado', 'reportes'], 'Contratista': ['ver', 'notas_estado'], 'Entidad Contratante': ['ver', 'reportes'], 'Consulta': ['ver'] };
const ESP_CARGO = ['', 'Arquitectura', 'Estructura', 'Eléctrico', 'Electrónico', 'Hidrosanitario', 'Mecánico', 'Ambiental', 'Seguridad y salud', 'Costos y planillas', 'Topografía', 'Geotecnia'];
const cargosCreados = () => registros('Cargos').filter(c => !c.eliminado && c.nombre).sort((a, b) => a.nombre.localeCompare(b.nombre));
const permisosCargo = (c) => String(c.permisos || '').split(',').map(x => x.trim()).filter(Boolean);
function permisosUsuario(u) {
  if (u.rol === 'Administrador') return ROLES_BASE.Administrador;
  const c = cargosCreados().find(x => norm(x.nombre) === norm(u.cargo || ''));
  return c && permisosCargo(c).length ? permisosCargo(c) : (ROLES_BASE[u.rol] || ['ver']);
}

function cfgUsuarios(s) {
  const us = registros('Usuarios').filter(u => !u.eliminado || u.eliminado === '').sort((a, b) => (a.nombre || '').localeCompare(b.nombre || ''));
  const ed = puede('usuarios'), cs = cargosCreados();
  s.innerHTML = `<div class="tarjeta"><h2>Usuarios<span class="der">${us.length}</span></h2>
    ${ed ? `<div class="fila-botones" style="margin-top:0"><button class="btn" onclick="${act(() => formUsuario({}))}">${ic('agregar')} Nuevo usuario</button></div>` : ''}
    <div class="tabla-cont"><table class="tabla"><thead><tr><th>Nombre</th><th>Correo (usuario)</th><th>Cargo</th><th class="solo-escritorio">Permisos</th><th>Estado</th></tr></thead><tbody>
    ${us.map(u => `<tr class="${ed ? 'fila' : ''}" ${ed ? `onclick="${act(() => formUsuario(u))}"` : ''}><td>${esc(u.nombre)}</td><td>${esc(u.email)}</td><td>${esc(u.cargo || u.rol)}${u.cargo && u.cargo !== u.rol ? `<div class="nota">${esc(u.rol)}</div>` : ''}</td>
      <td class="solo-escritorio nota">${permisosUsuario(u).map(x => NOMBRE_PERMISO[x] || x).join(' · ')}</td><td>${u.activo === 'NO' ? '<span class="pill p-rojo">Inactivo</span>' : '<span class="pill p-verde">Activo</span>'}</td></tr>`).join('')}</tbody></table></div>
    ${ed ? '<div class="nota">Toque un usuario para cambiar su cargo, restablecer su clave o desactivarlo.</div>' : ''}</div>

    <div class="tarjeta" style="margin-top:16px"><h2>Cargos<span class="der">${cs.length}</span></h2>
    <div class="nota" style="margin-bottom:10px">Cree los cargos del equipo (por ejemplo «Especialista Eléctrico») y marque qué puede hacer cada uno. Al asignar el cargo a un usuario, recibe esos permisos.</div>
    ${ed ? `<div class="fila-botones" style="margin-top:0"><button class="btn" onclick="${act(() => formCargo({}))}">${ic('agregar')} Nuevo cargo</button></div>` : ''}
    ${cs.length ? `<div class="tabla-cont"><table class="tabla"><thead><tr><th>Cargo</th><th class="solo-escritorio">Especialidad</th><th>Permisos</th><th class="c">Usuarios</th></tr></thead><tbody>
    ${cs.map(c => `<tr class="${ed ? 'fila' : ''}" ${ed ? `onclick="${act(() => formCargo(c))}"` : ''}><td><b>${esc(c.nombre)}</b><div class="nota">${esc(c.rol_base || '')}</div></td><td class="solo-escritorio">${esc(c.especialidad || '')}</td>
      <td><div class="chips">${permisosCargo(c).map(x => `<span class="chip">${esc(NOMBRE_PERMISO[x] || x)}</span>`).join('')}</div></td><td class="c">${us.filter(u => norm(u.cargo || '') === norm(c.nombre)).length}</td></tr>`).join('')}</tbody></table></div>` : '<div class="vacio">Aún no hay cargos creados. Mientras tanto se usan los roles estándar de abajo.</div>'}</div>

    <div class="tarjeta" style="margin-top:16px"><h2>Roles estándar</h2><div class="tabla-cont"><table class="tabla t-roles"><thead><tr><th>Rol</th>${PERM_TODOS.map(p => `<th class="c">${esc(NOMBRE_PERMISO[p])}</th>`).join('')}</tr></thead><tbody>
    ${Object.keys(ROLES_BASE).map(r => `<tr><td><b>${r}</b></td>${PERM_TODOS.map(p => `<td class="c">${ROLES_BASE[r].includes(p) ? '✔' : ''}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
}

function formCargo(c) {
  const base = c.rol_base || 'Especialista';
  let marcados = new Set(c.id ? permisosCargo(c) : ROLES_BASE[base]), tocado = !!c.id;
  const usados = registros('Usuarios').filter(u => c.nombre && norm(u.cargo || '') === norm(c.nombre)).length;
  const checks = () => PERM_TODOS.filter(p => p !== 'usuarios').map(p => `<label class="check"><input type="checkbox" data-p="${p}" ${marcados.has(p) ? 'checked' : ''} ${p === 'ver' ? 'disabled' : ''}> ${esc(NOMBRE_PERMISO[p])}</label>`).join('');
  modal(c.id ? 'Editar cargo' : 'Nuevo cargo', usados ? usados + ' usuario(s) con este cargo' : '', `<div class="form-rejilla">
    <label class="ancho">Nombre del cargo<input id="cg-nom" value="${esc(c.nombre || '')}" placeholder="Ej.: Especialista Eléctrico"></label>
    <label>Tipo de usuario (rol base)<select id="cg-rol">${Object.keys(ROLES_BASE).filter(r => r !== 'Administrador').map(r => `<option ${r === base ? 'selected' : ''}>${r}</option>`).join('')}</select></label>
    <label>Especialidad<select id="cg-esp">${ESP_CARGO.map(e => `<option ${e === (c.especialidad || '') ? 'selected' : ''} value="${esc(e)}">${e || '—'}</option>`).join('')}</select></label>
    <label class="ancho">Descripción (opcional)<input id="cg-des" value="${esc(c.descripcion || '')}"></label></div>
    <div class="tit-sec">Qué puede hacer</div><div class="rejilla-checks" id="cg-per">${checks()}</div>
    <div class="fila-botones"><button class="btn" id="cg-ok">${ic('guardar')} Guardar cargo</button>${c.id ? `<button class="btn claro" id="cg-del">${ic('borrar')} Eliminar</button>` : ''}</div>
    <div class="nota">Los cambios de permisos llegan a cada usuario en su siguiente sincronización.</div>`, 560);
  $('#cg-per').addEventListener('change', () => { tocado = true; });
  $('#cg-rol').addEventListener('change', e => { if (!tocado) { marcados = new Set(ROLES_BASE[e.target.value]); $('#cg-per').innerHTML = checks(); } });
  $('#cg-ok').addEventListener('click', async () => {
    const nombre = $('#cg-nom').value.trim();
    if (!nombre) return aviso('Escriba el nombre del cargo');
    if (Object.keys(ROLES_BASE).some(r => norm(r) === norm(nombre))) return aviso('Ese nombre es de un rol estándar; use otro (ej.: «Especialista Eléctrico»)', 4000);
    if (cargosCreados().some(x => x.id !== c.id && norm(x.nombre) === norm(nombre))) return aviso('Ya existe un cargo con ese nombre');
    const per = ['ver'].concat($$('#cg-per [data-p]').filter(i => i.checked && i.dataset.p !== 'ver').map(i => i.dataset.p));
    const anterior = c.nombre;
    const r = Object.assign(c.id ? c : { id: uid() }, { nombre, rol_base: $('#cg-rol').value, especialidad: $('#cg-esp').value, descripcion: $('#cg-des').value.trim(), permisos: per.join(',') });
    await guardarReg('Cargos', r);
    // si cambió el nombre, los usuarios que lo tenían pasan al nombre nuevo
    if (anterior && norm(anterior) !== norm(nombre)) {
      for (const u of registros('Usuarios').filter(u => norm(u.cargo || '') === norm(anterior))) {
        try { await api('guardarUsuario', { usuario: { id: u.id, nombre: u.nombre, email: u.email, rol: r.rol_base, cargo: nombre, telefono: u.telefono, activo: u.activo !== 'NO' } }); } catch (e) { aviso('No se pudo actualizar a ' + u.email + ': ' + e.message, 5000); }
      }
    }
    cerrarModal(); aviso('Cargo guardado'); sincronizar(false); mostrar();
  });
  if (c.id) $('#cg-del').addEventListener('click', async () => {
    if (usados) return aviso('Antes de eliminarlo, asigne otro cargo a los ' + usados + ' usuario(s) que lo tienen', 4500);
    if (!confirm('¿Eliminar el cargo «' + c.nombre + '»?')) return;
    await eliminarReg('Cargos', c.id); cerrarModal(); sincronizar(false); mostrar();
  });
}

// ---------------------------------------------------------------- Uso de la app (solo administrador)
const COLORES_USR = ['#1F4E79', '#E30613', '#1E9E4A', '#F2A900', '#7B3FA0', '#00A3B4', '#E87722', '#5A6B7B', '#C2185B', '#6D8B00'];
const nombreUsr = (e) => { const u = registros('Usuarios').find(x => norm(x.email || '') === norm(e || '')); return u ? u.nombre || u.email : (e || 'Sin usuario'); };
const ymTexto = (ym) => { const [y, m] = ym.split('-'); return MESES_ES[+m - 1].slice(0, 3) + ' ' + y.slice(2); };
async function cfgActividad(s) {
  s.innerHTML = '<div class="tarjeta"><div class="vacio">Cargando el uso de la app…</div></div>';
  try { const r = await api('uso'); S.uso = r.uso; LS.set('usoCache', JSON.stringify(r.uso)); }
  catch (e) { S.uso = S.uso || JSON.parse(LS.get('usoCache') || '[]'); if (!S.uso.length) { s.innerHTML = `<div class="tarjeta"><div class="vacio">${esc(e.message)}</div></div>`; return; } aviso('Sin conexión: se muestran los últimos datos descargados', 3000); }
  pintarActividad(s);
}
function pintarActividad(s) {
  const U = S.uso || [], hoyYm = new Date().toISOString().slice(0, 7);
  const meses = []; { const d = new Date(); d.setDate(1); for (let i = 11; i >= 0; i--) { const x = new Date(d.getFullYear(), d.getMonth() - i, 1); meses.push(x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0')); } }
  const mes = S.usoMes || hoyYm;
  const fotosDe = (e, ym) => S.fotos.filter(f => norm(f.usuario || '') === norm(e) && ymDe(f.fecha) === ym).length;
  const notasDe = (e, ym) => (S.notas || []).filter(n => norm(n.creado_por || '') === norm(e) && n.creado && ymDe(new Date(+n.creado)) === ym).length;
  const usuarios = [...new Set(U.map(r => norm(r.e)).concat(registros('Usuarios').filter(u => u.activo !== 'NO').map(u => norm(u.email || ''))).filter(Boolean))];
  const color = {}; usuarios.forEach((e, i) => { color[e] = COLORES_USR[i % COLORES_USR.length]; });
  // Gráfica mensual: accesos apilados por usuario
  const porMes = meses.map(ym => { const o = {}; U.filter(r => r.f.startsWith(ym)).forEach(r => { o[norm(r.e)] = (o[norm(r.e)] || 0) + r.a; }); return o; });
  const tot = porMes.map(o => Object.values(o).reduce((a, b) => a + b, 0)), max = Math.max(4, ...tot);
  const W = 760, H = 250, x0 = 40, y0 = 20, ch = H - 50, bw = (W - x0 - 10) / meses.length;
  let svg = '';
  for (let k = 0; k <= 4; k++) { const v = Math.round(max * k / 4), y = y0 + ch - ch * k / 4; svg += `<line x1="${x0}" x2="${W - 5}" y1="${y}" y2="${y}" stroke="#e6e9ee"/><text x="${x0 - 6}" y="${y + 4}" text-anchor="end" font-size="10" fill="#7a8794">${v}</text>`; }
  meses.forEach((ym, i) => {
    let y = y0 + ch; const x = x0 + i * bw + bw * 0.18, w = bw * 0.64;
    usuarios.forEach(e => { const v = porMes[i][e] || 0; if (!v) return; const h = ch * v / max; y -= h; svg += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color[e]}"><title>${esc(nombreUsr(e))}: ${v} accesos</title></rect>`; });
    if (tot[i]) svg += `<text x="${x + w / 2}" y="${y - 4}" text-anchor="middle" font-size="10" font-weight="700" fill="#2b3440">${tot[i]}</text>`;
    svg += `<text x="${x + w / 2}" y="${H - 12}" text-anchor="middle" font-size="10.5" fill="${ym === mes ? '#E30613' : '#5a6b7b'}" font-weight="${ym === mes ? 800 : 500}" style="cursor:pointer" onclick="S.usoMes='${ym}';pintarActividad($('#cfg'))">${ymTexto(ym)}</text>`;
    svg += `<rect x="${x0 + i * bw}" y="${y0}" width="${bw}" height="${ch}" fill="transparent" style="cursor:pointer" onclick="S.usoMes='${ym}';pintarActividad($('#cfg'))"/>`;
  });
  // Detalle del mes elegido
  const filas = usuarios.map(e => {
    const rs = U.filter(r => norm(r.e) === e && r.f.startsWith(mes));
    const ult = U.filter(r => norm(r.e) === e).sort((a, b) => (b.f + b.u).localeCompare(a.f + a.u))[0];
    return { e, dias: rs.length, acc: rs.reduce((a, r) => a + r.a, 0), fotos: fotosDe(e, mes), notas: notasDe(e, mes), ult, disp: [...new Set(rs.map(r => r.d).filter(Boolean))].join(', ') };
  }).sort((a, b) => b.acc - a.acc || b.fotos - a.fotos);
  const maxD = Math.max(1, ...filas.map(f => f.dias));
  s.innerHTML = `<div class="tarjeta"><h2>Uso mensual de la app<span class="der">accesos por usuario · últimos 12 meses</span></h2>
    <div class="graf-uso"><svg viewBox="0 0 ${W} ${H}" width="100%">${svg}</svg></div>
    <div class="leyenda">${usuarios.filter(e => porMes.some(o => o[e])).map(e => `<span><i style="background:${color[e]}"></i>${esc(nombreUsr(e))}</span>`).join('') || '<span class="nota">Aún no hay uso registrado.</span>'}</div>
    <div class="nota">Un acceso = un bloque de 15 minutos con la app abierta y conectada. Toque un mes para ver su detalle.</div></div>
    <div class="tarjeta" style="margin-top:16px"><h2>Detalle de ${esc(MESES_ES[+mes.slice(5) - 1])} ${mes.slice(0, 4)}
      <span class="der"><select onchange="S.usoMes=this.value;pintarActividad($('#cfg'))">${meses.slice().reverse().map(ym => `<option value="${ym}" ${ym === mes ? 'selected' : ''}>${esc(MESES_ES[+ym.slice(5) - 1])} ${ym.slice(0, 4)}</option>`).join('')}</select></span></h2>
    <div class="tabla-cont"><table class="tabla"><thead><tr><th>Usuario</th><th>Días que usó la app</th><th class="n">Accesos</th><th class="n">Fotos</th><th class="n" title="Fotos guardadas en el celular del usuario que aún no llegan al Drive (último reporte)">Sin subir</th><th class="n">Notas</th><th class="solo-escritorio">Último uso</th><th></th></tr></thead><tbody>
    ${filas.map(f => `<tr><td><i class="punto-usr" style="background:${color[f.e]}"></i><b>${esc(nombreUsr(f.e))}</b><div class="nota">${esc(f.e)}${f.disp ? ' · ' + esc(f.disp) : ''}</div></td>
      <td style="white-space:nowrap"><div class="barra-dias"><span style="width:${(f.dias / maxD * 100).toFixed(0)}%;background:${color[f.e]}"></span></div><b>${f.dias}</b> día(s)</td>
      <td class="n">${f.acc}</td><td class="n">${f.fotos}</td><td class="n">${f.ult && f.ult.fp ? `<b style="color:var(--rojo)" title="${esc(f.ult.fe || 'Pendientes de subir')}">${f.ult.fp}</b>${f.ult.fe ? `<div class="nota" style="color:var(--rojo);max-width:180px">${esc(f.ult.fe)}</div>` : ''}` : '0'}</td><td class="n">${f.notas}</td>
      <td class="solo-escritorio nota">${f.ult ? esc(f.ult.f.split('-').reverse().join('/')) + ' ' + esc(f.ult.u) : 'Nunca'}</td>
      <td>${S.fotos.some(x => norm(x.usuario || '') === f.e) ? `<button class="btn mini gris" onclick="S.filtros.fotos={usr:'${esc(f.e)}',dia:''};ir('fotos')">${ic('camara')} Ver fotos</button>` : ''}</td></tr>`).join('')}</tbody></table></div>
    <div class="fila-botones"><button class="btn claro" onclick="cfgActividad($('#cfg'))">${ic('sync')} Actualizar</button></div></div>`;
}

function claveAleatoria() {
  const L = 'abcdefghjkmnpqrstuvwxyz', N = '23456789', a = new Uint32Array(8); crypto.getRandomValues(a);
  return 'Seg-' + [...a].slice(0, 4).map(x => L[x % L.length]).join('') + [...a].slice(4).map(x => N[x % N.length]).join('');
}
function formUsuario(u) {
  const cs = cargosCreados();
  const actual = cs.find(c => norm(c.nombre) === norm(u.cargo || '')) ? 'c:' + cs.find(c => norm(c.nombre) === norm(u.cargo || '')).id : 'r:' + (u.rol || (cs.length ? '' : 'Especialista'));
  const opciones = (cs.length ? `<optgroup label="Cargos creados">${cs.map(c => `<option value="c:${c.id}" ${actual === 'c:' + c.id ? 'selected' : ''}>${esc(c.nombre)}</option>`).join('')}</optgroup>` : '') +
    `<optgroup label="Roles estándar">${Object.keys(ROLES_BASE).map(r => `<option value="r:${r}" ${actual === 'r:' + r ? 'selected' : ''}>${r}</option>`).join('')}</optgroup>`;
  modal(u.id ? 'Editar usuario' : 'Nuevo usuario', u.id ? esc(u.email) : 'Cree el acceso para un especialista o miembro del equipo', `<div class="form-rejilla">
    <label>Nombre completo<input id="u-nom" value="${esc(u.nombre || '')}"></label><label>Correo (será su usuario)<input id="u-mail" type="email" value="${esc(u.email || '')}" ${u.id ? '' : 'autocomplete="off"'}></label>
    <label>Cargo<select id="u-sel">${cs.length || u.id ? '' : '<option value="" disabled selected>Elija…</option>'}${opciones}</select></label>
    <label id="u-car-l">Título del cargo (como sale en reportes)<input id="u-car" value="${esc(actual.startsWith('r:') ? (u.cargo || '') : '')}" placeholder="Ej.: Especialista Hidrosanitario"></label>
    <label>Teléfono (WhatsApp)<input id="u-tel" value="${esc(u.telefono || '')}" placeholder="0991234567"></label>
    <label>${u.id ? 'Clave nueva (vacío = no cambiar)' : 'Clave de ingreso'}<div class="fila-input"><input id="u-cla" type="text" autocomplete="off" value="${u.id ? '' : claveAleatoria()}"><button type="button" class="btn mini gris" id="u-gen">Generar</button></div></label>
    <label class="check"><input type="checkbox" id="u-act" ${u.activo === 'NO' ? '' : 'checked'}> Activo (puede ingresar)</label></div>
    <div class="nota" id="u-per"></div>
    <div class="fila-botones"><button class="btn" id="u-ok">${ic('guardar')} Guardar</button>${cs.length ? '' : `<button class="btn gris" onclick="cerrarModal(); ir('config/usuarios'); setTimeout(() => formCargo({}), 300)">${ic('agregar')} Crear un cargo primero</button>`}</div>
    <div class="nota">Requiere internet. La clave se guarda cifrada; después de guardar podrá copiarla o enviarla por WhatsApp. Cada usuario puede cambiarla en Configuración → Mi cuenta.</div>`, 600);
  const pintar = () => {
    const v = $('#u-sel').value, c = v.startsWith('c:') ? cs.find(x => 'c:' + x.id === v) : null;
    $('#u-car-l').style.display = c ? 'none' : '';
    const per = c ? permisosCargo(c) : (ROLES_BASE[v.slice(2)] || []);
    $('#u-per').innerHTML = v ? '<b>Podrá:</b> ' + per.map(x => esc(NOMBRE_PERMISO[x] || x)).join(' · ') : '';
  };
  $('#u-sel').addEventListener('change', pintar); pintar();
  $('#u-gen').addEventListener('click', () => { $('#u-cla').value = claveAleatoria(); });
  $('#u-ok').addEventListener('click', async () => {
    const v = $('#u-sel').value; if (!v) return aviso('Elija el cargo');
    const c = v.startsWith('c:') ? cs.find(x => 'c:' + x.id === v) : null;
    const email = $('#u-mail').value.trim(), clave = $('#u-cla').value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return aviso('Escriba un correo válido');
    if (clave && clave.length < 6) return aviso('La clave debe tener al menos 6 caracteres');
    try {
      const datos = { id: u.id, nombre: $('#u-nom').value.trim(), email, rol: c ? (c.rol_base || 'Especialista') : v.slice(2), cargo: c ? c.nombre : $('#u-car').value.trim(), telefono: $('#u-tel').value.trim(), clave, activo: $('#u-act').checked };
      const r = await api('guardarUsuario', { usuario: datos });
      tabla('Usuarios').set(r.usuario.id, r.usuario); await BD.put('reg', r.usuario, 'Usuarios|' + r.usuario.id);
      cerrarModal(); mostrar();
      if (clave) credencialesUsuario(r.usuario, clave); else aviso('Usuario guardado');
    } catch (e) { aviso(e.message, 5000); }
  });
}
/** Muestra el acceso recién creado para copiarlo o enviarlo por WhatsApp (lo envía el administrador). */
function credencialesUsuario(u, clave) {
  const url = location.origin + location.pathname.replace(/index\.html$/, '');
  const txt = `Hola${u.nombre ? ' ' + u.nombre.split(' ')[0] : ''}, este es tu acceso a la app SEG – Fiscalización ${S.cfg.obra || ''}:\n\nEnlace: ${url}\nUsuario: ${u.email}\nClave: ${clave}\nCargo: ${u.cargo || u.rol}\n\nAbre el enlace en el celular y elige «Instalar app» o «Agregar a pantalla de inicio». Puedes cambiar tu clave en Configuración → Mi cuenta.`;
  const tel = String(u.telefono || '').replace(/\D/g, '').replace(/^0(9\d{8})$/, '593$1');
  modal('Acceso listo', esc(u.email), `<pre class="credenciales">${esc(txt)}</pre>
    <div class="fila-botones"><button class="btn" id="cr-wa">${ic('whatsapp')} Enviar por WhatsApp</button><button class="btn gris" id="cr-cp">${ic('copiar')} Copiar</button></div>
    <div class="nota">La clave no se puede volver a ver después de cerrar esta ventana; si se pierde, asigne una nueva editando el usuario.</div>`, 520);
  $('#cr-wa').onclick = () => window.open('https://wa.me/' + tel + '?text=' + encodeURIComponent(txt), '_blank');
  $('#cr-cp').onclick = async () => { try { await navigator.clipboard.writeText(txt); aviso('Copiado'); } catch (e) { aviso('No se pudo copiar'); } };
}

async function cfgSync(s) {
  const cola = (await BD.claves('cola')).length, fotos = (await BD.claves('fotos')).length, adj = (await BD.claves('adjuntos')).length;
  let uso = '';
  if (navigator.storage && navigator.storage.estimate) { const e = await navigator.storage.estimate(); uso = `${(e.usage / 1048576).toFixed(0)} MB usados de ${(e.quota / 1048576 / 1024).toFixed(1)} GB disponibles`; }
  const persist = navigator.storage && navigator.storage.persisted ? await navigator.storage.persisted() : false;
  const ult = +LS.get('ultimaSync') || 0;
  s.innerHTML = `<div class="rejilla g-2"><div class="tarjeta"><h2>Sincronización</h2><div class="datos-bloque">
      <div>Conexión</div><div>${navigator.onLine ? '<span class="pill p-verde">En línea</span>' : '<span class="pill p-rojo">Sin internet</span>'}</div>
      <div>Última sincronización</div><div>${ult ? new Date(ult).toLocaleString('es-EC') : '—'}</div>
      <div>Registros por enviar</div><div>${cola}</div><div>Fotos por subir</div><div>${fotos}</div><div>Adjuntos por subir</div><div>${adj}</div>
      <div>Datos de obra</div><div class="nota">${esc(S.datos && S.datos.fuente ? S.datos.fuente.nombre + ' · ' + new Date(S.datos.fuente.actualizado).toLocaleString('es-EC') : '—')}</div>
      <div>APU</div><div>${S.apu ? Object.keys(S.apu).filter(k => k[0] !== '_').length + ' análisis' : 'no descargados'}</div></div>
      <div class="fila-botones"><button class="btn" onclick="sincronizar(false)">${ic('sync')} Sincronizar ahora</button><button class="btn gris" onclick="${act(async () => { aviso('Releyendo el Excel maestro, planos y documentos…', 30000); try { await actualizarDatosObra(true); aviso('Datos de obra actualizados'); } catch (e) { aviso(e.message, 5000); } mostrar(); })}">${ic('sync')} Volver a leer datos de obra</button></div>
      <div class="nota">Todo lo que registre sin internet (fotos, notas, libro de obra) queda guardado en este equipo y se envía solo cuando vuelva la conexión. Si el mismo registro se modificó en dos equipos, se conserva la versión más reciente; los comentarios de las notas se unen.</div></div>
    <div class="tarjeta"><h2>Almacenamiento en este equipo</h2><div class="datos-bloque"><div>Espacio</div><div>${uso || '—'}</div><div>Planos y documentos guardados</div><div>${S.cacheados.size}</div>
      <div>Protección contra borrado</div><div>${persist ? '<span class="pill p-verde">Activa</span>' : `<button class="btn mini" onclick="${act(async () => { const ok = navigator.storage && navigator.storage.persist ? await navigator.storage.persist() : false; aviso(ok ? 'Almacenamiento protegido' : 'El navegador no lo permitió (instale la app para protegerlo)'); mostrar(); })}">Activar</button>`}</div></div>
      <label class="check" style="margin:10px 0"><input type="checkbox" ${LS.get('autoOffline') === '0' ? '' : 'checked'} onchange="LS.set('autoOffline', this.checked ? '1' : '0'); if (this.checked) descargaAutomatica()"> Guardar automáticamente planos, documentos y fotos para verlos sin internet</label>
      <div class="fila-botones"><button class="btn gris" onclick="${act(() => descargarTodoOffline('planos'))}">${ic('bajar')} Guardar todos los planos sin internet</button>
        <button class="btn gris" onclick="${act(() => descargarTodoOffline('docs'))}">${ic('bajar')} Guardar todos los documentos</button>
        <button class="btn claro" onclick="${act(async () => { if (!confirm('¿Borrar los planos y documentos guardados en este equipo? Se volverán a descargar al abrirlos.')) return; for (const k of await BD.claves('archivos')) if (String(k).indexOf('f:') === 0) await BD.del('archivos', k); S.cacheados.clear(); aviso('Archivos borrados del equipo'); mostrar(); })}">${ic('borrar')} Liberar espacio</button></div>
      <div class="tit-sec">Servidor</div><div class="nota" style="word-break:break-all">${esc(S.api)}</div><div class="nota">SEG Fiscalización Pro v${VERSION_APP}</div></div></div>`;
}
// ---------------------------------------------------------------- Descarga automática para trabajar sin internet
let descargando = false;
/** Tras cada sincronización: guarda en el equipo planos, documentos (≤30 MB) y miniaturas de fotos, uno por uno. */
async function descargaAutomatica() {
  if (descargando || LS.get('autoOffline') === '0' || !navigator.onLine || !S.yo) return;
  if (navigator.connection && navigator.connection.saveData) return;
  descargando = true;
  try {
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    const pend = [...(S.planos || []), ...(S.docs || []).filter(d => !d.t || d.t <= 30 * 1048576)].filter(x => x && x.id);
    let n = 0;
    for (const x of pend) {
      if (!navigator.onLine || LS.get('autoOffline') === '0') break;
      const v = S.cacheados.has(x.id) ? await BD.get('archivos', 'f:' + x.id) : null;
      if (v && (!x.a || v.a >= x.a)) continue;
      try { await obtenerArchivo(x.id, x.a); n++; S.progresoOffline = n; } catch (e) { /* se reintenta en la próxima sincronización */ }
    }
    try { await guardarMinisTodas(); } catch (e) { }
    try { await indexarEspecificaciones(); } catch (e) { }
    if (n) { pintarEstadoSync && pintarEstadoSync(); if (/^(planos|documentos|config)/.test(rutaActual()) && puedeRedibujar()) mostrar(); }
  } finally { descargando = false; }
}
async function descargarTodoOffline(tipo) {
  const L = tipo === 'planos' ? S.planos : S.docs;
  let n = 0;
  for (const x of L) {
    if (S.cacheados.has(x.id)) continue;
    aviso(`Descargando ${++n} de ${L.length}: ${x.titulo || x.n}`, 60000);
    try { await obtenerArchivo(x.id, x.a); } catch (e) { if (!navigator.onLine) break; }
  }
  aviso('Listo: ' + S.cacheados.size + ' archivos disponibles sin internet', 4000);
  mostrar();
}

/* ===== bloque.js ===== */
// =====================================================================  VISTA DE UN BLOQUE (accesos rápidos)
function vBloque(c, p) {
  const id = +p[0], b = BLOQUE[id];
  if (!b) return ir('bloques');
  const sub = p[1] || 'resumen';
  const a = S.agB[id];
  const nf = S.fotos.filter(f => f.bid === id).length, nn = (S.notas || []).filter(n => +n.bloque_id === id && n.estado !== 'Cerrada').length;
  const tabs = [['resumen', 'Resumen', 'inicio'], ['planos', 'Planos', 'pdf'], ['fotos', 'Fotografías (' + nf + ')', 'camara'], ['cronograma', 'Cronograma', 'grafico'], ['cantidades', 'Cantidades', 'lista'], ['notas', 'Notas' + (nn ? ' (' + nn + ')' : ''), 'notas'], ['reportes', 'Reportes', 'reporte']];
  c.innerHTML = migas([['Inicio', 'inicio'], ['Bloques', 'bloques'], [b.nombre]]) + `
    <div class="tarjeta cab-bloque"><div class="franja-v"></div>
      <div style="flex:1;min-width:200px"><div class="tb-t">${b.fuera ? 'Exteriores y obras generales' : 'Bloque ' + id}</div><div class="tb-s">${esc(b.nombre.replace(/^Bloque /, ''))}</div><div class="nota">${b.excel.map(esc).join(' · ')}</div></div>
      <div class="tb-kpi">${donut(a.realF, '#1E9E4A', 64)}<div class="nota">Físico<br><b>${fmtP(a.realF)}</b> / ${fmtP(a.progF)}</div>${donut(a.realV, '#2F6FDE', 64)}<div class="nota">Económico<br><b>${fmt$(a.rV)}</b></div>${pillEstado(a.estado)}</div></div>
    <div class="pestanas pest-iconos">${tabs.map(t => `<button class="${t[0] === sub ? 'activo' : ''}" onclick="ir('bloque/${id}${t[0] === 'resumen' ? '' : '/' + t[0]}')">${ic(t[2])}<span>${t[1]}</span></button>`).join('')}</div>
    <div id="sub"></div>`;
  const s = $('#sub');
  if (sub === 'planos') { s.innerHTML = `<div class="tarjeta">${listaPlanosBloque(id)}</div>`; return; }
  if (sub === 'fotos') return vGaleria(s, { bid: id });
  if (sub === 'cantidades') return vTablaCantidades(s, { b: id });
  if (sub === 'cronograma') return vCrono(s, { b: id });
  if (sub === 'notas') {
    const L = (S.notas || []).filter(n => +n.bloque_id === id);
    s.innerHTML = `<div class="tarjeta"><h2>Notas e inspecciones del bloque<span class="der">${L.length}</span></h2>${L.map(n => itemNota(n)).join('') || '<div class="vacio">Sin notas en este bloque. Créelas desde los planos del bloque.</div>'}</div>`;
    return;
  }
  if (sub === 'reportes') {
    s.innerHTML = `<div class="tarjeta"><h2>Reportes del bloque</h2><div class="lista-rep">
      <a onclick="${act(() => { S.rep = { tipo: 'bloque', b: String(id), e: '' }; ir('reportes/avance'); })}"><i>${ic('grafico')}</i><div><b>Informe de avance del bloque</b><span>Avance físico y económico, especialidades, partidas críticas</span></div>${ic('der')}</a>
      <a onclick="${act(() => { S.filtros.rcan = { b: String(id) }; ir('reportes/cantidades'); })}"><i>${ic('lista')}</i><div><b>Reporte de cantidades</b><span>Rubros del bloque con su avance</span></div>${ic('der')}</a>
      <a onclick="${act(() => { S.filtros.rfot = { b: String(id) }; ir('reportes/fotografico'); })}"><i>${ic('camara')}</i><div><b>Reporte fotográfico</b><span>Fotos del bloque</span></div>${ic('der')}</a>
      <a onclick="${act(() => { S.filtros.rinsp = { b: String(id) }; ir('reportes/inspeccion'); })}"><i>${ic('notas')}</i><div><b>Reporte de inspección</b><span>Observaciones del bloque</span></div>${ic('der')}</a></div></div>`;
    return;
  }
  const R = S.R.filter(r => r.b === id);
  const esps = S.datos.especialidades.filter(e => R.some(r => r.e === e));
  s.innerHTML = `<div class="rejilla g-2"><div class="tarjeta"><h2>Curva S del bloque</h2>${curvaS(a, 'F')}</div>
    <div class="tarjeta"><h2>Especialidades del bloque</h2>${esps.map(e => { const ae = agregar(R.filter(r => r.e === e)); return `<div style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;font-size:.9rem;margin-bottom:5px"><b>${esc(e)}</b><span>${fmtP(ae.realF)} / ${fmtP(ae.progF)}</span></div>${barras(ae)}</div>`; }).join('')}
      <div class="datos-bloque" style="margin-top:12px"><div>Cantidades</div><div>${a.n} rubros · ${a.ejecutadas} con avance</div><div>Monto</div><div>${fmt$(a.monto, 2)}</div></div></div></div>
    <div class="tarjeta" style="margin-top:16px"><h2>Partidas críticas del bloque</h2>${tablaCriticas(R, 8)}</div>`;
}

/* ===== presupuesto.js ===== */
// =====================================================================  PRESUPUESTO (Bloque → Especialidad → Capítulo → Rubros)
// En los rubros: cantidad arriba y valor abajo. En bloque, especialidad y capítulo: solo valor.
function vPresupuesto(c) {
  const F = S.filtros.pre = S.filtros.pre || {};
  if (F.per && F.per.on) return vPresupuestoPeriodo(c, F);
  S.pexp = S.pexp || new Set();
  const pal = norm(F.q || '').split(/\s+/).filter(Boolean);
  const L = S.R.filter(r => (!F.b || String(r.b) === F.b) && (!F.e || r.e === F.e) && pal.every(p => r.k.includes(p)));
  const ordenE = S.datos.especialidades, ordenC = S.datos.capitulos;
  // Árbol
  const arbol = new Map();
  L.forEach(r => {
    if (!arbol.has(r.b)) arbol.set(r.b, new Map());
    const be = arbol.get(r.b); if (!be.has(r.e)) be.set(r.e, new Map());
    const ec = be.get(r.e); if (!ec.has(r.c)) ec.set(r.c, []);
    ec.get(r.c).push(r);
  });
  const ej = (r) => Math.min(r.ea, r.q);
  const suma = (rs) => rs.reduce((s, r) => { s.v += r.monto; s.e += ej(r) * r.pu; return s; }, { v: 0, e: 0 });
  const tot = suma(L);
  const abierto = (k) => S.pexp.has(k) || pal.length > 0;
  const tog = (k) => act(() => { S.pexp.has(k) ? S.pexp.delete(k) : S.pexp.add(k); mostrar(); });
  const pct = (a, b) => b ? fmtP(a / b, 1) : '—';
  const celdasValor = (s, total) => `<td class="n"><b>${fmt$(s.v, 2)}</b></td><td class="n">${fmt$(s.e, 2)}</td><td class="n">${fmt$(s.v - s.e, 2)}</td><td class="n">${pct(s.e, s.v)}</td><td class="n solo-escritorio">${pct(s.v, total)}</td>`;
  const doble = (q, v, u) => `<div class="pr-q">${fmtN(q, 2)} <span>${esc(u)}</span></div><div class="pr-v">${fmt$(v, 2)}</div>`;
  let h = '';
  [...arbol.keys()].sort((a, b) => a - b).forEach(bid => {
    const be = arbol.get(bid), rsB = [].concat(...[...be.values()].map(ec => [].concat(...ec.values())));
    const kB = 'B' + bid, sB = suma(rsB);
    h += `<tr class="pr-n1 fila" onclick="${tog(kB)}"><td colspan="3"><span class="pj-tog">${abierto(kB) ? '▾' : '▸'}</span>${esc(BLOQUE[bid] ? BLOQUE[bid].nombre : 'Bloque ' + bid)} <span class="nota">${rsB.length} rubros</span></td><td></td>${celdasValor(sB, tot.v)}</tr>`;
    if (!abierto(kB)) return;
    [...be.keys()].sort((a, b) => ordenE.indexOf(a) - ordenE.indexOf(b)).forEach(e => {
      const ec = be.get(e), rsE = [].concat(...ec.values()), kE = kB + '|' + e, sE = suma(rsE);
      h += `<tr class="pr-n2 fila" onclick="${tog(kE)}"><td colspan="3"><span class="pj-tog">${abierto(kE) ? '▾' : '▸'}</span>${esc(e)}</td><td></td>${celdasValor(sE, tot.v)}</tr>`;
      if (!abierto(kE)) return;
      [...ec.keys()].sort((a, b) => ordenC.indexOf(a) - ordenC.indexOf(b)).forEach(cap => {
        const rs = ec.get(cap), kC = kE + '|' + cap, sC = suma(rs);
        h += `<tr class="pr-n3 fila" onclick="${tog(kC)}"><td colspan="3"><span class="pj-tog">${abierto(kC) ? '▾' : '▸'}</span>${esc(cap)}</td><td></td>${celdasValor(sC, tot.v)}</tr>`;
        if (!abierto(kC)) return;
        rs.slice().sort((a, b) => a.n - b.n).forEach(r => {
          const e2 = ej(r);
          h += `<tr class="pr-n4 fila" onclick="detalleRubro(${r.n})"><td class="pr-num">${r.n}</td><td class="solo-escritorio">${esc(r.cod)}</td><td>${esc(r.d)}</td><td class="n">${fmt$(r.pu, 2)}</td>
            <td class="n">${doble(r.q, r.monto, r.u)}</td><td class="n">${doble(e2, e2 * r.pu, r.u)}</td><td class="n">${doble(r.q - e2, (r.q - e2) * r.pu, r.u)}</td><td class="n">${pct(e2, r.q)}</td><td class="n solo-escritorio">${pct(r.monto, tot.v)}</td></tr>`;
        });
      });
    });
  });
  const todo = () => { const s = new Set(); L.forEach(r => { s.add('B' + r.b); s.add('B' + r.b + '|' + r.e); s.add('B' + r.b + '|' + r.e + '|' + r.c); }); return s; };
  c.innerHTML = migas([['Inicio', 'inicio'], ['Presupuesto']]) + `<div class="tarjeta" id="pre-cont"><h2>Presupuesto<span class="der">${L.length} rubros · ${fmt$(tot.v, 2)}</span></h2>
    <div class="filtros no-pdf"><div class="buscar">${ic('buscar')}<input id="q-pre" placeholder="Buscar rubro, código o capítulo…" value="${esc(F.q || '')}"></div>
      <select onchange="S.filtros.pre.b=this.value;mostrar()"><option value="">Todos los bloques</option>${BLOQUES.map(b => `<option value="${b.id}" ${F.b === String(b.id) ? 'selected' : ''}>${b.fuera ? 'EX' : b.id} · ${esc(b.nombre)}</option>`).join('')}</select>
      <select onchange="S.filtros.pre.e=this.value;mostrar()"><option value="">Todas las especialidades</option>${ordenE.map(e => `<option ${F.e === e ? 'selected' : ''}>${esc(e)}</option>`).join('')}</select></div>
    <div class="fila-botones no-pdf" style="margin:0 0 12px">
      <button class="btn mini claro" onclick="${act(() => { S.pexp = new Set(L.map(r => 'B' + r.b)); mostrar(); })}">Ver especialidades</button>
      <button class="btn mini claro" onclick="${act(() => { const s = todo(); [...s].forEach(k => { if (k.split('|').length === 3) s.delete(k); }); S.pexp = s; mostrar(); })}">Ver capítulos</button>
      <button class="btn mini claro" onclick="${act(() => { S.pexp = todo(); mostrar(); })}">Expandir todo</button>
      <button class="btn mini claro" onclick="${act(() => { S.pexp = new Set(); mostrar(); })}">Contraer todo</button>
      <button class="btn mini rojo-btn" onclick="${act(() => { F.per = Object.assign(periodoInicial(), F.per || {}, { on: true }); mostrar(); })}">${ic('calendario')} Ejecutado por periodo</button>
      <button class="btn mini" onclick="compartirPdf('#pre-cont','Presupuesto')">${ic('compartir')} PDF / Compartir</button>
      <button class="btn mini gris" onclick="${act(() => csvPresupuesto(L))}">${ic('excel')} Excel (CSV)</button></div>
    <div class="tabla-cont"><table class="tabla t-pre"><thead><tr><th>N°</th><th class="solo-escritorio">Código</th><th>Descripción</th><th class="n">P.U.</th>
      <th class="n">Contractual<small>cantidad / valor</small></th><th class="n">Ejecutado<small>cantidad / valor</small></th><th class="n">Saldo<small>cantidad / valor</small></th><th class="n">% ejec.</th><th class="n solo-escritorio">% del total</th></tr></thead>
      <tbody>${h || '<tr><td colspan="9"><div class="vacio">Sin rubros con estos filtros</div></td></tr>'}</tbody>
      <tfoot><tr><td colspan="4">TOTAL</td>${celdasValor(tot, tot.v).replace(/<b>|<\/b>/g, '')}</tr></tfoot></table></div>
    <div class="nota" style="margin-top:10px">Toque un bloque, especialidad o capítulo para desplegarlo. En cada rubro, arriba está la cantidad y abajo el valor; toque el rubro para ver su detalle y su APU.</div></div>`;
  const inp = $('#q-pre');
  inp.addEventListener('input', debounce(() => { F.q = inp.value; const pos = inp.selectionStart; mostrar(); const n = $('#q-pre'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } }, 350));
}
function csvPresupuesto(L) {
  const num = (v) => String(Math.round(v * 100) / 100).replace('.', ',');
  const f = [['Bloque', 'Especialidad', 'Capítulo', 'N°', 'Código', 'Descripción', 'Unidad', 'Cantidad', 'P.U.', 'Valor', 'Cant. ejecutada', 'Valor ejecutado', 'Saldo']];
  L.slice().sort((a, b) => a.b - b.b || a.n - b.n).forEach(r => { const e = Math.min(r.ea, r.q); f.push([BLOQUE[r.b] ? BLOQUE[r.b].nombre : r.bx, r.e, r.c, r.n, r.cod, r.d, r.u, num(r.q), num(r.pu), num(r.monto), num(e), num(e * r.pu), num(r.monto - e * r.pu)]); });
  const txt = '﻿' + f.map(x => x.map(v => /[;"\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : v).join(';')).join('\n');
  bajarBlob(new Blob([txt], { type: 'text/csv;charset=utf-8' }), 'Presupuesto_' + hoyISO() + '.csv');
}

// ---------------------------------------------------------------- Ejecutado en un periodo (fechas elegidas en el calendario)
function periodoInicial() {
  const h = new Date(), d = new Date(h.getFullYear(), h.getMonth(), 1);
  const iso = (x) => x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
  return { desde: iso(d), hasta: iso(h) };
}
/** Meses del cronograma que caen dentro del periodo (la ejecución del Excel es mensual). */
function mesesDelPeriodo(desde, hasta) {
  if (!S.datos.fechaInicio || !desde || !hasta) return [];
  const a = new Date(desde + 'T00:00:00'), b = new Date(hasta + 'T23:59:59'), out = [];
  for (let m = 0; m < S.datos.meses; m++) { const i = fechaMes(m, false), f = fechaMes(m, true); if (i && f && i <= b && f >= new Date(a.getFullYear(), a.getMonth(), a.getDate())) out.push(m); }
  return out;
}
function vPresupuestoPeriodo(c, F) {
  const P = F.per, conFechas = !!S.datos.fechaInicio;
  if (!conFechas) { if (P.mD === undefined) { P.mD = Math.max(0, S.corte - 1); P.mH = Math.max(0, S.corte - 1); } }
  const meses = conFechas ? mesesDelPeriodo(P.desde, P.hasta) : Array.from({ length: Math.max(0, P.mH - P.mD + 1) }, (x, i) => P.mD + i);
  S.pexpP = S.pexpP || null;
  const ejP = (r) => meses.reduce((s, m) => s + (r.ejec[m] || 0), 0);
  const L = S.R.filter(r => (!F.b || String(r.b) === F.b) && (!F.e || r.e === F.e)).map(r => ({ r, q: ejP(r) })).filter(x => x.q > 1e-9);
  const ordenE = S.datos.especialidades;
  const arbol = new Map();
  L.forEach(x => { if (!arbol.has(x.r.b)) arbol.set(x.r.b, new Map()); const be = arbol.get(x.r.b); if (!be.has(x.r.e)) be.set(x.r.e, []); be.get(x.r.e).push(x); });
  const val = (xs) => xs.reduce((s, x) => s + x.q * x.r.pu, 0), tot = val(L);
  const cerrados = S.pexpP || (S.pexpP = new Set());
  const tog = (k) => act(() => { cerrados.has(k) ? cerrados.delete(k) : cerrados.add(k); mostrar(); });
  const fmtD = (iso) => iso ? iso.split('-').reverse().join('/') : '';
  let h = '';
  [...arbol.keys()].sort((a, b) => a - b).forEach(bid => {
    const be = arbol.get(bid), xsB = [].concat(...be.values()), kB = 'B' + bid;
    h += `<tr class="pr-n1 fila" onclick="${tog(kB)}"><td colspan="3"><span class="pj-tog">${cerrados.has(kB) ? '▸' : '▾'}</span>${esc(BLOQUE[bid] ? BLOQUE[bid].nombre : 'Bloque ' + bid)} <span class="nota">${xsB.length} rubros ejecutados</span></td><td></td><td class="n"><b>${fmt$(val(xsB), 2)}</b></td><td class="n solo-escritorio">${tot ? fmtP(val(xsB) / tot, 1) : ''}</td></tr>`;
    if (cerrados.has(kB)) return;
    [...be.keys()].sort((a, b) => ordenE.indexOf(a) - ordenE.indexOf(b)).forEach(e => {
      const xs = be.get(e), kE = kB + '|' + e;
      h += `<tr class="pr-n2 fila" onclick="${tog(kE)}"><td colspan="3"><span class="pj-tog">${cerrados.has(kE) ? '▸' : '▾'}</span>${esc(e)}</td><td></td><td class="n"><b>${fmt$(val(xs), 2)}</b></td><td class="n solo-escritorio">${tot ? fmtP(val(xs) / tot, 1) : ''}</td></tr>`;
      if (cerrados.has(kE)) return;
      xs.slice().sort((a, b) => a.r.n - b.r.n).forEach(({ r, q }) => {
        h += `<tr class="pr-n4 fila" onclick="detalleRubro(${r.n})"><td class="pr-num">${r.n}</td><td class="solo-escritorio">${esc(r.cod)}</td><td>${esc(r.d)}<div class="nota">${esc(r.c)}</div></td><td class="n">${fmt$(r.pu, 2)}</td>
          <td class="n"><div class="pr-q">${fmtN(q, 2)} <span>${esc(r.u)}</span></div><div class="pr-v">${fmt$(q * r.pu, 2)}</div></td><td class="n solo-escritorio">${fmtP(r.q ? q / r.q : 0, 1)}<div class="nota">de ${fmtN(r.q, 2)} ${esc(r.u)}</div></td></tr>`;
      });
    });
  });
  const aviso0 = !meses.length ? 'El periodo elegido no coincide con ningún mes del cronograma.' : '';
  c.innerHTML = migas([['Inicio', 'inicio'], ['Presupuesto', 'presupuesto'], ['Ejecutado por periodo']]) + `<div class="tarjeta" id="pre-cont"><h2>${conFechas ? `Ejecutado del ${esc(fmtD(P.desde))} al ${esc(fmtD(P.hasta))}` : `Ejecutado de ${esc(S.meses[P.mD].l)} a ${esc(S.meses[P.mH].l)}`}<span class="der">${L.length} rubros · ${fmt$(tot, 2)}</span></h2>
    <div class="filtros no-pdf periodo">
      ${conFechas ? `<label>Desde <input type="date" id="per-d" value="${esc(P.desde || '')}"></label><label>Hasta <input type="date" id="per-h" value="${esc(P.hasta || '')}"></label>`
        : `<label>Desde <select id="per-md">${S.meses.map((m, i) => `<option value="${i}" ${i === P.mD ? 'selected' : ''}>${esc(m.l)}</option>`).join('')}</select></label><label>Hasta <select id="per-mh">${S.meses.map((m, i) => `<option value="${i}" ${i === P.mH ? 'selected' : ''}>${esc(m.l)}</option>`).join('')}</select></label>`}
      <select onchange="S.filtros.pre.b=this.value;mostrar()"><option value="">Todos los bloques</option>${BLOQUES.map(b => `<option value="${b.id}" ${F.b === String(b.id) ? 'selected' : ''}>${b.fuera ? 'EX' : b.id} · ${esc(b.nombre)}</option>`).join('')}</select>
      <select onchange="S.filtros.pre.e=this.value;mostrar()"><option value="">Todas las especialidades</option>${ordenE.map(e => `<option ${F.e === e ? 'selected' : ''}>${esc(e)}</option>`).join('')}</select></div>
    <div class="fila-botones no-pdf" style="margin:0 0 12px">
      ${!conFechas ? '' : [['Este mes', 0], ['Mes anterior', 1]].map(([t, k]) => `<button class="btn mini claro" onclick="${act(() => { const h = new Date(), a = new Date(h.getFullYear(), h.getMonth() - k, 1), b = k ? new Date(h.getFullYear(), h.getMonth(), 0) : h; const iso = (x) => x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); F.per.desde = iso(a); F.per.hasta = iso(b); mostrar(); })}">${t}</button>`).join('')}
      <button class="btn mini claro" onclick="${act(() => { if (conFechas) { const f = new Date(S.datos.fechaInicio); F.per.desde = f.getFullYear() + '-' + String(f.getMonth() + 1).padStart(2, '0') + '-' + String(f.getDate()).padStart(2, '0'); F.per.hasta = periodoInicial().hasta; } else { F.per.mD = 0; F.per.mH = Math.max(0, S.corte - 1); } mostrar(); })}">Desde el inicio</button>
      <button class="btn mini" onclick="compartirPdf('#pre-cont','Ejecutado ${esc(fmtD(P.desde))} al ${esc(fmtD(P.hasta))}')">${ic('compartir')} PDF / Compartir</button>
      <button class="btn mini gris" onclick="${act(() => { F.per.on = false; mostrar(); })}">${ic('cerrar')} Volver al presupuesto completo</button></div>
    ${meses.length ? `<div class="nota" style="margin-bottom:8px">Meses del cronograma incluidos: <b>${meses.map(m => esc(S.meses[m].l)).join(', ')}</b>. La ejecución del Excel de seguimiento es mensual: cada mes que toca el periodo se cuenta completo.${conFechas ? '' : ' (El Excel no tiene fecha de inicio del proyecto; por eso el periodo se elige por meses del cronograma.)'}</div>` : ''}
    <div class="tabla-cont"><table class="tabla t-pre"><thead><tr><th>N°</th><th class="solo-escritorio">Código</th><th>Descripción</th><th class="n">P.U.</th><th class="n">Ejecutado en el periodo<small>cantidad / valor</small></th><th class="n solo-escritorio">% del rubro</th></tr></thead>
      <tbody>${h || `<tr><td colspan="6"><div class="vacio">${aviso0 || 'No hay cantidades ejecutadas en este periodo.'}</div></td></tr>`}</tbody>
      <tfoot><tr><td colspan="4">TOTAL EJECUTADO EN EL PERIODO</td><td class="n">${fmt$(tot, 2)}</td><td class="solo-escritorio"></td></tr></tfoot></table></div></div>`;
  if (!conFechas) { const cm = () => { const a = +$('#per-md').value, z = +$('#per-mh').value; F.per.mD = Math.min(a, z); F.per.mH = Math.max(a, z); mostrar(); }; $('#per-md').addEventListener('change', cm); $('#per-mh').addEventListener('change', cm); return; }
  const cambio = () => { const d = $('#per-d').value, h2 = $('#per-h').value; if (d && h2 && d > h2) return aviso('La fecha «Desde» debe ser anterior a «Hasta»'); F.per.desde = d; F.per.hasta = h2; mostrar(); };
  $('#per-d').addEventListener('change', cambio); $('#per-h').addEventListener('change', cambio);
}

/* ===== especificaciones.js ===== */
// =====================================================================  ESPECIFICACIONES TÉCNICAS POR RUBRO
// Lee los PDF / Word de 04 DOCUMENTOS/Especificaciones Técnicas (ya guardados en el equipo), ubica dentro de ellos
// cada rubro por su código o por su descripción y guarda el texto de cada sección en el equipo, para verlo sin internet.

const normEsp = (s) => norm(s).replace(/[^a-z0-9ñ]+/g, ' ').replace(/\s+/g, ' ').trim();
const ES_DOC_ESP = (d) => /especificaci/.test(norm((d.c || '') + ' ' + (d.s || '') + ' ' + (d.n || ''))) && /pdf|word|document/.test(d.m || '');
let ESP = null, indexando = null;     // ESP = { porCod: {}, porDesc: {}, docs: n }

function docsEspecificacion() { return (S.docs || []).filter(ES_DOC_ESP); }

/** Texto línea por línea de un PDF (capa de texto) o de un Word. */
async function lineasDeArchivo(blob, d) {
  if (/word|officedocument/.test(d.m || '') || /\.docx$/i.test(d.n)) {
    if (!window.PizZip) await librerias();
    const xml = new PizZip(await blob.arrayBuffer()).file('word/document.xml').asText();
    return xml.split(/<\/w:p>/).map(p => p.replace(/<w:tab\/>/g, ' ').replace(/<[^>]+>/g, '')
      .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").trim()).filter(Boolean);
  }
  if (!window.pdfjsLib) throw new Error('Visor de PDF no disponible');
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'vendor/pdf.worker.min.js';
  const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(await blob.arrayBuffer()) }).promise, out = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    const tc = await (await pdf.getPage(i)).getTextContent();
    let linea = '', y = null;
    for (const it of tc.items) {
      const yy = it.transform ? Math.round(it.transform[5]) : y;
      if (y !== null && Math.abs(yy - y) > 2 && linea.trim()) { out.push(linea.trim()); linea = ''; }
      linea += (linea && !/\s$/.test(linea) && !/^\s/.test(it.str) ? ' ' : '') + it.str; y = yy;
      if (it.hasEOL && linea.trim()) { out.push(linea.trim()); linea = ''; y = null; }
    }
    if (linea.trim()) out.push(linea.trim());
  }
  return out.map(l => l.replace(/\s+/g, ' '));
}

/** Divide el documento en secciones de rubro: cada sección empieza en la línea que nombra un rubro (código o descripción). */
function seccionesDe(lineas, d) {
  const cods = new Map(), descs = new Map(), porInicio = new Map(), dueno = new Map();   // dueno: clave → rubros (código|descripción) a los que pertenece
  const anota = (k, id) => { if (!dueno.has(k)) dueno.set(k, new Set()); dueno.get(k).add(id); };
  for (const r of S.R || []) {
    const c = String(r.cod || '').trim(), idr = c + '|' + normEsp(r.d);
    if (c.length >= 4) { cods.set(c.toLowerCase(), c); anota('c:' + c, idr); }
    if (normEsp(r.d).length >= 8) anota('d:' + normEsp(r.d), idr);
    const k = normEsp(r.d);
    if (k.length >= 8) { descs.set(k, k); const p = k.split(' ').slice(0, 3).join(' '); if (!porInicio.has(p)) porInicio.set(p, []); porInicio.get(p).push(k); }
  }
  const anclas = [];
  lineas.forEach((l, i) => {
    if (l.length > 260) return;
    const ks = new Set();
    (l.toLowerCase().match(/[a-z0-9][a-z0-9.\-]{3,}/g) || []).forEach(t => { t = t.replace(/[.\-]+$/, ''); if (cods.has(t)) ks.add('c:' + cods.get(t)); });
    const ln = normEsp(l.replace(/^\s*((rubro|item|ítem|codigo|código|cod|n[°º.o]*)\s*[:.\-]?\s*)*[\d.]*\s*[:.\-)]?\s*/i, '').replace(/\b\d{4,}\b/g, ''));
    if (ln.length >= 8) {
      if (descs.has(ln)) ks.add('d:' + ln);
      else (porInicio.get(ln.split(' ').slice(0, 3).join(' ')) || []).forEach(k => {
        if ((ln.startsWith(k) && ln.length - k.length < 40) || (k.startsWith(ln) && ln.length >= 20)) ks.add('d:' + k);
      });
    }
    if (ks.size) anclas.push({ i, ks });
  });
  // código y descripción del MISMO rubro en líneas seguidas (≤ 3) forman una sola sección
  const mismoRubro = (ks1, ks2) => { const a = new Set(); ks1.forEach(k => (dueno.get(k) || []).forEach(x => a.add(x))); return [...ks2].some(k => [...(dueno.get(k) || [])].some(x => a.has(x))); };
  const out = [];
  let ultima = -99;
  anclas.forEach((a, j) => {
    if (out.length && a.i - ultima <= 3 && mismoRubro(out[out.length - 1].k, a.ks)) { const sc = out[out.length - 1]; a.ks.forEach(k => { if (!sc.k.includes(k)) sc.k.push(k); }); ultima = a.i; return; }
    let fin = lineas.length, u = a.i; const ks = new Set(a.ks);
    for (let m = j + 1; m < anclas.length; m++) {
      if (anclas[m].i - u <= 3 && mismoRubro([...ks], anclas[m].ks)) { anclas[m].ks.forEach(k => ks.add(k)); u = anclas[m].i; continue; }
      fin = anclas[m].i; break;
    }
    const texto = lineas.slice(a.i, fin).join('\n');
    out.push({ k: [...a.ks], t: lineas[a.i], x: texto.length > 15000 ? texto.slice(0, 15000) + '\n…' : texto, doc: d.id, dn: d.n });
    ultima = a.i;
  });
  return out;
}

/** Lee (una vez por versión de cada archivo) las especificaciones y arma el índice por rubro. */
function indexarEspecificaciones() {
  if (indexando) return indexando;
  indexando = (async () => {
    const docs = docsEspecificacion(), idx = { porCod: {}, porDesc: {}, docs: docs.length, faltan: 0, sinTexto: [] };
    const firma = 'v2|' + (S.R || []).length;
    for (const d of docs) {
      let g = await BD.get('kv', 'esp:' + d.id);
      if (!g || g.a < (d.a || 0) || g.f !== firma) {
        try {
          if (!S.cacheados.has(d.id) && !navigator.onLine) { idx.faltan++; continue; }
          const blob = await obtenerArchivo(d.id, d.a);
          const lineas = await lineasDeArchivo(blob, d);
          g = { a: d.a || Date.now(), f: firma, sec: seccionesDe(lineas, d), lineas: lineas.length };
          await BD.put('kv', g, 'esp:' + d.id);
        } catch (e) { idx.faltan++; continue; }
      }
      if (!g.lineas) idx.sinTexto.push(d.n);
      for (const s of g.sec) for (const k of s.k) {
        const dest = k.startsWith('c:') ? idx.porCod : idx.porDesc, kk = k.slice(2);
        if (!dest[kk] || s.x.length > dest[kk].x.length) dest[kk] = s;
      }
    }
    ESP = idx; return idx;
  })().finally(() => { indexando = null; });
  return indexando;
}

function especificacionDe(r) {
  if (!ESP) return null;
  return ESP.porCod[String(r.cod || '').trim()] || ESP.porDesc[normEsp(r.d)] || null;
}

// ---------------------------------------------------------------- Presentación ordenada del texto
const TITULOS_ESP = /^(descripci[oó]n|definici[oó]n|alcance|unidad|materiales?|equipos?( y herramientas?)?|herramientas?|mano de obra|procedimiento|ejecuci[oó]n|proceso constructivo|m[eé]todo|requerimientos?( previos)?|especificaciones?|normas?|normativa|referencias?|control de calidad|controles?|ensayos?|pruebas?|tolerancias?|aceptaci[oó]n|recepci[oó]n|medici[oó]n( y forma de pago| y pago)?|forma de pago|pago|observaciones?|notas?|c[oó]digo|rubro|condiciones?|seguridad|limpieza|garant[ií]a|mantenimiento|instalaci[oó]n|suministro|transporte|almacenamiento|preparaci[oó]n|acabados?|consideraciones( generales)?|generalidades|objetivo|conceptos? de trabajo|personal|insumos)\b/i;
const TITULO_COMPLETO = new RegExp('^(?:' + TITULOS_ESP.source.slice(1).replace(/\\b$/, '') + ')(?:\\s+(?:m[ií]nim[oa]s?|requerid[oa]s?|a utilizar|de medida|y pago|de pago|del rubro|generales?|t[eé]cnicas?))*$', 'i');
const sinNum = (l) => l.replace(/^\s*(\d+(\.\d+)*|[a-z]|[ivx]+)[.)\-]+\s*/i, '');
function esTitulo(l) {
  const t = l.trim(); if (!t || t.length > 90) return false;
  const letras = t.replace(/[^A-Za-zÁÉÍÓÚÑÜáéíóúñü]/g, '');
  const mayus = letras.length >= 4 && letras.replace(/[^A-ZÁÉÍÓÚÑÜ]/g, '').length / letras.length > 0.8;
  const base = sinNum(t).replace(/[:.\-–]+\s*$/, '');
  if (TITULO_COMPLETO.test(base)) return true;
  if (/:$/.test(t) && TITULOS_ESP.test(base) && base.length <= 45) return true;
  return mayus && !/[.;]\s+\S/.test(t);
}
function formatoEspec(s, r) {
  let lineas = s.x.split('\n').map(l => l.trim()).filter(Boolean);
  let unidad = '';
  lineas = lineas.filter(l => {
    const m = /^\s*unidad(es)?( de medida| de pago)?\s*[:.\-–]+\s*(.{1,30})$/i.exec(sinNum(l));
    if (m && !unidad) { unidad = m[3].trim().replace(/[.;]+$/, ''); return false; }
    return true;
  });
  if (!unidad) { const m = /unidad( de medida)?\s*[:.\-–]+\s*([A-Za-z0-9²³/. ]{1,12})(?=[.;,\n]|$)/i.exec(s.x); if (m) unidad = m[2].trim(); }
  // título: la descripción del rubro (se saltan las líneas que solo tienen el código)
  while (lineas.length && /^\s*(rubro|[ií]tem|c[oó]digo|cod\.?)?\s*(n[°º.o]*)?\s*[:.\-]?\s*[\w.\-]{3,12}\s*$/i.test(lineas[0]) && /\d/.test(lineas[0])) lineas.shift();
  const titulo = lineas.length && normEsp(lineas[0]).includes(normEsp(r.d).slice(0, 15)) ? lineas.shift() : r.d;
  // Reunir en párrafos las líneas cortadas por el ancho de la página del PDF
  const bloques = [];
  for (const l of lineas) {
    const previo = bloques[bloques.length - 1];
    const vineta = /^([-•·▪●○*]|\d+(\.\d+)*[.)]|[a-z][.)])\s+/i.test(l);
    if (esTitulo(l)) { bloques.push({ t: 'h', x: l.replace(/[:.\-–]+\s*$/, '') }); continue; }
    if (/^\s*c[oó]digo\s*[:.\-]+\s*[\w.\-]+\s*$/i.test(l)) continue;                        // ya se muestra arriba
    const etiqueta = /^((?:\d+(?:\.\d+)*[.)]?\s*)?[A-Za-zÁÉÍÓÚÑáéíóúñ ]{3,45}?)\s*(\.-|:|–)\s*/.exec(l);
    const nueva = etiqueta && TITULOS_ESP.test(sinNum(etiqueta[1]).trim());
    if (!previo || previo.t === 'h' || vineta || nueva || /[.:;]$/.test(previo.x)) { bloques.push({ t: vineta ? 'li' : 'p', x: l }); continue; }
    previo.x += ' ' + l;
  }
  const negritaInicio = (x) => {   // «DESCRIPCIÓN.- Consiste en…» / «Materiales: …» → etiqueta en negrita
    const m = /^((?:\d+(?:\.\d+)*[.)]?\s*)?[A-Za-zÁÉÍÓÚÑáéíóúñ ]{3,45}?)\s*(\.-|:|–|\.—)\s+(.+)$/.exec(x);
    if (m && (TITULOS_ESP.test(sinNum(m[1]).trim()) || m[1] === m[1].toUpperCase())) return `<b>${esc(m[1].trim())}${m[2] === ':' ? ':' : '.'}</b> ${esc(m[3])}`;
    return esc(x);
  };
  const cuerpo = bloques.map(b => b.t === 'h' ? `<h5>${esc(b.x)}</h5>` : b.t === 'li' ? `<p class="li">${negritaInicio(b.x)}</p>` : `<p>${negritaInicio(b.x)}</p>`).join('');
  const und = unidad || r.u || '';
  return `<div class="esp-cab"><div class="esp-tit">${esc(titulo)}</div>
      <div class="esp-chips">${r.cod ? `<span>Código <b>${esc(r.cod)}</b></span>` : ''}${und ? `<span>Unidad <b>${esc(und)}</b>${unidad ? '' : ' <i>(presupuesto)</i>'}</span>` : ''}</div></div>
    <div class="esp-cuerpo">${cuerpo || '<p class="nota">La especificación no tiene más texto.</p>'}</div>`;
}

/** Bloque HTML de la ventana del rubro; se completa solo cuando termina de leer los documentos. */
function seccionEspecificacion(r) {
  const id = 'esp-' + r.n;
  setTimeout(async () => {
    const caja = document.getElementById(id); if (!caja) return;
    if (!docsEspecificacion().length) { caja.innerHTML = '<div class="nota">No hay especificaciones técnicas cargadas. Súbalas a <b>04 DOCUMENTOS / Especificaciones técnicas</b> (PDF o Word).</div>'; return; }
    if (!ESP) { caja.innerHTML = '<div class="nota">Buscando la especificación del rubro en los documentos…</div>'; try { await indexarEspecificaciones(); } catch (e) { } }
    const c2 = document.getElementById(id); if (!c2) return;
    const s = especificacionDe(r);
    if (!s) {
      c2.innerHTML = `<div class="nota">No se encontró este rubro (${esc(r.cod || '')} · ${esc(r.d)}) en ${ESP ? ESP.docs : 0} documento(s) de especificaciones.${ESP && ESP.faltan ? ` ${ESP.faltan} documento(s) aún no se han descargado en este equipo.` : ''}${ESP && ESP.sinTexto.length ? ` Sin texto legible (escaneados): ${esc(ESP.sinTexto.join(', '))}.` : ''}</div>
        <div class="fila-botones"><button class="btn mini gris" onclick="cerrarModal(); ir('documentos')">${ic('archivo')} Ver especificaciones</button></div>`;
      return;
    }
    const largo = s.x.length > 1800;
    c2.innerHTML = `<div class="esp-texto ${largo ? 'corto' : ''}">${formatoEspec(s, r)}</div>
      <div class="fila-botones" style="margin-top:6px">${largo ? `<button class="btn mini gris" onclick="this.closest('.esp-caja').querySelector('.esp-texto').classList.remove('corto'); this.remove()">Ver completa</button>` : ''}
      <button class="btn mini claro" onclick="verDoc('${esc(s.doc)}')">${ic('archivo')} Abrir documento</button></div>
      <div class="nota">Fuente: ${esc(s.dn)}</div>`;
  }, 0);
  return `<div class="esp-caja" id="${id}"><div class="nota">Buscando…</div></div>`;
}

/* ===== modelo.js ===== */
// =====================================================================  MODELO 3D
// Modelo IFC exportado desde Revit (02 PLANOS/MODELO 3D). Se descarga por partes, se procesa en segundo plano
// (vendor/3d/ifc-worker.js) y se guarda ya procesado en el equipo: después abre al instante y sin internet.

const DISC_3D = {
  'Arquitectura': '#C9B79C', 'Estructura': '#8C9AAB', 'Hidrosanitario': '#2E86DE', 'Eléctrico': '#F2A900', 'Electrónico': '#8E44AD',
  'Mecánico': '#16A085', 'Instalaciones': '#5DADE2', 'Terreno y exteriores': '#6B8E4E', 'Otros': '#9AA5B1'
};
const VERSION_M3D = 3;
const M3 = { libs: false, datos: [], escena: null, grupo: null, caja: null, cajaOn: false, ocultas: new Set(JSON.parse(LS.get('m3dOcultas') || '[]')), transp: new Set(JSON.parse(LS.get('m3dTransp') || '[]')), catOcultas: new Set() };

function disciplinaDeArchivo(n) {
  // Solo por prefijo del nombre: ARQ-…, EST_…, HID …, ELE-…, ELN-…, MEC-…  (un modelo completo se clasifica por tipo de elemento)
  const s = norm(n), m = /^(arq|arquitectura|est|estructura|estructural|hid|hs|hidrosanitario|san|sanitario|ele|elec|electrico|eln|electronico|datos|mec|mecanico|hvac)[\s_\-.]/.exec(s);
  if (!m) return '';
  const k = m[1];
  if (/^arq/.test(k)) return 'Arquitectura'; if (/^est/.test(k)) return 'Estructura'; if (/^(hid|hs|san)/.test(k)) return 'Hidrosanitario';
  if (/^(eln|electron|datos)/.test(k)) return 'Electrónico'; if (/^ele/.test(k)) return 'Eléctrico'; return 'Mecánico';
}

async function libs3d() {
  if (M3.libs) return;
  const cargar = (u) => new Promise((ok, mal) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = () => mal(new Error('No se pudo cargar ' + u)); document.head.appendChild(s); });
  if (!window.THREE) await cargar('vendor/3d/three.min.js');
  if (!THREE.OrbitControls) await cargar('vendor/3d/OrbitControls.js');
  M3.libs = true;
}

/** Descarga el IFC por partes de 8 MB (sirve para archivos de cientos de MB). */
async function bajarIFC(m, progreso) {
  let total = m.t, buf = null, desde = 0;
  while (true) {
    const r = await api('trozo', { id: m.id, desde, largo: 8 * 1048576 });
    total = r.total; if (!buf) buf = new Uint8Array(total);
    if (!r.datos) break;
    const b = deBase64(r.datos);
    buf.set(new Uint8Array(await b.arrayBuffer()), desde);
    desde += b.size; progreso(desde / total);
    if (desde >= total) break;
  }
  return buf.buffer;
}
function procesarIFC(buf, disciplina, origen, progreso) {
  return new Promise((ok, mal) => {
    const w = new Worker('vendor/3d/ifc-worker.js');
    w.onmessage = (e) => {
      const d = e.data;
      if (d.fase) return progreso(d.p, d.fase);
      w.terminate();
      if (d.error) mal(new Error(d.error)); else ok(d);
    };
    w.onerror = (e) => { w.terminate(); mal(new Error(e.message || 'No se pudo procesar el modelo')); };
    w.postMessage({ buf, disciplina, origen }, [buf]);
  });
}
/** Devuelve el modelo procesado: del equipo si ya está, si no lo descarga y lo procesa. */
async function modeloProcesado(m, origen, progreso) {
  const g = await BD.get('archivos', 'm3d:' + m.id);
  if (g && g.a >= m.a && g.v === VERSION_M3D) return g;
  if (!navigator.onLine) { if (g) return g; throw new Error('Sin internet: el modelo «' + m.n + '» aún no se ha descargado en este equipo.'); }
  const buf = await bajarIFC(m, p => progreso(p * 0.45, 'Descargando ' + m.n + '…'));
  const d = await procesarIFC(buf, disciplinaDeArchivo(m.n), origen, (p, f) => progreso(0.45 + p * 0.55, f));
  const r = { a: m.a, v: VERSION_M3D, n: m.n, grupos: d.grupos, origen: d.origen, min: d.min, max: d.max, elementos: d.elementos };
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); await BD.put('archivos', r, 'm3d:' + m.id); } catch (e) { aviso('El modelo se ve, pero no cabe en el almacenamiento del equipo para verlo sin internet', 4000); }
  return r;
}

function modelosDisponibles() { return ((S.archivos && S.archivos.modelos) || []).slice().sort((a, b) => a.n.localeCompare(b.n)); }

async function vModelo(c) {
  const ms = modelosDisponibles();
  if (!ms.length) {
    c.innerHTML = migas([['Inicio', 'inicio'], ['Modelo 3D']]) + `<div class="tarjeta"><h2>Modelo 3D</h2><div class="vacio" style="text-align:left;max-width:640px;margin:0 auto">
      <p><b>Aún no hay un modelo 3D cargado.</b> El archivo de Revit (.rvt) no se puede abrir en el navegador; hay que exportarlo a <b>IFC</b>:</p>
      <ol style="line-height:1.7"><li>En Revit: <b>Archivo → Exportar → IFC</b>.</li><li>Versión: <b>IFC 2x3 Coordination View 2.0</b> (o IFC4 Reference View). Exporte solo la vista 3D si el modelo es muy grande.</li>
      <li>Suba el .ifc a Drive en <b>00. APP UEAloag / 02 PLANOS / MODELO 3D</b>. Si tiene modelos separados por especialidad, nómbrelos con su prefijo: <i>ARQ-…ifc, EST-…ifc, HID-…ifc, ELE-…ifc, MEC-…ifc</i>.</li>
      <li>Espere unos minutos (o use «Sincronizar») y vuelva a esta pestaña.</li></ol></div></div>`;
    return;
  }
  document.body.classList.add('con-visor3d');
  c.innerHTML = `<div class="visor-3d" id="v3d">
    <div class="v3-barra"><button class="vp-b" onclick="salirModelo()" title="Volver">${ic('izq')}</button>
      <div class="vp-tit"><b>Modelo 3D</b><span>${esc(ms.map(m => m.n.replace(/\.ifc$/i, '')).join(' · '))}</span></div>
      <div class="v3-vistas">${[['iso', '3D'], ['planta', 'Planta'], ['frente', 'Frente'], ['lado', 'Lateral']].map(([k, t]) => `<button class="vp-b txt" onclick="vista3d('${k}')">${t}</button>`).join('')}
        <button class="vp-b" onclick="vista3d('ajustar')" title="Encuadrar todo">${ic('zoomMenos')}</button></div>
      <button class="vp-b txt" id="v3-bcaja" onclick="alternarCaja()">${ic('cubo')}<span>Caja de sección</span></button>
      <button class="vp-b txt" onclick="$('#v3-lado').classList.toggle('ver')">${ic('capas')}<span>Especialidades</span></button></div>
    <div class="v3-area"><div class="v3-vista"><canvas id="v3-lienzo"></canvas>
      <div class="v3-carga" id="v3-carga"><div class="v3-carga-t">Preparando el modelo…</div><div class="v3-bar"><i id="v3-bar"></i></div><div class="nota" id="v3-carga-n"></div></div>
      <div class="v3-ayuda">Arrastre para girar · dos dedos o clic derecho para mover · rueda o pellizco para acercar</div></div>
      <aside class="v3-lado" id="v3-lado"></aside></div></div>`;
  try {
    await libs3d();
    const bar = $('#v3-bar'), txt = $('.v3-carga-t'), nota = $('#v3-carga-n');
    M3.datos = []; let origen = null;
    for (let i = 0; i < ms.length; i++) {
      const d = await modeloProcesado(ms[i], origen, (p, f) => { if (!$('#v3-bar')) return; bar.style.width = ((i + p) / ms.length * 100).toFixed(0) + '%'; txt.textContent = f || 'Procesando…'; nota.textContent = ms[i].n + ' · ' + (ms[i].t / 1048576).toFixed(1) + ' MB'; });
      if (!origen) origen = d.origen;
      M3.datos.push(d);
      if (!$('#v3d')) return;          // el usuario salió mientras cargaba
    }
    montarEscena();
    $('#v3-carga').remove();
  } catch (e) {
    const cg = $('#v3-carga'); if (cg) cg.innerHTML = `<div class="v3-carga-t">No se pudo abrir el modelo</div><div class="nota">${esc(e.message)}</div><div class="fila-botones" style="justify-content:center"><button class="btn" onclick="mostrar()">${ic('sync')} Reintentar</button></div>`;
  }
}
function salirModelo() { document.body.classList.remove('con-visor3d'); history.length > 1 ? history.back() : ir('inicio'); }

// ---------------------------------------------------------------- Escena
function montarEscena() {
  const T = THREE, lienzo = $('#v3-lienzo'), area = lienzo.parentElement;   // .v3-vista
  if (M3.render) { try { M3.render.dispose(); } catch (e) { } }
  const R = M3.render = new T.WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: 'high-performance' });
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.localClippingEnabled = true;
  const E = M3.escena = new T.Scene(); E.background = new T.Color('#EEF1F5');
  E.add(new T.HemisphereLight(0xffffff, 0x8a96a3, 1.6));
  const sol = new T.DirectionalLight(0xffffff, 1.6); sol.position.set(0.6, 1, 0.8); E.add(sol);
  const sol2 = new T.DirectionalLight(0xffffff, 0.5); sol2.position.set(-0.8, 0.4, -0.6); E.add(sol2);
  M3.planos = [0, 1, 2, 3, 4, 5].map(() => new T.Plane(new T.Vector3(1, 0, 0), 1e9));
  const raiz = M3.grupo = new T.Group(); E.add(raiz);
  const o0 = M3.datos[0].origen, mats = new Map(), caja = new T.Box3();
  M3.mallas = [];
  for (const d of M3.datos) {
    const g = new T.Group(); g.position.set(d.origen[0] - o0[0], d.origen[1] - o0[1], d.origen[2] - o0[2]); raiz.add(g);
    for (const G of d.grupos) {
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.BufferAttribute(new Float32Array(G.pos), 3));
      geo.setAttribute('normal', new T.BufferAttribute(new Int8Array(G.nor), 3, true));
      geo.setIndex(new T.BufferAttribute(G.i32 ? new Uint32Array(G.idx) : new Uint16Array(G.idx), 1));
      const nn = geo.attributes.normal.array; let ceros = 0; for (let q = 0; q < Math.min(nn.length, 300); q += 3) if (!nn[q] && !nn[q + 1] && !nn[q + 2]) ceros++;
      if (ceros > Math.min(nn.length, 300) / 6) { geo.deleteAttribute('normal'); geo.computeVertexNormals(); }   // el IFC no trae normales
      const sinColor = G.col[0] + G.col[1] + G.col[2] < 24 || (G.col[0] === 255 && G.col[1] === 255 && G.col[2] === 255);           // elementos sin material en el IFC: color de su especialidad
      const k = sinColor ? 'd:' + G.disc + '|' + G.cat : G.col.join(',');
      if (!mats.has(k)) mats.set(k, new T.MeshLambertMaterial({ color: sinColor ? tonoCategoria(G.disc, G.cat) : new T.Color(`rgb(${G.col[0]},${G.col[1]},${G.col[2]})`), transparent: G.col[3] < 0.99, opacity: G.col[3], side: T.DoubleSide, clippingPlanes: M3.planos, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));
      const malla = new T.Mesh(geo, mats.get(k).clone()); malla.material.clippingPlanes = M3.planos; malla.userData = { disc: G.disc, cat: G.cat, op: G.col[3] };
      g.add(malla); M3.mallas.push(malla);
    }
  }
  raiz.updateMatrixWorld(true);
  M3.mallas.forEach(m => { m.geometry.computeBoundingBox(); caja.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld)); });
  M3.limites = caja.clone(); M3.caja = caja.clone();
  const tam = caja.getSize(new T.Vector3()).length() || 50;
  const cam = M3.cam = new T.PerspectiveCamera(45, 1, tam / 2000, tam * 20);
  const ctl = M3.ctl = new T.OrbitControls(cam, lienzo);
  ctl.enableDamping = false; ctl.screenSpacePanning = true; ctl.zoomToCursor = true;
  ctl.addEventListener('change', dibujar3d);
  // Caja de sección: aristas y 6 tiradores
  M3.lineas = new T.Box3Helper(M3.caja, 0xE30613); M3.lineas.visible = false; E.add(M3.lineas);
  const rt = tam / 90; M3.tiradores = [];
  for (let i = 0; i < 6; i++) {
    const t = new T.Mesh(new T.SphereGeometry(rt, 16, 12), new T.MeshBasicMaterial({ color: i < 2 ? 0xE30613 : i < 4 ? 0x1E9E4A : 0x0A6CD6, depthTest: false, transparent: true, opacity: .9 }));
    t.renderOrder = 10; t.userData = { eje: Math.floor(i / 2), lado: i % 2 }; t.visible = false; E.add(t); M3.tiradores.push(t);
  }
  arrastreCaja(lienzo);
  new ResizeObserver(() => ajustarTam3d()).observe(area);
  ajustarTam3d(); aplicarVisibilidad(); actualizarCaja(); vista3d('iso'); panelLado3d();
}
function tonoCategoria(disc, cat) {
  const c = new THREE.Color(DISC_3D[disc] || '#9AA5B1'); let h = 0; for (const ch of cat) h = (h * 31 + ch.charCodeAt(0)) % 997;
  const hsl = {}; c.getHSL(hsl); c.setHSL(hsl.h, hsl.s, Math.min(0.85, Math.max(0.3, hsl.l + ((h % 7) - 3) * 0.05))); return c;
}
function ajustarTam3d() {
  const l = $('#v3-lienzo'); if (!l || !M3.render) return;
  const a = l.parentElement, w = a.clientWidth, h = a.clientHeight;
  M3.render.setSize(w, h, false); M3.cam.aspect = w / Math.max(1, h); M3.cam.updateProjectionMatrix(); dibujar3d();
}
let pedido3d = 0;
function dibujar3d() { if (pedido3d) return; pedido3d = requestAnimationFrame(() => { pedido3d = 0; if (M3.render && $('#v3-lienzo')) M3.render.render(M3.escena, M3.cam); }); }

function vista3d(k) {
  const T = THREE, b = M3.cajaOn ? M3.caja : M3.limites, c = b.getCenter(new T.Vector3()), s = b.getSize(new T.Vector3());
  const v2 = M3.cam.fov * Math.PI / 360, h2 = Math.atan(Math.tan(v2) * M3.cam.aspect);
  const d = (s.length() / 2) / Math.sin(Math.min(v2, h2)) * (k === 'planta' ? 0.8 : 0.9);
  const dir = { iso: [1, 0.85, 1.1], planta: [0, 1, 0.0001], frente: [0, 0.12, 1], lado: [1, 0.12, 0], ajustar: null }[k];
  const v = dir ? new T.Vector3(...dir).normalize() : M3.cam.position.clone().sub(M3.ctl.target).normalize();
  M3.ctl.target.copy(c); M3.cam.position.copy(c).add(v.multiplyScalar(d)); M3.cam.up.set(0, 1, 0);
  M3.ctl.update(); dibujar3d();
}

// ---------------------------------------------------------------- Especialidades
function aplicarVisibilidad() {
  for (const m of M3.mallas) {
    const u = m.userData, ver = !M3.ocultas.has(u.disc) && !M3.catOcultas.has(u.disc + '|' + u.cat);
    m.visible = ver;
    const tr = M3.transp.has(u.disc);
    m.material.transparent = tr || u.op < 0.99; m.material.opacity = tr ? Math.min(0.18, u.op) : u.op; m.material.depthWrite = !tr; m.material.needsUpdate = true;
  }
  LS.set('m3dOcultas', JSON.stringify([...M3.ocultas])); LS.set('m3dTransp', JSON.stringify([...M3.transp]));
  dibujar3d();
}
function panelLado3d() {
  const discs = new Map();
  M3.mallas.forEach(m => { const u = m.userData; if (!discs.has(u.disc)) discs.set(u.disc, new Map()); const cs = discs.get(u.disc); cs.set(u.cat, (cs.get(u.cat) || 0) + 1); });
  const orden = Object.keys(DISC_3D).filter(d => discs.has(d)).concat([...discs.keys()].filter(d => !DISC_3D[d]));
  const L = M3.limites, rango = (eje) => ['x', 'y', 'z'][eje];
  const fila = (eje, t1, t2) => `<div class="v3-corte"><div class="v3-corte-t">${t1}</div>
      <input type="range" min="0" max="1000" data-eje="${eje}" data-lado="0"><input type="range" min="0" max="1000" data-eje="${eje}" data-lado="1"><div class="nota">${t2}</div></div>`;
  $('#v3-lado').innerHTML = `<div class="v3-sec"><div class="tit-sec">Especialidades</div>
      <div class="fila-botones" style="margin:0 0 6px"><button class="btn mini gris" onclick="M3.ocultas.clear();M3.catOcultas.clear();aplicarVisibilidad();panelLado3d()">Ver todas</button></div>
      ${orden.map(d => `<div class="v3-disc"><label class="check"><input type="checkbox" data-disc="${esc(d)}" ${M3.ocultas.has(d) ? '' : 'checked'}><i style="background:${DISC_3D[d] || '#999'}"></i><b>${esc(d)}</b></label>
        <button class="v3-mini ${M3.transp.has(d) ? 'activo' : ''}" data-tr="${esc(d)}" title="Transparente">Transp.</button><button class="v3-mini" data-solo="${esc(d)}" title="Ver solo esta especialidad">Solo</button>
        <details><summary>${discs.get(d).size} categorías</summary>${[...discs.get(d).keys()].sort().map(c => `<label class="check v3-cat"><input type="checkbox" data-cat="${esc(d + '|' + c)}" ${M3.catOcultas.has(d + '|' + c) ? '' : 'checked'}> ${esc(c)}</label>`).join('')}</details></div>`).join('')}</div>
    <div class="v3-sec"><div class="tit-sec">Caja de sección</div>
      <label class="check"><input type="checkbox" id="v3-caja-on" ${M3.cajaOn ? 'checked' : ''}> Activar caja de sección</label>
      <div class="fila-botones" style="margin:6px 0"><button class="btn mini gris" onclick="corteRapido('h')">Corte horizontal</button><button class="btn mini gris" onclick="corteRapido('x')">Corte vertical X</button><button class="btn mini gris" onclick="corteRapido('z')">Corte vertical Y</button><button class="btn mini claro" onclick="corteRapido('reset')">Restablecer</button></div>
      ${fila(1, 'Horizontal (altura)', 'Inferior · Superior')}${fila(0, 'Vertical X (izquierda – derecha)', 'Desde la izquierda · Desde la derecha')}${fila(2, 'Vertical Y (frente – fondo)', 'Desde el fondo · Desde el frente')}
      <div class="nota">También puede arrastrar las esferas de colores de la caja en el modelo.</div></div>`;
  $$('#v3-lado [data-disc]').forEach(i => i.addEventListener('change', () => { i.checked ? M3.ocultas.delete(i.dataset.disc) : M3.ocultas.add(i.dataset.disc); aplicarVisibilidad(); }));
  $$('#v3-lado [data-cat]').forEach(i => i.addEventListener('change', () => { i.checked ? M3.catOcultas.delete(i.dataset.cat) : M3.catOcultas.add(i.dataset.cat); aplicarVisibilidad(); }));
  $$('#v3-lado [data-tr]').forEach(b => b.addEventListener('click', () => { const d = b.dataset.tr; M3.transp.has(d) ? M3.transp.delete(d) : M3.transp.add(d); b.classList.toggle('activo'); aplicarVisibilidad(); }));
  $$('#v3-lado [data-solo]').forEach(b => b.addEventListener('click', () => { M3.ocultas = new Set(orden.filter(d => d !== b.dataset.solo)); aplicarVisibilidad(); panelLado3d(); }));
  $('#v3-caja-on').addEventListener('change', e => { M3.cajaOn = e.target.checked; actualizarCaja(); });
  $$('#v3-lado input[type=range]').forEach(r => r.addEventListener('input', () => {
    const e = +r.dataset.eje, ax = rango(e), f = +r.value / 1000, lo = L.min[ax], hi = L.max[ax], ep = (hi - lo) * 0.01;
    if (!M3.cajaOn) { M3.cajaOn = true; $('#v3-caja-on').checked = true; }
    if (+r.dataset.lado === 0) M3.caja.min[ax] = Math.min(lo + f * (hi - lo), M3.caja.max[ax] - ep);
    else M3.caja.max[ax] = Math.max(hi - f * (hi - lo), M3.caja.min[ax] + ep);
    actualizarCaja(true);
  }));
  sliders3d();
}
function sliders3d() {
  const L = M3.limites;
  $$('#v3-lado input[type=range]').forEach(r => {
    const ax = ['x', 'y', 'z'][+r.dataset.eje], lo = L.min[ax], hi = L.max[ax], w = (hi - lo) || 1;
    r.value = +r.dataset.lado === 0 ? Math.round((M3.caja.min[ax] - lo) / w * 1000) : Math.round((hi - M3.caja.max[ax]) / w * 1000);
  });
}

// ---------------------------------------------------------------- Caja de sección
function alternarCaja() { M3.cajaOn = !M3.cajaOn; const c = $('#v3-caja-on'); if (c) c.checked = M3.cajaOn; actualizarCaja(); }
function corteRapido(k) {
  const L = M3.limites; M3.caja.copy(L); M3.cajaOn = k !== 'reset' || M3.cajaOn;
  if (k === 'h') M3.caja.max.y = L.min.y + (L.max.y - L.min.y) * 0.45;
  if (k === 'x') M3.caja.max.x = (L.min.x + L.max.x) / 2;
  if (k === 'z') M3.caja.max.z = (L.min.z + L.max.z) / 2;
  const c = $('#v3-caja-on'); if (c) c.checked = M3.cajaOn;
  actualizarCaja(); sliders3d();
  if (k === 'h') vista3d('iso');
}
function actualizarCaja(desdeSlider) {
  const T = THREE, b = M3.caja, on = M3.cajaOn, P = M3.planos;
  const defs = [[1, 0, 0, -b.min.x], [-1, 0, 0, b.max.x], [0, 1, 0, -b.min.y], [0, -1, 0, b.max.y], [0, 0, 1, -b.min.z], [0, 0, -1, b.max.z]];
  defs.forEach((d, i) => { P[i].normal.set(d[0], d[1], d[2]); P[i].constant = on ? d[3] : 1e9; });
  M3.lineas.visible = on; M3.lineas.box = b;
  const c = b.getCenter(new T.Vector3());
  M3.tiradores.forEach(t => {
    const { eje, lado } = t.userData, ax = ['x', 'y', 'z'][eje], p = c.clone(); p[ax] = lado ? b.max[ax] : b.min[ax];
    t.position.copy(p); t.visible = on;
  });
  const bt = $('#v3-bcaja'); if (bt) bt.classList.toggle('activo', on);
  if (!desdeSlider) sliders3d();
  dibujar3d();
}
/** Arrastrar una esfera mueve esa cara de la caja a lo largo de su eje. */
function arrastreCaja(lienzo) {
  const T = THREE, ray = new T.Raycaster(), ptr = new T.Vector2();
  let activo = null;
  const rayo = (e) => { const r = lienzo.getBoundingClientRect(); ptr.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ptr, M3.cam); return ray.ray; };
  lienzo.addEventListener('pointerdown', e => {
    if (!M3.cajaOn) return;
    const hit = rayo(e) && ray.intersectObjects(M3.tiradores.filter(t => t.visible), false)[0];
    if (!hit) return;
    activo = hit.object; M3.ctl.enabled = false; lienzo.setPointerCapture(e.pointerId); e.preventDefault(); e.stopPropagation();
  }, true);
  lienzo.addEventListener('pointermove', e => {
    if (!activo) return;
    const r = rayo(e), { eje, lado } = activo.userData, ax = ['x', 'y', 'z'][eje];
    const dir = new T.Vector3(); dir[ax] = 1;
    // punto del eje más cercano al rayo del puntero
    const p0 = activo.position.clone(), w0 = p0.clone().sub(r.origin), a = dir.dot(dir), b = dir.dot(r.direction), c = r.direction.dot(r.direction), d = dir.dot(w0), ee = r.direction.dot(w0);
    const den = a * c - b * b; if (Math.abs(den) < 1e-8) return;
    const s = (b * ee - c * d) / den, v = p0[ax] + s;
    const L = M3.limites, ep = (L.max[ax] - L.min[ax]) * 0.01;
    if (lado) M3.caja.max[ax] = Math.min(L.max[ax], Math.max(v, M3.caja.min[ax] + ep)); else M3.caja.min[ax] = Math.max(L.min[ax], Math.min(v, M3.caja.max[ax] - ep));
    actualizarCaja();
  });
  const fin = () => { if (activo) { activo = null; M3.ctl.enabled = true; } };
  lienzo.addEventListener('pointerup', fin); lienzo.addEventListener('pointercancel', fin);
}
