// ==========================================
// 1. LÓGICA DE VOCABULARIO
// ==========================================

window.appLoaded = true;

function norm(s) {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');
}

// ==========================================
// 0. ROMAJI (búsqueda) — bloque completo
// ==========================================
const ROMAJI_BASE = {
  'あ':'a','い':'i','う':'u','え':'e','お':'o',
  'か':'ka','き':'ki','く':'ku','け':'ke','こ':'ko',
  'さ':'sa','し':'shi','す':'su','せ':'se','そ':'so',
  'た':'ta','ち':'chi','つ':'tsu','て':'te','と':'to',
  'な':'na','に':'ni','ぬ':'nu','ね':'ne','の':'no',
  'は':'ha','ひ':'hi','ふ':'fu','へ':'he','ほ':'ho',
  'ま':'ma','み':'mi','む':'mu','め':'me','も':'mo',
  'や':'ya','ゆ':'yu','よ':'yo',
  'ら':'ra','り':'ri','る':'ru','れ':'re','ろ':'ro',
  'わ':'wa','ゐ':'i','ゑ':'e','を':'o','ん':'n',
  'が':'ga','ぎ':'gi','ぐ':'gu','げ':'ge','ご':'go',
  'ざ':'za','じ':'ji','ず':'zu','ぜ':'ze','ぞ':'zo',
  'だ':'da','ぢ':'ji','づ':'zu','で':'de','ど':'do',
  'ば':'ba','び':'bi','ぶ':'bu','べ':'be','ぼ':'bo',
  'ぱ':'pa','ぴ':'pi','ぷ':'pu','ぺ':'pe','ぽ':'po','ゔ':'vu'
};
const ROMAJI_YOON = {
  'きゃ':'kya','きゅ':'kyu','きょ':'kyo',
  'しゃ':'sha','しゅ':'shu','しょ':'sho','しぇ':'she',
  'ちゃ':'cha','ちゅ':'chu','ちょ':'cho','ちぇ':'che',
  'にゃ':'nya','にゅ':'nyu','にょ':'nyo',
  'ひゃ':'hya','ひゅ':'hyu','ひょ':'hyo',
  'みゃ':'mya','みゅ':'myu','みょ':'myo',
  'りゃ':'rya','りゅ':'ryu','りょ':'ryo',
  'ぎゃ':'gya','ぎゅ':'gyu','ぎょ':'gyo',
  'じゃ':'ja','じゅ':'ju','じょ':'jo','じぇ':'je',
  'ぢゃ':'ja','ぢゅ':'ju','ぢょ':'jo',
  'びゃ':'bya','びゅ':'byu','びょ':'byo',
  'ふぁ':'fa','ふぃ':'fi','ふぇ':'fe','ふぉ':'fo','ふゅ':'fyu',
  'てぃ':'ti','でぃ':'di','とぅ':'tu','どぅ':'du',
  'うぃ':'wi','うぇ':'we','うぉ':'wo',
  'ゔぁ':'va','ゔぃ':'vi','ゔぇ':'ve','ゔぉ':'vo'
};
const ROMAJI_SMALL = {'ぁ':'a','ぃ':'i','ぅ':'u','ぇ':'e','ぉ':'o','ゃ':'ya','ゅ':'yu','ょ':'yo','ゎ':'wa'};

function kataToHira(s) {
  let out = '';
  for (const ch of String(s || '')) {
    const c = ch.codePointAt(0);
    out += (c >= 0x30A1 && c <= 0x30F6) ? String.fromCharCode(c - 0x60) : ch;
  }
  return out;
}

// Kana -> Hepburn. Kanji y signos se DESCARTAN (no se conservan).
function kanaToRomaji(input) {
  const s = kataToHira(input);
  let out = '', i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (ch === 'っ') {
      const nxt = ROMAJI_YOON[s.substr(i + 1, 2)] || ROMAJI_BASE[s[i + 1]] || '';
      if (nxt && !'aiueo'.includes(nxt[0])) out += nxt.startsWith('ch') ? 't' : nxt[0];
      i++; continue;
    }
    if (ch === 'ー') {
      const last = out[out.length - 1];
      if (last && 'aiueo'.includes(last)) out += last;
      i++; continue;
    }
    const pair = s.substr(i, 2);
    if (ROMAJI_YOON[pair]) { out += ROMAJI_YOON[pair]; i += 2; continue; }
    if (ROMAJI_BASE[ch])   { out += ROMAJI_BASE[ch];   i++;   continue; }
    if (ROMAJI_SMALL[ch])  { out += ROMAJI_SMALL[ch];  i++;   continue; }
    i++; // desconocido: fuera
  }
  return out;
}

// Query ASCII del usuario: NO pasa por el conversor kana.
function claveQuery(s) {
  const r = String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  return r.replace(/ou|oo|uu|aa|ii|ee/g, m => m[0]);
}

function claveCampo(s) {
  return claveQuery(kanaToRomaji(s));
}

function claveCampoGramatica(texto) {
  const kana = texto.replace(/[^\u3040-\u30ff\u31f0-\u31ff\u4e00-\u9faf]/g, '');
  return claveQuery(kanaToRomaji(kana));
}

function coincideGramatica(uso, query, qRomaji, usarRomaji) {
  const coincideTexto =
  norm(uso.patron).includes(query) ||
  norm(uso.significado).includes(query) ||
  norm(uso.forma).includes(query) ||
  (uso.explicacion && norm(uso.explicacion).includes(query));

  if (!usarRomaji) return coincideTexto;

  const idx = getGramIndex().find(i => i.uso === uso);
  return coincideTexto || (idx && idx.romaji.some(r => r.includes(qRomaji)));
}

let _gramIndex = null;
function getGramIndex() {
  if (_gramIndex) return _gramIndex;
  _gramIndex = [];

  GRAMATICA.forEach((cat, catIdx) => {
    cat.subcategorias.forEach((subcat, subIdx) => {
      subcat.usos.forEach(uso => {
        const romajiCampos = [];

        // Indexar patron
        const rPatron = claveCampoGramatica(uso.patron);
        if (rPatron) romajiCampos.push(rPatron);

        // Indexar forma
        const rForma = claveCampoGramatica(uso.forma);
        if (rForma && romajiCampos.indexOf(rForma) === -1) romajiCampos.push(rForma);

        // Indexar explicacion
        if (uso.explicacion) {
          const rExp = claveCampoGramatica(uso.explicacion);
          if (rExp && romajiCampos.indexOf(rExp) === -1) romajiCampos.push(rExp);
        }

        _gramIndex.push({
          uso: uso,
          catIdx: catIdx,
          subIdx: subIdx,
          romaji: romajiCampos,
          textoCompleto: norm([
            uso.patron,
            uso.significado,
            uso.forma,
            uso.explicacion || ''
          ].join(' '))
        });
      });
    });
  });

  return _gramIndex;
}

let _vocabIndex = null;
function getVocabIndex() {
  if (_vocabIndex && _vocabIndex.length === VOCABULARIO.length) return _vocabIndex;
  _vocabIndex = VOCABULARIO.map(item => {
    const lecturas = item.lecturas || [];
    const campos = [item.palabra].concat(lecturas.map(l => l.lectura));
    const romaji = [];
    campos.forEach(c => {
      const k = claveCampo(c);
      if (k && romaji.indexOf(k) === -1) romaji.push(k);
    });
      return {
        item: item,
        kana: norm(campos.filter(Boolean).join(' ')),
                                es: norm(lecturas.map(l => l.traduccion).filter(Boolean).join(' ')),
                                romaji: romaji
      };
  });
  return _vocabIndex;
}

