/* SEG — lee un IFC (exportado desde Revit) fuera de la pantalla principal y lo convierte en geometría
   agrupada por especialidad y categoría, lista para dibujar y para guardar en el equipo. */
importScripts('web-ifc-api-iife.js');

const CATEGORIAS = {
  IFCWALL: ['Arquitectura', 'Muros'], IFCWALLSTANDARDCASE: ['Arquitectura', 'Muros'], IFCCURTAINWALL: ['Arquitectura', 'Muros cortina'],
  IFCDOOR: ['Arquitectura', 'Puertas'], IFCWINDOW: ['Arquitectura', 'Ventanas'], IFCCOVERING: ['Arquitectura', 'Recubrimientos y cielos rasos'],
  IFCROOF: ['Arquitectura', 'Cubiertas'], IFCSTAIR: ['Arquitectura', 'Escaleras'], IFCSTAIRFLIGHT: ['Arquitectura', 'Escaleras'],
  IFCRAMP: ['Arquitectura', 'Rampas'], IFCRAMPFLIGHT: ['Arquitectura', 'Rampas'], IFCRAILING: ['Arquitectura', 'Barandas'],
  IFCFURNISHINGELEMENT: ['Arquitectura', 'Mobiliario'], IFCFURNITURE: ['Arquitectura', 'Mobiliario'], IFCPLATE: ['Arquitectura', 'Paneles'],
  IFCSLAB: ['Estructura', 'Losas y pisos'], IFCCOLUMN: ['Estructura', 'Columnas'], IFCBEAM: ['Estructura', 'Vigas'],
  IFCFOOTING: ['Estructura', 'Cimentación'], IFCPILE: ['Estructura', 'Cimentación'], IFCMEMBER: ['Estructura', 'Elementos metálicos'],
  IFCREINFORCINGBAR: ['Estructura', 'Armaduras'], IFCREINFORCINGMESH: ['Estructura', 'Armaduras'], IFCTENDON: ['Estructura', 'Armaduras'],
  IFCPIPESEGMENT: ['Hidrosanitario', 'Tuberías'], IFCPIPEFITTING: ['Hidrosanitario', 'Accesorios de tubería'], IFCVALVE: ['Hidrosanitario', 'Válvulas'],
  IFCSANITARYTERMINAL: ['Hidrosanitario', 'Aparatos sanitarios'], IFCWASTETERMINAL: ['Hidrosanitario', 'Desagües'], IFCTANK: ['Hidrosanitario', 'Tanques'],
  IFCPUMP: ['Hidrosanitario', 'Bombas'], IFCFIRESUPPRESSIONTERMINAL: ['Hidrosanitario', 'Contra incendios'], IFCINTERCEPTOR: ['Hidrosanitario', 'Desagües'],
  IFCCABLECARRIERSEGMENT: ['Eléctrico', 'Bandejas y tuberías eléctricas'], IFCCABLECARRIERFITTING: ['Eléctrico', 'Bandejas y tuberías eléctricas'],
  IFCCABLESEGMENT: ['Eléctrico', 'Cables'], IFCCABLEFITTING: ['Eléctrico', 'Cables'], IFCLIGHTFIXTURE: ['Eléctrico', 'Luminarias'], IFCLAMP: ['Eléctrico', 'Luminarias'],
  IFCOUTLET: ['Eléctrico', 'Tomacorrientes'], IFCSWITCHINGDEVICE: ['Eléctrico', 'Interruptores'], IFCELECTRICDISTRIBUTIONBOARD: ['Eléctrico', 'Tableros'],
  IFCELECTRICAPPLIANCE: ['Eléctrico', 'Equipos eléctricos'], IFCTRANSFORMER: ['Eléctrico', 'Transformador y generador'], IFCELECTRICGENERATOR: ['Eléctrico', 'Transformador y generador'],
  IFCJUNCTIONBOX: ['Eléctrico', 'Cajas'], IFCPROTECTIVEDEVICE: ['Eléctrico', 'Protecciones'],
  IFCCOMMUNICATIONSAPPLIANCE: ['Electrónico', 'Equipos de datos y comunicación'], IFCAUDIOVISUALAPPLIANCE: ['Electrónico', 'Audio y video'],
  IFCALARM: ['Electrónico', 'Alarmas'], IFCSENSOR: ['Electrónico', 'Sensores'], IFCFIRESUPPRESSIONTERMINALTYPE: ['Hidrosanitario', 'Contra incendios'],
  IFCDUCTSEGMENT: ['Mecánico', 'Ductos'], IFCDUCTFITTING: ['Mecánico', 'Ductos'], IFCAIRTERMINAL: ['Mecánico', 'Rejillas y difusores'],
  IFCUNITARYEQUIPMENT: ['Mecánico', 'Equipos'], IFCFAN: ['Mecánico', 'Ventiladores'], IFCCHILLER: ['Mecánico', 'Equipos'], IFCBOILER: ['Mecánico', 'Equipos'],
  IFCFLOWTERMINAL: ['Instalaciones', 'Terminales'], IFCFLOWSEGMENT: ['Instalaciones', 'Conductos'], IFCFLOWFITTING: ['Instalaciones', 'Accesorios'],
  IFCDISTRIBUTIONFLOWELEMENT: ['Instalaciones', 'Elementos'], IFCFLOWCONTROLLER: ['Instalaciones', 'Controles'], IFCENERGYCONVERSIONDEVICE: ['Instalaciones', 'Equipos'],
  IFCSITE: ['Terreno y exteriores', 'Terreno'], IFCGEOGRAPHICELEMENT: ['Terreno y exteriores', 'Terreno y vegetación'],
  IFCCIVILELEMENT: ['Terreno y exteriores', 'Obras exteriores'], IFCBUILDINGELEMENTPROXY: ['Otros', 'Elementos genéricos']
};
const OCULTOS = new Set(['IFCSPACE', 'IFCOPENINGELEMENT', 'IFCANNOTATION', 'IFCGRID', 'IFCVIRTUALELEMENT']);

let api = null;
onmessage = async (e) => {
  const { buf, disciplina, origen } = e.data;
  try {
    if (!api) { api = new WebIFC.IfcAPI(); api.SetWasmPath('./'); await api.Init(); }
    postMessage({ fase: 'Leyendo el modelo…', p: 0 });
    const id = api.OpenModel(new Uint8Array(buf), { COORDINATE_TO_ORIGIN: false, CIRCLE_SEGMENTS: 12 });
    let o = origen || null;
    const grupos = new Map(); let min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
    const tipos = new Map(), nombreTipo = (c) => { if (!tipos.has(c)) tipos.set(c, String(api.GetNameFromTypeCode(c) || '').toUpperCase()); return tipos.get(c); };
    let ultimo = 0, elementos = 0;
    api.StreamAllMeshes(id, (mesh, i, total) => {
      const tipo = nombreTipo(api.GetLineType(id, mesh.expressID));
      if (OCULTOS.has(tipo)) return;
      let [disc, cat] = CATEGORIAS[tipo] || ['Otros', tipo.replace(/^IFC/, '').toLowerCase()];
      if (disciplina && disc !== 'Terreno y exteriores') disc = disciplina;     // el nombre del archivo manda (ARQ-, EST-, HID-…)
      elementos++;
      const pgs = mesh.geometries;
      for (let k = 0; k < pgs.size(); k++) {
        const pg = pgs.get(k), c = pg.color, m = pg.flatTransformation;
        const g = api.GetGeometry(id, pg.geometryExpressID);
        const v = api.GetVertexArray(g.GetVertexData(), g.GetVertexDataSize()), ix = api.GetIndexArray(g.GetIndexData(), g.GetIndexDataSize());
        const col = [Math.round(c.x * 255), Math.round(c.y * 255), Math.round(c.z * 255), Math.round(c.w * 100) / 100];
        const clave = disc + '|' + cat + '|' + col.join(',');
        if (!grupos.has(clave)) grupos.set(clave, { disc, cat, col, pos: [], nor: [], idx: [], nv: 0, ni: 0, n: 0 });
        const G = grupos.get(clave), base = G.nv, nv = v.length / 6;
        if (!o) o = [Math.round(m[12]), Math.round(m[13]), Math.round(m[14])];   // origen provisional (doble precisión)
        const P = new Float32Array(nv * 3), Nn = new Int8Array(nv * 3), I = new Uint32Array(ix.length);
        for (let j = 0, q = 0; j < v.length; j += 6, q += 3) {
          const x = v[j], y = v[j + 1], z = v[j + 2], nx = v[j + 3], ny = v[j + 4], nz = v[j + 5];
          const X = m[0] * x + m[4] * y + m[8] * z + m[12] - o[0], Y = m[1] * x + m[5] * y + m[9] * z + m[13] - o[1], Z = m[2] * x + m[6] * y + m[10] * z + m[14] - o[2];
          P[q] = X; P[q + 1] = Y; P[q + 2] = Z;
          Nn[q] = Math.round(Math.max(-1, Math.min(1, m[0] * nx + m[4] * ny + m[8] * nz)) * 127);
          Nn[q + 1] = Math.round(Math.max(-1, Math.min(1, m[1] * nx + m[5] * ny + m[9] * nz)) * 127);
          Nn[q + 2] = Math.round(Math.max(-1, Math.min(1, m[2] * nx + m[6] * ny + m[10] * nz)) * 127);
          if (X < min[0]) min[0] = X; if (Y < min[1]) min[1] = Y; if (Z < min[2]) min[2] = Z;
          if (X > max[0]) max[0] = X; if (Y > max[1]) max[1] = Y; if (Z > max[2]) max[2] = Z;
        }
        for (let j = 0; j < ix.length; j++) I[j] = ix[j] + base;
        G.pos.push(P); G.nor.push(Nn); G.idx.push(I); G.nv += nv; G.ni += ix.length;
        G.n++; g.delete();
      }
      if (i - ultimo > 150) { ultimo = i; postMessage({ fase: 'Leyendo el modelo…', p: i / total }); }
    });
    api.CloseModel(id);
    if (!grupos.size) throw new Error('El archivo no tiene geometría visible');
    const out = [], transfer = [];
    const unir = (lista, Tipo, total) => { const r = new Tipo(total); let k = 0; for (const a of lista) { r.set(a, k); k += a.length; } return r; };
    for (const G of grupos.values()) {
      const pos = unir(G.pos, Float32Array, G.nv * 3), nor = unir(G.nor, Int8Array, G.nv * 3);
      const i32 = G.nv > 65535, idx = unir(G.idx, i32 ? Uint32Array : Uint16Array, G.ni);
      G.pos = G.nor = G.idx = null;
      out.push({ disc: G.disc, cat: G.cat, col: G.col, n: G.n, pos: pos.buffer, nor: nor.buffer, idx: idx.buffer, i32 });
      transfer.push(pos.buffer, nor.buffer, idx.buffer);
    }
    postMessage({ ok: true, grupos: out, origen: o, min, max, elementos }, transfer);
  } catch (err) { postMessage({ error: (err && err.message) || String(err) }); }
};