let tipoFiltroActivo = 'todos';

function setFiltroTipo(tipo, btn) {
  tipoFiltroActivo = tipo;
  // Actualizar estilos de los botones
  document.querySelectorAll('.vocab-type-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  // Volver a renderizar
  renderVocabulario();
}

function renderVocabulario() {
  const listContainer = document.getElementById('vocabList');
  if (!listContainer) return;

  if (typeof VOCABULARIO === 'undefined') {
    listContainer.innerHTML = `<div class="construction-msg"><h2>Error</h2><p>No se encontró datos_vocabulario.js</p></div>`;
    return;
  }

  const query = norm(document.getElementById('searchInput').value || '').trim();
  const levelFilter = document.getElementById('levelFilter').value;

  // Mostrar/ocultar botón de borrar búsqueda
  const clearBtn = document.getElementById('vocabClearBtn');
  if (clearBtn) clearBtn.style.display = query.length > 0 ? 'block' : 'none';

  // Japonés escrito en kana: mínimo 2 caracteres (evita partícula suelta)
  const MIN_KANA = 2;
  const hayKana   = /[\u3040-\u30ff\u31f0-\u31ff]/.test(query);
  const asciiPuro = /^[a-z0-9]+$/.test(query);
  const qRomaji   = asciiPuro ? claveQuery(query) : '';
  // Romaji: basta UNA vocal (una mora). "ga" vale, "g" no.
  const usarKana   = hayKana && query.length >= MIN_KANA;
  const usarRomaji = asciiPuro && /[aeiou]/.test(qRomaji);

  const filtrados = getVocabIndex().filter(e => {
    const item = e.item;
    if (levelFilter && !item.lecturas.some(l => l.nivel === levelFilter)) return false;
    if (tipoFiltroActivo !== 'todos' && item.tipo !== tipoFiltroActivo) return false;
    if (!query) return true;

    if (e.es.includes(query)) return true;                 // español: 1 carácter
    if (norm(item.palabra).includes(query)) return true;   // kanji: 1 carácter
    if (usarKana && e.kana.includes(query)) return true;   // kana: >= 2
    if (usarRomaji && e.romaji.some(r => r.includes(qRomaji))) return true;
    return false;
  }).map(e => e.item);

  if (filtrados.length === 0) {
    listContainer.innerHTML = `<div class="construction-msg"><h2>Sin resultados</h2></div>`;
    return;
  }

  let html = '';
  window.VOCAB_FILTRADO = filtrados;

  filtrados.forEach((item, index) => {
    const isVerb = item.tipo === 'verbo';
    const typeLabel = item.tipo.replace('_', ' ').toUpperCase();
    const mainReading = (levelFilter && item.lecturas.find(l => l.nivel === levelFilter)) || item.lecturas[0];

    html += `
    <div class="vocab-item">
    <div class="vocab-info">
    <span class="vocab-word">${item.palabra}</span>
    <span class="vocab-reading">${mainReading.lectura}</span>
    <span class="vocab-trans">${mainReading.traduccion}</span>
    </div>
    <div class="vocab-meta">
    <span class="vocab-type ${isVerb ? 'type-verb' : ''}">${typeLabel} ${isVerb && item.grupo ? '(G' + item.grupo + ')' : ''}</span>
    <span class="vocab-level">${mainReading.nivel}</span>
    ${isVerb ? `<button class="verb-btn" onclick="abrirModal(${index})">Ver formas ↗</button>` : ''}
    </div>
    </div>
    `;
  });

  listContainer.innerHTML = html;
}

function abrirModal(index) {
  const verbo = window.VOCAB_FILTRADO[index];
  if (!verbo || !verbo.conjugaciones) return;

  const modalId = `modal-dinamico`;
  const oldModal = document.getElementById(modalId);
  if (oldModal) oldModal.remove();

  const mainReading = verbo.lecturas[0];

  const modalHTML = `
  <div class="modal-overlay active" id="${modalId}" onclick="if(event.target===this) cerrarModal('${modalId}')">
  <div class="modal-content" role="dialog" aria-modal="true">
  <div class="modal-header">
  <div>
  <div class="modal-title">${verbo.palabra} (${mainReading.lectura})</div>
  <div class="modal-subtitle">${mainReading.traduccion} — ${verbo.transitivo ? 'Transitivo' : 'Intransitivo'}</div>
  </div>
  <button class="modal-close" aria-label="Cerrar" onclick="cerrarModal('${modalId}')">✕</button>
  </div>
  <div class="modal-body">
  <table class="conj-table">
  <tr><td class="conj-label">Indicativa:</td><td class="conj-val">${verbo.conjugaciones.indicativa}</td></tr>
  <tr><td class="conj-label">Progresiva:</td><td class="conj-val">${verbo.conjugaciones.progresiva}</td></tr>
  <tr><td class="conj-label">Pasada:</td><td class="conj-val">${verbo.conjugaciones.pasada}</td></tr>
  <tr><td class="conj-label">Negativa:</td><td class="conj-val">${verbo.conjugaciones.negativa}</td></tr>
  <tr><td class="conj-label">Imperativa:</td><td class="conj-val">${verbo.conjugaciones.imperativa}</td></tr>
  <tr><td class="conj-label">Potencial:</td><td class="conj-val">${verbo.conjugaciones.potencial}</td></tr>
  <tr><td class="conj-label">Condicional:</td><td class="conj-val">${verbo.conjugaciones.condicional}</td></tr>
  <tr><td class="conj-label">Volitiva:</td><td class="conj-val">${verbo.conjugaciones.volitiva}</td></tr>
  ${verbo.pareja ? `<tr><td class="conj-label conj-label-accent">Pareja:</td><td class="conj-val">${verbo.pareja}</td></tr>` : ''}
  </table>
  </div>
  </div>
  </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHTML);
  document.body.style.overflow = 'hidden';
}

function limpiarBusquedaVocabulario() {
  document.getElementById('searchInput').value = '';
  renderVocabulario();
}

function cerrarModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.remove();
    document.body.style.overflow = '';
  }
}

function manejarEscape(e) {
  if (e.key !== 'Escape') return;

  // 1. Si hay un modal abierto, lo cerramos
  const modalAbierto = document.getElementById('modal-dinamico');
  if (modalAbierto) {
    cerrarModal('modal-dinamico');
    return;
  }

  // 2. Si el foco está en el buscador de vocabulario y hay texto, lo limpiamos
  const inputVocab = document.getElementById('searchInput');
  if (document.activeElement === inputVocab && inputVocab.value.length > 0) {
    limpiarBusquedaVocabulario();
    return;
  }

  // 3. Si el foco está en el buscador de gramática y hay texto, lo limpiamos
  const inputGram = document.getElementById('gramSearchInput');
  if (document.activeElement === inputGram && inputGram.value.length > 0) {
    limpiarBusquedaGramatica();
    return;
  }
}

const EXC_G1_COMO_G2 = [
  ['帰る', 'かえる'], ['入る', 'はいる'], ['切る', 'きる'], ['走る', 'はしる'],
['知る', 'しる'], ['減る', 'へる'], ['要る', 'いる']
];
const EXC_PAREJAS = [
  { g1: ['帰る', 'かえる'], g2: ['変える'] },
{ g1: ['切る', 'きる'],   g2: ['着る'] }
];
const EXC_FORMAS = {
  te:         { titulo: 'forma て',     g1: s => s + 'って',   g2: s => s + 'て' },
  masu:       { titulo: 'forma ます',   g1: s => s + 'ります', g2: s => s + 'ます' },
  masuPasado: { titulo: 'forma ました', g1: s => s + 'りました', g2: s => s + 'ました' },
  nai:        { titulo: 'forma ない',   g1: s => s + 'らない', g2: s => s + 'ない' },
  ta:         { titulo: 'forma た',     g1: s => s + 'った',   g2: s => s + 'た' }
};
const stem = v => v.slice(0, -1);

function abrirExcepciones(clave) {
  const cfg = EXC_FORMAS[clave];
  if (!cfg) return;
  const modalId = 'modal-dinamico';
  const old = document.getElementById(modalId);
  if (old) old.remove();

  const fila = (a, b) => `<tr><td class="conj-label">${a}</td><td class="conj-val">${b}</td></tr>`;
  const verbos = EXC_G1_COMO_G2.map(([k, r]) => fila(`${k} (${r})`, cfg.g1(stem(k)))).join('');
  const parejas = EXC_PAREJAS.map(p => fila(
    `${p.g1[0]} / ${p.g2[0]} (${p.g1[1]})`,
                                            `${cfg.g1(stem(p.g1[0]))} / ${cfg.g2(stem(p.g2[0]))}`
  )).join('');

  document.body.insertAdjacentHTML('beforeend', `
  <div class="modal-overlay active" id="${modalId}" onclick="if(event.target===this) cerrarModal('${modalId}')">
  <div class="modal-content" role="dialog" aria-modal="true">
  <div class="modal-header">
  <div>
  <div class="modal-title">Excepciones · ${cfg.titulo}</div>
  <div class="modal-subtitle">Parecen Grupo 2, pero son Grupo 1: aplica la regla del Grupo 1</div>
  </div>
  <button class="modal-close" aria-label="Cerrar" onclick="cerrarModal('${modalId}')">✕</button>
  </div>
  <div class="modal-body">
  <table class="conj-table">
  ${verbos}
  <tr><td colspan="2" class="conj-label conj-section">Parejas que se confunden (Grupo 1 / Grupo 2)</td></tr>
  ${parejas}
  </table>
  </div>
  </div>
  </div>`);
  document.body.style.overflow = 'hidden';
}

function filterVocab() {
  renderVocabulario();
}

// ==========================================
// 2. LÓGICA DE GRAMÁTICA (Acordeón + Buscador)
// ==========================================

let catActiva = 0;
let subcatActiva = 0;
let modoBusqueda = false;
let estadoPrevioBusqueda = null;

function renderGramaticaSidebar() {
  const sidebar = document.getElementById('gramSidebar');
  if (!sidebar) return;

  if (typeof GRAMATICA === 'undefined') {
    sidebar.innerHTML = '<div class="side-msg side-error">Error: datos_gramatica.js no cargado.</div>';
    return;
  }

  let html = '';

  GRAMATICA.forEach((cat, catIndex) => {
    html += `
    <div class="main-cat" id="cat-title-${catIndex}" onclick="toggleCategoria(${catIndex})">
    <span>${cat.categoria}</span>
    <span class="cat-icon">▶</span>
    </div>`;

    html += `<div class="subcat-container" id="subcat-container-${catIndex}">`;

    cat.subcategorias.forEach((subcat, subIndex) => {
      html += `
      <div class="sub-cat" id="subcat-${catIndex}-${subIndex}"
      onclick="mostrarSubcategoria(${catIndex}, ${subIndex}); entrarDetalle()">
      ${subcat.nombre}
      </div>`;
    });
    html += `</div>`;
  });
  sidebar.innerHTML = html;
}

function toggleCategoria(catIndex) {
  const container = document.getElementById(`subcat-container-${catIndex}`);
  const title = document.getElementById(`cat-title-${catIndex}`);

  const isHidden = !container.classList.contains('open');

  // Cerrar todas
  GRAMATICA.forEach((_, i) => {
    document.getElementById(`subcat-container-${i}`).classList.remove('open');
    document.getElementById(`cat-title-${i}`).classList.remove('open');
  });

  if (isHidden) {
    container.classList.add('open');
    title.classList.add('open');
    catActiva = catIndex;

    if (GRAMATICA[catIndex].subcategorias.length > 0) {
      mostrarSubcategoria(catIndex, 0);
    }
  } else {
    catActiva = -1;
    subcatActiva = -1;
    document.getElementById('gramHeader').style.display = 'none';
    document.getElementById('gramRulesList').innerHTML = '<div class="construction-msg"><h2>Selecciona un tema</h2><p>A la izquierda tienes los conceptos gramaticales.</p></div>';
  }
}

function mostrarSubcategoria(catIndex, subIndex) {
  if (!modoBusqueda && catActiva !== catIndex) {
    toggleCategoria(catIndex);
  }

  catActiva = catIndex;
  subcatActiva = subIndex;

  // Resaltar en sidebar
  document.querySelectorAll('.sub-cat').forEach(el => el.classList.remove('active'));

  const activeBtn = document.getElementById(`subcat-${catIndex}-${subIndex}`) || document.getElementById(`search-subcat-${catIndex}-${subIndex}`);
  if (activeBtn) activeBtn.classList.add('active');

  const cat = GRAMATICA[catIndex];
  const subcat = cat.subcategorias[subIndex];

  document.getElementById('gramHeader').style.display = 'block';
  document.getElementById('gramSubcategoryTitle').textContent = subcat.nombre;

  const content = document.getElementById('gramRulesList');
  let html = '';

  const query = document.getElementById('gramSearchInput').value.toLowerCase().trim();

  subcat.usos.forEach(uso => {
    if (modoBusqueda && query !== '') {
      const asciiPuro = /^[a-z0-9]+$/.test(query);
      const qRomaji   = asciiPuro ? claveQuery(query) : '';
      const usarRomaji = asciiPuro && /[aeiou]/.test(qRomaji);
      if (!coincideGramatica(uso, query, qRomaji, usarRomaji)) return;
    }

    html += htmlFicha(uso, true);
  });

  if (html === '') {
    html = '<div class="rules-empty">No hay reglas que coincidan con la búsqueda.</div>';
  }

  content.innerHTML = html;
}

function filtrarGramatica() {
  const query = document.getElementById('gramSearchInput').value.toLowerCase().trim();
  const clearBtn = document.getElementById('gramClearBtn');
  const sidebar = document.getElementById('gramSidebar');

  clearBtn.style.display = query.length > 0 ? 'block' : 'none';

  if (!query) {
    modoBusqueda = false;
    renderGramaticaSidebar();
    const prev = estadoPrevioBusqueda;
    estadoPrevioBusqueda = null;
    if (prev && prev.cat !== -1) {
      toggleCategoria(prev.cat);
      mostrarSubcategoria(prev.cat, prev.sub);
    } else if (catActiva !== -1) toggleCategoria(catActiva);
    return;
  }

  if (!modoBusqueda) estadoPrevioBusqueda = { cat: catActiva, sub: subcatActiva };
  modoBusqueda = true;
  let html = '';
  let primerResultadoCat = -1;
  let primerResultadoSub = -1;

  GRAMATICA.forEach((cat, catIndex) => {
    let catHtml = '';
    let catHasResults = false;

    cat.subcategorias.forEach((subcat, subIndex) => {
      const asciiPuro = /^[a-z0-9]+$/.test(query);
      const qRomaji   = asciiPuro ? claveQuery(query) : '';
      const usarRomaji = asciiPuro && /[aeiou]/.test(qRomaji);

      const usosFiltrados = subcat.usos.filter(uso =>
      coincideGramatica(uso, query, qRomaji, usarRomaji)
      );

      if (usosFiltrados.length > 0) {
        catHasResults = true;
        if (primerResultadoCat === -1) {
          primerResultadoCat = catIndex;
          primerResultadoSub = subIndex;
        }

        if (catHtml === '') {
          catHtml += `<div class="search-cat">${cat.categoria}</div>`;
        }

        catHtml += `
        <div class="sub-cat" id="search-subcat-${catIndex}-${subIndex}"
        onclick="mostrarSubcategoria(${catIndex}, ${subIndex}); entrarDetalle()">
        ${subcat.nombre} <span class="sub-count">(${usosFiltrados.length})</span>
        </div>
        `;
      }
    });

    if (catHasResults) html += catHtml;
  });

    if (html === '') {
      sidebar.innerHTML = '<div class="side-msg">No se encontraron reglas.</div>';
      document.getElementById('gramHeader').style.display = 'none';
      document.getElementById('gramRulesList').innerHTML = '';
      return;
    }

    sidebar.innerHTML = html;

    if (primerResultadoCat !== -1) {
      mostrarSubcategoria(primerResultadoCat, primerResultadoSub);
    }
}

function limpiarBusquedaGramatica() {
  document.getElementById('gramSearchInput').value = '';
  filtrarGramatica();
}

function entrarDetalle() {
  document.getElementById('gramLayout').classList.add('detalle');
  document.getElementById('gramContent').scrollTop = 0;
}

function volverALista() {
  document.getElementById('gramLayout').classList.remove('detalle');
}

function cambiarTema(valor) {
  const root = document.documentElement;
  if (valor === 'light' || valor === 'dark') root.dataset.theme = valor;
  else delete root.dataset.theme;
  try {
    if (valor === 'light' || valor === 'dark') localStorage.setItem('tema', valor);
    else localStorage.removeItem('tema');
  } catch (e) {}
}

function furigana(texto) {
  return texto.replace(/([\u3400-\u9fff々]+)\[([^\]]+)\]/g, '<ruby>$1<rt>$2</rt></ruby>');
}

function aplicarFurigana(activo) {
  document.getElementById('panel-gramatica').classList.toggle('sin-furigana', !activo);
  const btn = document.getElementById('furiganaBtn');
  if (btn) btn.textContent = 'Furigana: ' + (activo ? 'sí' : 'no');
}

function cambiarFurigana() {
  const activo = document.getElementById('panel-gramatica').classList.contains('sin-furigana');
  aplicarFurigana(activo);
  try { localStorage.setItem('furigana', activo ? 'on' : 'off'); } catch (e) {}
}

// ==========================================
// COMPARATIVAS
// ==========================================

const listaComparativas = () => (typeof COMPARATIVAS === 'undefined' ? [] : COMPARATIVAS);

function buscarUso(id) {
  return GRAMATICA.flatMap(c => c.subcategorias).flatMap(s => s.usos).find(u => u.id === id);
}

function htmlFicha(uso, conEnlaces) {
  const enlaces = !conEnlaces ? '' : listaComparativas().map((g, n) =>
    g.filas.some(f => f.id === uso.id)
      ? `<button class="cmp-link" onclick="modalComparativa(${n})">⇄ Comparar: ${g.titulo}</button>` : '').join('');

  return `
    <div class="rule-card">
      <h3 class="rule-pattern">${uso.patron}</h3>
      <div class="rule-meaning">${uso.significado}</div>
      <div class="rule-form"><strong>Forma:</strong> <span>${uso.forma}</span></div>
      <div class="rule-explain">${uso.explicacion}</div>
      <div class="rule-examples">
        <div class="rule-examples-title">Ejemplos</div>
        ${uso.ejemplos.map(e => `
        <div class="rule-example">
          <div class="rule-example-jp">${furigana(e.jp)}</div>
          <div class="rule-example-es">${e.es}</div>
        </div>`).join('')}
      </div>
      ${uso.excepciones ? `<div class="rule-note"><strong>Excepciones:</strong> ${uso.excepciones}</div>` : ''}
      ${uso.errores ? `<div class="rule-note"><strong>Errores típicos:</strong> ${uso.errores}</div>` : ''}
      ${enlaces}
    </div>`;
}

// {texto} en un ejemplo de comparativa = parte resaltada
const resaltar = jp => furigana(jp).replace(/\{([^{}]+)\}/g, '<mark class="cmp-mark">$1</mark>');

function cambiarVista(n, enModal, esquema) {
  const destino = enModal ? '#modal-dinamico .modal-body' : '#gramRulesList';
  document.querySelector(destino).innerHTML = htmlComparativa(n, enModal, esquema);
  if (!enModal) actualizarBotonVista(n, esquema);
}

// Botón único de la cabecera: solo en grupos con esquema
function actualizarBotonVista(n, esquema) {
  const btn = document.getElementById('cmpVistaBtn');
  btn.style.display = listaComparativas()[n].filas.some(f => f.flujo || f.dibujo) ? 'block' : 'none';
  btn.textContent = esquema ? 'Vista tabla' : 'Vista visual';
  btn.onclick = () => cambiarVista(n, false, !esquema);
}

const DIBUJOS = {
  "toki-ru": ["V-る とき: antes de llegar", "<svg viewBox=\"0 0 360 90\" role=\"img\"><line x1=\"10\" y1=\"50\" x2=\"345\" y2=\"50\" stroke=\"var(--text-muted)\" stroke-width=\"2\" /><path d=\"M352 50l-10 -6v12z\" fill=\"var(--text-muted)\"/><circle cx=\"230\" cy=\"50\" r=\"7\" fill=\"var(--text-muted)\"/><text x=\"230\" y=\"75\" text-anchor=\"middle\" fill=\"var(--text-muted)\" font-size=\"14\">llegas a Japón</text><circle cx=\"110\" cy=\"50\" r=\"7\" fill=\"var(--accent-jp)\"/><text x=\"110\" y=\"30\" text-anchor=\"middle\" fill=\"var(--accent-jp)\" font-size=\"14\">compras la cámara</text></svg>"],
  "toki-ta": ["V-た とき: ya allí", "<svg viewBox=\"0 0 360 90\" role=\"img\"><line x1=\"10\" y1=\"50\" x2=\"345\" y2=\"50\" stroke=\"var(--text-muted)\" stroke-width=\"2\" /><path d=\"M352 50l-10 -6v12z\" fill=\"var(--text-muted)\"/><circle cx=\"120\" cy=\"50\" r=\"7\" fill=\"var(--text-muted)\"/><text x=\"120\" y=\"75\" text-anchor=\"middle\" fill=\"var(--text-muted)\" font-size=\"14\">llegas a Japón</text><circle cx=\"250\" cy=\"50\" r=\"7\" fill=\"var(--accent-jp)\"/><text x=\"250\" y=\"30\" text-anchor=\"middle\" fill=\"var(--accent-jp)\" font-size=\"14\">compras la cámara</text></svg>"],
  "toki-teiru": ["V-ている とき: mientras dura", "<svg viewBox=\"0 0 360 90\" role=\"img\"><line x1=\"10\" y1=\"50\" x2=\"345\" y2=\"50\" stroke=\"var(--text-muted)\" stroke-width=\"2\" /><path d=\"M352 50l-10 -6v12z\" fill=\"var(--text-muted)\"/><line x1=\"80\" y1=\"50\" x2=\"290\" y2=\"50\" stroke=\"var(--text-muted)\" stroke-width=\"12\" /><text x=\"185\" y=\"75\" text-anchor=\"middle\" fill=\"var(--text-muted)\" font-size=\"14\">vas en el tren</text><line x1=\"140\" y1=\"36\" x2=\"230\" y2=\"36\" stroke=\"var(--accent-jp)\" stroke-width=\"6\" /><text x=\"185\" y=\"24\" text-anchor=\"middle\" fill=\"var(--accent-jp)\" font-size=\"14\">escuchas música</text></svg>"],
  "ni": ["に: un punto de destino", "<svg viewBox=\"0 0 360 80\" role=\"img\"><line x1=\"30\" y1=\"45\" x2=\"255\" y2=\"45\" stroke=\"var(--text-muted)\" stroke-width=\"2\" /><path d=\"M262 45l-10 -6v12z\" fill=\"var(--text-muted)\"/><circle cx=\"280\" cy=\"45\" r=\"7\" fill=\"var(--accent-jp)\"/><text x=\"280\" y=\"72\" text-anchor=\"middle\" fill=\"var(--text-primary)\" font-size=\"14\">escuela</text></svg>"],
  "de": ["で: la zona donde pasa la acción", "<svg viewBox=\"0 0 360 90\" role=\"img\"><rect x=\"80\" y=\"22\" width=\"200\" height=\"46\" rx=\"8\" fill=\"var(--border)\"/><circle cx=\"140\" cy=\"45\" r=\"7\" fill=\"var(--accent-jp)\"/><circle cx=\"185\" cy=\"35\" r=\"7\" fill=\"var(--accent-jp)\"/><circle cx=\"225\" cy=\"52\" r=\"7\" fill=\"var(--accent-jp)\"/><text x=\"180\" y=\"85\" text-anchor=\"middle\" fill=\"var(--text-primary)\" font-size=\"14\">parque</text></svg>"],
  "wo": ["を: recorrido que la atraviesa", "<svg viewBox=\"0 0 360 90\" role=\"img\"><rect x=\"80\" y=\"22\" width=\"200\" height=\"46\" rx=\"8\" fill=\"var(--border)\"/><path d=\"M30 45C100 5 150 85 200 45S290 40 325 45\" fill=\"none\" stroke=\"var(--accent-jp)\" stroke-width=\"3\" stroke-dasharray=\"7 5\"/><path d=\"M337 45l-10 -6v12z\" fill=\"var(--text-muted)\"/><text x=\"180\" y=\"85\" text-anchor=\"middle\" fill=\"var(--text-primary)\" font-size=\"14\">parque</text></svg>"],
  "e": ["へ: dirección, sin marcar la llegada", "<svg viewBox=\"0 0 360 80\" role=\"img\"><line x1=\"30\" y1=\"45\" x2=\"230\" y2=\"45\" stroke=\"var(--text-muted)\" stroke-width=\"2\" /><path d=\"M238 45l-10 -6v12z\" fill=\"var(--text-muted)\"/><line x1=\"245\" y1=\"45\" x2=\"300\" y2=\"45\" stroke=\"var(--text-muted)\" stroke-width=\"2\" stroke-dasharray=\"3 6\"/><text x=\"315\" y=\"72\" text-anchor=\"middle\" fill=\"var(--text-primary)\" font-size=\"14\">Japón</text></svg>"],
  "teiru-curso": ["ています: acción en curso", "<svg viewBox=\"0 0 360 90\" role=\"img\"><line x1=\"10\" y1=\"45\" x2=\"345\" y2=\"45\" stroke=\"var(--text-muted)\" stroke-width=\"2\" /><path d=\"M352 45l-10 -6v12z\" fill=\"var(--text-muted)\"/><text x=\"230\" y=\"82\" text-anchor=\"middle\" fill=\"var(--text-primary)\" font-size=\"14\">ahora</text><line x1=\"150\" y1=\"45\" x2=\"290\" y2=\"45\" stroke=\"var(--accent-jp)\" stroke-width=\"8\" /><line x1=\"230\" y1=\"10\" x2=\"230\" y2=\"62\" stroke=\"var(--text-primary)\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><text x=\"150\" y=\"25\" text-anchor=\"middle\" fill=\"var(--accent-jp)\" font-size=\"14\">comiendo</text></svg>"],
  "teiru-estado": ["ています: resultado que sigue", "<svg viewBox=\"0 0 360 90\" role=\"img\"><line x1=\"10\" y1=\"45\" x2=\"345\" y2=\"45\" stroke=\"var(--text-muted)\" stroke-width=\"2\" /><path d=\"M352 45l-10 -6v12z\" fill=\"var(--text-muted)\"/><text x=\"230\" y=\"82\" text-anchor=\"middle\" fill=\"var(--text-primary)\" font-size=\"14\">ahora</text><text x=\"90\" y=\"25\" text-anchor=\"middle\" fill=\"var(--text-muted)\" font-size=\"14\">se abre</text><line x1=\"90\" y1=\"45\" x2=\"290\" y2=\"45\" stroke=\"var(--accent-jp)\" stroke-width=\"8\" /><line x1=\"230\" y1=\"10\" x2=\"230\" y2=\"62\" stroke=\"var(--text-primary)\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><circle cx=\"90\" cy=\"45\" r=\"7\" fill=\"var(--text-muted)\"/><text x=\"170\" y=\"25\" text-anchor=\"middle\" fill=\"var(--accent-jp)\" font-size=\"14\">abierta</text></svg>"],
  "tearu": ["てあります: alguien lo dejó así", "<svg viewBox=\"0 0 360 90\" role=\"img\"><line x1=\"10\" y1=\"45\" x2=\"345\" y2=\"45\" stroke=\"var(--text-muted)\" stroke-width=\"2\" /><path d=\"M352 45l-10 -6v12z\" fill=\"var(--text-muted)\"/><text x=\"230\" y=\"82\" text-anchor=\"middle\" fill=\"var(--text-primary)\" font-size=\"14\">ahora</text><text x=\"90\" y=\"25\" text-anchor=\"middle\" fill=\"var(--text-primary)\" font-size=\"14\">alguien la abre</text><line x1=\"90\" y1=\"45\" x2=\"290\" y2=\"45\" stroke=\"var(--accent-jp)\" stroke-width=\"8\" /><line x1=\"230\" y1=\"10\" x2=\"230\" y2=\"62\" stroke=\"var(--text-primary)\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><circle cx=\"90\" cy=\"45\" r=\"7\" fill=\"var(--text-primary)\"/><text x=\"190\" y=\"62\" text-anchor=\"middle\" fill=\"var(--text-muted)\" font-size=\"14\">a propósito</text></svg>"],
  "teoku": ["ておきます: hacer de antemano", "<svg viewBox=\"0 0 360 90\" role=\"img\"><line x1=\"10\" y1=\"45\" x2=\"345\" y2=\"45\" stroke=\"var(--text-muted)\" stroke-width=\"2\" /><path d=\"M352 45l-10 -6v12z\" fill=\"var(--text-muted)\"/><line x1=\"90\" y1=\"10\" x2=\"90\" y2=\"62\" stroke=\"var(--text-primary)\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><text x=\"90\" y=\"82\" text-anchor=\"middle\" fill=\"var(--text-primary)\" font-size=\"14\">ahora</text><circle cx=\"150\" cy=\"45\" r=\"7\" fill=\"var(--accent-jp)\"/><text x=\"150\" y=\"25\" text-anchor=\"middle\" fill=\"var(--accent-jp)\" font-size=\"14\">reservas</text><circle cx=\"290\" cy=\"45\" r=\"7\" fill=\"var(--text-muted)\"/><text x=\"290\" y=\"25\" text-anchor=\"middle\" fill=\"var(--text-muted)\" font-size=\"14\">viaje</text></svg>"],
  "tamama": ["V-た まま: estado que se mantiene", "<svg viewBox=\"0 0 360 90\" role=\"img\"><line x1=\"10\" y1=\"45\" x2=\"345\" y2=\"45\" stroke=\"var(--text-muted)\" stroke-width=\"2\" /><path d=\"M352 45l-10 -6v12z\" fill=\"var(--text-muted)\"/><line x1=\"280\" y1=\"10\" x2=\"280\" y2=\"62\" stroke=\"var(--text-primary)\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><text x=\"280\" y=\"82\" text-anchor=\"middle\" fill=\"var(--text-primary)\" font-size=\"14\">ahora</text><text x=\"90\" y=\"25\" text-anchor=\"middle\" fill=\"var(--text-primary)\" font-size=\"14\">lo enciendes</text><line x1=\"90\" y1=\"45\" x2=\"280\" y2=\"45\" stroke=\"var(--accent-jp)\" stroke-width=\"8\" /><circle cx=\"90\" cy=\"45\" r=\"7\" fill=\"var(--text-primary)\"/><circle cx=\"185\" cy=\"45\" r=\"7\" fill=\"var(--text-muted)\"/><text x=\"185\" y=\"25\" text-anchor=\"middle\" fill=\"var(--text-muted)\" font-size=\"14\">te duermes</text><text x=\"185\" y=\"65\" text-anchor=\"middle\" fill=\"var(--accent-jp)\" font-size=\"14\">sigue encendido</text></svg>"],
  "sonkei": ["尊敬語: elevo al otro", "<svg viewBox=\"0 0 360 150\" role=\"img\"><path d=\"M10 120H190V100H220V80H250V60H340\" stroke=\"var(--text-muted)\" stroke-width=\"2\" fill=\"none\"/><circle cx=\"80\" cy=\"90\" r=\"7\" fill=\"var(--text-muted)\"/><path d=\"M80 97V110M72 102H88M80 110l-7 10M80 110l7 10\" stroke=\"var(--text-muted)\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"80\" y=\"137\" text-anchor=\"middle\" font-size=\"14\" fill=\"var(--text-muted)\">yo</text><circle cx=\"295\" cy=\"30\" r=\"7\" fill=\"var(--accent-jp)\"/><path d=\"M295 37V50M287 42H303M295 50l-7 10M295 50l7 10\" stroke=\"var(--accent-jp)\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"295\" y=\"77\" text-anchor=\"middle\" font-size=\"14\" fill=\"var(--text-muted)\">el otro</text><path d=\"M190 120H345\" stroke=\"var(--text-muted)\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" fill=\"none\"/><text x=\"295\" y=\"137\" text-anchor=\"middle\" font-size=\"12\" fill=\"var(--text-muted)\">suelo</text></svg>"],
  "kenjou": ["謙譲語: me rebajo yo", "<svg viewBox=\"0 0 360 160\" role=\"img\"><path d=\"M350 60H170V80H140V100H110V120H20\" stroke=\"var(--text-muted)\" stroke-width=\"2\" fill=\"none\"/><circle cx=\"65\" cy=\"90\" r=\"7\" fill=\"var(--accent-jp)\"/><path d=\"M65 97V110M57 102H73M65 110l-7 10M65 110l7 10\" stroke=\"var(--accent-jp)\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"65\" y=\"137\" text-anchor=\"middle\" font-size=\"14\" fill=\"var(--text-muted)\">yo</text><circle cx=\"280\" cy=\"30\" r=\"7\" fill=\"var(--text-muted)\"/><path d=\"M280 37V50M272 42H288M280 50l-7 10M280 50l7 10\" stroke=\"var(--text-muted)\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"280\" y=\"77\" text-anchor=\"middle\" font-size=\"14\" fill=\"var(--text-muted)\">el otro</text><path d=\"M15 60H170\" stroke=\"var(--text-muted)\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" fill=\"none\"/><text x=\"70\" y=\"77\" text-anchor=\"middle\" font-size=\"12\" fill=\"var(--text-muted)\">suelo</text></svg>"],
  "teinei": ["丁寧語: cortesía hacia quien me escucha", "<svg viewBox=\"0 0 380 185\" role=\"img\" aria-label=\"Le cuento a un oyente lo que dije a un amigo; ます va dirigido al oyente\"><rect x=\"20\" y=\"6\" width=\"220\" height=\"80\" rx=\"38\" fill=\"none\" stroke=\"var(--text-muted)\" stroke-width=\"1.5\"/><circle cx=\"82\" cy=\"95\" r=\"6\" fill=\"none\" stroke=\"var(--text-muted)\"/><circle cx=\"80\" cy=\"108\" r=\"3.5\" fill=\"none\" stroke=\"var(--text-muted)\"/><text x=\"130\" y=\"22\" text-anchor=\"middle\" font-size=\"11\" fill=\"var(--text-muted)\">lo que cuento</text><circle cx=\"70\" cy=\"32\" r=\"7\" fill=\"var(--text-muted)\"/><path d=\"M70 39V52M62 44H78M70 52l-7 10M70 52l7 10\" stroke=\"var(--text-muted)\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"70\" y=\"77\" text-anchor=\"middle\" font-size=\"12\" fill=\"var(--text-muted)\">私</text><circle cx=\"190\" cy=\"32\" r=\"7\" fill=\"var(--text-muted)\"/><path d=\"M190 39V52M182 44H198M190 52l-7 10M190 52l7 10\" stroke=\"var(--text-muted)\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"190\" y=\"77\" text-anchor=\"middle\" font-size=\"12\" fill=\"var(--text-muted)\">友達</text><path d=\"M92 46H164M157 41l8 5-8 5\" stroke=\"var(--text-muted)\" stroke-width=\"1.5\" fill=\"none\"/><text x=\"128\" y=\"39\" text-anchor=\"middle\" font-size=\"12\" fill=\"var(--text-muted)\">言った</text><path d=\"M10 160H350\" stroke=\"var(--text-muted)\" stroke-width=\"2\" fill=\"none\"/><circle cx=\"80\" cy=\"130\" r=\"7\" fill=\"var(--text-muted)\"/><path d=\"M80 137V150M72 142H88M80 150l-7 10M80 150l7 10\" stroke=\"var(--text-muted)\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"80\" y=\"177\" text-anchor=\"middle\" font-size=\"14\" fill=\"var(--text-muted)\">yo</text><circle cx=\"290\" cy=\"130\" r=\"7\" fill=\"var(--accent-jp)\"/><path d=\"M290 137V150M282 142H298M290 150l-7 10M290 150l7 10\" stroke=\"var(--accent-jp)\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"290\" y=\"177\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--accent-jp)\">oyente (con quien hablo)</text><path d=\"M108 138H258M250 132l9 6-9 6\" stroke=\"var(--accent-jp)\" stroke-width=\"2\" fill=\"none\"/><text x=\"183\" y=\"130\" text-anchor=\"middle\" font-size=\"15\" fill=\"var(--accent-jp)\">ます</text></svg>"],
  "kureru": ["くれる: viene hacia los míos", "<svg viewBox=\"0 0 360 130\" role=\"img\"><circle cx=\"72\" cy=\"62\" r=\"58\" fill=\"none\" stroke=\"var(--text-muted)\" stroke-width=\"2\"/><circle cx=\"288\" cy=\"62\" r=\"58\" fill=\"none\" stroke=\"var(--accent-jp)\" stroke-width=\"2\" stroke-dasharray=\"6 5\"/><text x=\"72\" y=\"55\" text-anchor=\"middle\" font-size=\"22\" fill=\"var(--text-muted)\">内</text><text x=\"72\" y=\"80\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--text-muted)\">yo y los míos</text><text x=\"288\" y=\"55\" text-anchor=\"middle\" font-size=\"22\" fill=\"var(--accent-jp)\">外</text><text x=\"288\" y=\"80\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--accent-jp)\">los demás</text><path d=\"M225 62H135M143 56l-9 6 9 6\" stroke=\"var(--accent-jp)\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"180\" y=\"48\" text-anchor=\"middle\" font-size=\"15\" fill=\"var(--accent-jp)\">くれる</text></svg>"],
  "ageru": ["あげる: sale de los míos", "<svg viewBox=\"0 0 360 130\" role=\"img\"><circle cx=\"72\" cy=\"62\" r=\"58\" fill=\"none\" stroke=\"var(--accent-jp)\" stroke-width=\"2\"/><circle cx=\"288\" cy=\"62\" r=\"58\" fill=\"none\" stroke=\"var(--text-muted)\" stroke-width=\"2\" stroke-dasharray=\"6 5\"/><text x=\"72\" y=\"55\" text-anchor=\"middle\" font-size=\"22\" fill=\"var(--accent-jp)\">内</text><text x=\"72\" y=\"80\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--accent-jp)\">yo y los míos</text><text x=\"288\" y=\"55\" text-anchor=\"middle\" font-size=\"22\" fill=\"var(--text-muted)\">外</text><text x=\"288\" y=\"80\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--text-muted)\">los demás</text><path d=\"M135 62H225M217 56l9 6-9 6\" stroke=\"var(--accent-jp)\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"180\" y=\"48\" text-anchor=\"middle\" font-size=\"15\" fill=\"var(--accent-jp)\">あげる</text></svg>"],
  "morau": ["もらう: el sujeto recibe", "<svg viewBox=\"0 0 360 130\" role=\"img\"><circle cx=\"72\" cy=\"62\" r=\"58\" fill=\"none\" stroke=\"var(--accent-jp)\" stroke-width=\"2\"/><circle cx=\"288\" cy=\"62\" r=\"58\" fill=\"none\" stroke=\"var(--text-muted)\" stroke-width=\"2\" stroke-dasharray=\"6 5\"/><text x=\"72\" y=\"55\" text-anchor=\"middle\" font-size=\"22\" fill=\"var(--accent-jp)\">内</text><text x=\"72\" y=\"80\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--accent-jp)\">yo y los míos</text><text x=\"288\" y=\"55\" text-anchor=\"middle\" font-size=\"22\" fill=\"var(--text-muted)\">外</text><text x=\"288\" y=\"80\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--text-muted)\">los demás</text><path d=\"M225 62H135M143 56l-9 6 9 6\" stroke=\"var(--accent-jp)\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"180\" y=\"48\" text-anchor=\"middle\" font-size=\"15\" fill=\"var(--accent-jp)\">もらう</text></svg>"]
};

// Tarjetas con dibujo: el título abre la ficha, el ejemplo sale de los datos
function htmlDibujos(filas, n, enModal) {
  return filas.map(f => {
    const [titulo, svg] = DIBUJOS[f.dibujo];
    const e = [].concat(f.ejemplo)[0];
    return `<div class="dibujo">
      <button class="cmp-btn" onclick="modalFicha('${f.id}'${enModal ? `, ${n}` : ''})">${titulo}</button>
      ${svg}
      <div class="rule-example-jp">${resaltar(e.jp)}</div>
      <div class="rule-example-es">${e.es}</div>
    </div>`;
  }).join('');
}

function htmlEsquema(datos, n, enModal) {
  const dibujos = datos.filter(f => f.dibujo);
  if (dibujos.length) return htmlDibujos(dibujos, n, enModal);

  const quien = (nombre, sujeto) => `<div class="flujo-quien${sujeto ? ' sujeto' : ''}">${nombre}</div>`;
  const filas = datos.filter(f => f.flujo || f.dibujo);

  return [...new Set(filas.map(f => f.flujo.tipo))].map(tipo => `
    <div class="rule-examples-title">${tipo}</div>
    ${filas.filter(f => f.flujo.tipo === tipo).map(({ id, flujo }) => {
      const verbo = id && buscarUso(id)
        ? `<button class="cmp-btn" onclick="modalFicha('${id}'${enModal ? `, ${n}` : ''})">${flujo.verbo}</button>`
        : `<strong>${flujo.verbo}</strong>`;
      return `<div class="flujo">
        ${quien('わたし', flujo.sujeto === 'yo')}
        <div>${verbo}<div class="flujo-flecha ${flujo.sentido}"></div></div>
        ${quien('ともだち', flujo.sujeto === 'otro')}
      </div>`;
    }).join('')}`).join('') + '<div class="rule-example-es">Recuadro resaltado: sujeto. La flecha apunta a quien recibe.</div>';
}

function htmlComparativa(n, enModal, esquema = listaComparativas()[n].filas.some(f => f.flujo || f.dibujo)) {
  const { escala, filas: datos } = listaComparativas()[n];
  // En el modal no hay cabecera propia: el botón va sobre el contenido
  const selector = enModal && datos.some(f => f.flujo || f.dibujo)
    ? `<button class="furi-btn cmp-vista" onclick="cambiarVista(${n}, true, ${!esquema})">${esquema ? 'Vista tabla' : 'Vista visual'}</button>` : '';
  if (esquema) return selector + htmlEsquema(datos, n, enModal);
  const filas = datos.map(f => {
    const uso = f.id ? buscarUso(f.id) : null;
    if (f.id && !uso) return '';

    // Filas sin id: texto sin enlace
    const nombre = uso
      ? `<button class="cmp-btn" onclick="modalFicha('${f.id}'${enModal ? `, ${n}` : ''})">${f.patron || uso.patron}</button>`
      : `<strong>${f.patron}</strong>`;

    // Normalización: si es objeto, lo metemos en un array; si ya es array, lo dejamos
    const listaEjemplos = Array.isArray(f.ejemplo) ? f.ejemplo : [f.ejemplo];

    const ejemplosHtml = listaEjemplos.map(e => `
    <div class="rule-example-jp">${resaltar(e.jp)}</div>
    <div class="rule-example-es">${e.es}</div>
    `).join('');

    return `<tr>
    <td>${nombre}</td>
    <td>${f.diferencia}</td>
    <td>${ejemplosHtml}</td>
    </tr>`;
  }).join('');
  const tabla = `<table class="cmp-table">${filas}</table>`;
  return selector + (escala
    ? `<div class="rule-example-es">▲ ${escala.arriba}</div>${tabla}<div class="rule-example-es">▼ ${escala.abajo}</div>`
    : tabla);
}

function modoGramatica(comparar) {
  document.querySelector('.gram-sidebar').classList.toggle('comparando', comparar);
  document.getElementById('modoTemasBtn').classList.toggle('active', !comparar);
  document.getElementById('modoCompararBtn').classList.toggle('active', comparar);
  volverALista();
  document.getElementById('cmpVistaBtn').style.display = 'none';

  if (comparar) verComparativa(0);
  else if (modoBusqueda) filtrarGramatica();
  else if (catActiva >= 0) mostrarSubcategoria(catActiva, Math.max(subcatActiva, 0));
  else toggleCategoria(0);
}

function verComparativa(n) {
  const grupo = listaComparativas()[n];
  if (!grupo) return;
  document.querySelectorAll('.sub-cat').forEach(el => el.classList.remove('active'));
  document.getElementById(`cmp-${n}`).classList.add('active');
  abrirBloque(document.getElementById(`cmp-${n}`).parentElement.id);
  document.getElementById('gramHeader').style.display = 'block';
  document.getElementById('gramSubcategoryTitle').textContent = grupo.titulo;
  document.getElementById('gramRulesList').innerHTML = htmlComparativa(n, false);
  actualizarBotonVista(n, true);
  document.getElementById('gramContent').scrollTop = 0;
}

function abrirModalGramatica(titulo, cuerpo, volver) {
  cerrarModal('modal-dinamico');
  const sinFurigana = document.getElementById('panel-gramatica').classList.contains('sin-furigana');
  document.body.insertAdjacentHTML('beforeend', `
  <div class="modal-overlay active ${sinFurigana ? 'sin-furigana' : ''}" id="modal-dinamico" onclick="if(event.target===this) cerrarModal('modal-dinamico')">
    <div class="modal-content modal-wide" role="dialog" aria-modal="true">
      <div class="modal-header">
        <div>
          <div class="modal-title">${titulo}</div>
          ${volver === undefined ? '' : `<button class="cmp-link" onclick="modalComparativa(${volver})">← Comparativa</button>`}
        </div>
        <button class="modal-close" aria-label="Cerrar" onclick="cerrarModal('modal-dinamico')">✕</button>
      </div>
      <div class="modal-body">${cuerpo}</div>
    </div>
  </div>`);
  document.body.style.overflow = 'hidden';
}

function modalComparativa(n) {
  abrirModalGramatica(listaComparativas()[n].titulo, htmlComparativa(n, true));
}

function modalFicha(id, volver) {
  abrirModalGramatica('Ficha', htmlFicha(buscarUso(id), false), volver);
}

function initComparativas() {
  const grupos = listaComparativas();
  grupos.forEach(g => g.filas.forEach(f => {
    if (f.id && !buscarUso(f.id)) console.warn(`Comparativa "${g.titulo}": id inexistente ${f.id}`);
  }));
  const bloques = new Map();
  grupos.forEach((g, i) => {
    const nombre = g.bloque || 'Otros';
    if (!bloques.has(nombre)) bloques.set(nombre, []);
    bloques.get(nombre).push(i);
  });

  document.getElementById('cmpList').innerHTML = [...bloques].map(([nombre, indices], b) => `
    <div class="main-cat" id="title-cmp-bloque-${b}" onclick="toggleBloque('cmp-bloque-${b}', ${indices[0]})">
      <span>${nombre}</span>
      <span class="cat-icon">▶</span>
    </div>
    <div class="subcat-container" id="cmp-bloque-${b}">
      ${indices.map(i => `<div class="sub-cat" id="cmp-${i}" onclick="verComparativa(${i}); entrarDetalle()">${grupos[i].titulo}</div>`).join('')}
    </div>`).join('');
}

function abrirAviso(tipo) {
  const modalId = 'modal-dinamico';
  const old = document.getElementById(modalId);
  if (old) old.remove();

  const titulos = { pasiva: 'Pasiva vs Potencial (Grupo 2)', potencial: 'Potencial vs Pasiva (Grupo 2)' };

  const contenido = tipo === 'pasiva'
  ? `
  <tr><td class="conj-label">魚が猫に食べられる</td><td class="conj-val">El pez es comido por el gato</td></tr>
  <tr><td class="conj-label">魚が食べられる</td><td class="conj-val">Puedo comer pescado</td></tr>
  <tr><td colspan="2" class="conj-label conj-section">Para evitar la ambigüedad (coloquial)</td></tr>
  <tr><td class="conj-label">食べられる</td><td class="conj-val">Potencial y Pasiva (contexto)</td></tr>
  <tr><td class="conj-label">食べれる</td><td class="conj-val">Solo Potencial (ら抜き言葉)</td></tr>
  `
  : `
  <tr><td class="conj-label">魚が食べられる</td><td class="conj-val">Puedo comer pescado</td></tr>
  <tr><td class="conj-label">魚が猫に食べられる</td><td class="conj-val">El pez es comido por el gato</td></tr>
  <tr><td colspan="2" class="conj-label conj-section">Para evitar la ambigüedad (coloquial)</td></tr>
  <tr><td class="conj-label">食べられる</td><td class="conj-val">Potencial y Pasiva (contexto)</td></tr>
  <tr><td class="conj-label">食べれる</td><td class="conj-val">Solo Potencial (ら抜き言葉)</td></tr>
  `;

  document.body.insertAdjacentHTML('beforeend', `
  <div class="modal-overlay active" id="${modalId}" onclick="if(event.target===this) cerrarModal('${modalId}')">
  <div class="modal-content" role="dialog" aria-modal="true">
  <div class="modal-header">
  <div>
  <div class="modal-title">${titulos[tipo]}</div>
  <div class="modal-subtitle">En el Grupo 2, la forma pasiva y la potencial son idénticas (食べられる).</div>
  </div>
  <button class="modal-close" aria-label="Cerrar" onclick="cerrarModal('${modalId}')">✕</button>
  </div>
  <div class="modal-body">
  <table class="conj-table">
  ${contenido}
  </table>
  </div>
  </div>
  </div>`);
  document.body.style.overflow = 'hidden';
}

// Abre un bloque y cierra los demás (null = cerrar todos)
function abrirBloque(id) {
  document.querySelectorAll('#cmpList .subcat-container').forEach(c => {
    c.classList.toggle('open', c.id === id);
    document.getElementById(`title-${c.id}`).classList.toggle('open', c.id === id);
  });
}

function toggleBloque(id, primero) {
  if (document.getElementById(id).classList.contains('open')) abrirBloque(null);
  else verComparativa(primero);
}

// ==========================================
// 3. INICIALIZACIÓN
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  try { const t = localStorage.getItem('tema'); document.getElementById('themeSelect').value = (t === 'light' || t === 'dark') ? t : 'system'; } catch (e) {}
  try { aplicarFurigana(localStorage.getItem('furigana') !== 'off'); } catch (e) { aplicarFurigana(true); }

  renderVocabulario();
  renderGramaticaSidebar();
  initComparativas();

  // Único escuchador para la tecla Escape
  document.addEventListener('keydown', manejarEscape);

  if (typeof GRAMATICA !== 'undefined' && GRAMATICA.length > 0) {
    toggleCategoria(0);
  }
});
