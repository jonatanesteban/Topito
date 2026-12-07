// ==========================================================
// TOPITO - Lógica Principal de la Aplicación
// ==========================================================

const STORAGE_KEY = 'topito_folders_v1';

// Estado global de la aplicación
const state = {
  folders: [],
  activeFolderId: null,
  currentView: 'home', // 'home' | 'folder' | 'slope'
  lastCalculation: null,
  modalRecord: null,
};

// -------------------- Persistencia --------------------
function loadFolders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      state.folders = JSON.parse(raw);
    } else {
      state.folders = [];
    }
  } catch (e) {
    console.error('Error al cargar carpetas:', e);
    state.folders = [];
  }
}

function saveFolders() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.folders));
}

function getActiveFolder() {
  return state.folders.find((f) => f.id === state.activeFolderId) || null;
}

// -------------------- Navegación de Vistas --------------------
function navigateTo(viewName, folderId = state.activeFolderId) {
  state.currentView = viewName;
  state.activeFolderId = folderId;

  document.querySelectorAll('.view').forEach((el) => el.classList.remove('active'));

  if (viewName === 'home') {
    state.activeFolderId = null;
    document.getElementById('view-home').classList.add('active');
    renderFoldersGrid();
  } else if (viewName === 'folder') {
    const folder = getActiveFolder();
    if (!folder) return navigateTo('home');
    document.getElementById('view-folder').classList.add('active');
    renderFolderSubmenu(folder);
  } else if (viewName === 'slope') {
    const folder = getActiveFolder();
    if (!folder) return navigateTo('home');
    document.getElementById('view-slope').classList.add('active');
    renderSlopeView(folder);
  } else if (viewName === 'final-cota') {
    const folder = getActiveFolder();
    if (!folder) return navigateTo('home');
    document.getElementById('view-final-cota').classList.add('active');
    renderFinalCotaView(folder);
  } else if (viewName === 'geo-leveling') {
    const folder = getActiveFolder();
    if (!folder) return navigateTo('home');
    document.getElementById('view-geo-leveling').classList.add('active');
    renderGeoLevelingView(folder);
  } else if (viewName === 'inverse-coord') {
    const folder = getActiveFolder();
    if (!folder) return navigateTo('home');
    document.getElementById('view-inverse-coord').classList.add('active');
    renderInverseCoordView(folder);
  } else if (viewName === 'structural-pkg') {
    const folder = getActiveFolder();
    if (!folder) return navigateTo('home');
    document.getElementById('view-structural-pkg').classList.add('active');
    renderStructuralPkgView(folder);
  } else if (viewName === 'cross-section') {
    const folder = getActiveFolder();
    if (!folder) return navigateTo('home');
    document.getElementById('view-cross-section').classList.add('active');
    renderCrossSectionView(folder);
  } else if (viewName === 'interp-cota') {
    const folder = getActiveFolder();
    if (!folder) return navigateTo('home');
    document.getElementById('view-interp-cota').classList.add('active');
    renderInterpCotaView(folder);
  } else if (viewName === 'long-profile') {
    const folder = getActiveFolder();
    if (!folder) return navigateTo('home');
    document.getElementById('view-long-profile').classList.add('active');
    renderLongProfileView(folder);
  } else if (viewName === 'txt-points') {
    const folder = getActiveFolder();
    if (!folder) return navigateTo('home');
    document.getElementById('view-txt-points').classList.add('active');
    renderTxtPointsView(folder);
  } else if (viewName === 'talud-ruta') {
    const folder = getActiveFolder();
    if (!folder) return navigateTo('home');
    document.getElementById('view-talud-ruta').classList.add('active');
    renderTaludRutaView(folder);
  } else if (viewName === 'pipe-line') {
    const folder = getActiveFolder();
    if (!folder) return navigateTo('home');
    document.getElementById('view-pipe-line').classList.add('active');
    renderPipeLineView(folder);
  }

  renderBreadcrumb();
}

function renderBreadcrumb() {
  const bc = document.getElementById('breadcrumb');
  const folder = getActiveFolder();

  if (state.currentView === 'home') {
    bc.innerHTML = `<span class="crumb-current">Inicio (Carpetas)</span>`;
  } else if (state.currentView === 'folder' && folder) {
    bc.innerHTML = `
      <span class="crumb-link" data-nav="home">Inicio</span>
      <span>›</span>
      <span class="crumb-current">${escapeHtml(folder.name)}</span>
    `;
  } else if (state.currentView === 'slope' && folder) {
    bc.innerHTML = `
      <span class="crumb-link" data-nav="home">Inicio</span>
      <span>›</span>
      <span class="crumb-link" data-nav="folder">${escapeHtml(folder.name)}</span>
      <span>›</span>
      <span class="crumb-current">Cálculo de Pendiente</span>
    `;
  } else if (state.currentView === 'final-cota' && folder) {
    bc.innerHTML = `
      <span class="crumb-link" data-nav="home">Inicio</span>
      <span>›</span>
      <span class="crumb-link" data-nav="folder">${escapeHtml(folder.name)}</span>
      <span>›</span>
      <span class="crumb-current">Cota Final dada Pendiente (%)</span>
    `;
  } else if (state.currentView === 'geo-leveling' && folder) {
    bc.innerHTML = `
      <span class="crumb-link" data-nav="home">Inicio</span>
      <span>›</span>
      <span class="crumb-link" data-nav="folder">${escapeHtml(folder.name)}</span>
      <span>›</span>
      <span class="crumb-current">Nivelación Geométrica (Libreta de Nivel)</span>
    `;
  } else if (state.currentView === 'inverse-coord' && folder) {
    bc.innerHTML = `
      <span class="crumb-link" data-nav="home">Inicio</span>
      <span>›</span>
      <span class="crumb-link" data-nav="folder">${escapeHtml(folder.name)}</span>
      <span>›</span>
      <span class="crumb-current">Cálculo Inverso de Coordenadas</span>
    `;
  } else if (state.currentView === 'structural-pkg' && folder) {
    bc.innerHTML = `
      <span class="crumb-link" data-nav="home">Inicio</span>
      <span>›</span>
      <span class="crumb-link" data-nav="folder">${escapeHtml(folder.name)}</span>
      <span>›</span>
      <span class="crumb-current">Cotas, Pendientes y Paquete Estructural</span>
    `;
  } else if (state.currentView === 'cross-section' && folder) {
    bc.innerHTML = `
      <span class="crumb-link" data-nav="home">Inicio</span>
      <span>›</span>
      <span class="crumb-link" data-nav="folder">${escapeHtml(folder.name)}</span>
      <span>›</span>
      <span class="crumb-current">Perfiles Transversales</span>
    `;
  } else if (state.currentView === 'interp-cota' && folder) {
    bc.innerHTML = `
      <span class="crumb-link" data-nav="home">Inicio</span>
      <span>›</span>
      <span class="crumb-link" data-nav="folder">${escapeHtml(folder.name)}</span>
      <span>›</span>
      <span class="crumb-current">Cota entre 2 Cotas a cierta Distancia</span>
    `;
  } else if (state.currentView === 'long-profile' && folder) {
    bc.innerHTML = `
      <span class="crumb-link" data-nav="home">Inicio</span>
      <span>›</span>
      <span class="crumb-link" data-nav="folder">${escapeHtml(folder.name)}</span>
      <span>›</span>
      <span class="crumb-current">Perfil Longitudinal</span>
    `;
  } else if (state.currentView === 'txt-points' && folder) {
    bc.innerHTML = `
      <span class="crumb-link" data-nav="home">Inicio</span>
      <span>›</span>
      <span class="crumb-link" data-nav="folder">${escapeHtml(folder.name)}</span>
      <span>›</span>
      <span class="crumb-current">Puntos .TXT y Paquete Estructural</span>
    `;
  } else if (state.currentView === 'talud-ruta' && folder) {
    bc.innerHTML = `
      <span class="crumb-link" data-nav="home">Inicio</span>
      <span>›</span>
      <span class="crumb-link" data-nav="folder">${escapeHtml(folder.name)}</span>
      <span>›</span>
      <span class="crumb-current">Taludes de Ruta y Sobreanchos</span>
    `;
  } else if (state.currentView === 'pipe-line' && folder) {
    bc.innerHTML = `
      <span class="crumb-link" data-nav="home">Inicio</span>
      <span>›</span>
      <span class="crumb-link" data-nav="folder">${escapeHtml(folder.name)}</span>
      <span>›</span>
      <span class="crumb-current">Cálculo de Cámaras y Caños</span>
    `;
  }

  bc.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', () => {
      const target = el.getAttribute('data-nav');
      navigateTo(target, state.activeFolderId);
    });
  });
}

// -------------------- Vista 1: Inicio (Carpetas) --------------------
function renderFoldersGrid() {
  const grid = document.getElementById('foldersGrid');

  if (state.folders.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>Todavía no hay carpetas creadas</h3>
        <p style="margin-top: 0.4rem;">Hacé clic en <strong>"+ Nueva Carpeta"</strong> arriba a la derecha para organizar tu primer trabajo topográfico.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = state.folders
    .map((folder) => {
      const count = Array.isArray(folder.records) ? folder.records.length : 0;
      const countLabel = count === 1 ? '1 cálculo guardado' : `${count} cálculos guardados`;
      return `
        <div class="folder-card" data-folder-id="${folder.id}">
          <div class="folder-top">
            <div class="folder-icon-title">
              <div class="folder-icon">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                  <path d="M10 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-8l-2-2z"/>
                </svg>
              </div>
              <div>
                <h4>${escapeHtml(folder.name)}</h4>
                <p>${folder.description ? escapeHtml(folder.description) : 'Sin descripción'}</p>
              </div>
            </div>
            <button class="btn-delete-folder" data-delete-id="${folder.id}" title="Eliminar carpeta">✕</button>
          </div>
          <div class="folder-meta">
            <span>📅 ${folder.createdAt} • ${countLabel}</span>
            <span class="folder-open-label">Trabajar →</span>
          </div>
        </div>
      `;
    })
    .join('');

  // Eventos abrir carpeta
  grid.querySelectorAll('.folder-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('[data-delete-id]')) return;
      const id = card.getAttribute('data-folder-id');
      navigateTo('folder', id);
    });
  });

  // Eventos eliminar carpeta
  grid.querySelectorAll('[data-delete-id]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-delete-id');
      const target = state.folders.find((f) => f.id === id);
      if (!target) return;
      if (confirm(`¿Seguro que querés eliminar la carpeta "${target.name}" y todos sus datos?`)) {
        state.folders = state.folders.filter((f) => f.id !== id);
        saveFolders();
        renderFoldersGrid();
      }
    });
  });
}

// -------------------- Vista 2: Submenú de Carpeta --------------------
function renderFolderSubmenu(folder) {
  document.getElementById('currentFolderTitle').textContent = folder.name;
  document.getElementById('currentFolderDesc').textContent =
    folder.description || `Carpeta creada el ${folder.createdAt}`;

  const records = folder.records || [];
  document.getElementById('folderRecordsCount').textContent =
    records.length === 1 ? '1 registro' : `${records.length} registros`;

  renderRecordsTable(
    document.getElementById('folderRecordsContainer'),
    records,
    folder.id,
    () => renderFolderSubmenu(folder)
  );
}

// -------------------- Vista 3: Cálculo de Pendiente --------------------
function renderSlopeView(folder) {
  document.getElementById('slopeFolderBadge').textContent = folder.name;
  if (!state.lastCalculation) {
    drawSlopeSvg(null);
  }
  renderRecordsTable(
    document.getElementById('slopeHistoryTable'),
    folder.records || [],
    folder.id,
    () => renderSlopeView(folder)
  );
}

function buildProcedureAndProgresivas(z1, z2, dh, intervalo, labelInput, existingPuntuales = []) {
  const desnivel = z2 - z1;
  const pendienteUnitaria = desnivel / dh; // m por cada 1 m
  const pendientePct = pendienteUnitaria * 100;
  const desnivelPorIntervalo = pendienteUnitaria * intervalo;
  const anguloRad = Math.atan(Math.abs(desnivel) / dh);
  const anguloDeg = anguloRad * (180 / Math.PI);
  const distInclinada = Math.sqrt(dh * dh + desnivel * desnivel);

  const sign = desnivel > 0 ? '+' : '';
  const cmPorIntervalo = desnivelPorIntervalo * 100;
  const cmPorMetro = pendienteUnitaria * 100;

  // 1. Pasos detallados del procedimiento
  const procedureSteps = [
    {
      title: '1. Cálculo del Desnivel Total (ΔZ)',
      formula: `ΔZ = Z₂ - Z₁ = ${z2.toFixed(3)} m - ${z1.toFixed(3)} m`,
      result: `ΔZ = ${sign}${desnivel.toFixed(3)} m (${desnivel > 0 ? 'Sube' : desnivel < 0 ? 'Baja' : 'Nivelado'})`,
    },
    {
      title: '2. Pendiente Unitaria (variación por cada 1 metro)',
      formula: `m = ΔZ / Dₕ = ${sign}${desnivel.toFixed(3)} m / ${dh.toFixed(2)} m`,
      result: `m = ${sign}${pendienteUnitaria.toFixed(5)} m/m (${sign}${cmPorMetro.toFixed(2)} cm por cada 1 m)`,
    },
    {
      title: '3. Pendiente Porcentual (%)',
      formula: `Pendiente (%) = m × 100 = ${pendienteUnitaria.toFixed(5)} × 100`,
      result: `Pendiente = ${sign}${pendientePct.toFixed(3)} %`,
    },
    {
      title: `4. Pendiente según el Intervalo elegido (cada ${intervalo.toFixed(2)} m)`,
      formula: `ΔZ_intervalo = m × Intervalo = ${pendienteUnitaria.toFixed(5)} m/m × ${intervalo.toFixed(2)} m`,
      result: `Cada ${intervalo.toFixed(2)} m la cota varía ${sign}${desnivelPorIntervalo.toFixed(3)} m (${sign}${cmPorIntervalo.toFixed(2)} cm)`,
    },
    {
      title: '5. Ángulo de Inclinación (α) y Distancia Inclinada (Dᵢ)',
      formula: `α = arctan(|${desnivel.toFixed(3)}| / ${dh.toFixed(2)})  |  Dᵢ = √(${dh.toFixed(2)}² + ${desnivel.toFixed(3)}²)`,
      result: `α = ${anguloDeg.toFixed(2)}°  |  Dᵢ = ${distInclinada.toFixed(3)} m`,
    },
    {
      title: '6. Fórmula aplicada para cada Cota Intermedia a distancia (d)',
      formula: `Cota(d) = Z₁ + (m × d) = ${z1.toFixed(3)} + (${pendienteUnitaria.toFixed(5)} × d)`,
      result: `O sumando ${sign}${desnivelPorIntervalo.toFixed(3)} m por cada estaca de ${intervalo.toFixed(2)} m`,
    },
  ];

  // 2. Generar todas las cotas por intervalo (progresivas)
  const progresivas = [];
  let d = 0;
  let prevD = 0;
  let prevCota = z1;
  const maxRows = 500;
  let index = 0;

  while (d < dh - 1e-6 && progresivas.length < maxRows) {
    const tramo = index === 0 ? 0 : d - prevD;
    const dzTramo = pendienteUnitaria * tramo;
    const dzAcum = pendienteUnitaria * d;
    const cotaActual = z1 + dzAcum;
    const sTramo = dzTramo >= 0 ? '+' : '';

    progresivas.push({
      nro: index,
      progresiva: formatProgresiva(d),
      distancia: d,
      tramoParcial: tramo,
      dzTramo,
      dzAcumulado: dzAcum,
      operacion:
        index === 0
          ? `Cota de arranque Z₁ = ${z1.toFixed(3)} m`
          : `${prevCota.toFixed(3)} ${sTramo} ${dzTramo.toFixed(3)} = ${cotaActual.toFixed(3)} m`,
      cota: cotaActual,
    });

    prevD = d;
    prevCota = cotaActual;
    d += intervalo;
    index++;
  }

  // Punto final exacto (Dₕ)
  const ultimoTramo = dh - prevD;
  const dzUltimoTramo = pendienteUnitaria * ultimoTramo;
  const sUltimo = dzUltimoTramo >= 0 ? '+' : '';
  progresivas.push({
    nro: index,
    progresiva: formatProgresiva(dh),
    distancia: dh,
    tramoParcial: ultimoTramo,
    dzTramo: dzUltimoTramo,
    dzAcumulado: desnivel,
    operacion: `${prevCota.toFixed(3)} ${sUltimo} ${dzUltimoTramo.toFixed(3)} = ${z2.toFixed(3)} m (Cota Final Z₂)`,
    cota: z2,
  });

  return {
    id: 'calc_' + Date.now(),
    taskType: 'Pendiente con Cotas',
    label: labelInput || 'Tramo sin nombre',
    z1,
    z2,
    dh,
    intervalo,
    desnivel,
    pendienteUnitaria,
    pendientePct,
    desnivelPorIntervalo,
    anguloDeg,
    distInclinada,
    procedureSteps,
    progresivas,
    cotasPuntuales: existingPuntuales,
    timestamp: new Date().toLocaleString('es-AR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  };
}

function calculateSlope() {
  const labelInput = document.getElementById('pointLabel').value.trim();
  const z1 = parseFloat(document.getElementById('cotaInicial').value);
  const z2 = parseFloat(document.getElementById('cotaFinal').value);
  const dh = parseFloat(document.getElementById('distanciaHorizontal').value);
  const intervalo = parseFloat(document.getElementById('intervaloEstacas').value);
  const errorBox = document.getElementById('calcError');

  if (isNaN(z1) || isNaN(z2) || isNaN(dh) || isNaN(intervalo)) {
    errorBox.textContent =
      'Por favor completá Cota Inicial, Cota Final, Distancia Horizontal e Intervalo con valores numéricos.';
    errorBox.classList.remove('hidden');
    return;
  }

  if (dh <= 0) {
    errorBox.textContent = 'La Distancia Horizontal debe ser mayor a 0 metros.';
    errorBox.classList.remove('hidden');
    return;
  }

  if (intervalo <= 0) {
    errorBox.textContent = 'El Intervalo de cálculo debe ser mayor a 0 metros.';
    errorBox.classList.remove('hidden');
    return;
  }

  errorBox.classList.add('hidden');

  state.lastCalculation = buildProcedureAndProgresivas(z1, z2, dh, intervalo, labelInput, []);
  updateSlopeUI(state.lastCalculation);
}

function updateSlopeUI(calc) {
  const sign = calc.desnivel > 0 ? '+' : '';
  document.getElementById('resPendientePct').textContent = `${sign}${calc.pendientePct.toFixed(2)} %`;
  document.getElementById('resDesnivel').textContent = `${sign}${calc.desnivel.toFixed(3)} m`;

  document.getElementById('labelPendienteIntervalo').textContent = `Pendiente cada ${calc.intervalo.toFixed(2)} m`;
  document.getElementById('resPendienteIntervalo').textContent = `${sign}${calc.desnivelPorIntervalo.toFixed(3)} m (${sign}${(calc.desnivelPorIntervalo * 100).toFixed(1)} cm)`;
  document.getElementById('resPendienteMetro').textContent = `${sign}${calc.pendienteUnitaria.toFixed(4)} m/m (${sign}${(calc.pendienteUnitaria * 100).toFixed(2)} cm/m)`;

  document.getElementById('resAngulo').textContent = `${calc.anguloDeg.toFixed(2)}°`;
  document.getElementById('resDistInclinada').textContent = `${calc.distInclinada.toFixed(3)} m`;

  // Badge de sentido de la pendiente
  const badge = document.getElementById('slopeDirectionBadge');
  badge.className = 'direction-badge';
  if (Math.abs(calc.desnivel) < 1e-6) {
    badge.classList.add('flat');
    badge.textContent = '▬ Tramo Nivelado (0%)';
  } else if (calc.desnivel > 0) {
    badge.classList.add('up');
    badge.textContent = '▲ Pendiente en Subida';
  } else {
    badge.classList.add('down');
    badge.textContent = '▼ Pendiente en Bajada';
  }

  document.getElementById('btnSaveCalculation').disabled = false;
  document.getElementById('btnSaveCalculation').textContent =
    '💾 Guardar cálculo completo (Procedimiento + Cotas) en la carpeta';
  document.getElementById('btnCalcPuntual').disabled = false;

  drawSlopeSvg(calc, document.getElementById('slopeSvg'));
  renderProcedureSteps(calc, document.getElementById('procedureStepsContainer'));
  renderProgresivasSection(calc, document.getElementById('progresivasTableContainer'), true);
}

function renderProcedureSteps(calc, container) {
  if (!calc || !calc.procedureSteps) {
    container.className = 'procedure-empty';
    container.innerHTML =
      'Realizá un cálculo arriba para ver todo el procedimiento matemático desarrollado y la tabla de cotas.';
    return;
  }

  container.className = 'proc-steps-grid';
  container.innerHTML = calc.procedureSteps
    .map(
      (step) => `
      <div class="proc-step-item">
        <div class="proc-step-title">${escapeHtml(step.title)}</div>
        <div class="proc-step-formula">${escapeHtml(step.formula)}</div>
        <div class="proc-step-result">→ ${escapeHtml(step.result)}</div>
      </div>
    `
    )
    .join('');
}

function renderProgresivasSection(calc, container, showExportBtn = true) {
  if (!calc || !calc.progresivas) {
    container.classList.add('hidden');
    return;
  }

  const sign = calc.desnivel > 0 ? '+' : '';
  const puntualesHtml =
    calc.cotasPuntuales && calc.cotasPuntuales.length > 0
      ? `
      <div style="margin-bottom: 1.1rem;">
        <h4 style="color:var(--accent-blue); margin-bottom:0.5rem;">Cotas Puntuales Consultadas (${calc.cotasPuntuales.length})</h4>
        <div class="records-table-wrapper">
          <table class="records-table">
            <thead>
              <tr>
                <th>Distancia desde inicio (dₓ)</th>
                <th>Procedimiento (Z₁ + m × dₓ)</th>
                <th>ΔZ Parcial</th>
                <th>Cota Calculada</th>
              </tr>
            </thead>
            <tbody>
              ${calc.cotasPuntuales
                .map((p) => {
                  const s = p.deltaZ >= 0 ? '+' : '';
                  return `
                  <tr>
                    <td><strong>${p.distancia.toFixed(2)} m</strong></td>
                    <td><code>${escapeHtml(p.operacion)}</code></td>
                    <td>${s}${p.deltaZ.toFixed(3)} m</td>
                    <td><strong style="color:var(--primary);">${p.cota.toFixed(3)} m</strong></td>
                  </tr>
                `;
                })
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `
      : '';

  container.innerHTML = `
    ${puntualesHtml}
    <div class="saved-header" style="margin-bottom:0.6rem;">
      <div>
        <h4>Tabla de Cotas Calculadas cada ${calc.intervalo.toFixed(2)} m (${calc.progresivas.length} puntos)</h4>
        <p class="muted" style="font-size:0.84rem;">
          Pendiente por intervalo de ${calc.intervalo.toFixed(2)} m: <strong>${sign}${calc.desnivelPorIntervalo.toFixed(3)} m</strong> (${sign}${(calc.desnivelPorIntervalo * 100).toFixed(2)} cm)
        </p>
      </div>
      ${
        showExportBtn
          ? `<div class="saved-header-actions">
               <button type="button" class="btn btn-primary btn-sm" id="btnOpenLevelingSheet">
                 📄 Planilla de Nivelación de Terreno (PDF)
               </button>
               <button type="button" class="btn btn-secondary btn-sm" id="btnExportProgresivasCsv">
                 📥 Exportar Ficha y Cotas CSV
               </button>
             </div>`
          : ''
      }
    </div>
    <div class="records-table-wrapper">
      <table class="records-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Progresiva</th>
            <th>Distancia [m]</th>
            <th>Tramo [m]</th>
            <th>Pendiente Tramo (ΔZ)</th>
            <th>ΔZ Acumulado</th>
            <th>Procedimiento (Cota anterior + ΔZ)</th>
            <th>Cota Calculada [m]</th>
          </tr>
        </thead>
        <tbody>
          ${calc.progresivas
            .map((r) => {
              const sTramo = r.dzTramo > 0 ? '+' : '';
              const sAcum = r.dzAcumulado > 0 ? '+' : '';
              return `
                <tr>
                  <td>${r.nro}</td>
                  <td><strong>${r.progresiva}</strong></td>
                  <td>${r.distancia.toFixed(2)} m</td>
                  <td>${r.tramoParcial.toFixed(2)} m</td>
                  <td style="color:var(--accent-blue);">${sTramo}${r.dzTramo.toFixed(3)} m</td>
                  <td>${sAcum}${r.dzAcumulado.toFixed(3)} m</td>
                  <td><code style="font-size:0.82rem; color:#cbd5e1;">${escapeHtml(r.operacion)}</code></td>
                  <td><strong style="color:var(--primary); font-size:1rem;">${r.cota.toFixed(3)} m</strong></td>
                </tr>
              `;
            })
            .join('')}
        </tbody>
      </table>
    </div>
  `;
  container.classList.remove('hidden');

  if (showExportBtn) {
    const btn = container.querySelector('#btnExportProgresivasCsv');
    if (btn) {
      btn.addEventListener('click', () => exportSingleCalculationCsv(calc));
    }
    const btnLvl = container.querySelector('#btnOpenLevelingSheet');
    if (btnLvl) {
      btnLvl.addEventListener('click', () => openLevelingModal(calc));
    }
  }
}

// -------------------- Cota Puntual Extra --------------------
function calculatePuntualElevation() {
  const calc = state.lastCalculation;
  if (!calc) return;

  const dx = parseFloat(document.getElementById('distPuntual').value);
  const resBox = document.getElementById('resPuntualBox');

  if (isNaN(dx) || dx < 0) {
    resBox.innerHTML = `<span style="color:#fca5a5;">Ingresá una distancia válida mayor o igual a 0 m.</span>`;
    resBox.classList.remove('hidden');
    return;
  }

  const deltaZ = calc.pendienteUnitaria * dx;
  const cotaIntermedia = calc.z1 + deltaZ;
  const sign = deltaZ >= 0 ? '+' : '';
  const operacion = `${calc.z1.toFixed(3)} + (${calc.pendienteUnitaria.toFixed(5)} × ${dx.toFixed(2)}) = ${cotaIntermedia.toFixed(3)} m`;

  calc.cotasPuntuales = calc.cotasPuntuales || [];
  calc.cotasPuntuales.push({
    distancia: dx,
    deltaZ,
    cota: cotaIntermedia,
    operacion,
  });

  const avisoFuera =
    dx > calc.dh
      ? `<div style="font-size:0.8rem; color:#fbbf24; margin-top:0.25rem;">⚠️ Nota: La distancia (${dx.toFixed(2)} m) supera la longitud del tramo (${calc.dh.toFixed(2)} m); se proyectó con la misma pendiente.</div>`
      : '';

  resBox.innerHTML = `
    <div>
      A los <strong>${dx.toFixed(2)} m</strong> → Cota: <strong style="color:var(--primary); font-size:1.1rem;">${cotaIntermedia.toFixed(3)} m</strong>
      <span class="muted">(Procedimiento: ${operacion})</span>
    </div>
    ${avisoFuera}
  `;
  resBox.classList.remove('hidden');

  // Re-renderizar la tabla inferior para que incluya la cota puntual agregada y permitir volver a guardar
  renderProgresivasSection(calc, document.getElementById('progresivasTableContainer'), true);
  document.getElementById('btnSaveCalculation').disabled = false;
}

// -------------------- Vista 4: Cálculo de Cota Final dada una Pendiente (%) --------------------
let lastFinalCotaCalculation = null;

function renderFinalCotaView(folder) {
  document.getElementById('fcFolderBadge').textContent = folder.name;
  if (!lastFinalCotaCalculation) {
    drawSlopeSvg(null, document.getElementById('fcSlopeSvg'));
  }
  renderRecordsTable(
    document.getElementById('fcHistoryTable'),
    folder.records || [],
    folder.id,
    () => renderFinalCotaView(folder)
  );
}

function buildFinalCotaProcedureAndProgresivas(z1, pendientePctSigned, dh, intervalo, labelInput, existingPuntuales = []) {
  const pendienteUnitaria = pendientePctSigned / 100; // m por cada 1 m
  const desnivel = pendienteUnitaria * dh;
  const z2 = z1 + desnivel;
  const desnivelPorIntervalo = pendienteUnitaria * intervalo;
  const anguloRad = Math.atan(Math.abs(pendienteUnitaria));
  const anguloDeg = anguloRad * (180 / Math.PI);
  const distInclinada = Math.sqrt(dh * dh + desnivel * desnivel);

  const sign = desnivel > 0 ? '+' : '';
  const cmPorIntervalo = desnivelPorIntervalo * 100;
  const cmPorMetro = pendienteUnitaria * 100;

  const procedureSteps = [
    {
      title: '1. Conversión de Pendiente (%) a Pendiente por Metro (m)',
      formula: `m = Pendiente (%) / 100 = ${sign}${pendientePctSigned.toFixed(3)}% / 100`,
      result: `m = ${sign}${pendienteUnitaria.toFixed(5)} m/m (${sign}${cmPorMetro.toFixed(2)} cm por cada 1 m)`,
    },
    {
      title: '2. Cálculo del Desnivel Total del Tramo (ΔZ)',
      formula: `ΔZ = m × Dₕ = ${sign}${pendienteUnitaria.toFixed(5)} m/m × ${dh.toFixed(2)} m`,
      result: `ΔZ = ${sign}${desnivel.toFixed(3)} m (${desnivel > 0 ? 'Sube' : desnivel < 0 ? 'Baja' : 'Nivelado'})`,
    },
    {
      title: '3. Cálculo de la Cota Final (Z₂)',
      formula: `Z₂ = Z₁ + ΔZ = ${z1.toFixed(3)} m ${desnivel >= 0 ? '+' : '-'} ${Math.abs(desnivel).toFixed(3)} m`,
      result: `Cota Final Z₂ = ${z2.toFixed(3)} m`,
    },
    {
      title: `4. Pendiente según el Intervalo elegido (cada ${intervalo.toFixed(2)} m)`,
      formula: `ΔZ_intervalo = m × Intervalo = ${sign}${pendienteUnitaria.toFixed(5)} m/m × ${intervalo.toFixed(2)} m`,
      result: `Cada ${intervalo.toFixed(2)} m la cota varía ${sign}${desnivelPorIntervalo.toFixed(3)} m (${sign}${cmPorIntervalo.toFixed(2)} cm)`,
    },
    {
      title: '5. Ángulo de Inclinación (α) y Distancia Inclinada (Dᵢ)',
      formula: `α = arctan(|${pendienteUnitaria.toFixed(5)}|)  |  Dᵢ = √(${dh.toFixed(2)}² + ${desnivel.toFixed(3)}²)`,
      result: `α = ${anguloDeg.toFixed(2)}°  |  Dᵢ = ${distInclinada.toFixed(3)} m`,
    },
    {
      title: '6. Fórmula aplicada para cada Cota Intermedia a distancia (d)',
      formula: `Cota(d) = Z₁ + (m × d) = ${z1.toFixed(3)} + (${pendienteUnitaria.toFixed(5)} × d)`,
      result: `Sumando ${sign}${desnivelPorIntervalo.toFixed(3)} m por cada tramo de ${intervalo.toFixed(2)} m hasta llegar a Z₂ = ${z2.toFixed(3)} m`,
    },
  ];

  // Generar todas las cotas por intervalo
  const progresivas = [];
  let d = 0;
  let prevD = 0;
  let prevCota = z1;
  const maxRows = 500;
  let index = 0;

  while (d < dh - 1e-6 && progresivas.length < maxRows) {
    const tramo = index === 0 ? 0 : d - prevD;
    const dzTramo = pendienteUnitaria * tramo;
    const dzAcum = pendienteUnitaria * d;
    const cotaActual = z1 + dzAcum;
    const sTramo = dzTramo >= 0 ? '+' : '';

    progresivas.push({
      nro: index,
      progresiva: formatProgresiva(d),
      distancia: d,
      tramoParcial: tramo,
      dzTramo,
      dzAcumulado: dzAcum,
      operacion:
        index === 0
          ? `Cota de arranque Z₁ = ${z1.toFixed(3)} m`
          : `${prevCota.toFixed(3)} ${sTramo} ${dzTramo.toFixed(3)} = ${cotaActual.toFixed(3)} m`,
      cota: cotaActual,
    });

    prevD = d;
    prevCota = cotaActual;
    d += intervalo;
    index++;
  }

  const ultimoTramo = dh - prevD;
  const dzUltimoTramo = pendienteUnitaria * ultimoTramo;
  const sUltimo = dzUltimoTramo >= 0 ? '+' : '';
  progresivas.push({
    nro: index,
    progresiva: formatProgresiva(dh),
    distancia: dh,
    tramoParcial: ultimoTramo,
    dzTramo: dzUltimoTramo,
    dzAcumulado: desnivel,
    operacion: `${prevCota.toFixed(3)} ${sUltimo} ${dzUltimoTramo.toFixed(3)} = ${z2.toFixed(3)} m (Cota Final Z₂)`,
    cota: z2,
  });

  return {
    id: 'calc_' + Date.now(),
    taskType: 'Cota Final por Pendiente (%)',
    label: labelInput || 'Tramo sin nombre',
    z1,
    z2,
    dh,
    intervalo,
    desnivel,
    pendienteUnitaria,
    pendientePct: pendientePctSigned,
    desnivelPorIntervalo,
    anguloDeg,
    distInclinada,
    procedureSteps,
    progresivas,
    cotasPuntuales: existingPuntuales,
    timestamp: new Date().toLocaleString('es-AR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  };
}

function calculateFinalCota() {
  const labelInput = document.getElementById('fcPointLabel').value.trim();
  const z1 = parseFloat(document.getElementById('fcCotaInicial').value);
  const sentido = document.getElementById('fcSentidoPendiente').value;
  const rawPct = parseFloat(document.getElementById('fcPendientePct').value);
  const dh = parseFloat(document.getElementById('fcDistanciaHorizontal').value);
  const intervalo = parseFloat(document.getElementById('fcIntervaloEstacas').value);
  const errorBox = document.getElementById('fcCalcError');

  if (isNaN(z1) || isNaN(rawPct) || isNaN(dh) || isNaN(intervalo)) {
    errorBox.textContent =
      'Por favor completá Cota Inicial, Valor de Pendiente (%), Distancia Horizontal e Intervalo con valores numéricos.';
    errorBox.classList.remove('hidden');
    return;
  }

  if (dh <= 0) {
    errorBox.textContent = 'La Distancia Horizontal debe ser mayor a 0 metros.';
    errorBox.classList.remove('hidden');
    return;
  }

  if (intervalo <= 0) {
    errorBox.textContent = 'El Intervalo de cálculo debe ser mayor a 0 metros.';
    errorBox.classList.remove('hidden');
    return;
  }

  errorBox.classList.add('hidden');

  // Si el usuario escribió un signo negativo explícito en pendiente, respetamos la bajada; si puso positivo, aplicamos el selector de sentido
  const absPct = Math.abs(rawPct);
  const signedPct = rawPct < 0 || sentido === 'down' ? -absPct : absPct;
  if (rawPct < 0) {
    document.getElementById('fcSentidoPendiente').value = 'down';
  }

  lastFinalCotaCalculation = buildFinalCotaProcedureAndProgresivas(
    z1,
    signedPct,
    dh,
    intervalo,
    labelInput,
    []
  );
  updateFinalCotaUI(lastFinalCotaCalculation);
}

function updateFinalCotaUI(calc) {
  const sign = calc.desnivel > 0 ? '+' : '';
  document.getElementById('resFcCotaFinal').textContent = `${calc.z2.toFixed(3)} m`;
  document.getElementById('resFcDesnivel').textContent = `${sign}${calc.desnivel.toFixed(3)} m`;

  document.getElementById('labelFcPendienteIntervalo').textContent = `Pendiente cada ${calc.intervalo.toFixed(2)} m`;
  document.getElementById('resFcPendienteIntervalo').textContent = `${sign}${calc.desnivelPorIntervalo.toFixed(3)} m (${sign}${(calc.desnivelPorIntervalo * 100).toFixed(1)} cm)`;
  document.getElementById('resFcPendienteMetro').textContent = `${sign}${calc.pendienteUnitaria.toFixed(4)} m/m (${sign}${(calc.pendienteUnitaria * 100).toFixed(2)} cm/m)`;

  document.getElementById('resFcPendientePct').textContent = `${sign}${calc.pendientePct.toFixed(2)} %`;
  document.getElementById('resFcAnguloDist').textContent = `${calc.anguloDeg.toFixed(2)}° / ${calc.distInclinada.toFixed(2)} m`;

  const badge = document.getElementById('fcDirectionBadge');
  badge.className = 'direction-badge';
  if (Math.abs(calc.desnivel) < 1e-6) {
    badge.classList.add('flat');
    badge.textContent = '▬ Tramo Nivelado (0%)';
  } else if (calc.desnivel > 0) {
    badge.classList.add('up');
    badge.textContent = '▲ Pendiente en Subida';
  } else {
    badge.classList.add('down');
    badge.textContent = '▼ Pendiente en Bajada';
  }

  document.getElementById('btnSaveFinalCota').disabled = false;
  document.getElementById('btnSaveFinalCota').textContent =
    '💾 Guardar cálculo completo (Procedimiento + Cotas) en la carpeta';
  document.getElementById('btnFcCalcPuntual').disabled = false;

  drawSlopeSvg(calc, document.getElementById('fcSlopeSvg'));
  renderProcedureSteps(calc, document.getElementById('fcProcedureStepsContainer'));
  renderProgresivasSection(calc, document.getElementById('fcProgresivasTableContainer'), true);
}

function calculateFcPuntualElevation() {
  const calc = lastFinalCotaCalculation;
  if (!calc) return;

  const dx = parseFloat(document.getElementById('fcDistPuntual').value);
  const resBox = document.getElementById('fcResPuntualBox');

  if (isNaN(dx) || dx < 0) {
    resBox.innerHTML = `<span style="color:#fca5a5;">Ingresá una distancia válida mayor o igual a 0 m.</span>`;
    resBox.classList.remove('hidden');
    return;
  }

  const deltaZ = calc.pendienteUnitaria * dx;
  const cotaIntermedia = calc.z1 + deltaZ;
  const operacion = `${calc.z1.toFixed(3)} + (${calc.pendienteUnitaria.toFixed(5)} × ${dx.toFixed(2)}) = ${cotaIntermedia.toFixed(3)} m`;

  calc.cotasPuntuales = calc.cotasPuntuales || [];
  calc.cotasPuntuales.push({
    distancia: dx,
    deltaZ,
    cota: cotaIntermedia,
    operacion,
  });

  const avisoFuera =
    dx > calc.dh
      ? `<div style="font-size:0.8rem; color:#fbbf24; margin-top:0.25rem;">⚠️ Nota: La distancia (${dx.toFixed(2)} m) supera la longitud del tramo (${calc.dh.toFixed(2)} m); se proyectó con la misma pendiente.</div>`
      : '';

  resBox.innerHTML = `
    <div>
      A los <strong>${dx.toFixed(2)} m</strong> → Cota: <strong style="color:var(--primary); font-size:1.1rem;">${cotaIntermedia.toFixed(3)} m</strong>
      <span class="muted">(Procedimiento: ${operacion})</span>
    </div>
    ${avisoFuera}
  `;
  resBox.classList.remove('hidden');

  renderProgresivasSection(calc, document.getElementById('fcProgresivasTableContainer'), true);
  document.getElementById('btnSaveFinalCota').disabled = false;
}

function resetFinalCotaForm() {
  document.getElementById('formFinalCotaCalc').reset();
  document.getElementById('fcIntervaloEstacas').value = '10';
  document.getElementById('fcSentidoPendiente').value = 'up';
  document.getElementById('fcCalcError').classList.add('hidden');
  document.getElementById('resFcCotaFinal').textContent = '—';
  document.getElementById('resFcDesnivel').textContent = '—';
  document.getElementById('labelFcPendienteIntervalo').textContent = 'Pendiente por Intervalo';
  document.getElementById('resFcPendienteIntervalo').textContent = '—';
  document.getElementById('resFcPendienteMetro').textContent = '—';
  document.getElementById('resFcPendientePct').textContent = '—';
  document.getElementById('resFcAnguloDist').textContent = '—';
  const badge = document.getElementById('fcDirectionBadge');
  badge.className = 'direction-badge neutral';
  badge.textContent = 'Sin calcular';
  document.getElementById('btnSaveFinalCota').disabled = true;
  document.getElementById('btnFcCalcPuntual').disabled = true;
  document.getElementById('fcResPuntualBox').classList.add('hidden');
  document.getElementById('fcProgresivasTableContainer').classList.add('hidden');
  lastFinalCotaCalculation = null;
  renderProcedureSteps(null, document.getElementById('fcProcedureStepsContainer'));
  drawSlopeSvg(null, document.getElementById('fcSlopeSvg'));
}

// -------------------- Vista 5: Nivelación Geométrica (Libreta de Nivel) --------------------
const glState = {
  id: null,
  label: '',
  pfName: 'PF-1',
  pfCota: 100.0,
  pfLectAtras: 1.5,
  cotaCierreEsperada: null,
  rawPoints: [],
  computedRecord: null,
};

function renderGeoLevelingView(folder) {
  document.getElementById('glFolderBadge').textContent = folder.name;
  recalculateGeoLeveling();
  renderRecordsTable(
    document.getElementById('glHistoryTable'),
    folder.records || [],
    folder.id,
    () => renderGeoLevelingView(folder)
  );
}

function resetGeoLevelingForm() {
  glState.id = 'calc_' + Date.now();
  glState.label = '';
  glState.pfName = 'PF-1';
  glState.pfCota = 100.0;
  glState.pfLectAtras = 1.5;
  glState.cotaCierreEsperada = null;
  glState.rawPoints = [];

  document.getElementById('glLabel').value = '';
  document.getElementById('glPfName').value = 'PF-1';
  document.getElementById('glPfCota').value = '100.000';
  document.getElementById('glPfLectAtras').value = '1.500';
  document.getElementById('glCotaCierreEsperada').value = '';
  document.getElementById('formAddGlPoint').reset();
  document.getElementById('glPointType').value = 'PI';
  updateGlPointTypeFields();
  recalculateGeoLeveling();
}

function updateGlPointTypeFields() {
  const type = document.getElementById('glPointType').value;
  const lblLect = document.getElementById('labelGlPointLectura');
  const grpNuevaAtras = document.getElementById('groupGlNuevaAtras');
  const inpNuevaAtras = document.getElementById('glPointNuevaAtras');

  if (type === 'PI') {
    lblLect.textContent = 'Lectura Intermedia (Lᵢ) [m] *';
    grpNuevaAtras.classList.add('hidden');
    inpNuevaAtras.required = false;
  } else if (type === 'PC') {
    lblLect.textContent = 'Lectura Adelante al PC (L−) [m] *';
    grpNuevaAtras.classList.remove('hidden');
    inpNuevaAtras.required = true;
  } else {
    lblLect.textContent = 'Lectura Adelante Final (L−) [m] *';
    grpNuevaAtras.classList.add('hidden');
    inpNuevaAtras.required = false;
  }
}

function recalculateGeoLeveling() {
  const label = document.getElementById('glLabel').value.trim() || 'Libreta de Nivelación';
  const pfName = document.getElementById('glPfName').value.trim() || 'PF-1';
  const pfCota = parseFloat(document.getElementById('glPfCota').value);
  const pfLectAtras = parseFloat(document.getElementById('glPfLectAtras').value);
  const rawEsperada = document.getElementById('glCotaCierreEsperada').value.trim();
  const cotaEsperada = rawEsperada !== '' && !isNaN(parseFloat(rawEsperada)) ? parseFloat(rawEsperada) : null;

  const safePfCota = isNaN(pfCota) ? 100.0 : pfCota;
  const safePfAtras = isNaN(pfLectAtras) ? 1.5 : pfLectAtras;

  glState.label = label;
  glState.pfName = pfName;
  glState.pfCota = safePfCota;
  glState.pfLectAtras = safePfAtras;
  glState.cotaCierreEsperada = cotaEsperada;
  if (!glState.id) glState.id = 'calc_' + Date.now();

  let pvActual = safePfCota + safePfAtras;
  let sumAtras = safePfAtras;
  let sumAdelante = 0;
  let sumAtrasControl = safePfAtras; // sumatoria L+ aplicadas hasta el último PC/PF
  let cotaUltimoPc = safePfCota;
  let estacionNro = 1;

  const rows = [];
  const procedureSteps = [];

  // Fila 0: Punto Fijo de Arranque
  rows.push({
    idx: -1,
    nro: 0,
    punto: pfName,
    tipo: 'PF Inicial',
    distancia: 0,
    lectAtras: safePfAtras,
    planoVisual: pvActual,
    lectIntermedia: null,
    lectAdelante: null,
    cota: safePfCota,
    cotaProyecto: null,
    subirBajar: null,
    operacion: `PV₁ = Cota PF (${safePfCota.toFixed(3)}) + L+ (${safePfAtras.toFixed(3)}) = ${pvActual.toFixed(3)} m`,
  });

  procedureSteps.push({
    title: `Estación 1 — Arranque en ${pfName}`,
    formula: `PV₁ = Cota(${pfName}) + L+ = ${safePfCota.toFixed(3)} m + ${safePfAtras.toFixed(3)} m`,
    result: `Plano Visual PV₁ = ${pvActual.toFixed(3)} m`,
  });

  let ultimaAtrasPendiente = safePfAtras;

  glState.rawPoints.forEach((pt, i) => {
    const dist = pt.distancia !== null && !isNaN(pt.distancia) ? pt.distancia : i + 1;
    if (pt.tipo === 'PI') {
      const cota = pvActual - pt.lectura;
      const diffProy = pt.cotaProyecto !== null && !isNaN(pt.cotaProyecto) ? pt.cotaProyecto - cota : null;
      const op = `Cota = PV (${pvActual.toFixed(3)}) − Lᵢ (${pt.lectura.toFixed(3)}) = ${cota.toFixed(3)} m`;

      rows.push({
        idx: i,
        nro: i + 1,
        punto: pt.nombre,
        tipo: 'Intermedio (PI)',
        distancia: dist,
        lectAtras: null,
        planoVisual: pvActual,
        lectIntermedia: pt.lectura,
        lectAdelante: null,
        cota,
        cotaProyecto: pt.cotaProyecto,
        subirBajar: diffProy,
        operacion: op,
      });

      procedureSteps.push({
        title: `Punto ${i + 1}: ${pt.nombre} (Punto Intermedio)`,
        formula: `Cota = PV_${estacionNro} − Lᵢ = ${pvActual.toFixed(3)} m − ${pt.lectura.toFixed(3)} m`,
        result: `Cota(${pt.nombre}) = ${cota.toFixed(3)} m`,
      });
    } else if (pt.tipo === 'PC') {
      const cotaPc = pvActual - pt.lectura;
      const pvAnterior = pvActual;
      sumAdelante += pt.lectura;
      cotaUltimoPc = cotaPc;

      const nuevaAtras = pt.nuevaAtras !== null && !isNaN(pt.nuevaAtras) ? pt.nuevaAtras : 0;
      pvActual = cotaPc + nuevaAtras;
      sumAtras += nuevaAtras;
      sumAtrasControl = sumAtras - nuevaAtras; // hasta cerrar el próximo tramo
      ultimaAtrasPendiente = nuevaAtras;
      estacionNro++;

      const diffProy = pt.cotaProyecto !== null && !isNaN(pt.cotaProyecto) ? pt.cotaProyecto - cotaPc : null;
      const op = `Cota = ${pvAnterior.toFixed(3)} − L−(${pt.lectura.toFixed(3)}) = ${cotaPc.toFixed(3)} m  |  Nuevo PV = ${cotaPc.toFixed(3)} + L+(${nuevaAtras.toFixed(3)}) = ${pvActual.toFixed(3)} m`;

      rows.push({
        idx: i,
        nro: i + 1,
        punto: pt.nombre,
        tipo: 'Cambio (PC)',
        distancia: dist,
        lectAtras: nuevaAtras,
        planoVisual: pvActual,
        lectIntermedia: null,
        lectAdelante: pt.lectura,
        cota: cotaPc,
        cotaProyecto: pt.cotaProyecto,
        subirBajar: diffProy,
        operacion: op,
      });

      procedureSteps.push({
        title: `Punto ${i + 1}: ${pt.nombre} (Punto de Cambio → Estación ${estacionNro})`,
        formula: `Cota = ${pvAnterior.toFixed(3)} − ${pt.lectura.toFixed(3)} = ${cotaPc.toFixed(3)} m  |  PV_${estacionNro} = ${cotaPc.toFixed(3)} + ${nuevaAtras.toFixed(3)}`,
        result: `Cota(${pt.nombre}) = ${cotaPc.toFixed(3)} m  |  Nuevo PV_${estacionNro} = ${pvActual.toFixed(3)} m`,
      });
    } else {
      // PF_FIN (Lectura Adelante de cierre)
      const cotaFin = pvActual - pt.lectura;
      sumAdelante += pt.lectura;
      sumAtrasControl = sumAtras;
      ultimaAtrasPendiente = 0;
      cotaUltimoPc = cotaFin;

      const diffProy = pt.cotaProyecto !== null && !isNaN(pt.cotaProyecto) ? pt.cotaProyecto - cotaFin : null;
      const op = `Cota Final = PV (${pvActual.toFixed(3)}) − L− (${pt.lectura.toFixed(3)}) = ${cotaFin.toFixed(3)} m`;

      rows.push({
        idx: i,
        nro: i + 1,
        punto: pt.nombre,
        tipo: 'Cierre (L−)',
        distancia: dist,
        lectAtras: null,
        planoVisual: pvActual,
        lectIntermedia: null,
        lectAdelante: pt.lectura,
        cota: cotaFin,
        cotaProyecto: pt.cotaProyecto,
        subirBajar: diffProy,
        operacion: op,
      });

      procedureSteps.push({
        title: `Punto ${i + 1}: ${pt.nombre} (Visada Adelante de Cierre)`,
        formula: `Cota = PV_${estacionNro} − L− = ${pvActual.toFixed(3)} m − ${pt.lectura.toFixed(3)} m`,
        result: `Cota(${pt.nombre}) = ${cotaFin.toFixed(3)} m`,
      });
    }
  });

  const lastRow = rows[rows.length - 1];
  const ultimaCota = lastRow.cota;
  const desnivelTotal = ultimaCota - safePfCota;
  const diffLecturas = sumAtrasControl - sumAdelante;
  const desnivelPc = cotaUltimoPc - safePfCota;
  const controlOk = Math.abs(diffLecturas - desnivelPc) < 1e-4;

  // Agregar paso de comprobación aritmética
  procedureSteps.push({
    title: 'Comprobación Aritmética de la Libreta (∑L+ − ∑L− = ΔZ)',
    formula: `∑L+ (${sumAtrasControl.toFixed(3)} m) − ∑L− (${sumAdelante.toFixed(3)} m) = ${(diffLecturas >= 0 ? '+' : '') + diffLecturas.toFixed(3)} m`,
    result: `Cota Últ. PC/Cierre (${cotaUltimoPc.toFixed(3)}) − Cota PF (${safePfCota.toFixed(3)}) = ${(desnivelPc >= 0 ? '+' : '') + desnivelPc.toFixed(3)} m → ${controlOk ? '✓ VERIFICA EXACTO' : 'Revisar lecturas'}`,
  });

  let errorCierre = null;
  if (cotaEsperada !== null) {
    errorCierre = ultimaCota - cotaEsperada;
    const errMm = errorCierre * 1000;
    procedureSteps.push({
      title: 'Control de Error de Cierre Altímetro',
      formula: `e_c = Cota Calculada (${ultimaCota.toFixed(3)} m) − Cota Esperada (${cotaEsperada.toFixed(3)} m)`,
      result: `Error de cierre = ${errorCierre >= 0 ? '+' : ''}${errorCierre.toFixed(3)} m (${errorCierre >= 0 ? '+' : ''}${errMm.toFixed(1)} mm)`,
    });
  }

  // Actualizar métricas en pantalla
  const signTotal = desnivelTotal > 0 ? '+' : '';
  document.getElementById('resGlPvActual').textContent = `${pvActual.toFixed(3)} m`;
  document.getElementById('resGlUltimaCota').textContent = `${ultimaCota.toFixed(3)} m`;
  document.getElementById('resGlDesnivelTotal').textContent = `${signTotal}${desnivelTotal.toFixed(3)} m`;
  document.getElementById('resGlSumatorias').textContent = `∑L+: ${sumAtras.toFixed(3)} m | ∑L−: ${sumAdelante.toFixed(3)} m`;

  const signPc = desnivelPc > 0 ? '+' : '';
  document.getElementById('resGlControlDiff').textContent = `${signPc}${diffLecturas.toFixed(3)} m = ${signPc}${desnivelPc.toFixed(3)} m`;

  if (errorCierre !== null) {
    const sErr = errorCierre > 0 ? '+' : '';
    document.getElementById('resGlErrorCierre').textContent = `${sErr}${errorCierre.toFixed(3)} m (${sErr}${(errorCierre * 1000).toFixed(1)} mm)`;
  } else {
    document.getElementById('resGlErrorCierre').textContent = 'Sin cota cierre';
  }

  // Construir objeto compatible con el sistema de archivos de la carpeta
  const totalDist = lastRow.distancia > 0 ? lastRow.distancia : rows.length - 1;
  const eqSlopePct = totalDist > 0 ? (desnivelTotal / totalDist) * 100 : 0;

  glState.computedRecord = {
    id: glState.id,
    taskType: 'Nivelación Geométrica (Libreta)',
    label,
    pfName,
    z1: safePfCota,
    z2: ultimaCota,
    dh: totalDist,
    intervalo: 1,
    desnivel: desnivelTotal,
    pendienteUnitaria: totalDist > 0 ? desnivelTotal / totalDist : 0,
    pendientePct: eqSlopePct,
    desnivelPorIntervalo: desnivelTotal,
    anguloDeg: 0,
    distInclinada: totalDist,
    pfLectAtras: safePfAtras,
    cotaCierreEsperada: cotaEsperada,
    sumAtras,
    sumAdelante,
    diffLecturas,
    desnivelPc,
    errorCierre,
    rawPoints: JSON.parse(JSON.stringify(glState.rawPoints)),
    libretaRows: rows,
    procedureSteps,
    progresivas: rows.map((r, idx) => ({
      nro: idx,
      progresiva: r.punto,
      distancia: r.distancia,
      tramoParcial: idx === 0 ? 0 : r.distancia - rows[idx - 1].distancia,
      dzTramo: idx === 0 ? 0 : r.cota - rows[idx - 1].cota,
      dzAcumulado: r.cota - safePfCota,
      operacion: r.operacion,
      cota: r.cota,
    })),
    timestamp: new Date().toLocaleString('es-AR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  };

  renderGlLibretaTable(rows);
  renderProcedureSteps(glState.computedRecord, document.getElementById('glProcedureStepsContainer'));
  drawGlProfileSvg(rows, document.getElementById('glProfileSvg'));
}

function renderGlLibretaTable(rows) {
  const container = document.getElementById('glTableContainer');
  container.innerHTML = `
    <table class="records-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Punto / Estaca</th>
          <th>Tipo</th>
          <th>Lect. Atrás (L+)</th>
          <th>Plano Visual (PV)</th>
          <th>Lect. Intermedia (Lᵢ)</th>
          <th>Lect. Adelante (L−)</th>
          <th>Cota Calculada</th>
          <th>Cota Proy. (Opc.)</th>
          <th>Subir / Bajar</th>
          <th>Procedimiento</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        ${rows
          .map((r) => {
            const subBajHtml =
              r.subirBajar !== null && !isNaN(r.subirBajar)
                ? formatSubirBajarHtml(r.subirBajar, false)
                : '<span class="muted">—</span>';
            return `
              <tr>
                <td>${r.nro}</td>
                <td><strong>${escapeHtml(r.punto)}</strong></td>
                <td><span class="badge">${escapeHtml(r.tipo)}</span></td>
                <td style="color:#34d399; font-weight:700;">${r.lectAtras !== null ? r.lectAtras.toFixed(3) + ' m' : '—'}</td>
                <td style="color:var(--accent-blue); font-weight:700;">${r.planoVisual.toFixed(3)} m</td>
                <td>${r.lectIntermedia !== null ? r.lectIntermedia.toFixed(3) + ' m' : '—'}</td>
                <td style="color:#f87171; font-weight:700;">${r.lectAdelante !== null ? r.lectAdelante.toFixed(3) + ' m' : '—'}</td>
                <td><strong style="color:var(--primary); font-size:1rem;">${r.cota.toFixed(3)} m</strong></td>
                <td>${r.cotaProyecto !== null && !isNaN(r.cotaProyecto) ? r.cotaProyecto.toFixed(3) + ' m' : '—'}</td>
                <td>${subBajHtml}</td>
                <td><code style="font-size:0.8rem; color:#cbd5e1;">${escapeHtml(r.operacion)}</code></td>
                <td>
                  ${
                    r.idx >= 0
                      ? `<button type="button" class="btn-delete-folder" data-del-gl-pt="${r.idx}" title="Quitar punto">✕</button>`
                      : ''
                  }
                </td>
              </tr>
            `;
          })
          .join('')}
      </tbody>
    </table>
  `;

  container.querySelectorAll('[data-del-gl-pt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-del-gl-pt'), 10);
      glState.rawPoints.splice(idx, 1);
      recalculateGeoLeveling();
    });
  });
}

function drawGlProfileSvg(rows, svgEl) {
  const svg = svgEl || document.getElementById('glProfileSvg');
  if (!svg) return;

  if (!rows || rows.length <= 1) {
    svg.innerHTML = `
      <line x1="50" y1="125" x2="370" y2="125" stroke="#475569" stroke-width="2" stroke-dasharray="5,5" />
      <text x="210" y="95" text-anchor="middle" fill="#64748b" font-size="13">
        Agregá puntos a la libreta para graficar el perfil de la nivelación
      </text>
    `;
    return;
  }

  const cotas = rows.map((r) => r.cota);
  const minZ = Math.min(...cotas);
  const maxZ = Math.max(...cotas);
  const spanZ = Math.max(maxZ - minZ, 0.2);

  const padLeft = 45;
  const padRight = 375;
  const topY = 40;
  const botY = 135;

  const pts = rows.map((r, idx) => {
    const x = padLeft + (idx / (rows.length - 1)) * (padRight - padLeft);
    const normY = (r.cota - minZ) / spanZ;
    const y = botY - normY * (botY - topY);
    return { x, y, punto: r.punto, cota: r.cota };
  });

  const polylinePoints = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  svg.innerHTML = `
    <line x1="${padLeft}" y1="${botY}" x2="${padRight}" y2="${botY}" stroke="#475569" stroke-width="1" stroke-dasharray="4,4" />
    <polyline fill="none" stroke="#38bdf8" stroke-width="3" points="${polylinePoints}" />
    ${pts
      .map(
        (p) => `
      <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="#f59e0b" />
      <text x="${p.x.toFixed(1)}" y="${(p.y - 10).toFixed(1)}" text-anchor="middle" fill="#f8fafc" font-size="10.5" font-weight="bold">
        ${p.cota.toFixed(2)}
      </text>
      <text x="${p.x.toFixed(1)}" y="${botY + 18}" text-anchor="middle" fill="#94a3b8" font-size="10">
        ${escapeHtml(p.punto)}
      </text>
    `
      )
      .join('')}
  `;
}

function generateGeoLevelingPdf(recordObj) {
  const rec = recordObj || glState.computedRecord;
  if (!rec || !rec.libretaRows) return;
  const folder = getActiveFolder();
  const folderName = folder ? folder.name : 'Trabajo General';
  const signTotal = rec.desnivel > 0 ? '+' : '';

  const rowsHtml = rec.libretaRows
    .map((r) => {
      let subBajTxt = '—';
      let colorStyle = '#475569';
      if (r.subirBajar !== null && !isNaN(r.subirBajar)) {
        const cm = r.subirBajar * 100;
        if (Math.abs(r.subirBajar) < 0.0005) {
          subBajTxt = 'A NIVEL (0.000 m)';
          colorStyle = '#0284c7';
        } else if (r.subirBajar > 0) {
          subBajTxt = `SUBIR +${r.subirBajar.toFixed(3)} m (+${cm.toFixed(1)} cm)`;
          colorStyle = '#059669';
        } else {
          subBajTxt = `BAJAR ${r.subirBajar.toFixed(3)} m (${cm.toFixed(1)} cm)`;
          colorStyle = '#dc2626';
        }
      }

      return `
        <tr>
          <td style="text-align:center;">${r.nro}</td>
          <td><strong>${escapeHtml(r.punto)}</strong></td>
          <td>${escapeHtml(r.tipo)}</td>
          <td style="text-align:right; color:#059669; font-weight:bold;">${r.lectAtras !== null ? r.lectAtras.toFixed(3) + ' m' : '—'}</td>
          <td style="text-align:right; color:#0369a1; font-weight:bold;">${r.planoVisual.toFixed(3)} m</td>
          <td style="text-align:right;">${r.lectIntermedia !== null ? r.lectIntermedia.toFixed(3) + ' m' : '—'}</td>
          <td style="text-align:right; color:#dc2626; font-weight:bold;">${r.lectAdelante !== null ? r.lectAdelante.toFixed(3) + ' m' : '—'}</td>
          <td style="text-align:right; font-weight:bold; background:#fef3c7;">${r.cota.toFixed(3)} m</td>
          <td style="text-align:right;">${r.cotaProyecto !== null && !isNaN(r.cotaProyecto) ? r.cotaProyecto.toFixed(3) + ' m' : '—'}</td>
          <td style="font-weight:bold; color:${colorStyle};">${subBajTxt}</td>
          <td style="font-size:10.5px; color:#334155;">${escapeHtml(r.operacion)}</td>
        </tr>
      `;
    })
    .join('');

  const printWin = window.open('', '_blank', 'width=1080,height=800');
  if (!printWin) {
    alert('Por favor permití las ventanas emergentes para generar el PDF.');
    return;
  }

  printWin.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <title>Libreta de Nivelacion - ${escapeHtml(rec.label)}</title>
      <style>
        @page { size: A4 landscape; margin: 12mm; }
        body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; margin: 0; padding: 15px; font-size: 12px; }
        .header-sheet { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #f59e0b; padding-bottom: 10px; margin-bottom: 14px; }
        .header-sheet h1 { margin: 0; font-size: 20px; color: #0f172a; }
        .summary-boxes { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; margin-bottom: 14px; }
        .s-box { border: 1px solid #cbd5e1; border-radius: 6px; padding: 7px 10px; background: #f8fafc; }
        .s-box .lbl { font-size: 10px; text-transform: uppercase; color: #64748b; display: block; }
        .s-box .val { font-size: 13px; font-weight: 700; color: #0f172a; }
        table { width: 100%; border-collapse: collapse; margin-top: 6px; }
        th, td { border: 1px solid #94a3b8; padding: 6px 8px; font-size: 11px; }
        th { background: #1e293b; color: #ffffff; text-transform: uppercase; font-size: 9.5px; }
        tr:nth-child(even) td { background: #f8fafc; }
        .no-print-bar { margin-bottom: 14px; padding: 10px; background: #fffbeb; border: 1px solid #f59e0b; border-radius: 6px; display: flex; justify-content: space-between; align-items: center; }
        .btn-print { background: #f59e0b; color: #1c1917; border: none; padding: 8px 16px; border-radius: 6px; font-weight: bold; cursor: pointer; }
        @media print { .no-print-bar { display: none !important; } body { padding: 0; } }
      </style>
    </head>
    <body>
      <div class="no-print-bar">
        <span>📄 <strong>Vista previa de la Libreta de Nivelación Geométrica.</strong> Elegí <strong>"Guardar como PDF"</strong> en el diálogo de impresión.</span>
        <button class="btn-print" onclick="window.print()">🖨️ Guardar como PDF / Imprimir</button>
      </div>
      <div class="header-sheet">
        <div>
          <h1>TOPITO — LIBRETA DE NIVELACIÓN GEOMÉTRICA</h1>
          <div style="color:#475569; margin-top:3px;">Carpeta / Obra: <strong>${escapeHtml(folderName)}</strong> &nbsp;|&nbsp; Nivelación: <strong>${escapeHtml(rec.label)}</strong></div>
        </div>
        <div style="text-align:right;">
          <div><strong>Fecha:</strong> ${escapeHtml(rec.timestamp)}</div>
          <div><strong>Punto Fijo Inicial:</strong> ${escapeHtml(rec.pfName || 'PF-1')} (${rec.z1.toFixed(3)} m)</div>
        </div>
      </div>
      <div class="summary-boxes">
        <div class="s-box"><span class="lbl">Cota Arranque (PF)</span><span class="val">${rec.z1.toFixed(3)} m</span></div>
        <div class="s-box"><span class="lbl">Última Cota Calc.</span><span class="val">${rec.z2.toFixed(3)} m</span></div>
        <div class="s-box"><span class="lbl">Desnivel Total (ΔZ)</span><span class="val">${signTotal}${rec.desnivel.toFixed(3)} m</span></div>
        <div class="s-box"><span class="lbl">∑ Lect. Atrás (L+)</span><span class="val">${(rec.sumAtras || 0).toFixed(3)} m</span></div>
        <div class="s-box"><span class="lbl">∑ Lect. Adelante (L−)</span><span class="val">${(rec.sumAdelante || 0).toFixed(3)} m</span></div>
        <div class="s-box" style="background:#f0fdf4; border-color:#10b981;"><span class="lbl">Control (∑L+ − ∑L−)</span><span class="val" style="color:#047857;">${((rec.diffLecturas || 0) >= 0 ? '+' : '') + (rec.diffLecturas || 0).toFixed(3)} m ✓</span></div>
      </div>
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Punto / Estaca</th>
            <th>Tipo</th>
            <th>Lect. Atrás (L+)</th>
            <th>Plano Visual (PV)</th>
            <th>Lect. Interm. (Lᵢ)</th>
            <th>Lect. Adelante (L−)</th>
            <th>Cota Calculada</th>
            <th>Cota Proy.</th>
            <th>Subir (+) / Bajar (−)</th>
            <th>Procedimiento Aplicado</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <script>window.onload = function() { setTimeout(function() { window.print(); }, 350); };</script>
    </body>
    </html>
  `);
  printWin.document.close();
}

function exportGeoLevelingCsv(recordObj) {
  const rec = recordObj || glState.computedRecord;
  if (!rec || !rec.libretaRows) return;
  const lines = [
    'LIBRETA DE NIVELACION GEOMETRICA - TOPITO',
    `Nivelacion;${rec.label}`,
    `Fecha;${rec.timestamp}`,
    `Punto Fijo Inicial;${rec.pfName || 'PF-1'}`,
    `Cota Inicial PF [m];${rec.z1.toFixed(3)}`,
    `Ultima Cota Calculada [m];${rec.z2.toFixed(3)}`,
    `Desnivel Total [m];${rec.desnivel.toFixed(3)}`,
    `Suma Lecturas Atras [m];${(rec.sumAtras || 0).toFixed(3)}`,
    `Suma Lecturas Adelante [m];${(rec.sumAdelante || 0).toFixed(3)}`,
    '',
    'PLANILLA DE LIBRETA DE NIVEL',
    'Nro;Punto;Tipo;Lect_Atras_m;Plano_Visual_m;Lect_Intermedia_m;Lect_Adelante_m;Cota_Calculada_m;Cota_Proyecto_m;Subir_Bajar_m;Procedimiento',
    ...rec.libretaRows.map((r) =>
      [
        r.nro,
        `"${r.punto}"`,
        `"${r.tipo}"`,
        r.lectAtras !== null ? r.lectAtras.toFixed(3) : '',
        r.planoVisual.toFixed(3),
        r.lectIntermedia !== null ? r.lectIntermedia.toFixed(3) : '',
        r.lectAdelante !== null ? r.lectAdelante.toFixed(3) : '',
        r.cota.toFixed(3),
        r.cotaProyecto !== null && !isNaN(r.cotaProyecto) ? r.cotaProyecto.toFixed(3) : '',
        r.subirBajar !== null && !isNaN(r.subirBajar) ? r.subirBajar.toFixed(3) : '',
        `"${r.operacion}"`,
      ].join(';')
    ),
  ];
  downloadCsv(`Topito_LibretaNivel_${rec.label}.csv`, lines.join('\r\n'));
}

// -------------------- Vista 6: Cálculo Inverso de Coordenadas (N, E / X, Y) --------------------
let lastInverseCalculation = null;

function degToDms(degDecimal) {
  let d = Math.abs(degDecimal);
  let deg = Math.floor(d);
  let minFloat = (d - deg) * 60;
  let min = Math.floor(minFloat);
  let sec = (minFloat - min) * 60;

  if (sec >= 59.95) {
    sec = 0;
    min += 1;
  }
  if (min >= 60) {
    min = 0;
    deg += 1;
  }
  const minStr = String(min).padStart(2, '0');
  const secStr = sec.toFixed(1).padStart(4, '0');
  return `${deg}° ${minStr}' ${secStr}"`;
}

function renderInverseCoordView(folder) {
  document.getElementById('invFolderBadge').textContent = folder.name;
  if (!lastInverseCalculation) {
    drawInvPlanSvg(null, document.getElementById('invPlanSvg'));
  }
  renderRecordsTable(
    document.getElementById('invHistoryTable'),
    folder.records || [],
    folder.id,
    () => renderInverseCoordView(folder)
  );
}

function calculateInverseCoord() {
  const labelInput = document.getElementById('invLabel').value.trim();
  const p1Name = document.getElementById('invP1Name').value.trim() || 'P1';
  const p2Name = document.getElementById('invP2Name').value.trim() || 'P2';
  const n1 = parseFloat(document.getElementById('invN1').value);
  const e1 = parseFloat(document.getElementById('invE1').value);
  const n2 = parseFloat(document.getElementById('invN2').value);
  const e2 = parseFloat(document.getElementById('invE2').value);
  const rawZ1 = document.getElementById('invZ1').value.trim();
  const rawZ2 = document.getElementById('invZ2').value.trim();
  const hasCotas = rawZ1 !== '' && rawZ2 !== '' && !isNaN(parseFloat(rawZ1)) && !isNaN(parseFloat(rawZ2));
  const z1 = hasCotas ? parseFloat(rawZ1) : 0;
  const z2 = hasCotas ? parseFloat(rawZ2) : 0;
  const intervalo = parseFloat(document.getElementById('invIntervalo').value);
  const errorBox = document.getElementById('invCalcError');

  if (isNaN(n1) || isNaN(e1) || isNaN(n2) || isNaN(e2) || isNaN(intervalo)) {
    errorBox.textContent =
      'Por favor completá las coordenadas Norte y Este de ambos puntos y el intervalo con valores numéricos.';
    errorBox.classList.remove('hidden');
    return;
  }

  const dN = n2 - n1;
  const dE = e2 - e1;
  const dh = Math.sqrt(dN * dN + dE * dE);

  if (dh < 1e-6) {
    errorBox.textContent = 'Los puntos P₁ y P₂ tienen exactamente las mismas coordenadas (Distancia = 0 m).';
    errorBox.classList.remove('hidden');
    return;
  }

  if (intervalo <= 0) {
    errorBox.textContent = 'El intervalo de replanteo debe ser mayor a 0 metros.';
    errorBox.classList.remove('hidden');
    return;
  }

  errorBox.classList.add('hidden');

  // Cálculo de Acimut (0° a 360° desde el Norte en sentido horario)
  const radAz = Math.atan2(dE, dN);
  const acimutDeg = ((radAz * 180) / Math.PI + 360) % 360;
  const contraAcimutDeg = (acimutDeg + 180) % 360;
  const acimutDms = degToDms(acimutDeg);
  const contraAcimutDms = degToDms(contraAcimutDeg);

  // Cálculo de Rumbo y Cuadrante
  const rumboAngleDeg = (Math.atan2(Math.abs(dE), Math.abs(dN)) * 180) / Math.PI;
  const nsLetter = dN >= 0 ? 'N' : 'S';
  const eoLetter = dE >= 0 ? 'E' : 'O';
  const rumboStr = `${nsLetter} ${degToDms(rumboAngleDeg)} ${eoLetter}`;

  let cuadranteStr = '';
  let reglaAcimut = '';
  if (dN >= 0 && dE >= 0) {
    cuadranteStr = 'Cuadrante I (Noreste - NE)';
    reglaAcimut = `En Cuadrante I (NE): Acimut = Rumbo = ${acimutDms}`;
  } else if (dN < 0 && dE >= 0) {
    cuadranteStr = 'Cuadrante II (Sureste - SE)';
    reglaAcimut = `En Cuadrante II (SE): Acimut = 180° − θ = 180° − ${degToDms(rumboAngleDeg)} = ${acimutDms}`;
  } else if (dN < 0 && dE < 0) {
    cuadranteStr = 'Cuadrante III (Suroeste - SO)';
    reglaAcimut = `En Cuadrante III (SO): Acimut = 180° + θ = 180° + ${degToDms(rumboAngleDeg)} = ${acimutDms}`;
  } else {
    cuadranteStr = 'Cuadrante IV (Noroeste - NO)';
    reglaAcimut = `En Cuadrante IV (NO): Acimut = 360° − θ = 360° − ${degToDms(rumboAngleDeg)} = ${acimutDms}`;
  }

  const desnivel = hasCotas ? z2 - z1 : 0;
  const pendientePct = hasCotas ? (desnivel / dh) * 100 : 0;
  const dist3d = hasCotas ? Math.sqrt(dh * dh + desnivel * desnivel) : dh;

  // Vectores unitarios de dirección
  const uN = dN / dh;
  const uE = dE / dh;
  const uZ = hasCotas ? desnivel / dh : 0;

  const sN = dN >= 0 ? '+' : '';
  const sE = dE >= 0 ? '+' : '';

  const procedureSteps = [
    {
      title: '1. Diferencias de Coordenadas / Proyecciones (ΔN y ΔE)',
      formula: `ΔN = N₂ − N₁ = ${n2.toFixed(3)} − ${n1.toFixed(3)}  |  ΔE = E₂ − E₁ = ${e2.toFixed(3)} − ${e1.toFixed(3)}`,
      result: `ΔN = ${sN}${dN.toFixed(3)} m (${dN >= 0 ? 'Norte' : 'Sur'})  |  ΔE = ${sE}${dE.toFixed(3)} m (${dE >= 0 ? 'Este' : 'Oeste'})`,
    },
    {
      title: '2. Distancia Horizontal por Pitágoras (Dₕ)',
      formula: `Dₕ = √(ΔN² + ΔE²) = √((${dN.toFixed(3)})² + (${dE.toFixed(3)})²)`,
      result: `Dₕ = ${dh.toFixed(3)} m`,
    },
    {
      title: '3. Ángulo de Rumbo (θ) y Cuadrante',
      formula: `θ = arctan(|ΔE| / |ΔN|) = arctan(${Math.abs(dE).toFixed(3)} / ${Math.abs(dN).toFixed(3)})`,
      result: `Rumbo = ${rumboStr} (${cuadranteStr})`,
    },
    {
      title: `4. Acimut Topográfico (${p1Name} → ${p2Name})`,
      formula: reglaAcimut,
      result: `Acimut = ${acimutDms} (${acimutDeg.toFixed(4)}°)`,
    },
    {
      title: `5. Contra-Acimut / Acimut Inverso (${p2Name} → ${p1Name})`,
      formula: `Contra-Acimut = Acimut ${acimutDeg < 180 ? '+' : '−'} 180° = ${acimutDms} ${acimutDeg < 180 ? '+' : '−'} 180°`,
      result: `Contra-Acimut = ${contraAcimutDms} (${contraAcimutDeg.toFixed(4)}°)`,
    },
    {
      title: `6. Variación de Coordenadas cada ${intervalo.toFixed(2)} m sobre la línea`,
      formula: `ΔN_int = cos(Az) × ${intervalo.toFixed(2)} = ${(uN * intervalo).toFixed(3)} m  |  ΔE_int = sin(Az) × ${intervalo.toFixed(2)} = ${(uE * intervalo).toFixed(3)} m`,
      result: hasCotas
        ? `Y variación de Cota ΔZ_int = ${(uZ * intervalo >= 0 ? '+' : '') + (uZ * intervalo).toFixed(3)} m cada ${intervalo.toFixed(2)} m (Pendiente: ${pendientePct.toFixed(2)}%)`
        : `Para replantear estacas intermedias sobre el alineamiento ${p1Name} → ${p2Name}`,
    },
  ];

  // Generar tabla de replanteo de coordenadas intermedias
  const coordRows = [];
  let d = 0;
  const maxRows = 500;
  let idx = 0;

  while (d < dh - 1e-6 && coordRows.length < maxRows) {
    const curN = n1 + uN * d;
    const curE = e1 + uE * d;
    const curZ = hasCotas ? z1 + uZ * d : null;
    coordRows.push({
      nro: idx,
      punto: idx === 0 ? p1Name : formatProgresiva(d),
      progresiva: formatProgresiva(d),
      distancia: d,
      norte: curN,
      este: curE,
      cota: curZ,
      operacion:
        idx === 0
          ? `Punto de Salida (${p1Name})`
          : `N = ${n1.toFixed(2)} + (${uN.toFixed(4)}×${d.toFixed(1)})  |  E = ${e1.toFixed(2)} + (${uE.toFixed(4)}×${d.toFixed(1)})`,
    });
    d += intervalo;
    idx++;
  }

  // Punto final exacto P2
  coordRows.push({
    nro: idx,
    punto: p2Name,
    progresiva: formatProgresiva(dh),
    distancia: dh,
    norte: n2,
    este: e2,
    cota: hasCotas ? z2 : null,
    operacion: `Punto de Llegada (${p2Name})`,
  });

  lastInverseCalculation = {
    id: 'calc_' + Date.now(),
    taskType: 'Inverso de Coordenadas (N, E)',
    label: labelInput || `${p1Name} → ${p2Name}`,
    p1Name,
    p2Name,
    n1,
    e1,
    n2,
    e2,
    hasCotas,
    z1,
    z2,
    dN,
    dE,
    dh,
    intervalo,
    acimutDeg,
    acimutDms,
    contraAcimutDeg,
    contraAcimutDms,
    rumboStr,
    cuadranteStr,
    desnivel,
    pendienteUnitaria: hasCotas ? desnivel / dh : 0,
    pendientePct,
    desnivelPorIntervalo: hasCotas ? (desnivel / dh) * intervalo : 0,
    anguloDeg: acimutDeg,
    distInclinada: dist3d,
    procedureSteps,
    coordRows,
    progresivas: coordRows.map((r) => ({
      nro: r.nro,
      progresiva: r.progresiva,
      distancia: r.distancia,
      tramoParcial: r.nro === 0 ? 0 : intervalo,
      dzTramo: 0,
      dzAcumulado: 0,
      operacion: `N: ${r.norte.toFixed(3)} | E: ${r.este.toFixed(3)}`,
      cota: r.cota !== null ? r.cota : 0,
    })),
    timestamp: new Date().toLocaleString('es-AR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  };

  updateInverseCoordUI(lastInverseCalculation);
}

function updateInverseCoordUI(calc) {
  const sN = calc.dN >= 0 ? '+' : '';
  const sE = calc.dE >= 0 ? '+' : '';
  document.getElementById('resInvDh').textContent = `${calc.dh.toFixed(3)} m`;
  document.getElementById('resInvAcimut').textContent = calc.acimutDms;
  document.getElementById('resInvRumbo').textContent = calc.rumboStr;
  document.getElementById('resInvContraAcimut').textContent = calc.contraAcimutDms;
  document.getElementById('resInvDeltas').textContent = `ΔN: ${sN}${calc.dN.toFixed(3)} m | ΔE: ${sE}${calc.dE.toFixed(3)} m`;

  if (calc.hasCotas) {
    const sZ = calc.desnivel > 0 ? '+' : '';
    document.getElementById('resInvSlope3d').textContent = `ΔZ: ${sZ}${calc.desnivel.toFixed(3)} m (${sZ}${calc.pendientePct.toFixed(2)}%)`;
  } else {
    document.getElementById('resInvSlope3d').textContent = '2D (Sin cotas Z)';
  }

  const badge = document.getElementById('invQuadrantBadge');
  badge.className = 'direction-badge up';
  badge.textContent = calc.cuadranteStr;

  document.getElementById('btnSaveInverse').disabled = false;
  document.getElementById('btnSaveInverse').textContent =
    '💾 Guardar cálculo completo (Procedimiento + Replanteo) en la carpeta';
  document.getElementById('btnExportInvPdf').disabled = false;
  document.getElementById('btnExportInvSingleCsv').disabled = false;

  drawInvPlanSvg(calc, document.getElementById('invPlanSvg'));
  renderProcedureSteps(calc, document.getElementById('invProcedureStepsContainer'));
  renderInvCoordTable(calc, document.getElementById('invTableContainer'));
}

function renderInvCoordTable(calc, container) {
  if (!calc || !calc.coordRows) {
    container.classList.add('hidden');
    return;
  }

  container.innerHTML = `
    <div class="saved-header" style="margin-bottom:0.6rem;">
      <div>
        <h4>Tabla de Coordenadas sobre la Línea (${calc.p1Name} → ${calc.p2Name}) cada ${calc.intervalo.toFixed(2)} m</h4>
        <p class="muted" style="font-size:0.84rem;">
          Acimut: <strong>${calc.acimutDms}</strong> &nbsp;|&nbsp; Rumbo: <strong>${calc.rumboStr}</strong> &nbsp;|&nbsp; Distancia Total: <strong>${calc.dh.toFixed(3)} m</strong>
        </p>
      </div>
    </div>
    <div class="records-table-wrapper">
      <table class="records-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Punto / Prog.</th>
            <th>Distancia [m]</th>
            <th>Coordenada Norte (N / Y)</th>
            <th>Coordenada Este (E / X)</th>
            ${calc.hasCotas ? '<th>Cota (Z) [m]</th>' : ''}
            <th>Procedimiento Aplicado</th>
          </tr>
        </thead>
        <tbody>
          ${calc.coordRows
            .map(
              (r) => `
            <tr>
              <td>${r.nro}</td>
              <td><strong>${escapeHtml(r.punto)}</strong></td>
              <td>${r.distancia.toFixed(2)} m</td>
              <td><strong style="color:var(--accent-blue);">${r.norte.toFixed(3)} m</strong></td>
              <td><strong style="color:var(--primary);">${r.este.toFixed(3)} m</strong></td>
              ${calc.hasCotas ? `<td><strong>${r.cota !== null ? r.cota.toFixed(3) + ' m' : '—'}</strong></td>` : ''}
              <td><code style="font-size:0.8rem; color:#cbd5e1;">${escapeHtml(r.operacion)}</code></td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
  container.classList.remove('hidden');
}

function drawInvPlanSvg(calc, svgEl) {
  const svg = svgEl || document.getElementById('invPlanSvg');
  if (!svg) return;

  if (!calc) {
    svg.innerHTML = `
      <line x1="210" y1="25" x2="210" y2="165" stroke="#334155" stroke-width="1.5" stroke-dasharray="4,4" />
      <line x1="60" y1="95" x2="360" y2="95" stroke="#334155" stroke-width="1.5" stroke-dasharray="4,4" />
      <text x="210" y="18" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="bold">▲ NORTE</text>
      <text x="210" y="100" text-anchor="middle" fill="#64748b" font-size="13">
        Ingresá las coordenadas de P₁ y P₂ para ver el gráfico en planta
      </text>
    `;
    return;
  }

  // Escalar el vector desde el centro o desde un punto conveniente
  const cx = 195;
  const cy = 100;
  const radius = 62;
  const rad = (calc.acimutDeg * Math.PI) / 180;
  const x1 = cx - Math.sin(rad) * (radius * 0.45);
  const y1 = cy + Math.cos(rad) * (radius * 0.45);
  const x2 = cx + Math.sin(rad) * (radius * 0.85);
  const y2 = cy - Math.cos(rad) * (radius * 0.85);

  svg.innerHTML = `
    <!-- Eje Norte desde P1 -->
    <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${(y1 - 62).toFixed(1)}" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="3,3" />
    <text x="${x1.toFixed(1)}" y="${(y1 - 67).toFixed(1)}" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="bold">▲ N</text>

    <!-- Proyecciones ΔE y ΔN -->
    <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,4" />
    <line x1="${x2.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,4" />

    <!-- Vector P1 -> P2 -->
    <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#38bdf8" stroke-width="3.5" />

    <!-- Puntos P1 y P2 -->
    <circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="5.5" fill="#10b981" />
    <circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="5.5" fill="#f59e0b" />

    <text x="${x1.toFixed(1)}" y="${(y1 + 18).toFixed(1)}" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="bold">
      ${escapeHtml(calc.p1Name)} (${calc.n1.toFixed(1)}, ${calc.e1.toFixed(1)})
    </text>
    <text x="${x2.toFixed(1)}" y="${(y2 - 10).toFixed(1)}" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="bold">
      ${escapeHtml(calc.p2Name)} (${calc.n2.toFixed(1)}, ${calc.e2.toFixed(1)})
    </text>

    <!-- Leyenda lateral -->
    <text x="15" y="178" fill="#38bdf8" font-size="11.5" font-weight="bold">
      Dₕ = ${calc.dh.toFixed(3)} m  |  Acimut = ${calc.acimutDms}  |  Rumbo = ${calc.rumboStr}
    </text>
  `;
}

function resetInverseCoordForm() {
  document.getElementById('formInverseCoord').reset();
  document.getElementById('invP1Name').value = 'P1';
  document.getElementById('invP2Name').value = 'P2';
  document.getElementById('invIntervalo').value = '10';
  document.getElementById('invCalcError').classList.add('hidden');
  document.getElementById('resInvDh').textContent = '—';
  document.getElementById('resInvAcimut').textContent = '—';
  document.getElementById('resInvRumbo').textContent = '—';
  document.getElementById('resInvContraAcimut').textContent = '—';
  document.getElementById('resInvDeltas').textContent = '—';
  document.getElementById('resInvSlope3d').textContent = '—';
  const badge = document.getElementById('invQuadrantBadge');
  badge.className = 'direction-badge neutral';
  badge.textContent = 'Sin calcular';
  document.getElementById('btnSaveInverse').disabled = true;
  document.getElementById('btnExportInvPdf').disabled = true;
  document.getElementById('btnExportInvSingleCsv').disabled = true;
  document.getElementById('invTableContainer').classList.add('hidden');
  lastInverseCalculation = null;
  renderProcedureSteps(null, document.getElementById('invProcedureStepsContainer'));
  drawInvPlanSvg(null, document.getElementById('invPlanSvg'));
}

function generateInverseCoordPdf(recordObj) {
  const calc = recordObj || lastInverseCalculation;
  if (!calc || !calc.coordRows) return;
  const folder = getActiveFolder();
  const folderName = folder ? folder.name : 'Trabajo General';
  const sN = calc.dN >= 0 ? '+' : '';
  const sE = calc.dE >= 0 ? '+' : '';

  const rowsHtml = calc.coordRows
    .map(
      (r) => `
      <tr>
        <td style="text-align:center;">${r.nro}</td>
        <td><strong>${escapeHtml(r.punto)}</strong></td>
        <td style="text-align:right;">${r.distancia.toFixed(2)} m</td>
        <td style="text-align:right; font-weight:bold; color:#0369a1;">${r.norte.toFixed(3)} m</td>
        <td style="text-align:right; font-weight:bold; background:#fef3c7;">${r.este.toFixed(3)} m</td>
        ${calc.hasCotas ? `<td style="text-align:right; font-weight:bold;">${r.cota !== null ? r.cota.toFixed(3) + ' m' : '—'}</td>` : ''}
        <td style="font-size:10.5px; color:#334155;">${escapeHtml(r.operacion)}</td>
      </tr>
    `
    )
    .join('');

  const printWin = window.open('', '_blank', 'width=1050,height=800');
  if (!printWin) {
    alert('Por favor permití las ventanas emergentes para generar el PDF.');
    return;
  }

  printWin.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <title>Calculo Inverso de Coordenadas - ${escapeHtml(calc.label)}</title>
      <style>
        @page { size: A4 landscape; margin: 12mm; }
        body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; margin: 0; padding: 15px; font-size: 12px; }
        .header-sheet { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #f59e0b; padding-bottom: 10px; margin-bottom: 14px; }
        .header-sheet h1 { margin: 0; font-size: 20px; color: #0f172a; }
        .summary-boxes { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; margin-bottom: 14px; }
        .s-box { border: 1px solid #cbd5e1; border-radius: 6px; padding: 7px 10px; background: #f8fafc; }
        .s-box .lbl { font-size: 10px; text-transform: uppercase; color: #64748b; display: block; }
        .s-box .val { font-size: 13px; font-weight: 700; color: #0f172a; }
        table { width: 100%; border-collapse: collapse; margin-top: 6px; }
        th, td { border: 1px solid #94a3b8; padding: 6px 8px; font-size: 11px; }
        th { background: #1e293b; color: #ffffff; text-transform: uppercase; font-size: 9.5px; }
        tr:nth-child(even) td { background: #f8fafc; }
        .no-print-bar { margin-bottom: 14px; padding: 10px; background: #fffbeb; border: 1px solid #f59e0b; border-radius: 6px; display: flex; justify-content: space-between; align-items: center; }
        .btn-print { background: #f59e0b; color: #1c1917; border: none; padding: 8px 16px; border-radius: 6px; font-weight: bold; cursor: pointer; }
        @media print { .no-print-bar { display: none !important; } body { padding: 0; } }
      </style>
    </head>
    <body>
      <div class="no-print-bar">
        <span>📄 <strong>Vista previa de la Planilla de Cálculo Inverso y Replanteo.</strong> Elegí <strong>"Guardar como PDF"</strong> en el diálogo de impresión.</span>
        <button class="btn-print" onclick="window.print()">🖨️ Guardar como PDF / Imprimir</button>
      </div>
      <div class="header-sheet">
        <div>
          <h1>TOPITO — CÁLCULO INVERSO DE COORDENADAS Y REPLANTEO</h1>
          <div style="color:#475569; margin-top:3px;">Carpeta / Obra: <strong>${escapeHtml(folderName)}</strong> &nbsp;|&nbsp; Línea: <strong>${escapeHtml(calc.label)}</strong></div>
        </div>
        <div style="text-align:right;">
          <div><strong>Fecha:</strong> ${escapeHtml(calc.timestamp)}</div>
          <div><strong>Puntos:</strong> ${escapeHtml(calc.p1Name)} (${calc.n1.toFixed(3)}, ${calc.e1.toFixed(3)}) → ${escapeHtml(calc.p2Name)} (${calc.n2.toFixed(3)}, ${calc.e2.toFixed(3)})</div>
        </div>
      </div>
      <div class="summary-boxes">
        <div class="s-box" style="background:#fffbeb; border-color:#f59e0b;"><span class="lbl">Distancia Horiz. (Dₕ)</span><span class="val" style="color:#b45309;">${calc.dh.toFixed(3)} m</span></div>
        <div class="s-box" style="background:#f0f9ff; border-color:#0284c7;"><span class="lbl">Acimut (${escapeHtml(calc.p1Name)} → ${escapeHtml(calc.p2Name)})</span><span class="val" style="color:#0369a1;">${calc.acimutDms}</span></div>
        <div class="s-box"><span class="lbl">Rumbo</span><span class="val">${calc.rumboStr}</span></div>
        <div class="s-box"><span class="lbl">Contra-Acimut</span><span class="val">${calc.contraAcimutDms}</span></div>
        <div class="s-box"><span class="lbl">Proyección ΔN</span><span class="val">${sN}${calc.dN.toFixed(3)} m</span></div>
        <div class="s-box"><span class="lbl">Proyección ΔE</span><span class="val">${sE}${calc.dE.toFixed(3)} m</span></div>
      </div>
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Punto / Progresiva</th>
            <th>Distancia [m]</th>
            <th>Coordenada Norte (N / Y)</th>
            <th>Coordenada Este (E / X)</th>
            ${calc.hasCotas ? '<th>Cota (Z) [m]</th>' : ''}
            <th>Procedimiento Aplicado</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <script>window.onload = function() { setTimeout(function() { window.print(); }, 350); };</script>
    </body>
    </html>
  `);
  printWin.document.close();
}

function exportInverseCoordCsv(recordObj) {
  const calc = recordObj || lastInverseCalculation;
  if (!calc || !calc.coordRows) return;
  const lines = [
    'CALCULO INVERSO DE COORDENADAS - TOPITO',
    `Linea;${calc.label}`,
    `Fecha;${calc.timestamp}`,
    `Punto Salida (${calc.p1Name});N=${calc.n1.toFixed(3)};E=${calc.e1.toFixed(3)}`,
    `Punto Llegada (${calc.p2Name});N=${calc.n2.toFixed(3)};E=${calc.e2.toFixed(3)}`,
    `Delta Norte [m];${calc.dN.toFixed(3)}`,
    `Delta Este [m];${calc.dE.toFixed(3)}`,
    `Distancia Horizontal [m];${calc.dh.toFixed(3)}`,
    `Acimut GMS;${calc.acimutDms}`,
    `Acimut Decimal;${calc.acimutDeg.toFixed(4)}`,
    `Rumbo;${calc.rumboStr}`,
    `Contra-Acimut GMS;${calc.contraAcimutDms}`,
    '',
    'PROCEDIMIENTO PASO A PASO',
    'Paso;Formula;Resultado',
    ...calc.procedureSteps.map((s) => `"${s.title}";"${s.formula}";"${s.result}"`),
    '',
    'TABLA DE COORDENADAS INTERMEDIAS SOBRE LA LINEA',
    'Nro;Punto_Progresiva;Distancia_m;Norte_m;Este_m;Cota_m;Procedimiento',
    ...calc.coordRows.map((r) =>
      [
        r.nro,
        `"${r.punto}"`,
        r.distancia.toFixed(2),
        r.norte.toFixed(3),
        r.este.toFixed(3),
        r.cota !== null ? r.cota.toFixed(3) : '',
        `"${r.operacion}"`,
      ].join(';')
    ),
  ];
  downloadCsv(`Topito_Coordenadas_${calc.label}.csv`, lines.join('\r\n'));
}

// -------------------- Vista 7: Cálculo de Cotas, Pendientes y Paquete Estructural --------------------
let spLayers = [
  { id: 'lyr_1', name: 'Carpeta Asfáltica', thicknessCm: 5 },
  { id: 'lyr_2', name: 'Base Asfáltica', thicknessCm: 6 },
  { id: 'lyr_3', name: 'Base Granular', thicknessCm: 15 },
  { id: 'lyr_4', name: 'Sub-base', thicknessCm: 15 },
  { id: 'lyr_5', name: 'Sub-rasante', thicknessCm: 30 },
];
let lastStructuralCalculation = null;

function renderStructuralPkgView(folder) {
  document.getElementById('spFolderBadge').textContent = folder.name;
  renderSpLayersInputs();
  if (!lastStructuralCalculation) {
    drawSpLayersSvg(null, document.getElementById('spLayersSvg'));
  }
  renderRecordsTable(
    document.getElementById('spHistoryTable'),
    folder.records || [],
    folder.id,
    () => renderStructuralPkgView(folder)
  );
}

function updateSpModeFields() {
  const mode = document.getElementById('spCalcMode').value;
  const ref = document.getElementById('spRefLevel').value;
  const grpZ2 = document.getElementById('groupSpZ2');
  const inpZ2 = document.getElementById('spZ2');
  const grpSlope = document.getElementById('groupSpSlopePct');
  const inpSlope = document.getElementById('spSlopePct');
  const lblZ1 = document.getElementById('labelSpZ1');
  const lblZ2 = document.getElementById('labelSpZ2');

  const nivelTxt = ref === 'top' ? 'Rasante (Superior)' : 'Subrasante (Inferior)';
  lblZ1.textContent = `Cota Inicial ${nivelTxt} (Z₁) [m] *`;
  lblZ2.textContent = `Cota Final ${nivelTxt} (Z₂) [m] *`;

  if (mode === 'cotas') {
    grpZ2.classList.remove('hidden');
    inpZ2.required = true;
    grpSlope.classList.add('hidden');
    inpSlope.required = false;
  } else {
    grpZ2.classList.add('hidden');
    inpZ2.required = false;
    grpSlope.classList.remove('hidden');
    inpSlope.required = true;
  }
}

function renderSpLayersInputs() {
  const listEl = document.getElementById('spLayersList');
  const totalCm = spLayers.reduce((acc, l) => acc + (parseFloat(l.thicknessCm) || 0), 0);
  document.getElementById('spTotalThicknessBadge').textContent = `Total: ${totalCm.toFixed(1)} cm (${(totalCm / 100).toFixed(3)} m)`;

  if (spLayers.length === 0) {
    listEl.innerHTML = `<div class="muted" style="font-size:0.88rem;">Agregá al menos una capa al paquete estructural abajo.</div>`;
    return;
  }

  let accumCm = 0;
  listEl.innerHTML = spLayers
    .map((lyr, idx) => {
      accumCm += parseFloat(lyr.thicknessCm) || 0;
      return `
        <div style="display:flex; align-items:center; gap:0.6rem; background:var(--bg-input); border:1px solid var(--border); padding:0.55rem 0.75rem; border-radius:8px;">
          <span class="badge" style="min-width:62px; text-align:center;">Capa ${idx + 1}</span>
          <input
            type="text"
            class="table-input"
            style="flex:1.6; width:auto;"
            data-sp-name-idx="${idx}"
            value="${escapeHtml(lyr.name)}"
            placeholder="Nombre de capa"
          />
          <div style="display:flex; align-items:center; gap:0.35rem;">
            <input
              type="number"
              step="any"
              min="0.1"
              class="table-input"
              style="width:82px;"
              data-sp-cm-idx="${idx}"
              value="${lyr.thicknessCm}"
            />
            <span class="muted" style="font-size:0.82rem;">cm (${(lyr.thicknessCm / 100).toFixed(3)} m)</span>
          </div>
          <span class="muted" style="font-size:0.78rem; min-width:95px; text-align:right;">Acum: −${accumCm.toFixed(1)} cm</span>
          <button type="button" class="btn-delete-folder" data-sp-del-idx="${idx}" title="Quitar capa">✕</button>
        </div>
      `;
    })
    .join('');

  listEl.querySelectorAll('[data-sp-name-idx]').forEach((inp) => {
    inp.addEventListener('input', (e) => {
      const idx = parseInt(e.target.getAttribute('data-sp-name-idx'), 10);
      spLayers[idx].name = e.target.value;
      if (lastStructuralCalculation) calculateStructuralPkg();
    });
  });

  listEl.querySelectorAll('[data-sp-cm-idx]').forEach((inp) => {
    inp.addEventListener('change', (e) => {
      const idx = parseInt(e.target.getAttribute('data-sp-cm-idx'), 10);
      const val = parseFloat(e.target.value);
      if (!isNaN(val) && val > 0) {
        spLayers[idx].thicknessCm = val;
        renderSpLayersInputs();
        if (lastStructuralCalculation) calculateStructuralPkg();
      }
    });
  });

  listEl.querySelectorAll('[data-sp-del-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-sp-del-idx'), 10);
      if (spLayers.length <= 1) {
        alert('El paquete estructural debe tener al menos 1 capa.');
        return;
      }
      spLayers.splice(idx, 1);
      renderSpLayersInputs();
      if (lastStructuralCalculation) calculateStructuralPkg();
    });
  });
}

function getDefaultPipeWallMm(diamMm) {
  const map = {
    400: 45,
    450: 50,
    500: 55,
    600: 65,
    800: 85,
    1000: 100,
    1200: 100,
  };
  return map[diamMm] || Math.round(diamMm * 0.1);
}

function buildInterfacesFromLayers(layers, pipeConfig = null) {
  // Devuelve las interfaces de cota desde arriba (Rasante, offset = 0) hasta abajo (Subrasante, offset = -totalM)
  const interfaces = [
    {
      idx: 0,
      title: 'Rasante (Nivel Superior Terminado)',
      shortTitle: 'Rasante (Sup.)',
      depthCm: 0,
      depthM: 0,
      layerAbove: null,
      isPipe: false,
    },
  ];

  let accumCm = 0;
  layers.forEach((lyr, i) => {
    const cm = parseFloat(lyr.thicknessCm) || 0;
    accumCm += cm;
    const isLast = i === layers.length - 1;
    const nextLayerName = !isLast ? layers[i + 1].name : null;
    const title = isLast
      ? `Subrasante / Fondo de Caja (Bajo ${lyr.name})`
      : `Bajo ${lyr.name} / Tope ${nextLayerName}`;
    const shortTitle = isLast ? `Subrasante (−${accumCm.toFixed(0)}cm)` : `Bajo ${lyr.name} (−${accumCm.toFixed(0)}cm)`;

    interfaces.push({
      idx: i + 1,
      title,
      shortTitle,
      depthCm: accumCm,
      depthM: accumCm / 100,
      layerAbove: lyr.name,
      layerThicknessCm: cm,
      isPipe: false,
    });
  });

  if (pipeConfig && pipeConfig.enabled) {
    const diamMm = pipeConfig.diamMm || 450;
    const wallMm = pipeConfig.wallMm || getDefaultPipeWallMm(diamMm);
    const tapadaCm = pipeConfig.tapadaCm !== undefined ? pipeConfig.tapadaCm : 80;
    const beddingCm = pipeConfig.beddingCm !== undefined ? pipeConfig.beddingCm : 10;

    const diamCm = diamMm / 10;
    const wallCm = wallMm / 10;

    const depthLomoCm = tapadaCm;
    const depthSoleraCm = tapadaCm + wallCm + diamCm;
    const depthFondoZanjaCm = depthSoleraCm + wallCm + beddingCm;

    interfaces.push(
      {
        idx: interfaces.length,
        title: `Lomo Caño Ø ${diamMm} mm (Extradós Sup.)`,
        shortTitle: `Lomo Ø${diamMm}mm`,
        depthCm: depthLomoCm,
        depthM: depthLomoCm / 100,
        isPipe: true,
      },
      {
        idx: interfaces.length + 1,
        title: `Solera / Intradós Caño Ø ${diamMm} mm (Fondo Int.)`,
        shortTitle: `Solera Ø${diamMm}mm`,
        depthCm: depthSoleraCm,
        depthM: depthSoleraCm / 100,
        isPipe: true,
      },
      {
        idx: interfaces.length + 2,
        title: `Fondo de Zanja Caño Ø ${diamMm} mm (c/Cama ${beddingCm}cm)`,
        shortTitle: `Zanja Ø${diamMm}mm`,
        depthCm: depthFondoZanjaCm,
        depthM: depthFondoZanjaCm / 100,
        isPipe: true,
      }
    );

    if (pipeConfig.depthCamaraCm !== undefined && pipeConfig.depthCamaraCm !== null) {
      interfaces.push({
        idx: interfaces.length,
        title: `Cota Cámara Abajo (Fondo de Cámara)`,
        shortTitle: `Cámara Abajo`,
        depthCm: pipeConfig.depthCamaraCm,
        depthM: pipeConfig.depthCamaraCm / 100,
        isPipe: true,
      });
    }
  }

  return interfaces;
}

function calculateStructuralPkg() {
  const labelInput = document.getElementById('spLabel').value.trim();
  const mode = document.getElementById('spCalcMode').value;
  const refLevel = document.getElementById('spRefLevel').value; // 'top' | 'bottom'
  const z1Input = parseFloat(document.getElementById('spZ1').value);
  const dh = parseFloat(document.getElementById('spDh').value);
  const intervalo = parseFloat(document.getElementById('spIntervalo').value);
  const errorBox = document.getElementById('spCalcError');

  if (isNaN(z1Input) || isNaN(dh) || isNaN(intervalo)) {
    errorBox.textContent = 'Por favor completá la Cota Inicial, Distancia Horizontal e Intervalo con valores numéricos.';
    errorBox.classList.remove('hidden');
    return;
  }

  if (dh <= 0 || intervalo <= 0) {
    errorBox.textContent = 'La Distancia Horizontal y el Intervalo deben ser mayores a 0 metros.';
    errorBox.classList.remove('hidden');
    return;
  }

  if (spLayers.length === 0) {
    errorBox.textContent = 'Agregá al menos una capa al paquete estructural.';
    errorBox.classList.remove('hidden');
    return;
  }

  let z2Input = 0;
  let pendientePct = 0;
  let desnivel = 0;
  let pendienteUnitaria = 0;

  if (mode === 'cotas') {
    z2Input = parseFloat(document.getElementById('spZ2').value);
    if (isNaN(z2Input)) {
      errorBox.textContent = 'Por favor ingresá la Cota Final (Z₂).';
      errorBox.classList.remove('hidden');
      return;
    }
    desnivel = z2Input - z1Input;
    pendienteUnitaria = desnivel / dh;
    pendientePct = pendienteUnitaria * 100;
  } else {
    pendientePct = parseFloat(document.getElementById('spSlopePct').value);
    if (isNaN(pendientePct)) {
      errorBox.textContent = 'Por favor ingresá el porcentaje de Pendiente (%).';
      errorBox.classList.remove('hidden');
      return;
    }
    pendienteUnitaria = pendientePct / 100;
    desnivel = pendienteUnitaria * dh;
    z2Input = z1Input + desnivel;
  }

  errorBox.classList.add('hidden');

  const includePipe = document.getElementById('spIncludePipe').checked;
  const spPipeConfig = {
    enabled: includePipe,
    diamMm: parseInt(document.getElementById('spPipeDiameter').value, 10) || 450,
    wallMm: parseFloat(document.getElementById('spPipeWallMm').value) || 50,
    tapadaCm: parseFloat(document.getElementById('spPipeTapadaCm').value) || 80,
    beddingCm: parseFloat(document.getElementById('spPipeBeddingCm').value) || 10,
  };

  const pkgOnlyInterfaces = buildInterfacesFromLayers(spLayers, null);
  const totalThicknessM = pkgOnlyInterfaces[pkgOnlyInterfaces.length - 1].depthM;
  const totalThicknessCm = pkgOnlyInterfaces[pkgOnlyInterfaces.length - 1].depthCm;
  const interfaces = buildInterfacesFromLayers(spLayers, spPipeConfig);

  // Determinar Cota de Rasante Inicial y Final según si el dato ingresado fue Rasante ('top') o Subrasante ('bottom')
  const z1Rasante = refLevel === 'top' ? z1Input : z1Input + totalThicknessM;
  const z2Rasante = refLevel === 'top' ? z2Input : z2Input + totalThicknessM;
  const z1Subrasante = z1Rasante - totalThicknessM;
  const z2Subrasante = z2Rasante - totalThicknessM;

  const desnivelPorIntervalo = pendienteUnitaria * intervalo;
  const anguloDeg = Math.atan(Math.abs(pendienteUnitaria)) * (180 / Math.PI);
  const distInclinada = Math.sqrt(dh * dh + desnivel * desnivel);
  const sign = desnivel > 0 ? '+' : '';

  // Pasos del procedimiento matemático
  const procedureSteps = [
    {
      title:
        mode === 'cotas'
          ? '1. Cálculo de Desnivel (ΔZ) y Pendiente Longitudinal (%)'
          : '1. Cálculo de Desnivel (ΔZ) y Cota Final a partir de la Pendiente (%)',
      formula:
        mode === 'cotas'
          ? `ΔZ = ${z2Input.toFixed(3)} − ${z1Input.toFixed(3)} = ${sign}${desnivel.toFixed(3)} m  |  S(%) = (ΔZ / ${dh.toFixed(2)}) × 100`
          : `m = ${pendientePct.toFixed(3)}% / 100 = ${pendienteUnitaria.toFixed(5)} m/m  |  ΔZ = m × ${dh.toFixed(2)} = ${sign}${desnivel.toFixed(3)} m`,
      result: `Pendiente = ${sign}${pendientePct.toFixed(3)} %  |  Variación cada 1 m = ${sign}${(pendienteUnitaria * 100).toFixed(2)} cm/m`,
    },
    {
      title: `2. Pendiente según los metros del Intervalo (cada ${intervalo.toFixed(2)} m)`,
      formula: `ΔZ_intervalo = ${pendienteUnitaria.toFixed(5)} m/m × ${intervalo.toFixed(2)} m`,
      result: `Cada ${intervalo.toFixed(2)} m todas las capas varían ${sign}${desnivelPorIntervalo.toFixed(3)} m (${sign}${(desnivelPorIntervalo * 100).toFixed(2)} cm)`,
    },
    {
      title: '3. Espesor Total del Paquete Estructural',
      formula: spLayers.map((l) => `${l.name} (${l.thicknessCm} cm)`).join(' + '),
      result: `Espesor Total = ${totalThicknessCm.toFixed(1)} cm = ${totalThicknessM.toFixed(3)} m`,
    },
    ...interfaces.map((ifc, idx) => {
      const cIni = z1Rasante - ifc.depthM;
      const cFin = z2Rasante - ifc.depthM;
      return {
        title: `Nivel ${idx + 1}: ${ifc.title}`,
        formula:
          idx === 0
            ? `Nivel Superior de Rasante (Descuento = 0.000 m)`
            : `Cota = Cota Rasante − ${ifc.depthM.toFixed(3)} m (−${ifc.depthCm.toFixed(1)} cm acumulados)`,
        result: `Inicio (0+000): ${cIni.toFixed(3)} m  →  Final (${formatProgresiva(dh)}): ${cFin.toFixed(3)} m`,
      };
    }),
  ];

  // Generar matriz de progresivas x todas las capas
  const matrixRows = [];
  let d = 0;
  let index = 0;
  const maxRows = 500;

  while (d < dh - 1e-6 && matrixRows.length < maxRows) {
    const dzAcum = pendienteUnitaria * d;
    const cotaRas = z1Rasante + dzAcum;
    const cotasCapas = interfaces.map((ifc) => cotaRas - ifc.depthM);
    matrixRows.push({
      nro: index,
      progresiva: formatProgresiva(d),
      distancia: d,
      dzAcumulado: dzAcum,
      cotaRasante: cotaRas,
      cotasCapas,
    });
    d += intervalo;
    index++;
  }

  // Fila final exacta en Dh
  const cotasCapasFinal = interfaces.map((ifc) => z2Rasante - ifc.depthM);
  matrixRows.push({
    nro: index,
    progresiva: formatProgresiva(dh),
    distancia: dh,
    dzAcumulado: desnivel,
    cotaRasante: z2Rasante,
    cotasCapas: cotasCapasFinal,
  });

  lastStructuralCalculation = {
    id: 'calc_' + Date.now(),
    taskType: 'Paquete Estructural y Cotas',
    label: labelInput || 'Paquete Estructural',
    mode,
    refLevel,
    z1Input,
    z2Input,
    z1: z1Rasante,
    z2: z2Rasante,
    z1Subrasante,
    z2Subrasante,
    dh,
    intervalo,
    desnivel,
    pendienteUnitaria,
    pendientePct,
    desnivelPorIntervalo,
    anguloDeg,
    distInclinada,
    totalThicknessCm,
    totalThicknessM,
    layers: JSON.parse(JSON.stringify(spLayers)),
    interfaces,
    procedureSteps,
    matrixRows,
    progresivas: matrixRows.map((r, i) => ({
      nro: r.nro,
      progresiva: r.progresiva,
      distancia: r.distancia,
      tramoParcial: i === 0 ? 0 : r.distancia - matrixRows[i - 1].distancia,
      dzTramo: i === 0 ? 0 : r.dzAcumulado - matrixRows[i - 1].dzAcumulado,
      dzAcumulado: r.dzAcumulado,
      operacion: `Rasante: ${r.cotaRasante.toFixed(3)} m | Subrasante: ${r.cotasCapas[r.cotasCapas.length - 1].toFixed(3)} m`,
      cota: r.cotaRasante,
    })),
    timestamp: new Date().toLocaleString('es-AR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  };

  updateStructuralPkgUI(lastStructuralCalculation);
}

function updateStructuralPkgUI(calc) {
  const sign = calc.desnivel > 0 ? '+' : '';
  document.getElementById('resSpPendientePct').textContent = `${sign}${calc.pendientePct.toFixed(2)} %`;
  document.getElementById('resSpEspesorTotal').textContent = `${calc.totalThicknessCm.toFixed(1)} cm (${calc.totalThicknessM.toFixed(3)} m)`;
  document.getElementById('labelSpIntervalo').textContent = `Pendiente cada ${calc.intervalo.toFixed(2)} m`;
  document.getElementById('resSpPendienteIntervalo').textContent = `${sign}${calc.desnivelPorIntervalo.toFixed(3)} m (${sign}${(calc.desnivelPorIntervalo * 100).toFixed(1)} cm)`;
  document.getElementById('resSpDesnivel').textContent = `${sign}${calc.desnivel.toFixed(3)} m`;
  document.getElementById('resSpCotasRasante').textContent = `${calc.z1.toFixed(3)} → ${calc.z2.toFixed(3)} m`;
  document.getElementById('resSpCotasSubrasante').textContent = `${calc.z1Subrasante.toFixed(3)} → ${calc.z2Subrasante.toFixed(3)} m`;

  const badge = document.getElementById('spDirectionBadge');
  badge.className = 'direction-badge';
  if (Math.abs(calc.desnivel) < 1e-6) {
    badge.classList.add('flat');
    badge.textContent = '▬ Nivelado (0%)';
  } else if (calc.desnivel > 0) {
    badge.classList.add('up');
    badge.textContent = '▲ En Subida';
  } else {
    badge.classList.add('down');
    badge.textContent = '▼ En Bajada';
  }

  document.getElementById('btnSaveStructuralPkg').disabled = false;
  document.getElementById('btnSaveStructuralPkg').textContent =
    '💾 Guardar Paquete Estructural y Cotas en la carpeta';
  document.getElementById('btnExportSpAllPdf').disabled = false;
  document.getElementById('btnExportSpSingleCsv').disabled = false;

  // Poblar el selector de capa para la Planilla de Nivelación de Terreno (PDF)
  const selLayer = document.getElementById('spSelectLayerForLeveling');
  selLayer.innerHTML = calc.interfaces
    .map((ifc, idx) => `<option value="${idx}">${escapeHtml(ifc.title)} (−${ifc.depthCm.toFixed(1)} cm)</option>`)
    .join('');
  document.getElementById('spLevelingSelectorBox').classList.remove('hidden');

  drawSpLayersSvg(calc, document.getElementById('spLayersSvg'));
  renderSpMatrixTable(calc, document.getElementById('spMatrixTableContainer'));
  renderProcedureSteps(calc, document.getElementById('spProcedureStepsContainer'));
}

function drawSpLayersSvg(calc, svgEl) {
  const svg = svgEl || document.getElementById('spLayersSvg');
  if (!svg) return;

  if (!calc || !calc.layers || calc.layers.length === 0) {
    svg.innerHTML = `
      <rect x="70" y="45" width="280" height="110" fill="none" stroke="#475569" stroke-width="1.5" stroke-dasharray="5,5" rx="6" />
      <text x="210" y="105" text-anchor="middle" fill="#64748b" font-size="13">
        Calculá el tramo para visualizar el corte del paquete estructural y sus cotas
      </text>
    `;
    return;
  }

  const colors = ['#f59e0b', '#38bdf8', '#10b981', '#a855f7', '#ec4899', '#eab308'];
  const topY = 26;
  const botY = 176;
  const availH = botY - topY;
  const xLeft = 105;
  const widthBox = 210;
  const totalCm = Math.max(calc.totalThicknessCm, 1);

  let curY = topY;
  let rectsHtml = '';

  // Etiqueta Rasante arriba
  rectsHtml += `
    <line x1="${xLeft - 12}" y1="${topY}" x2="${xLeft + widthBox + 12}" y2="${topY}" stroke="#f59e0b" stroke-width="2.5" />
    <text x="${xLeft - 16}" y="${topY + 4}" text-anchor="end" fill="#f59e0b" font-size="11" font-weight="bold">
      Z₁: ${calc.z1.toFixed(3)} m
    </text>
    <text x="${xLeft + widthBox + 16}" y="${topY + 4}" text-anchor="start" fill="#f59e0b" font-size="11" font-weight="bold">
      Z₂: ${calc.z2.toFixed(3)} m
    </text>
  `;

  calc.layers.forEach((lyr, i) => {
    const cm = parseFloat(lyr.thicknessCm) || 1;
    const h = Math.max((cm / totalCm) * availH, 24);
    const col = colors[i % colors.length];
    const ifcBelow = calc.interfaces[i + 1];
    const z1Bot = calc.z1 - ifcBelow.depthM;
    const z2Bot = calc.z2 - ifcBelow.depthM;

    rectsHtml += `
      <rect x="${xLeft}" y="${curY.toFixed(1)}" width="${widthBox}" height="${h.toFixed(1)}" fill="${col}" fill-opacity="0.22" stroke="${col}" stroke-width="1.8" />
      <text x="${xLeft + widthBox / 2}" y="${(curY + h / 2 + 4).toFixed(1)}" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="bold">
        ${escapeHtml(lyr.name)} (${cm.toFixed(1)} cm)
      </text>
      <line x1="${xLeft - 8}" y1="${(curY + h).toFixed(1)}" x2="${xLeft + widthBox + 8}" y2="${(curY + h).toFixed(1)}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3" />
      <text x="${xLeft - 14}" y="${(curY + h + 4).toFixed(1)}" text-anchor="end" fill="#cbd5e1" font-size="10.5">
        ${z1Bot.toFixed(3)} m
      </text>
      <text x="${xLeft + widthBox + 14}" y="${(curY + h + 4).toFixed(1)}" text-anchor="start" fill="#cbd5e1" font-size="10.5">
        ${z2Bot.toFixed(3)} m
      </text>
    `;
    curY += h;
  });

  rectsHtml += `
    <text x="210" y="198" text-anchor="middle" fill="#94a3b8" font-size="11">
      Izquierda: Cotas en Inicio (0+000)  |  Derecha: Cotas en Final (${formatProgresiva(calc.dh)})
    </text>
  `;

  svg.innerHTML = rectsHtml;
}

function renderSpMatrixTable(calc, container) {
  if (!calc || !calc.matrixRows) {
    container.classList.add('hidden');
    return;
  }

  container.innerHTML = `
    <div class="records-table-wrapper">
      <table class="records-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Progresiva</th>
            <th>Dist. [m]</th>
            <th>ΔZ Acum.</th>
            ${calc.interfaces
              .map(
                (ifc, idx) => `
              <th style="${idx === 0 ? 'color:var(--primary);' : idx === calc.interfaces.length - 1 ? 'color:var(--accent-blue);' : ''}">
                ${escapeHtml(ifc.shortTitle)}<br/>
                <small style="font-weight:400; text-transform:none;">${idx === 0 ? 'Cota Superior' : `−${ifc.depthM.toFixed(3)} m`}</small>
              </th>
            `
              )
              .join('')}
          </tr>
        </thead>
        <tbody>
          ${calc.matrixRows
            .map((r) => {
              const sAcum = r.dzAcumulado > 0 ? '+' : '';
              return `
                <tr>
                  <td>${r.nro}</td>
                  <td><strong>${r.progresiva}</strong></td>
                  <td>${r.distancia.toFixed(2)} m</td>
                  <td>${sAcum}${r.dzAcumulado.toFixed(3)} m</td>
                  ${r.cotasCapas
                    .map(
                      (cotaVal, idx) => `
                    <td>
                      <strong style="${
                        idx === 0
                          ? 'color:var(--primary); font-size:1rem;'
                          : idx === r.cotasCapas.length - 1
                          ? 'color:var(--accent-blue); font-size:0.98rem;'
                          : 'color:#f8fafc;'
                      }">
                        ${cotaVal.toFixed(3)} m
                      </strong>
                    </td>
                  `
                    )
                    .join('')}
                </tr>
              `;
            })
            .join('')}
        </tbody>
      </table>
    </div>
  `;
  container.classList.remove('hidden');
}

function openSpLayerLevelingModal(calc, interfaceIdx) {
  const ifc = calc.interfaces[interfaceIdx] || calc.interfaces[0];
  // Creamos un objeto de cálculo compatible con openLevelingModal para la capa seleccionada
  const layerCalc = {
    id: `${calc.id}_layer_${interfaceIdx}`,
    taskType: `Paquete Estructural — ${ifc.title}`,
    label: `${calc.label} [${ifc.title}]`,
    z1: calc.z1 - ifc.depthM,
    z2: calc.z2 - ifc.depthM,
    dh: calc.dh,
    intervalo: calc.intervalo,
    desnivel: calc.desnivel,
    pendienteUnitaria: calc.pendienteUnitaria,
    pendientePct: calc.pendientePct,
    desnivelPorIntervalo: calc.desnivelPorIntervalo,
    anguloDeg: calc.anguloDeg,
    distInclinada: calc.distInclinada,
    timestamp: calc.timestamp,
    procedureSteps: calc.procedureSteps,
    progresivas: calc.matrixRows.map((r, i) => ({
      nro: r.nro,
      progresiva: r.progresiva,
      distancia: r.distancia,
      tramoParcial: i === 0 ? 0 : r.distancia - calc.matrixRows[i - 1].distancia,
      dzTramo: i === 0 ? 0 : r.dzAcumulado - calc.matrixRows[i - 1].dzAcumulado,
      dzAcumulado: r.dzAcumulado,
      operacion: `Cota ${ifc.shortTitle}`,
      cota: r.cotasCapas[interfaceIdx],
    })),
  };

  openLevelingModal(layerCalc);
}

function generateStructuralPkgPdf(recordObj) {
  const calc = recordObj || lastStructuralCalculation;
  if (!calc || !calc.matrixRows) return;
  const folder = getActiveFolder();
  const folderName = folder ? folder.name : 'Trabajo General';
  const sign = calc.desnivel > 0 ? '+' : '';

  const headersHtml = calc.interfaces
    .map(
      (ifc, idx) =>
        `<th>${escapeHtml(ifc.shortTitle)}<br/><small>${idx === 0 ? '(0.000 m)' : `(−${ifc.depthM.toFixed(3)} m)`}</small></th>`
    )
    .join('');

  const rowsHtml = calc.matrixRows
    .map((r) => {
      const sAcum = r.dzAcumulado > 0 ? '+' : '';
      return `
        <tr>
          <td style="text-align:center;">${r.nro}</td>
          <td><strong>${r.progresiva}</strong></td>
          <td style="text-align:right;">${r.distancia.toFixed(2)} m</td>
          <td style="text-align:right;">${sAcum}${r.dzAcumulado.toFixed(3)} m</td>
          ${r.cotasCapas
            .map(
              (c, idx) =>
                `<td style="text-align:right; font-weight:bold; ${
                  idx === 0 ? 'background:#fef3c7;' : idx === r.cotasCapas.length - 1 ? 'background:#e0f2fe;' : ''
                }">${c.toFixed(3)} m</td>`
            )
            .join('')}
        </tr>
      `;
    })
    .join('');

  const printWin = window.open('', '_blank', 'width=1100,height=800');
  if (!printWin) {
    alert('Por favor permití las ventanas emergentes para generar el PDF.');
    return;
  }

  printWin.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <title>Paquete Estructural - ${escapeHtml(calc.label)}</title>
      <style>
        @page { size: A4 landscape; margin: 12mm; }
        body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; margin: 0; padding: 15px; font-size: 12px; }
        .header-sheet { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #f59e0b; padding-bottom: 10px; margin-bottom: 14px; }
        .header-sheet h1 { margin: 0; font-size: 20px; color: #0f172a; }
        .summary-boxes { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; margin-bottom: 14px; }
        .s-box { border: 1px solid #cbd5e1; border-radius: 6px; padding: 7px 10px; background: #f8fafc; }
        .s-box .lbl { font-size: 10px; text-transform: uppercase; color: #64748b; display: block; }
        .s-box .val { font-size: 13px; font-weight: 700; color: #0f172a; }
        table { width: 100%; border-collapse: collapse; margin-top: 6px; }
        th, td { border: 1px solid #94a3b8; padding: 6px 8px; font-size: 11px; }
        th { background: #1e293b; color: #ffffff; text-transform: uppercase; font-size: 9.5px; }
        tr:nth-child(even) td { background: #f8fafc; }
        .no-print-bar { margin-bottom: 14px; padding: 10px; background: #fffbeb; border: 1px solid #f59e0b; border-radius: 6px; display: flex; justify-content: space-between; align-items: center; }
        .btn-print { background: #f59e0b; color: #1c1917; border: none; padding: 8px 16px; border-radius: 6px; font-weight: bold; cursor: pointer; }
        @media print { .no-print-bar { display: none !important; } body { padding: 0; } }
      </style>
    </head>
    <body>
      <div class="no-print-bar">
        <span>📄 <strong>Planilla de Cotas por Capas del Paquete Estructural.</strong> Elegí <strong>"Guardar como PDF"</strong> en el diálogo de impresión.</span>
        <button class="btn-print" onclick="window.print()">🖨️ Guardar como PDF / Imprimir</button>
      </div>
      <div class="header-sheet">
        <div>
          <h1>TOPITO — PLANILLA DE COTAS Y PAQUETE ESTRUCTURAL</h1>
          <div style="color:#475569; margin-top:3px;">Carpeta / Obra: <strong>${escapeHtml(folderName)}</strong> &nbsp;|&nbsp; Tramo: <strong>${escapeHtml(calc.label)}</strong></div>
        </div>
        <div style="text-align:right;">
          <div><strong>Fecha:</strong> ${escapeHtml(calc.timestamp)}</div>
          <div><strong>Capas:</strong> ${calc.layers.map((l) => `${escapeHtml(l.name)} (${l.thicknessCm} cm)`).join(' + ')}</div>
        </div>
      </div>
      <div class="summary-boxes">
        <div class="s-box" style="background:#fffbeb; border-color:#f59e0b;"><span class="lbl">Pendiente (%)</span><span class="val" style="color:#b45309;">${sign}${calc.pendientePct.toFixed(2)} %</span></div>
        <div class="s-box"><span class="lbl">Distancia / Intervalo</span><span class="val">${calc.dh.toFixed(2)} m / cada ${calc.intervalo.toFixed(2)} m</span></div>
        <div class="s-box"><span class="lbl">Pendiente por Intervalo</span><span class="val">${sign}${calc.desnivelPorIntervalo.toFixed(3)} m</span></div>
        <div class="s-box" style="background:#f0f9ff; border-color:#0284c7;"><span class="lbl">Espesor Total Paquete</span><span class="val" style="color:#0369a1;">${calc.totalThicknessCm.toFixed(1)} cm (${calc.totalThicknessM.toFixed(3)} m)</span></div>
        <div class="s-box"><span class="lbl">Cotas Rasante</span><span class="val">${calc.z1.toFixed(3)} → ${calc.z2.toFixed(3)} m</span></div>
        <div class="s-box"><span class="lbl">Cotas Subrasante</span><span class="val">${calc.z1Subrasante.toFixed(3)} → ${calc.z2Subrasante.toFixed(3)} m</span></div>
      </div>
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Progresiva</th>
            <th>Distancia [m]</th>
            <th>ΔZ Acum. [m]</th>
            ${headersHtml}
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <script>window.onload = function() { setTimeout(function() { window.print(); }, 350); };</script>
    </body>
    </html>
  `);
  printWin.document.close();
}

function exportStructuralPkgCsv(recordObj) {
  const calc = recordObj || lastStructuralCalculation;
  if (!calc || !calc.matrixRows) return;
  const layerHeaders = calc.interfaces.map((ifc) => `"${ifc.title} [m]"`).join(';');
  const lines = [
    'CALCULO DE COTAS, PENDIENTES Y PAQUETE ESTRUCTURAL - TOPITO',
    `Tramo;${calc.label}`,
    `Fecha;${calc.timestamp}`,
    `Distancia Horizontal [m];${calc.dh.toFixed(2)}`,
    `Intervalo [m];${calc.intervalo.toFixed(2)}`,
    `Pendiente [%];${calc.pendientePct.toFixed(3)}`,
    `Pendiente cada ${calc.intervalo.toFixed(2)} m [m];${calc.desnivelPorIntervalo.toFixed(3)}`,
    `Espesor Total Paquete [cm];${calc.totalThicknessCm.toFixed(1)}`,
    `Espesor Total Paquete [m];${calc.totalThicknessM.toFixed(3)}`,
    '',
    'CAPAS DEL PAQUETE ESTRUCTURAL',
    'Orden;Nombre_Capa;Espesor_cm;Espesor_m',
    ...calc.layers.map((l, i) => `${i + 1};"${l.name}";${l.thicknessCm};${(l.thicknessCm / 100).toFixed(3)}`),
    '',
    'MATRIZ DE COTAS POR PROGRESIVA Y CAPA',
    `Nro;Progresiva;Distancia_m;Desnivel_Acumulado_m;${layerHeaders}`,
    ...calc.matrixRows.map((r) =>
      [
        r.nro,
        r.progresiva,
        r.distancia.toFixed(2),
        r.dzAcumulado.toFixed(3),
        ...r.cotasCapas.map((c) => c.toFixed(3)),
      ].join(';')
    ),
  ];
  downloadCsv(`Topito_PaqueteEstructural_${calc.label}.csv`, lines.join('\r\n'));
}

// -------------------- Vista 8: Perfiles Transversales (Terreno, Proyecto y Paquete Estructural) --------------------
const csState = {
  id: null,
  label: 'Perfil 7 — Eje 273.262, Caño 271.980 y Cámara 271.710',
  cotaEje: 273.262,
  cotaTnEje: 272.428,
  widthLeft: 6.0,
  slopeLeft: -2.667,
  widthRight: 6.0,
  slopeRight: -2.667,
  applyPkg: true,
  points: [
    { name: 'Cordón Izq. (Pelo de Agua)', offset: -6.0, cotaTn: 272.602, cotaProy: 273.102 },
    { name: 'Eje (Asfalto Terminado)', offset: 0.0, cotaTn: 272.428, cotaProy: 273.262 },
    { name: 'Cordón Der. (Pelo de Agua)', offset: 6.0, cotaTn: 272.102, cotaProy: 273.102 },
  ],
  layers: [
    { id: 'cs_lyr_1', name: 'Carpeta Asfáltica', thicknessCm: 5 },
    { id: 'cs_lyr_2', name: 'Base Asfáltica', thicknessCm: 6 },
    { id: 'cs_lyr_3', name: 'Base Granular', thicknessCm: 15 },
    { id: 'cs_lyr_4', name: 'Sub-base', thicknessCm: 15 },
    { id: 'cs_lyr_5', name: 'Sub-rasante', thicknessCm: 30 },
  ],
  computedRecord: null,
};

function appendCsChatMessage(sender, htmlText) {
  const log = document.getElementById('csChatLog');
  if (!log) return;
  const isBot = sender === 'TOPITO';
  const div = document.createElement('div');
  div.style.marginBottom = '0.55rem';
  div.style.padding = '0.5rem 0.75rem';
  div.style.borderRadius = '8px';
  div.style.background = isBot ? 'rgba(245, 158, 11, 0.12)' : 'rgba(56, 189, 248, 0.12)';
  div.style.borderLeft = isBot ? '3px solid var(--primary)' : '3px solid var(--accent-blue)';
  div.innerHTML = `<strong style="color:${isBot ? 'var(--primary)' : 'var(--accent-blue)'};">${sender}:</strong> ${htmlText}`;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

function loadCsPresetProfile(presetNum) {
  csState.id = 'calc_' + Date.now();
  if (presetNum === 1) {
    document.getElementById('csLabel').value = 'Perfil 1 — Eje 273.950 y Caño Ø 450 mm (272.700)';
    document.getElementById('csCotaEje').value = '273.950';
    document.getElementById('csCotaTnEje').value = '272.840';
    document.getElementById('csPipeCotaSolera').value = '272.700';
    document.getElementById('csPipeCotaCamara').value = '';
    csState.points = [
      { name: 'Cordón Izq. (Pelo de Agua)', offset: -6.0, cotaTn: 273.363, cotaProy: 273.79 },
      { name: 'Eje (Asfalto Terminado)', offset: 0.0, cotaTn: 272.84, cotaProy: 273.95 },
      { name: 'Cordón Der. (Pelo de Agua)', offset: 6.0, cotaTn: 272.752, cotaProy: 273.79 },
    ];
    appendCsChatMessage(
      'TOPITO',
      'Cargué el <strong>Perfil 1</strong>: Terreno Natural (Izq: 273.363, Eje: 272.840, Der: 272.752), Proyecto Asfalto (Eje: 273.950, Bordes: 273.790) y Caño Ø 450 mm abajo en 272.700 m.'
    );
  } else if (presetNum === 2) {
    document.getElementById('csLabel').value = 'Perfil 2 — Caño 272.490 y Cámara 272.130';
    document.getElementById('csCotaEje').value = '273.689';
    document.getElementById('csCotaTnEje').value = '273.117';
    document.getElementById('csPipeCotaSolera').value = '272.490';
    document.getElementById('csPipeCotaCamara').value = '272.130';
    csState.points = [
      { name: 'Cordón Izq. (Pelo de Agua)', offset: -6.0, cotaTn: 273.2311, cotaProy: 273.529 },
      { name: 'Eje (Asfalto Terminado)', offset: 0.0, cotaTn: 273.117, cotaProy: 273.689 },
      { name: 'Cordón Der. (Pelo de Agua)', offset: 6.0, cotaTn: 272.659, cotaProy: 273.529 },
    ];
    appendCsChatMessage(
      'TOPITO',
      'Cargué el <strong>Perfil 2</strong>: Terreno Natural (Izq: 273.2311, Eje: 273.117, Der: 272.659), Proyecto Asfalto (Eje: 273.689, Bordes: 273.529), Caño abajo en <strong>272.490 m</strong> y Cámara abajo en <strong>272.130 m</strong>.'
    );
  } else if (presetNum === 3) {
    document.getElementById('csLabel').value = 'Perfil 3 — Eje 273.530, Caño 272.270 y Cámara 271.910';
    document.getElementById('csCotaEje').value = '273.530';
    document.getElementById('csCotaTnEje').value = '272.872';
    document.getElementById('csPipeCotaSolera').value = '272.270';
    document.getElementById('csPipeCotaCamara').value = '271.910';
    csState.points = [
      { name: 'Cordón Izq. (Pelo de Agua)', offset: -6.0, cotaTn: 273.05, cotaProy: 273.37 },
      { name: 'Eje (Asfalto Terminado)', offset: 0.0, cotaTn: 272.872, cotaProy: 273.53 },
      { name: 'Cordón Der. (Pelo de Agua)', offset: 6.0, cotaTn: 273.061, cotaProy: 273.37 },
    ];
    appendCsChatMessage(
      'TOPITO',
      'Cargué el <strong>Perfil 3</strong>: Terreno Natural (Izq: 273.050, Eje: 272.872, Der: 273.061), Proyecto Asfalto (Eje: 273.530, Bordes: 273.370), Caño abajo en <strong>272.270 m</strong> y Cámara abajo en <strong>271.910 m</strong>.'
    );
  } else if (presetNum === 4) {
    document.getElementById('csLabel').value = 'Perfil 4 — Eje 273.464, Caño 272.200 y Cámara 271.910';
    document.getElementById('csCotaEje').value = '273.464';
    document.getElementById('csCotaTnEje').value = '272.620';
    document.getElementById('csPipeCotaSolera').value = '272.200';
    document.getElementById('csPipeCotaCamara').value = '271.910';
    csState.points = [
      { name: 'Cordón Izq. (Pelo de Agua)', offset: -6.0, cotaTn: 272.796, cotaProy: 273.304 },
      { name: 'Eje (Asfalto Terminado)', offset: 0.0, cotaTn: 272.62, cotaProy: 273.464 },
      { name: 'Cordón Der. (Pelo de Agua)', offset: 6.0, cotaTn: 272.52, cotaProy: 273.304 },
    ];
    appendCsChatMessage(
      'TOPITO',
      'Cargué el <strong>Perfil 4</strong>: Terreno Natural (Izq: 272.796, Eje: 272.620, Der: 272.520), Proyecto Asfalto (Eje: 273.464, Bordes: 273.304), Caño abajo en <strong>272.200 m</strong> y Cámara abajo en <strong>271.910 m</strong>.'
    );
  } else if (presetNum === 5) {
    document.getElementById('csLabel').value = 'Perfil 5 — Eje 273.396, Bordes 273.282, Caño 272.130 y Cámara 272.860';
    document.getElementById('csCotaEje').value = '273.396';
    document.getElementById('csCotaTnEje').value = '272.555';
    document.getElementById('csPipeCotaSolera').value = '272.130';
    document.getElementById('csPipeCotaCamara').value = '272.860';
    csState.points = [
      { name: 'Cordón Izq. (Pelo de Agua)', offset: -6.0, cotaTn: 272.758, cotaProy: 273.282 },
      { name: 'Eje (Asfalto Terminado)', offset: 0.0, cotaTn: 272.555, cotaProy: 273.396 },
      { name: 'Cordón Der. (Pelo de Agua)', offset: 6.0, cotaTn: 272.417, cotaProy: 273.282 },
    ];
    appendCsChatMessage(
      'TOPITO',
      'Cargué el <strong>Perfil 5</strong>: Terreno Natural (Izq: 272.758, Eje: 272.555, Der: 272.417), Proyecto Asfalto (Eje: 273.396, Bordes: 273.282), Caño abajo en <strong>272.130 m</strong> y Cámara abajo en <strong>272.860 m</strong> (si la cámara era <strong>271.860 m</strong> podés cambiar el 2 por 1 en el casillero de Cámara Abajo).'
    );
  } else if (presetNum === 6) {
    document.getElementById('csLabel').value = 'Perfil 6 — Eje 273.331, Caño 272.050 y Cámara 271.770';
    document.getElementById('csCotaEje').value = '273.331';
    document.getElementById('csCotaTnEje').value = '272.468';
    document.getElementById('csPipeCotaSolera').value = '272.050';
    document.getElementById('csPipeCotaCamara').value = '271.770';
    csState.points = [
      { name: 'Cordón Izq. (Pelo de Agua)', offset: -6.0, cotaTn: 272.739, cotaProy: 273.171 },
      { name: 'Eje (Asfalto Terminado)', offset: 0.0, cotaTn: 272.468, cotaProy: 273.331 },
      { name: 'Cordón Der. (Pelo de Agua)', offset: 6.0, cotaTn: 272.527, cotaProy: 273.171 },
    ];
    appendCsChatMessage(
      'TOPITO',
      'Cargué el <strong>Perfil 6</strong>: Terreno Natural (Izq: 272.739, Eje: 272.468, Der: 272.527), Proyecto Asfalto (Eje: 273.331, Bordes: 273.171), Caño abajo en <strong>272.050 m</strong> y Cámara abajo en <strong>271.770 m</strong>.'
    );
  } else {
    document.getElementById('csLabel').value = 'Perfil 7 — Eje 273.262, Caño 271.980 y Cámara 271.710';
    document.getElementById('csCotaEje').value = '273.262';
    document.getElementById('csCotaTnEje').value = '272.428';
    document.getElementById('csPipeCotaSolera').value = '271.980';
    document.getElementById('csPipeCotaCamara').value = '271.710';
    csState.points = [
      { name: 'Cordón Izq. (Pelo de Agua)', offset: -6.0, cotaTn: 272.602, cotaProy: 273.102 },
      { name: 'Eje (Asfalto Terminado)', offset: 0.0, cotaTn: 272.428, cotaProy: 273.262 },
      { name: 'Cordón Der. (Pelo de Agua)', offset: 6.0, cotaTn: 272.102, cotaProy: 273.102 },
    ];
    appendCsChatMessage(
      'TOPITO',
      'Cargué el <strong>Perfil 7</strong>: Terreno Natural (Izq: 272.602, Eje: 272.428, Der: 272.102), Proyecto Asfalto (Eje: 273.262, Bordes: 273.102), Caño abajo en <strong>271.980 m</strong> y Cámara abajo en <strong>271.710 m</strong>.'
    );
  }

  document.getElementById('csWidthLeft').value = '6.00';
  document.getElementById('csSlopeLeft').value = '-2.667';
  document.getElementById('csWidthRight').value = '6.00';
  document.getElementById('csSlopeRight').value = '-2.667';
  document.getElementById('csApplyPkg').checked = true;
  document.getElementById('csIncludePipe').checked = true;
  document.getElementById('csPipeDiameter').value = '450';
  document.getElementById('csPipeOffset').value = '0.00';
  document.getElementById('csPipeRefMode').value = 'solera';
  document.getElementById('groupCsPipeTapada').classList.add('hidden');
  document.getElementById('groupCsPipeSolera').classList.remove('hidden');

  renderCsPointsInputs();
  renderCsLayersInputs();
  calculateCrossSection();
}

function parseAndApplyCsChatText() {
  const inp = document.getElementById('csChatInput');
  const rawText = inp.value.trim();
  if (!rawText) return;

  appendCsChatMessage('Vos', escapeHtml(rawText));
  const txt = rawText.toLowerCase().replace(/,/g, ' ');

  // Dividir el texto en bloque de terreno natural y bloque de proyecto/asfalto/caño/cámara
  let tnEje = null,
    tnIzq = null,
    tnDer = null;
  let proyEje = null,
    proyIzq = null,
    proyDer = null;
  let cotaCano = null,
    cotaCamara = null,
    diamCano = null,
    distBorde = 6.0;

  // Buscar distancia al eje si dice "distancia X metros" o "a X m"
  const mDist = txt.match(/distancia\s+(\d+(?:\.\d+)?)\s*m/);
  if (mDist) distBorde = parseFloat(mDist[1]);

  // Buscar diámetro de caño (450, 1200, 600, 800, 1000)
  const mDiam = txt.match(/(?:caño|cano|ø)\s*(?:de)?\s*(400|450|500|600|800|1000|1200)\s*(?:mm)?/);
  if (mDiam) diamCano = parseInt(mDiam[1], 10);

  // Buscar cota de caño abajo
  const mCano = txt.match(/(?:caño|cano)[^0-9]{1,35}?(\d{2,4}\.\d+)/);
  if (mCano) cotaCano = parseFloat(mCano[1]);

  // Buscar cota de cámara abajo
  const mCamara = txt.match(/(?:camara|cámara)[^0-9]{1,35}?(\d{2,4}\.\d+)/);
  if (mCamara) cotaCamara = parseFloat(mCamara[1]);

  // Separar donde empieza "proyecto" o "projecto" o "asfalto" o "terminada"
  const idxProy = txt.search(/proyecto|projecto|asfalto|terminad/);
  const partTn = idxProy > 0 ? txt.slice(0, idxProy) : txt;
  const partProy = idxProy > 0 ? txt.slice(idxProy) : '';

  // Extraer Terreno Natural (Eje, Izq, Der) de partTn (soporta "Der", "Derecho", "Izq", "Izquierdo")
  const mTnEje = partTn.match(/eje[^0-9]{1,25}?(\d{2,4}\.\d+)/);
  if (mTnEje) tnEje = parseFloat(mTnEje[1]);

  const mTnDer = partTn.match(/\bder(?:ech[oa])?[^0-9]{1,35}?(\d{2,4}\.\d+)/);
  if (mTnDer) tnDer = parseFloat(mTnDer[1]);

  const mTnIzqVal = partTn.match(/\bizq(?:uierd[oa])?[^0-9]{1,35}?(\d{2,4}\.\d+)/);
  if (mTnIzqVal) tnIzq = parseFloat(mTnIzqVal[1]);

  // Extraer Proyecto (Eje, Izq, Der / Bordes) de partProy
  if (partProy) {
    const mProyEje = partProy.match(/eje[^0-9]{1,25}?(\d{2,4}\.\d+)/);
    if (mProyEje) proyEje = parseFloat(mProyEje[1]);

    // Verificar si dice "bordes 273.37", "derecha e izquierda = 273.529", "costados / cordones ... 273.79"
    const mAmbos = partProy.match(/(?:bordes|derecha\s+e\s+izquierda|izquierda\s+y\s+derecha|cordones|costados)[^0-9]{1,40}?(\d{2,4}\.\d+)/);
    if (mAmbos) {
      proyIzq = parseFloat(mAmbos[1]);
      proyDer = parseFloat(mAmbos[1]);
    } else {
      const mPDer = partProy.match(/\bder(?:ech[oa])?[^0-9]{1,25}?(\d{2,4}\.\d+)/);
      const mPIzq = partProy.match(/\bizq(?:uierd[oa])?[^0-9]{1,25}?(\d{2,4}\.\d+)/);
      if (mPDer) proyDer = parseFloat(mPDer[1]);
      if (mPIzq) proyIzq = parseFloat(mPIzq[1]);
    }
  }

  // Aplicar valores detectados a csState y al formulario
  const curIzq = csState.points[0] || { name: 'Cordón Izq. (Pelo de Agua)', offset: -6, cotaTn: 273.2311, cotaProy: 273.529 };
  const curEje = csState.points[1] || { name: 'Eje (Asfalto Terminado)', offset: 0, cotaTn: 273.117, cotaProy: 273.689 };
  const curDer = csState.points[2] || { name: 'Cordón Der. (Pelo de Agua)', offset: 6, cotaTn: 272.659, cotaProy: 273.529 };

  if (tnIzq !== null) curIzq.cotaTn = tnIzq;
  if (tnEje !== null) {
    curEje.cotaTn = tnEje;
    document.getElementById('csCotaTnEje').value = tnEje.toFixed(3);
  }
  if (tnDer !== null) curDer.cotaTn = tnDer;

  if (proyIzq !== null) curIzq.cotaProy = proyIzq;
  if (proyEje !== null) {
    curEje.cotaProy = proyEje;
    document.getElementById('csCotaEje').value = proyEje.toFixed(3);
  }
  if (proyDer !== null) curDer.cotaProy = proyDer;

  curIzq.offset = -Math.abs(distBorde);
  curDer.offset = Math.abs(distBorde);
  csState.points = [curIzq, curEje, curDer];

  if (diamCano !== null) {
    document.getElementById('csIncludePipe').checked = true;
    document.getElementById('csPipeDiameter').value = String(diamCano);
    document.getElementById('csPipeWallMm').value = getDefaultPipeWallMm(diamCano);
  }
  if (cotaCano !== null) {
    document.getElementById('csIncludePipe').checked = true;
    document.getElementById('csPipeRefMode').value = 'solera';
    document.getElementById('groupCsPipeTapada').classList.add('hidden');
    document.getElementById('groupCsPipeSolera').classList.remove('hidden');
    document.getElementById('csPipeCotaSolera').value = cotaCano.toFixed(3);
  }
  if (cotaCamara !== null) {
    document.getElementById('csIncludePipe').checked = true;
    document.getElementById('csPipeCotaCamara').value = cotaCamara.toFixed(3);
  }

  csState.id = 'calc_' + Date.now();
  renderCsPointsInputs();
  renderCsLayersInputs();
  calculateCrossSection();
  inp.value = '';

  appendCsChatMessage(
    'TOPITO',
    `¡Perfil actualizado y graficado!
     • <strong>Terreno Natural:</strong> Izq = ${curIzq.cotaTn.toFixed(4)} m | Eje = ${curEje.cotaTn.toFixed(3)} m | Der = ${curDer.cotaTn.toFixed(3)} m<br/>
     • <strong>Proyecto Asfalto:</strong> Izq = ${curIzq.cotaProy.toFixed(3)} m | Eje = ${curEje.cotaProy.toFixed(3)} m | Der = ${curDer.cotaProy.toFixed(3)} m<br/>
     • <strong>Caño Abajo:</strong> ${document.getElementById('csPipeCotaSolera').value} m ${
      cotaCamara !== null ? ` | <strong>Cámara Abajo:</strong> ${cotaCamara.toFixed(3)} m` : ''
    }`
  );
}

function renderCrossSectionView(folder) {
  document.getElementById('csFolderBadge').textContent = folder.name;
  if (!csState.id) csState.id = 'calc_' + Date.now();
  const chatLog = document.getElementById('csChatLog');
  if (chatLog && chatLog.children.length === 0) {
    appendCsChatMessage(
      'TOPITO',
      '¡Hola! Ya dejé cargado tu <strong>Perfil 7</strong> (TN: Izq 272.602, Eje 272.428, Der 272.102 | Proyecto Asfalto: Eje 273.262, Bordes 273.102 | Caño Abajo: 271.980 m | Cámara Abajo: 271.710 m). Podés pegarme otro perfil acá o alternar entre Perfil 1 a 7 arriba.'
    );
  }
  renderCsPointsInputs();
  renderCsLayersInputs();
  calculateCrossSection();
  renderRecordsTable(
    document.getElementById('csHistoryTable'),
    folder.records || [],
    folder.id,
    () => renderCrossSectionView(folder)
  );
}

function resetCsDefault() {
  loadCsPresetProfile(7);
}

function applyCsCrownToPoints(resetPoints = false) {
  const cotaEje = parseFloat(document.getElementById('csCotaEje').value) || 100.5;
  const cotaTnEje = parseFloat(document.getElementById('csCotaTnEje').value) || 100.35;
  const wLeft = Math.abs(parseFloat(document.getElementById('csWidthLeft').value) || 3.5);
  const sLeft = parseFloat(document.getElementById('csSlopeLeft').value) || 0;
  const wRight = Math.abs(parseFloat(document.getElementById('csWidthRight').value) || 3.5);
  const sRight = parseFloat(document.getElementById('csSlopeRight').value) || 0;

  if (resetPoints || csState.points.length === 0) {
    csState.points = [
      {
        name: 'Borde Izquierdo',
        offset: -wLeft,
        cotaTn: Number((cotaTnEje - 0.07).toFixed(3)),
        cotaProy: Number((cotaEje + wLeft * (sLeft / 100)).toFixed(3)),
      },
      {
        name: '1/2 Calzada Izq.',
        offset: -wLeft / 2,
        cotaTn: Number((cotaTnEje - 0.03).toFixed(3)),
        cotaProy: Number((cotaEje + (wLeft / 2) * (sLeft / 100)).toFixed(3)),
      },
      {
        name: 'Eje de Calzada',
        offset: 0.0,
        cotaTn: Number(cotaTnEje.toFixed(3)),
        cotaProy: Number(cotaEje.toFixed(3)),
      },
      {
        name: '1/2 Calzada Der.',
        offset: wRight / 2,
        cotaTn: Number((cotaTnEje - 0.04).toFixed(3)),
        cotaProy: Number((cotaEje + (wRight / 2) * (sRight / 100)).toFixed(3)),
      },
      {
        name: 'Borde Derecho',
        offset: wRight,
        cotaTn: Number((cotaTnEje - 0.09).toFixed(3)),
        cotaProy: Number((cotaEje + wRight * (sRight / 100)).toFixed(3)),
      },
    ];
  } else {
    // Actualizar las cotas de proyecto de los puntos actuales usando el bombeo/peralte respecto al eje
    csState.points.forEach((pt) => {
      const dist = Math.abs(pt.offset);
      if (Math.abs(pt.offset) < 1e-4) {
        pt.cotaProy = Number(cotaEje.toFixed(3));
      } else if (pt.offset < 0) {
        pt.cotaProy = Number((cotaEje + dist * (sLeft / 100)).toFixed(3));
      } else {
        pt.cotaProy = Number((cotaEje + dist * (sRight / 100)).toFixed(3));
      }
    });
  }

  renderCsPointsInputs();
  calculateCrossSection();
}

function renderCsPointsInputs() {
  // Ordenar de izquierda (menor offset) a derecha (mayor offset)
  csState.points.sort((a, b) => a.offset - b.offset);

  const container = document.getElementById('csPointsList');
  container.innerHTML = `
    <table class="records-table">
      <thead>
        <tr>
          <th>Punto / Ubicación</th>
          <th>Dist. al Eje [m]</th>
          <th>Cota Terreno Medida [m]</th>
          <th>Cota Proyecto (Rasante) [m]</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        ${csState.points
          .map(
            (pt, idx) => `
          <tr>
            <td>
              <input
                type="text"
                class="table-input"
                style="width:135px;"
                data-cs-pt-name="${idx}"
                value="${escapeHtml(pt.name)}"
              />
            </td>
            <td>
              <input
                type="number"
                step="any"
                class="table-input"
                style="width:88px;"
                data-cs-pt-off="${idx}"
                value="${pt.offset}"
              />
            </td>
            <td>
              <input
                type="number"
                step="any"
                class="table-input"
                style="width:105px; border-color:rgba(16,185,129,0.5);"
                data-cs-pt-tn="${idx}"
                value="${pt.cotaTn}"
              />
            </td>
            <td>
              <input
                type="number"
                step="any"
                class="table-input"
                style="width:105px; border-color:rgba(245,158,11,0.5);"
                data-cs-pt-proy="${idx}"
                value="${pt.cotaProy}"
              />
            </td>
            <td>
              <button type="button" class="btn-delete-folder" data-cs-pt-del="${idx}" title="Quitar punto">✕</button>
            </td>
          </tr>
        `
          )
          .join('')}
      </tbody>
    </table>
  `;

  container.querySelectorAll('[data-cs-pt-name]').forEach((inp) => {
    inp.addEventListener('input', (e) => {
      const idx = parseInt(e.target.getAttribute('data-cs-pt-name'), 10);
      csState.points[idx].name = e.target.value;
      calculateCrossSection();
    });
  });

  container.querySelectorAll('[data-cs-pt-off]').forEach((inp) => {
    inp.addEventListener('change', (e) => {
      const idx = parseInt(e.target.getAttribute('data-cs-pt-off'), 10);
      const val = parseFloat(e.target.value);
      if (!isNaN(val)) {
        csState.points[idx].offset = val;
        renderCsPointsInputs();
        calculateCrossSection();
      }
    });
  });

  container.querySelectorAll('[data-cs-pt-tn]').forEach((inp) => {
    inp.addEventListener('input', (e) => {
      const idx = parseInt(e.target.getAttribute('data-cs-pt-tn'), 10);
      const val = parseFloat(e.target.value);
      if (!isNaN(val)) {
        csState.points[idx].cotaTn = val;
        calculateCrossSection();
      }
    });
  });

  container.querySelectorAll('[data-cs-pt-proy]').forEach((inp) => {
    inp.addEventListener('input', (e) => {
      const idx = parseInt(e.target.getAttribute('data-cs-pt-proy'), 10);
      const val = parseFloat(e.target.value);
      if (!isNaN(val)) {
        csState.points[idx].cotaProy = val;
        calculateCrossSection();
      }
    });
  });

  container.querySelectorAll('[data-cs-pt-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-cs-pt-del'), 10);
      if (csState.points.length <= 2) {
        alert('El perfil transversal debe tener al menos 2 puntos.');
        return;
      }
      csState.points.splice(idx, 1);
      renderCsPointsInputs();
      calculateCrossSection();
    });
  });
}

function renderCsLayersInputs() {
  const listEl = document.getElementById('csLayersList');
  const applyPkg = document.getElementById('csApplyPkg').checked;
  csState.applyPkg = applyPkg;
  document.getElementById('csPkgConfigWrapper').style.opacity = applyPkg ? '1' : '0.45';

  const totalCm = applyPkg
    ? csState.layers.reduce((acc, l) => acc + (parseFloat(l.thicknessCm) || 0), 0)
    : 0;
  document.getElementById('csTotalThicknessBadge').textContent = applyPkg
    ? `Total: ${totalCm.toFixed(1)} cm (${(totalCm / 100).toFixed(3)} m)`
    : 'Sin paquete (0 cm)';

  let accumCm = 0;
  listEl.innerHTML = csState.layers
    .map((lyr, idx) => {
      accumCm += parseFloat(lyr.thicknessCm) || 0;
      return `
        <div style="display:flex; align-items:center; gap:0.55rem; background:var(--bg-input); border:1px solid var(--border); padding:0.45rem 0.7rem; border-radius:8px;">
          <span class="badge" style="min-width:58px; text-align:center;">Capa ${idx + 1}</span>
          <input
            type="text"
            class="table-input"
            style="flex:1.5; width:auto;"
            data-cs-lyr-name="${idx}"
            value="${escapeHtml(lyr.name)}"
          />
          <input
            type="number"
            step="any"
            min="0.1"
            class="table-input"
            style="width:76px;"
            data-cs-lyr-cm="${idx}"
            value="${lyr.thicknessCm}"
          />
          <span class="muted" style="font-size:0.78rem;">cm (−${accumCm.toFixed(0)} cm)</span>
          <button type="button" class="btn-delete-folder" data-cs-lyr-del="${idx}" title="Quitar capa">✕</button>
        </div>
      `;
    })
    .join('');

  listEl.querySelectorAll('[data-cs-lyr-name]').forEach((inp) => {
    inp.addEventListener('input', (e) => {
      const idx = parseInt(e.target.getAttribute('data-cs-lyr-name'), 10);
      csState.layers[idx].name = e.target.value;
      calculateCrossSection();
    });
  });

  listEl.querySelectorAll('[data-cs-lyr-cm]').forEach((inp) => {
    inp.addEventListener('change', (e) => {
      const idx = parseInt(e.target.getAttribute('data-cs-lyr-cm'), 10);
      const val = parseFloat(e.target.value);
      if (!isNaN(val) && val > 0) {
        csState.layers[idx].thicknessCm = val;
        renderCsLayersInputs();
        calculateCrossSection();
      }
    });
  });

  listEl.querySelectorAll('[data-cs-lyr-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-cs-lyr-del'), 10);
      if (csState.layers.length <= 1) {
        alert('Debe quedar al menos 1 capa (o desmarcá la casilla de aplicar paquete estructural).');
        return;
      }
      csState.layers.splice(idx, 1);
      renderCsLayersInputs();
      calculateCrossSection();
    });
  });
}

function interpolateAtOffset(sortedPts, targetOffset, key) {
  if (!sortedPts || sortedPts.length === 0) return 100;
  if (targetOffset <= sortedPts[0].offset) return sortedPts[0][key];
  if (targetOffset >= sortedPts[sortedPts.length - 1].offset) return sortedPts[sortedPts.length - 1][key];
  for (let i = 0; i < sortedPts.length - 1; i++) {
    const a = sortedPts[i];
    const b = sortedPts[i + 1];
    if (targetOffset >= a.offset && targetOffset <= b.offset) {
      const span = b.offset - a.offset;
      if (Math.abs(span) < 1e-6) return a[key];
      const t = (targetOffset - a.offset) / span;
      return a[key] + t * (b[key] - a[key]);
    }
  }
  return sortedPts[0][key];
}

function calculateCrossSection() {
  const label = document.getElementById('csLabel').value.trim() || 'Perfil Transversal';
  const applyPkg = document.getElementById('csApplyPkg').checked;
  const includePipe = document.getElementById('csIncludePipe').checked;
  csState.label = label;
  csState.applyPkg = applyPkg;

  document.getElementById('csPipeConfigWrapper').classList.toggle('hidden', !includePipe);

  const activeLayers = applyPkg ? csState.layers : [];
  const pkgInterfaces = buildInterfacesFromLayers(activeLayers, null);
  const totalThicknessCm = pkgInterfaces[pkgInterfaces.length - 1].depthCm;
  const totalThicknessM = pkgInterfaces[pkgInterfaces.length - 1].depthM;

  // Ordenar puntos de izquierda a derecha
  const pts = [...csState.points].sort((a, b) => a.offset - b.offset);

  // Configurar datos de cañería (450 mm o 1200 mm, etc.) si está activada
  let pipeInfo = null;
  if (includePipe) {
    const diamMm = parseInt(document.getElementById('csPipeDiameter').value, 10) || 450;
    const count = parseInt(document.getElementById('csPipeCount').value, 10) || 1;
    const pipeOffset = parseFloat(document.getElementById('csPipeOffset').value) || 0;
    const refMode = document.getElementById('csPipeRefMode').value; // 'tapada' | 'solera'
    const wallMm = parseFloat(document.getElementById('csPipeWallMm').value) || getDefaultPipeWallMm(diamMm);
    const beddingCm = parseFloat(document.getElementById('csPipeBeddingCm').value) || 10;
    const clearanceCm = parseFloat(document.getElementById('csPipeTrenchClearanceCm').value) || 30;

    const diamIntM = diamMm / 1000;
    const wallM = wallMm / 1000;
    const diamExtM = diamIntM + 2 * wallM;
    const beddingM = beddingCm / 100;
    const clearanceM = clearanceCm / 100;

    const cotaProyAtPipe = interpolateAtOffset(pts, pipeOffset, 'cotaProy');
    const cotaTnAtPipe = interpolateAtOffset(pts, pipeOffset, 'cotaTn');

    let cotaLomo = 0;
    let cotaSolera = 0;
    let tapadaRasanteM = 0;

    if (refMode === 'tapada') {
      tapadaRasanteM = parseFloat(document.getElementById('csPipeTapadaM').value) || 0.8;
      cotaLomo = cotaProyAtPipe - tapadaRasanteM;
      cotaSolera = cotaLomo - wallM - diamIntM;
      document.getElementById('csPipeCotaSolera').value = cotaSolera.toFixed(3);
    } else {
      cotaSolera = parseFloat(document.getElementById('csPipeCotaSolera').value) || cotaProyAtPipe - 1.3;
      cotaLomo = cotaSolera + diamIntM + wallM;
      tapadaRasanteM = cotaProyAtPipe - cotaLomo;
      document.getElementById('csPipeTapadaM').value = tapadaRasanteM.toFixed(3);
    }

    const cotaTechoInt = cotaSolera + diamIntM;
    const cotaBaseExt = cotaSolera - wallM;
    const cotaFondoZanja = cotaBaseExt - beddingM;
    const tapadaTerrenoM = cotaTnAtPipe - cotaLomo;
    const profExcavDesdeTn = Math.max(0, cotaTnAtPipe - cotaFondoZanja);
    const profDesdeRasante = cotaProyAtPipe - cotaFondoZanja;
    const sepBetweenPipesM = count > 1 ? 0.2 : 0;
    const anchoZanjaM = count * diamExtM + (count - 1) * sepBetweenPipesM + 2 * clearanceM;
    const areaZanjaM2 = anchoZanjaM * profExcavDesdeTn;

    const rawCamara = document.getElementById('csPipeCotaCamara').value.trim();
    const hasCamara = rawCamara !== '' && !isNaN(parseFloat(rawCamara));
    const cotaCamara = hasCamara ? parseFloat(rawCamara) : null;
    const diffSoleraACamara = hasCamara ? cotaSolera - cotaCamara : null;
    const diffTnACamara = hasCamara ? cotaCamara - cotaTnAtPipe : null;
    const profAsfaltoACamara = hasCamara ? cotaProyAtPipe - cotaCamara : null;

    pipeInfo = {
      enabled: true,
      diamMm,
      count,
      pipeOffset,
      refMode,
      wallMm,
      beddingCm,
      clearanceCm,
      diamIntM,
      wallM,
      diamExtM,
      beddingM,
      cotaProyAtPipe,
      cotaTnAtPipe,
      cotaLomo,
      cotaTechoInt,
      cotaSolera,
      cotaBaseExt,
      cotaFondoZanja,
      tapadaRasanteM,
      tapadaTerrenoM,
      profExcavDesdeTn,
      profDesdeRasante,
      anchoZanjaM,
      areaZanjaM2,
      sepBetweenPipesM,
      hasCamara,
      cotaCamara,
      diffSoleraACamara,
      diffTnACamara,
      profAsfaltoACamara,
    };

    document.getElementById('csPipeStatusBadge').textContent = hasCamara
      ? `${count}x Ø ${diamMm} mm + Cámara`
      : `${count}x Ø ${diamMm} mm`;
    document.getElementById('csPipeSummaryBox').innerHTML = `
      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(195px, 1fr)); gap:0.45rem; font-size:0.86rem;">
        <div><strong>Caño seleccionado:</strong> <span style="color:var(--primary);">${count} × Ø ${diamMm} mm</span> (Pared: ${wallMm} mm)</div>
        <div><strong>Cota Lomo (Extradós Sup.):</strong> <span style="color:#38bdf8; font-weight:700;">${cotaLomo.toFixed(3)} m</span></div>
        <div><strong>Cota Abajo Caño (Solera):</strong> <span style="color:var(--primary); font-weight:700;">${cotaSolera.toFixed(3)} m</span></div>
        <div><strong>Cota Base Exterior Caño:</strong> <strong>${cotaBaseExt.toFixed(3)} m</strong></div>
        <div><strong>Cota Fondo de Zanja (c/Cama):</strong> <span style="color:#34d399; font-weight:700;">${cotaFondoZanja.toFixed(3)} m</span></div>
        <div><strong>Excavar Caño desde TN:</strong> <span style="color:#f87171; font-weight:700;">▼ ${(cotaSolera - cotaTnAtPipe).toFixed(3)} m (Zanja: −${profExcavDesdeTn.toFixed(3)} m)</span></div>
        ${
          hasCamara
            ? `<div style="grid-column: 1 / -1; border-top:1px dashed var(--border); padding-top:0.35rem; margin-top:0.15rem;">
                 <strong>Cota Cámara Abajo:</strong> <span style="color:#a855f7; font-weight:800; font-size:0.95rem;">${cotaCamara.toFixed(3)} m</span>
                 &nbsp;|&nbsp; <strong>Escalón Caño→Cámara:</strong> ↕ ${(diffSoleraACamara * 100).toFixed(1)} cm (${diffSoleraACamara.toFixed(3)} m)
                 &nbsp;|&nbsp; <strong>Excavar Cámara desde TN (${cotaTnAtPipe.toFixed(3)}):</strong> <span style="color:#f87171; font-weight:800;">▼ ${diffTnACamara.toFixed(3)} m (${(diffTnACamara * 100).toFixed(1)} cm)</span>
               </div>`
            : ''
        }
      </div>
    `;
  } else {
    document.getElementById('csPipeStatusBadge').textContent = 'Sin caño';
  }

  const interfaces = buildInterfacesFromLayers(
    activeLayers,
    pipeInfo
      ? {
          enabled: true,
          diamMm: pipeInfo.diamMm,
          wallMm: pipeInfo.wallMm,
          tapadaCm: pipeInfo.tapadaRasanteM * 100,
          beddingCm: pipeInfo.beddingCm,
          depthCamaraCm: pipeInfo.hasCamara ? pipeInfo.profAsfaltoACamara * 100 : null,
        }
      : null
  );

  // Construir filas detalladas del perfil transversal
  const lastPkgInterfaceIdx = activeLayers.length; // Índice de Subrasante del paquete
  const sectionRows = pts.map((pt, i) => {
    const cotasCapas = interfaces.map((ifc) => pt.cotaProy - ifc.depthM);
    const cotaSubrasante = cotasCapas[lastPkgInterfaceIdx];
    const diffRasante = pt.cotaProy - pt.cotaTn;
    const diffSubrasante = cotaSubrasante - pt.cotaTn;

    return {
      nro: i + 1,
      name: pt.name,
      offset: pt.offset,
      cotaTn: pt.cotaTn,
      cotaProy: pt.cotaProy,
      diffRasante,
      cotasCapas,
      cotaSubrasante,
      diffSubrasante,
    };
  });

  // Calcular Áreas transversales de Corte (Excavación) y Relleno (Terraplén) entre Terreno Natural y Fondo de Caja (Subrasante)
  let areaCorteM2 = 0;
  let areaRellenoM2 = 0;
  for (let i = 0; i < sectionRows.length - 1; i++) {
    const pA = sectionRows[i];
    const pB = sectionRows[i + 1];
    const widthSeg = Math.abs(pB.offset - pA.offset);
    if (widthSeg <= 0) continue;

    // d = Cota_Subrasante - Cota_TN (>0 relleno, <0 excavación/corte)
    const dA = pA.diffSubrasante;
    const dB = pB.diffSubrasante;

    if (dA >= 0 && dB >= 0) {
      areaRellenoM2 += ((dA + dB) / 2) * widthSeg;
    } else if (dA <= 0 && dB <= 0) {
      areaCorteM2 += ((Math.abs(dA) + Math.abs(dB)) / 2) * widthSeg;
    } else {
      // Cruce entre corte y relleno dentro del segmento
      const totalAbs = Math.abs(dA) + Math.abs(dB);
      const wA = widthSeg * (Math.abs(dA) / totalAbs);
      const wB = widthSeg - wA;
      if (dA > 0) {
        areaRellenoM2 += (dA * wA) / 2;
        areaCorteM2 += (Math.abs(dB) * wB) / 2;
      } else {
        areaCorteM2 += (Math.abs(dA) * wA) / 2;
        areaRellenoM2 += (dB * wB) / 2;
      }
    }
  }

  if (pipeInfo) {
    areaCorteM2 += pipeInfo.areaZanjaM2;
  }

  // Buscar punto de eje (o el más cercano a 0)
  const ejeRow = sectionRows.reduce((prev, curr) =>
    Math.abs(curr.offset) < Math.abs(prev.offset) ? curr : prev
  );
  const leftMost = sectionRows[0];
  const rightMost = sectionRows[sectionRows.length - 1];
  const totalWidth = rightMost.offset - leftMost.offset;

  // Procedimiento matemático paso a paso
  const procedureSteps = [
    {
      title: '1. Comparación en el Eje (Terreno Natural vs. Proyecto)',
      formula: `Cota Proy. Eje (${ejeRow.cotaProy.toFixed(3)} m) − Cota Terreno Eje (${ejeRow.cotaTn.toFixed(3)} m)`,
      result: `A Rasante: ${(ejeRow.diffRasante >= 0 ? 'SUBIR +' : 'BAJAR ') + ejeRow.diffRasante.toFixed(3)} m  |  A Fondo de Caja: ${(ejeRow.diffSubrasante >= 0 ? 'SUBIR +' : 'BAJAR ') + ejeRow.diffSubrasante.toFixed(3)} m`,
    },
    {
      title: '2. Pendientes Transversales (Bombeo / Peralte entre Eje y Bordes)',
      formula: `Izq (${leftMost.offset.toFixed(2)} m): ${leftMost.cotaProy.toFixed(3)} m  |  Eje: ${ejeRow.cotaProy.toFixed(3)} m  |  Der (+${rightMost.offset.toFixed(2)} m): ${rightMost.cotaProy.toFixed(3)} m`,
      result: `Desnivel Eje→Borde Izq: ${(leftMost.cotaProy - ejeRow.cotaProy).toFixed(3)} m  |  Eje→Borde Der: ${(rightMost.cotaProy - ejeRow.cotaProy).toFixed(3)} m`,
    },
    {
      title: '3. Paquete Estructural Aplicado al Perfil Transversal',
      formula: applyPkg
        ? activeLayers.map((l) => `${l.name} (${l.thicknessCm} cm)`).join(' + ')
        : 'Sin paquete estructural aplicado (0 cm)',
      result: `Espesor Total = ${totalThicknessCm.toFixed(1)} cm (${totalThicknessM.toFixed(3)} m) descontados en cada punto del perfil`,
    },
    ...(pipeInfo
      ? [
          {
            title: `4. Cálculo de Cotas de Caño Ø ${pipeInfo.diamMm} mm (${pipeInfo.count} caño/s en X = ${pipeInfo.pipeOffset.toFixed(2)} m)`,
            formula: `Lomo = ${pipeInfo.cotaLomo.toFixed(3)} m  |  Solera (Intradós) = Lomo − Pared(${pipeInfo.wallM.toFixed(3)}) − Ø(${pipeInfo.diamIntM.toFixed(3)})`,
            result: `Cota Solera = ${pipeInfo.cotaSolera.toFixed(3)} m  |  Cota Fondo Zanja = ${pipeInfo.cotaFondoZanja.toFixed(3)} m (Excav. desde TN: −${pipeInfo.profExcavDesdeTn.toFixed(3)} m)`,
          },
        ]
      : []),
    {
      title: `${pipeInfo ? '5' : '4'}. Áreas de Movimiento de Suelo en la Sección Transversal`,
      formula: `Integración trapecial entre Terreno Natural y Subrasante${pipeInfo ? ` + Zanja Caño Ø${pipeInfo.diamMm}mm (${pipeInfo.areaZanjaM2.toFixed(2)} m²)` : ''}`,
      result: `Área Total de Corte / Excavación: ${areaCorteM2.toFixed(3)} m²  |  Área de Relleno / Terraplén: ${areaRellenoM2.toFixed(3)} m²`,
    },
  ];

  // Actualizar métricas UI
  document.getElementById('resCsEjeCompare').textContent = `Proy: ${ejeRow.cotaProy.toFixed(3)} m | TN: ${ejeRow.cotaTn.toFixed(3)} m`;
  const sRas = ejeRow.diffRasante >= 0 ? '+' : '';
  const sSub = ejeRow.diffSubrasante >= 0 ? '+' : '';
  document.getElementById('resCsEjeDiff').textContent = `Ras: ${sRas}${ejeRow.diffRasante.toFixed(3)} m | Caja: ${sSub}${ejeRow.diffSubrasante.toFixed(3)} m`;
  document.getElementById('resCsBordesProy').textContent = `Izq: ${leftMost.cotaProy.toFixed(3)} m | Der: ${rightMost.cotaProy.toFixed(3)} m`;
  document.getElementById('resCsEspesorTotal').textContent = applyPkg
    ? `${totalThicknessCm.toFixed(1)} cm (${totalThicknessM.toFixed(3)} m)`
    : '0.0 cm (Solo Rasante)';
  document.getElementById('resCsAreaCorte').textContent = `${areaCorteM2.toFixed(3)} m²`;
  document.getElementById('resCsAreaRelleno').textContent = `${areaRellenoM2.toFixed(3)} m²`;

  const badge = document.getElementById('csPkgStatusBadge');
  badge.className = applyPkg ? 'direction-badge up' : 'direction-badge flat';
  badge.textContent = applyPkg ? `Con Paquete (${totalThicknessCm.toFixed(0)} cm)` : 'Solo Rasante vs. Terreno';

  // Selector de capa para Planilla de Nivelación de Terreno con PF y Plano Visual
  const selLayer = document.getElementById('csSelectLayerForLeveling');
  selLayer.innerHTML = interfaces
    .map((ifc, idx) => `<option value="${idx}">${escapeHtml(ifc.title)} (−${ifc.depthCm.toFixed(1)} cm)</option>`)
    .join('');

  csState.computedRecord = {
    id: csState.id || 'calc_' + Date.now(),
    taskType: 'Perfil Transversal',
    label,
    applyPkg,
    totalThicknessCm,
    totalThicknessM,
    areaCorteM2,
    areaRellenoM2,
    z1: ejeRow.cotaTn,
    z2: ejeRow.cotaProy,
    dh: totalWidth,
    intervalo: 1,
    desnivel: ejeRow.diffRasante,
    pendienteUnitaria: 0,
    pendientePct: parseFloat(document.getElementById('csSlopeRight').value) || -2.0,
    desnivelPorIntervalo: ejeRow.diffSubrasante,
    anguloDeg: 0,
    distInclinada: totalWidth,
    layers: JSON.parse(JSON.stringify(activeLayers)),
    points: JSON.parse(JSON.stringify(pts)),
    pipeInfo,
    interfaces,
    sectionRows,
    procedureSteps,
    progresivas: sectionRows.map((r, i) => ({
      nro: i + 1,
      progresiva: `${r.name} (${r.offset >= 0 ? '+' : ''}${r.offset.toFixed(2)}m)`,
      distancia: r.offset,
      tramoParcial: i === 0 ? 0 : r.offset - sectionRows[i - 1].offset,
      dzTramo: r.diffRasante,
      dzAcumulado: r.diffSubrasante,
      operacion: `TN: ${r.cotaTn.toFixed(3)} m → Proy: ${r.cotaProy.toFixed(3)} m`,
      cota: r.cotaProy,
    })),
    timestamp: new Date().toLocaleString('es-AR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  };

  drawCsLayersDetailSvg(csState.computedRecord, document.getElementById('csLayersDetailSvg'));
  drawCsProfileSvg(csState.computedRecord, document.getElementById('csProfileSvg'));
  renderCsMatrixTable(csState.computedRecord, document.getElementById('csMatrixTableContainer'));
  renderProcedureSteps(csState.computedRecord, document.getElementById('csProcedureStepsContainer'));
}

function drawCsLayersDetailSvg(calc, svgEl) {
  const svg = svgEl || document.getElementById('csLayersDetailSvg');
  if (!svg) return;

  if (!calc || !calc.sectionRows || calc.sectionRows.length === 0) {
    svg.innerHTML = '';
    return;
  }

  // Encontrar fila de Eje y fila de Cordón/Borde para mostrar las dos cotas de cada capa
  const ejeRow = calc.sectionRows.reduce((prev, curr) =>
    Math.abs(curr.offset) < Math.abs(prev.offset) ? curr : prev
  );
  const bordeRow = calc.sectionRows[0];

  const layerColors = ['#f59e0b', '#38bdf8', '#10b981', '#a855f7', '#ec4899', '#eab308'];
  const layers = calc.applyPkg && calc.layers ? calc.layers : [];
  const hasPipe = calc.pipeInfo && calc.pipeInfo.enabled;

  const boxLeft = 152;
  const boxWidth = 216;
  const boxRight = boxLeft + boxWidth;
  let curY = 30;
  let html = '';

  // Encabezados de columnas arriba
  html += `
    <text x="74" y="15" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="bold">DIST. / ACUM.</text>
    <text x="${boxLeft + boxWidth / 2}" y="15" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="bold">CAPAS Y COTAS EN EJE (0.00m)</text>
    <text x="${boxRight + 78}" y="15" text-anchor="middle" fill="#38bdf8" font-size="9.5" font-weight="bold">CORDÓN (${bordeRow.offset.toFixed(1)}m)</text>
  `;

  // Nivel 0: Asfalto Terminado / Rasante
  html += `
    <line x1="${boxLeft - 14}" y1="${curY}" x2="${boxRight + 14}" y2="${curY}" stroke="#f59e0b" stroke-width="2.5" />
    <text x="${boxLeft - 18}" y="${curY + 4}" text-anchor="end" fill="#f59e0b" font-size="10" font-weight="bold">0.0 cm (0.00m)</text>
    <text x="${boxLeft + boxWidth / 2}" y="${curY - 6}" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="bold">
      Asfalto Terminado: ${ejeRow.cotaProy.toFixed(3)} m
    </text>
    <text x="${boxRight + 18}" y="${curY + 4}" text-anchor="start" fill="#38bdf8" font-size="10" font-weight="bold">
      ${bordeRow.cotaProy.toFixed(3)} m
    </text>
  `;

  let accumCm = 0;
  // Alturas amplias (>= 40px) para que el nombre de la capa y la cota inferior del Eje nunca se toquen
  const fixedLayerHeights = [40, 40, 44, 44, 50];

  layers.forEach((lyr, idx) => {
    const cm = parseFloat(lyr.thicknessCm) || 0;
    accumCm += cm;
    const h = fixedLayerHeights[idx] || 42;
    const col = layerColors[idx % layerColors.length];
    const cotaEjeBot = ejeRow.cotaProy - accumCm / 100;
    const cotaBordeBot = bordeRow.cotaProy - accumCm / 100;

    // Bloque de la capa: título arriba-centro y cota del eje abajo-derecha bien separados
    html += `
      <rect x="${boxLeft}" y="${curY}" width="${boxWidth}" height="${h}" fill="${col}" fill-opacity="0.22" stroke="${col}" stroke-width="1.8" />
      <text x="${boxLeft + 10}" y="${curY + 15}" text-anchor="start" fill="#f8fafc" font-size="10.5" font-weight="bold">
        ${escapeHtml(lyr.name)} (${cm.toFixed(0)} cm)
      </text>

      <!-- Flecha de distancia entre capas a la izquierda -->
      <line x1="98" y1="${curY + 3}" x2="98" y2="${curY + h - 3}" stroke="${col}" stroke-width="1.5" />
      <text x="92" y="${curY + h / 2 + 4}" text-anchor="end" fill="${col}" font-size="10" font-weight="bold">
        ↕ ${cm.toFixed(0)} cm
      </text>

      <!-- Línea divisoria inferior de la capa y sus cotas -->
      <line x1="${boxLeft - 10}" y1="${curY + h}" x2="${boxRight + 10}" y2="${curY + h}" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="3,2" />
      <text x="${boxLeft - 14}" y="${curY + h + 4}" text-anchor="end" fill="#cbd5e1" font-size="9.5" font-weight="bold">
        −${accumCm.toFixed(0)} cm (−${(accumCm / 100).toFixed(2)}m)
      </text>
      <text x="${boxRight - 8}" y="${curY + h - 5}" text-anchor="end" fill="#fbbf24" font-size="9.5" font-weight="bold">
        Eje: ${cotaEjeBot.toFixed(3)} m
      </text>
      <text x="${boxRight + 16}" y="${curY + h + 4}" text-anchor="start" fill="#38bdf8" font-size="9.5" font-weight="bold">
        ${cotaBordeBot.toFixed(3)} m
      </text>
    `;

    curY += h;
  });

  // Mostrar separación hasta el Caño y el Caño con sus distancias
  if (hasPipe) {
    const p = calc.pipeInfo;
    const cotaSubrasanteEje = ejeRow.cotaProy - accumCm / 100;
    const gapSubToLomoM = cotaSubrasanteEje - p.cotaLomo;
    const gapSubToLomoCm = gapSubToLomoM * 100;
    const gapH = 34;

    html += `
      <!-- Espacio / Distancia entre Fondo de Sub-rasante y Lomo del Caño -->
      <rect x="${boxLeft + 12}" y="${curY}" width="${boxWidth - 24}" height="${gapH}" fill="#334155" fill-opacity="0.25" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3" />
      <line x1="98" y1="${curY + 2}" x2="98" y2="${curY + gapH - 2}" stroke="#94a3b8" stroke-width="1.5" />
      <text x="92" y="${curY + gapH / 2 + 4}" text-anchor="end" fill="#e2e8f0" font-size="9.5" font-weight="bold">
        ↕ ${gapSubToLomoCm.toFixed(1)} cm
      </text>
      <text x="${boxLeft + boxWidth / 2}" y="${curY + gapH / 2 + 4}" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-weight="bold">
        Sep. Sub-rasante a Caño: ${gapSubToLomoM.toFixed(3)} m
      </text>
    `;
    curY += gapH;

    // Lomo del Caño y círculo del Caño
    const pipeVisualH = 104;
    const cx = boxLeft + boxWidth / 2;
    const cy = curY + pipeVisualH / 2;
    const rExt = 44;
    const rInt = 35;

    // Línea de Terreno Natural en el Eje (colocada a media altura con etiqueta a la izquierda sin tocar Lomo ni Solera)
    const tnY = curY + 50;

    html += `
      <!-- Cota Lomo Exterior del Caño -->
      <line x1="${boxLeft - 10}" y1="${curY}" x2="${boxRight + 10}" y2="${curY}" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="3,2" />
      <text x="${boxLeft - 14}" y="${curY + 11}" text-anchor="end" fill="#38bdf8" font-size="9.5" font-weight="bold">
        Tapada: ${(p.tapadaRasanteM * 100).toFixed(0)} cm
      </text>
      <text x="${boxRight + 14}" y="${curY + 11}" text-anchor="start" fill="#38bdf8" font-size="9.5" font-weight="bold">
        Lomo: ${p.cotaLomo.toFixed(3)} m
      </text>

      <!-- Línea de Terreno Natural en el Eje -->
      <line x1="${boxLeft - 24}" y1="${tnY}" x2="${boxRight + 24}" y2="${tnY}" stroke="#10b981" stroke-width="2" stroke-dasharray="5,3" />
      <text x="${boxLeft - 14}" y="${tnY - 5}" text-anchor="end" fill="#34d399" font-size="9.5" font-weight="bold">
        TN Eje: ${ejeRow.cotaTn.toFixed(3)} m
      </text>

      <!-- Caño Circular -->
      <circle cx="${cx}" cy="${cy}" r="${rExt}" fill="#64748b" fill-opacity="0.45" stroke="#f8fafc" stroke-width="2" />
      <circle cx="${cx}" cy="${cy}" r="${rInt}" fill="#0b1324" stroke="#38bdf8" stroke-width="2" />

      <!-- Etiquetas dentro del caño bien separadas verticalmente -->
      <text x="${cx}" y="${cy - 8}" text-anchor="middle" fill="#cbd5e1" font-size="8.8" font-weight="bold">
        Techo Int: ${p.cotaTechoInt.toFixed(3)} m
      </text>
      <text x="${cx}" y="${cy + 9}" text-anchor="middle" fill="#f8fafc" font-size="10" font-weight="bold">
        Caño Ø ${p.diamMm} mm
      </text>

      <!-- Cota Abajo del Caño / Solera (Intradós Inferior) -->
      <line x1="${cx - 50}" y1="${cy + rInt}" x2="${boxRight + 10}" y2="${cy + rInt}" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="2,2" />
      <text x="${boxRight + 14}" y="${cy + rInt - 2}" text-anchor="start" fill="#f59e0b" font-size="9.8" font-weight="bold">
        Solera: ${p.cotaSolera.toFixed(3)} m
      </text>
      <text x="${boxLeft - 14}" y="${cy + rInt + 3}" text-anchor="end" fill="#f87171" font-size="9.5" font-weight="bold">
        vs TN: ${(p.cotaSolera - ejeRow.cotaTn).toFixed(3)} m
      </text>

      <!-- Base Exterior del Caño (con 16px de separación debajo de Solera) -->
      <line x1="${cx - 50}" y1="${cy + rExt}" x2="${boxRight + 10}" y2="${cy + rExt}" stroke="#94a3b8" stroke-width="1.2" />
      <text x="${boxRight + 14}" y="${cy + rExt + 12}" text-anchor="start" fill="#cbd5e1" font-size="9">
        Base Ext: ${p.cotaBaseExt.toFixed(3)} m
      </text>
      ${
        p.hasCamara
          ? `<rect x="${boxLeft - 8}" y="${cy + rExt + 16}" width="${boxWidth + 16}" height="32" rx="4" fill="#a855f7" fill-opacity="0.22" stroke="#a855f7" stroke-width="1.8" stroke-dasharray="4,2" />
             <text x="${cx}" y="${cy + rExt + 29}" text-anchor="middle" fill="#a855f7" font-size="9.8" font-weight="bold">
               Cámara Abajo: ${p.cotaCamara.toFixed(3)} m (↕ ${(p.diffSoleraACamara * 100).toFixed(1)} cm bajo caño)
             </text>
             <text x="${cx}" y="${cy + rExt + 42}" text-anchor="middle" fill="#f87171" font-size="9" font-weight="bold">
               Excavar desde TN Eje: ${p.diffTnACamara.toFixed(3)} m (${(p.diffTnACamara * 100).toFixed(1)} cm)
             </text>`
          : `<text x="${cx}" y="${cy + rExt + 24}" text-anchor="middle" fill="#34d399" font-size="9.5" font-weight="bold">
               Fondo Zanja (c/cama ${p.beddingCm}cm): ${p.cotaFondoZanja.toFixed(3)} m  |  Bajar desde TN: −${p.profExcavDesdeTn.toFixed(3)} m
             </text>`
      }
    `;
  }

  svg.innerHTML = html;
}

function drawCsProfileSvg(calc, svgEl) {
  const svg = svgEl || document.getElementById('csProfileSvg');
  if (!svg) return;

  if (!calc || !calc.sectionRows || calc.sectionRows.length < 2) {
    svg.innerHTML = `
      <text x="490" y="220" text-anchor="middle" fill="#64748b" font-size="14">
        Cargá al menos 2 puntos transversales para visualizar el plano del perfil
      </text>
    `;
    return;
  }

  const rows = calc.sectionRows;
  const minX = Math.min(...rows.map((r) => r.offset));
  const maxX = Math.max(...rows.map((r) => r.offset));
  const spanX = Math.max(maxX - minX, 1);

  const allZ = [];
  rows.forEach((r) => {
    allZ.push(r.cotaTn, r.cotaProy, ...r.cotasCapas);
  });
  if (calc.pipeInfo && calc.pipeInfo.enabled) {
    allZ.push(calc.pipeInfo.cotaLomo, calc.pipeInfo.cotaSolera, calc.pipeInfo.cotaFondoZanja);
    if (calc.pipeInfo.hasCamara && calc.pipeInfo.cotaCamara !== null) {
      allZ.push(calc.pipeInfo.cotaCamara);
    }
  }
  const minZ = Math.min(...allZ);
  const maxZ = Math.max(...allZ);
  const spanZ = Math.max(maxZ - minZ, 0.3);

  // Dejar margen amplio a izquierda y derecha para etiquetas de bordes y listado de capas
  const padL = 175;
  const padR = 685;
  const topY = 98;
  const botY = 365;

  const mapX = (off) => padL + ((off - minX) / spanX) * (padR - padL);
  const mapY = (z) => botY - ((z - minZ) / spanZ) * (botY - topY);

  let html = '';

  // 1. Cotas de Distancias Horizontales en la parte superior entre puntos consecutivos
  for (let i = 0; i < rows.length - 1; i++) {
    const rA = rows[i];
    const rB = rows[i + 1];
    const xA = mapX(rA.offset);
    const xB = mapX(rB.offset);
    const distSeg = Math.abs(rB.offset - rA.offset);
    const midX = (xA + xB) / 2;

    html += `
      <line x1="${xA.toFixed(1)}" y1="22" x2="${xB.toFixed(1)}" y2="22" stroke="#94a3b8" stroke-width="1.5" />
      <line x1="${xA.toFixed(1)}" y1="16" x2="${xA.toFixed(1)}" y2="28" stroke="#94a3b8" stroke-width="1.5" />
      <line x1="${xB.toFixed(1)}" y1="16" x2="${xB.toFixed(1)}" y2="28" stroke="#94a3b8" stroke-width="1.5" />
      <text x="${midX.toFixed(1)}" y="15" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="bold">
        ◄─── Distancia: ${distSeg.toFixed(2)} m ───►
      </text>
    `;
  }

  // Línea vertical de Eje (offset = 0) con etiqueta arriba bien separada de la cota de proyecto
  if (minX <= 0 && maxX >= 0) {
    const xZero = mapX(0);
    html += `
      <line x1="${xZero.toFixed(1)}" y1="48" x2="${xZero.toFixed(1)}" y2="${botY + 34}" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,4" />
      <rect x="${(xZero - 74).toFixed(1)}" y="30" width="148" height="18" rx="4" fill="#1e293b" stroke="#f59e0b" stroke-width="1" />
      <text x="${xZero.toFixed(1)}" y="43" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="bold">EJE CENTRAL (0.00 m)</text>
    `;
  }

  // 2. Polígonos de las Capas del Paquete Estructural + etiquetas laterales derechas ordenadas sin solaparse
  const layerColors = ['#f59e0b', '#38bdf8', '#10b981', '#a855f7', '#ec4899', '#eab308'];
  const pkgLayerCount = calc.layers ? calc.layers.length : 0;
  let lastRightColY = topY + 12;
  if (calc.applyPkg && pkgLayerCount > 0) {
    let accumCm = 0;
    for (let k = 0; k < pkgLayerCount; k++) {
      const lyr = calc.layers[k];
      accumCm += parseFloat(lyr.thicknessCm) || 0;
      const topPts = rows.map((r) => `${mapX(r.offset).toFixed(1)},${mapY(r.cotasCapas[k]).toFixed(1)}`);
      const botPts = [...rows]
        .reverse()
        .map((r) => `${mapX(r.offset).toFixed(1)},${mapY(r.cotasCapas[k + 1]).toFixed(1)}`);
      const col = layerColors[k % layerColors.length];
      html += `
        <polygon points="${[...topPts, ...botPts].join(' ')}" fill="${col}" fill-opacity="0.24" stroke="${col}" stroke-width="1.5" />
      `;

      // Etiqueta a la derecha con paso mínimo de 19px para que jamás se pisen entre sí ni con TN/Proyecto
      const rRight = rows[rows.length - 1];
      const yBotRight = mapY(rRight.cotasCapas[k + 1]);
      const labelY = Math.max(yBotRight, lastRightColY + 19);
      lastRightColY = labelY;

      html += `
        <line x1="${padR.toFixed(1)}" y1="${yBotRight.toFixed(1)}" x2="${(padR + 18).toFixed(1)}" y2="${labelY.toFixed(1)}" stroke="${col}" stroke-width="1.1" stroke-dasharray="2,2" />
        <text x="${(padR + 22).toFixed(1)}" y="${(labelY + 3).toFixed(1)}" text-anchor="start" fill="${col}" font-size="9.5" font-weight="bold">
          −${accumCm.toFixed(0)}cm (${escapeHtml(lyr.name)}: ${lyr.thicknessCm}cm) → ${rRight.cotasCapas[k + 1].toFixed(3)}m
        </text>
      `;
    }
  }

  // 3. Dibujar Zanja, Cama de Asiento, Caño(s) y Cámara (con etiquetas separadas sin pisar nada)
  let pipeLeftTrenchPx = null;
  let pipeRightTrenchPx = null;
  if (calc.pipeInfo && calc.pipeInfo.enabled) {
    const p = calc.pipeInfo;
    const xLeftTrench = mapX(p.pipeOffset - p.anchoZanjaM / 2);
    const xRightTrench = mapX(p.pipeOffset + p.anchoZanjaM / 2);
    pipeLeftTrenchPx = xLeftTrench;
    pipeRightTrenchPx = xRightTrench;
    const yTopTrench = mapY(Math.max(p.cotaTnAtPipe, p.cotaLomo));
    const yBaseExt = mapY(p.cotaBaseExt);
    const yBottomTrench = mapY(p.cotaFondoZanja);

    html += `
      <rect x="${xLeftTrench.toFixed(1)}" y="${yTopTrench.toFixed(1)}" width="${Math.max(8, xRightTrench - xLeftTrench).toFixed(1)}" height="${Math.max(8, yBottomTrench - yTopTrench).toFixed(1)}" fill="#0284c7" fill-opacity="0.14" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="4,3" />
      <rect x="${xLeftTrench.toFixed(1)}" y="${yBaseExt.toFixed(1)}" width="${Math.max(8, xRightTrench - xLeftTrench).toFixed(1)}" height="${Math.max(3, yBottomTrench - yBaseExt).toFixed(1)}" fill="#eab308" fill-opacity="0.35" />
    `;

    const totalPipesSpanM = p.count * p.diamExtM + (p.count - 1) * p.sepBetweenPipesM;
    const startCenterM = p.pipeOffset - totalPipesSpanM / 2 + p.diamExtM / 2;
    const zCenter = (p.cotaLomo + p.cotaBaseExt) / 2;
    const yCenter = mapY(zCenter);
    const rxExt = Math.max(9, ((p.diamExtM / 2) / spanX) * (padR - padL));
    const ryExt = Math.max(9, ((p.diamExtM / 2) / spanZ) * (botY - topY));
    const rxInt = Math.max(6, ((p.diamIntM / 2) / spanX) * (padR - padL));
    const ryInt = Math.max(6, ((p.diamIntM / 2) / spanZ) * (botY - topY));

    for (let c = 0; c < p.count; c++) {
      const cxM = startCenterM + c * (p.diamExtM + p.sepBetweenPipesM);
      const cxPx = mapX(cxM);
      html += `
        <ellipse cx="${cxPx.toFixed(1)}" cy="${yCenter.toFixed(1)}" rx="${rxExt.toFixed(1)}" ry="${ryExt.toFixed(1)}" fill="#94a3b8" stroke="#f8fafc" stroke-width="1.8" />
        <ellipse cx="${cxPx.toFixed(1)}" cy="${yCenter.toFixed(1)}" rx="${rxInt.toFixed(1)}" ry="${ryInt.toFixed(1)}" fill="#0b1324" stroke="#38bdf8" stroke-width="1.5" />
      `;
    }

    const xPipeCenter = mapX(p.pipeOffset);
    // Etiquetas del Caño a la derecha de la zanja con 17px de separación vertical entre renglones
    const pipeLblX = xRightTrench + 14;
    const pipeLblY1 = Math.max(yCenter - 6, topY + 70);
    const pipeLblY2 = pipeLblY1 + 17;

    html += `
      <line x1="${xRightTrench.toFixed(1)}" y1="${yCenter.toFixed(1)}" x2="${(pipeLblX - 4).toFixed(1)}" y2="${pipeLblY1.toFixed(1)}" stroke="#38bdf8" stroke-width="1" stroke-dasharray="2,2" />
      <text x="${pipeLblX.toFixed(1)}" y="${pipeLblY1.toFixed(1)}" text-anchor="start" fill="#38bdf8" font-size="10" font-weight="bold">
        Caño Ø ${p.diamMm} mm (Lomo: ${p.cotaLomo.toFixed(3)} m)
      </text>
      <text x="${pipeLblX.toFixed(1)}" y="${pipeLblY2.toFixed(1)}" text-anchor="start" fill="#f59e0b" font-size="10" font-weight="bold">
        Solera: ${p.cotaSolera.toFixed(3)} m (vs TN: ${(p.cotaSolera - p.cotaTnAtPipe).toFixed(3)} m)
      </text>
    `;

    if (p.hasCamara && p.cotaCamara !== null) {
      const yCamara = mapY(p.cotaCamara);
      const ySolera = mapY(p.cotaSolera);
      const yBoxTop = Math.min(ySolera, yCamara);
      const boxHeight = Math.max(6, Math.abs(yCamara - ySolera));
      const camLblY = Math.max(Math.max(yCamara, yBottomTrench) + 16, pipeLblY2 + 18);
      const relStr =
        p.diffSoleraACamara >= 0
          ? `↕ ${(p.diffSoleraACamara * 100).toFixed(1)} cm bajo caño`
          : `↕ ${(Math.abs(p.diffSoleraACamara) * 100).toFixed(1)} cm sobre solera`;
      html += `
        <rect x="${(xLeftTrench - 12).toFixed(1)}" y="${yBoxTop.toFixed(1)}" width="${Math.max(12, xRightTrench - xLeftTrench + 24).toFixed(1)}" height="${boxHeight.toFixed(1)}" fill="#a855f7" fill-opacity="0.2" stroke="#a855f7" stroke-width="1.8" />
        <text x="${xPipeCenter.toFixed(1)}" y="${camLblY.toFixed(1)}" text-anchor="middle" fill="#a855f7" font-size="10.5" font-weight="bold">
          Cámara Abajo: ${p.cotaCamara.toFixed(3)} m (${relStr} | vs TN: ${(p.diffTnACamara >= 0 ? '+' : '') + p.diffTnACamara.toFixed(3)} m)
        </text>
      `;
    } else {
      const zanjaLblY = Math.max(yBottomTrench + 16, pipeLblY2 + 18);
      html += `
        <text x="${xPipeCenter.toFixed(1)}" y="${zanjaLblY.toFixed(1)}" text-anchor="middle" fill="#34d399" font-size="9.5" font-weight="bold">
          Fondo Zanja: ${p.cotaFondoZanja.toFixed(3)} m (Ancho: ${p.anchoZanjaM.toFixed(2)} m)
        </text>
      `;
    }
  }

  // 4. Poligonal de Subrasante (Fondo del Paquete Estructural)
  if (calc.applyPkg && pkgLayerCount > 0) {
    const subPolyline = rows
      .map((r) => `${mapX(r.offset).toFixed(1)},${mapY(r.cotaSubrasante).toFixed(1)}`)
      .join(' ');
    html += `<polyline fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="3,3" points="${subPolyline}" />`;
  }

  // 5. Poligonal de Terreno Natural Medido (Verde punteado)
  const tnPolyline = rows
    .map((r) => `${mapX(r.offset).toFixed(1)},${mapY(r.cotaTn).toFixed(1)}`)
    .join(' ');
  html += `<polyline fill="none" stroke="#10b981" stroke-width="3" stroke-dasharray="6,4" points="${tnPolyline}" />`;

  // 6. Poligonal de Proyecto / Asfalto Terminado (Ámbar continuo)
  const proyPolyline = rows
    .map((r) => `${mapX(r.offset).toFixed(1)},${mapY(r.cotaProy).toFixed(1)}`)
    .join(' ');
  html += `<polyline fill="none" stroke="#f59e0b" stroke-width="3.5" points="${proyPolyline}" />`;

  // 7. Puntos y Cotas con anticolisión vertical por columna (Izquierda, Eje, Derecha)
  rows.forEach((r, idx) => {
    const x = mapX(r.offset);
    const yProy = mapY(r.cotaProy);
    const yTn = mapY(r.cotaTn);
    const ySub = mapY(r.cotaSubrasante);
    const sRas = r.diffRasante >= 0 ? '+' : '';
    const sSub = r.diffSubrasante >= 0 ? '+' : '';

    const isLeftEdge = idx === 0;
    const isRightEdge = idx === rows.length - 1;
    const isCenter = Math.abs(r.offset) < 0.01;

    html += `
      <!-- Línea vertical acotando diferencia entre Terreno Natural y Proyecto Terminado -->
      <line x1="${x.toFixed(1)}" y1="${yTn.toFixed(1)}" x2="${x.toFixed(1)}" y2="${yProy.toFixed(1)}" stroke="#fbbf24" stroke-width="1.3" stroke-dasharray="2,2" />
      <!-- Puntos -->
      <circle cx="${x.toFixed(1)}" cy="${yTn.toFixed(1)}" r="5" fill="#10b981" stroke="#0b1324" stroke-width="1.5" />
      <circle cx="${x.toFixed(1)}" cy="${yProy.toFixed(1)}" r="5.5" fill="#f59e0b" stroke="#0b1324" stroke-width="1.5" />
      ${calc.applyPkg ? `<circle cx="${x.toFixed(1)}" cy="${ySub.toFixed(1)}" r="4" fill="#38bdf8" />` : ''}
    `;

    if (isRightEdge) {
      // En el borde derecho, las 5 capas ya se listan a la derecha (padR + 22).
      // Ponemos Proy arriba del borde derecho y TN debajo de la lista de capas o a la izquierda interior para no chocar con las 5 capas.
      const proyYRight = Math.min(yProy - 12, topY - 6);
      const tnYRight = Math.max(yTn + 4, lastRightColY + 20);
      html += `
        <text x="${(x + 8).toFixed(1)}" y="${proyYRight.toFixed(1)}" text-anchor="start" fill="#fbbf24" font-size="10.5" font-weight="bold">
          Proy: ${r.cotaProy.toFixed(3)} m (${sRas}${r.diffRasante.toFixed(3)}m)
        </text>
        <line x1="${x.toFixed(1)}" y1="${yTn.toFixed(1)}" x2="${(padR + 18).toFixed(1)}" y2="${(tnYRight - 3).toFixed(1)}" stroke="#10b981" stroke-width="1" stroke-dasharray="2,2" />
        <text x="${(padR + 22).toFixed(1)}" y="${tnYRight.toFixed(1)}" text-anchor="start" fill="#34d399" font-size="10.5" font-weight="bold">
          TN Der: ${r.cotaTn.toFixed(3)} m (Sub-ras: ${sSub}${r.diffSubrasante.toFixed(3)}m)
        </text>
      `;
    } else if (isLeftEdge) {
      // En el borde izquierdo, ordenar verticalmente Proy, TN y Sub-rasante hacia la izquierda (x - 12) con separación mínima de 18px
      const items = [
        { y: yProy - 10, color: '#fbbf24', size: '10.5', text: `Proy: ${r.cotaProy.toFixed(3)} m (${sRas}${r.diffRasante.toFixed(3)}m)` },
        { y: yTn + 4, color: '#34d399', size: '10.5', text: `TN Izq: ${r.cotaTn.toFixed(3)} m` },
      ];
      if (calc.applyPkg) {
        items.push({
          y: ySub + 14,
          color: '#38bdf8',
          size: '9.5',
          text: `Sub-ras: ${r.cotaSubrasante.toFixed(3)}m (${sSub}${r.diffSubrasante.toFixed(3)}m)`,
        });
      }
      items.sort((a, b) => a.y - b.y);
      for (let m = 1; m < items.length; m++) {
        if (items[m].y < items[m - 1].y + 18) {
          items[m].y = items[m - 1].y + 18;
        }
      }
      items.forEach((it) => {
        html += `
          <text x="${(x - 12).toFixed(1)}" y="${it.y.toFixed(1)}" text-anchor="end" fill="${it.color}" font-size="${it.size}" font-weight="bold">
            ${it.text}
          </text>
        `;
      });
    } else if (isCenter) {
      // En el Eje Central: Proy arriba centrado (debajo del cartel EJE CENTRAL), y TN + Sub-rasante a la izquierda de la zanja ordenados sin pisarse
      const proyYCenter = Math.max(66, yProy - 12);
      html += `
        <text x="${x.toFixed(1)}" y="${proyYCenter.toFixed(1)}" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="bold">
          Proy Eje: ${r.cotaProy.toFixed(3)} m (${sRas}${r.diffRasante.toFixed(3)}m)
        </text>
      `;

      const leftAnchorX = pipeLeftTrenchPx ? pipeLeftTrenchPx - 12 : x - 14;
      const centerItems = [
        { y: yTn, rawY: yTn, color: '#34d399', size: '10', text: `TN Eje: ${r.cotaTn.toFixed(3)} m` },
      ];
      if (calc.applyPkg) {
        centerItems.push({
          y: ySub,
          rawY: ySub,
          color: '#38bdf8',
          size: '9.5',
          text: `Sub-ras Eje: ${r.cotaSubrasante.toFixed(3)}m (${sSub}${r.diffSubrasante.toFixed(3)}m)`,
        });
      }
      centerItems.sort((a, b) => a.y - b.y);
      if (centerItems.length === 2 && centerItems[1].y < centerItems[0].y + 18) {
        centerItems[0].y -= 7;
        centerItems[1].y = centerItems[0].y + 18;
      }
      centerItems.forEach((it) => {
        html += `
          <line x1="${x.toFixed(1)}" y1="${it.rawY.toFixed(1)}" x2="${(leftAnchorX + 4).toFixed(1)}" y2="${(it.y - 3).toFixed(1)}" stroke="${it.color}" stroke-width="1" stroke-dasharray="2,2" />
          <text x="${leftAnchorX.toFixed(1)}" y="${it.y.toFixed(1)}" text-anchor="end" fill="${it.color}" font-size="${it.size}" font-weight="bold">
            ${it.text}
          </text>
        `;
      });
    } else {
      html += `
        <text x="${x.toFixed(1)}" y="${(yProy - 10).toFixed(1)}" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="bold">
          Proy: ${r.cotaProy.toFixed(3)}m
        </text>
        <text x="${x.toFixed(1)}" y="${(yTn + 15).toFixed(1)}" text-anchor="middle" fill="#34d399" font-size="9.5" font-weight="bold">
          TN: ${r.cotaTn.toFixed(3)}m
        </text>
      `;
    }

    // Ubicación y Distancia al Eje en la base (bien abajo de la Cámara para que nunca se crucen)
    html += `
      <text x="${x.toFixed(1)}" y="${botY + 52}" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="bold">
        ${escapeHtml(r.name)} (${r.offset > 0 ? '+' : ''}${r.offset.toFixed(2)} m)
      </text>
    `;
  });

  // Leyenda inferior
  html += `
    <text x="490" y="458" text-anchor="middle" fill="#94a3b8" font-size="11">
      ━━ Proyecto Terminado (Asfalto / Pelo de Agua)   |   ┅┅ Terreno Natural Medido   |   ┈┈ Fondo Sub-rasante (−${calc.totalThicknessCm.toFixed(0)} cm = −${calc.totalThicknessM.toFixed(2)} m)
    </text>
  `;

  svg.innerHTML = html;
}

function renderCsMatrixTable(calc, container) {
  if (!calc || !calc.sectionRows) return;

  // Tabla 1: Desglose vertical capa por capa con sus distancias entre capas y cuánto subir/bajar en cada punto
  const pkgInterfaceCount = (calc.layers ? calc.layers.length : 0) + 1;
  const pkgInterfaces = calc.interfaces.slice(0, pkgInterfaceCount);

  const verticalBreakdownRows = pkgInterfaces
    .map((ifc, k) => {
      const thicknessStr =
        k === 0
          ? 'Nivel de Referencia (0 cm)'
          : `↕ ${ifc.layerThicknessCm.toFixed(1)} cm (${(ifc.layerThicknessCm / 100).toFixed(3)} m)`;
      const accumStr = k === 0 ? '0.000 m (0 cm)' : `−${ifc.depthM.toFixed(3)} m (−${ifc.depthCm.toFixed(1)} cm)`;

      return `
        <tr>
          <td><strong>${k + 1}. ${escapeHtml(ifc.title)}</strong></td>
          <td style="color:var(--primary); font-weight:700;">${thicknessStr}</td>
          <td style="color:var(--accent-blue); font-weight:700;">${accumStr}</td>
          ${calc.sectionRows
            .map((pt) => {
              const cotaCapa = pt.cotasCapas[k];
              const diffVsTn = cotaCapa - pt.cotaTn;
              return `
                <td>
                  <div class="cota-val-strong">${cotaCapa.toFixed(3)} m</div>
                  <div style="font-size:0.8rem; margin-top:2px;">vs TN (${pt.cotaTn.toFixed(3)}): ${formatSubirBajarHtml(diffVsTn, false)}</div>
                </td>
              `;
            })
            .join('')}
        </tr>
      `;
    })
    .join('');

  // Si hay caño, agregar filas del Caño y su distancia respecto a la Sub-rasante y al Terreno Natural
  let pipeBreakdownRows = '';
  if (calc.pipeInfo && calc.pipeInfo.enabled) {
    const p = calc.pipeInfo;
    const ejeRow = calc.sectionRows.reduce((prev, curr) =>
      Math.abs(curr.offset) < Math.abs(prev.offset) ? curr : prev
    );
    const gapSubLomo = ejeRow.cotaSubrasante - p.cotaLomo;

    pipeBreakdownRows = `
      <tr style="background:rgba(56, 189, 248, 0.08);">
        <td><strong>Caño Ø ${p.diamMm} mm — Lomo Exterior (Arriba del Caño)</strong></td>
        <td style="color:var(--primary); font-weight:700;">↕ ${(gapSubLomo * 100).toFixed(1)} cm bajo Sub-rasante</td>
        <td style="color:var(--accent-blue); font-weight:700;">Tapada: −${p.tapadaRasanteM.toFixed(3)} m (−${(p.tapadaRasanteM * 100).toFixed(1)} cm)</td>
        ${calc.sectionRows
          .map((pt) =>
            Math.abs(pt.offset - p.pipeOffset) < 0.01
              ? `<td>
                   <div style="font-size:1rem; font-weight:800; color:var(--accent-blue);">${p.cotaLomo.toFixed(3)} m</div>
                   <div style="font-size:0.8rem;">Techo Int: ${p.cotaTechoInt.toFixed(3)} m (Pared: ${p.wallMm}mm)</div>
                 </td>`
              : `<td class="muted">En X = ${p.pipeOffset.toFixed(2)} m</td>`
          )
          .join('')}
      </tr>
      <tr style="background:rgba(245, 158, 11, 0.1);">
        <td><strong>Caño Ø ${p.diamMm} mm — Cota Abajo del Caño (Solera / Intradós)</strong></td>
        <td style="color:var(--primary); font-weight:700;">↕ Ø ${(p.diamIntM * 100).toFixed(1)} cm (${p.diamIntM.toFixed(3)} m)</td>
        <td style="color:var(--accent-blue); font-weight:700;">−${(ejeRow.cotaProy - p.cotaSolera).toFixed(3)} m desde Asfalto</td>
        ${calc.sectionRows
          .map((pt) =>
            Math.abs(pt.offset - p.pipeOffset) < 0.01
              ? `<td>
                   <div style="font-size:1.05rem; font-weight:800; color:var(--primary);">${p.cotaSolera.toFixed(3)} m</div>
                   <div style="font-size:0.8rem; margin-top:2px;">vs TN (${pt.cotaTn.toFixed(3)}): ${formatSubirBajarHtml(p.cotaSolera - pt.cotaTn, false)}</div>
                 </td>`
              : `<td class="muted">En X = ${p.pipeOffset.toFixed(2)} m</td>`
          )
          .join('')}
      </tr>
      <tr style="background:rgba(16, 185, 129, 0.08);">
        <td><strong>Caño Ø ${p.diamMm} mm — Base Exterior y Fondo de Zanja</strong></td>
        <td style="color:var(--primary); font-weight:700;">↕ Pared ${(p.wallMm / 10).toFixed(0)} cm + Cama ${p.beddingCm} cm</td>
        <td style="color:var(--accent-blue); font-weight:700;">−${p.profDesdeRasante.toFixed(3)} m desde Asfalto</td>
        ${calc.sectionRows
          .map((pt) =>
            Math.abs(pt.offset - p.pipeOffset) < 0.01
              ? `<td>
                   <div class="cota-val-strong">Base Caño: ${p.cotaBaseExt.toFixed(3)} m | Zanja: ${p.cotaFondoZanja.toFixed(3)} m</div>
                   <div style="font-size:0.8rem; margin-top:2px;">vs TN (${pt.cotaTn.toFixed(3)}): ${formatSubirBajarHtml(p.cotaFondoZanja - pt.cotaTn, false)}</div>
                 </td>`
              : `<td class="muted">En X = ${p.pipeOffset.toFixed(2)} m</td>`
          )
          .join('')}
      </tr>
      ${
        p.hasCamara && p.cotaCamara !== null
          ? `<tr style="background:rgba(168, 85, 247, 0.14);">
               <td><strong>Cámara de Inspección / Sumidero — Cota Abajo (Fondo Cámara)</strong></td>
               <td style="color:var(--primary); font-weight:700;">↕ ${(p.diffSoleraACamara * 100).toFixed(1)} cm (${p.diffSoleraACamara.toFixed(3)} m) bajo Caño</td>
               <td style="color:var(--accent-blue); font-weight:700;">−${p.profAsfaltoACamara.toFixed(3)} m desde Asfalto</td>
               ${calc.sectionRows
                 .map((pt) =>
                   Math.abs(pt.offset - p.pipeOffset) < 0.01
                     ? `<td>
                          <div class="cota-val-strong">${p.cotaCamara.toFixed(3)} m</div>
                          <div style="font-size:0.8rem; margin-top:2px;">vs TN (${pt.cotaTn.toFixed(3)}): ${formatSubirBajarHtml(p.diffTnACamara, false)}</div>
                        </td>`
                     : `<td class="muted">En X = ${p.pipeOffset.toFixed(2)} m</td>`
                 )
                 .join('')}
             </tr>`
          : ''
      }
    `;
  }

  container.innerHTML = `
    <h4 style="margin-bottom:0.65rem; color:var(--primary);">
      Planilla Desglosada por Capas, Distancias entre Capas y Cotas en cada Punto
    </h4>
    <table class="records-table" style="margin-bottom:1.5rem;">
      <thead>
        <tr>
          <th>Nivel / Capa del Paquete Estructural</th>
          <th>Distancia entre Capas (Espesor)</th>
          <th>Distancia Acum. desde Asfalto</th>
          ${calc.sectionRows
            .map(
              (pt) => `
            <th>
              ${escapeHtml(pt.name)}<br/>
              <small style="color:var(--primary);">Dist. Eje: ${pt.offset > 0 ? '+' : ''}${pt.offset.toFixed(2)} m | TN: ${pt.cotaTn.toFixed(3)} m</small>
            </th>
          `
            )
            .join('')}
        </tr>
      </thead>
      <tbody>
        ${verticalBreakdownRows}
        ${pipeBreakdownRows}
      </tbody>
    </table>
  `;
}

function openCsLayerLevelingModal(calc, interfaceIdx) {
  const ifc = calc.interfaces[interfaceIdx] || calc.interfaces[0];
  const layerCalc = {
    id: `${calc.id}_cslayer_${interfaceIdx}`,
    taskType: `Perfil Transversal — ${ifc.title}`,
    label: `${calc.label} [${ifc.title}]`,
    z1: calc.sectionRows[0].cotasCapas[interfaceIdx],
    z2: calc.sectionRows[calc.sectionRows.length - 1].cotasCapas[interfaceIdx],
    dh: calc.dh,
    intervalo: 1,
    desnivel: 0,
    pendienteUnitaria: 0,
    pendientePct: calc.pendientePct,
    desnivelPorIntervalo: 0,
    anguloDeg: 0,
    distInclinada: calc.dh,
    timestamp: calc.timestamp,
    procedureSteps: calc.procedureSteps,
    progresivas: calc.sectionRows.map((r, i) => ({
      nro: i + 1,
      progresiva: `${r.name} (${r.offset >= 0 ? '+' : ''}${r.offset.toFixed(2)}m)`,
      distancia: Math.abs(r.offset - calc.sectionRows[0].offset),
      tramoParcial: i === 0 ? 0 : Math.abs(r.offset - calc.sectionRows[i - 1].offset),
      dzTramo: 0,
      dzAcumulado: 0,
      operacion: `TN medido: ${r.cotaTn.toFixed(3)} m`,
      cota: r.cotasCapas[interfaceIdx],
    })),
  };

  openLevelingModal(layerCalc);
}

function adaptSvgForLightPdf(svgHtml) {
  // Reemplazo en una sola pasada (sin encadenamiento) para que ningún texto oscuro se vuelva claro sobre el fondo blanco
  const colorMap = {
    '#f8fafc': '#0f172a',
    '#e2e8f0': '#0f172a',
    '#cbd5e1': '#0f172a',
    '#94a3b8': '#1e293b',
    '#64748b': '#334155',
    '#fbbf24': '#9a3412',
    '#f59e0b': '#9a3412',
    '#eab308': '#854d0e',
    '#38bdf8': '#0c4a6e',
    '#0284c7': '#0369a1',
    '#34d399': '#065f46',
    '#10b981': '#065f46',
    '#f87171': '#991b1b',
    '#a855f7': '#5b21b6',
    '#ec4899': '#9d174d',
    '#1e293b': '#fef3c7',
    '#0b1324': '#ffffff',
  };
  return String(svgHtml).replace(/#[0-9a-f]{6}/gi, (hex) => colorMap[hex.toLowerCase()] || hex);
}

function generateCrossSectionPdf(recordObj) {
  const calc = recordObj || csState.computedRecord;
  if (!calc || !calc.sectionRows) return;
  const folder = getActiveFolder();
  const folderName = folder ? folder.name : 'Trabajo General';

  // Capturar los dos SVGs y adaptarlos a colores oscuros de alto contraste sobre fondo claro para impresión PDF
  const tempSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  drawCsProfileSvg(calc, tempSvg);
  const svgInner = adaptSvgForLightPdf(tempSvg.innerHTML);

  const tempDetailSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  drawCsLayersDetailSvg(calc, tempDetailSvg);
  const svgDetailInner = adaptSvgForLightPdf(tempDetailSvg.innerHTML);

  const tempTableDiv = document.createElement('div');
  renderCsMatrixTable(calc, tempTableDiv);
  const breakdownTableHtml = tempTableDiv.innerHTML;

  const printWin = window.open('', '_blank', 'width=1180,height=850');
  if (!printWin) {
    alert('Por favor permití las ventanas emergentes para generar el PDF.');
    return;
  }

  printWin.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <title>Perfil Transversal - ${escapeHtml(calc.label)}</title>
      <style>
        :root {
          --primary: #b45309;
          --accent-blue: #0369a1;
          --text: #0f172a;
        }
        * {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        @page { size: A4 landscape; margin: 10mm; }
        body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; background: #ffffff; margin: 0; padding: 12px; font-size: 11px; }
        .header-sheet { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #d97706; padding-bottom: 8px; margin-bottom: 10px; }
        .header-sheet h1 { margin: 0; font-size: 18px; color: #0f172a; }
        .summary-boxes { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin-bottom: 10px; }
        .s-box { border: 1px solid #94a3b8; border-radius: 6px; padding: 6px 10px; background: #f8fafc; }
        .s-box .lbl { font-size: 9px; text-transform: uppercase; color: #334155; font-weight: 700; display: block; }
        .s-box .val { font-size: 12px; font-weight: 800; color: #0f172a; }
        .drawings-grid { display: grid; grid-template-columns: 1.55fr 1fr; gap: 10px; margin-bottom: 12px; }
        .svg-box { background: #ffffff; border: 1.5px solid #94a3b8; border-radius: 8px; padding: 6px; text-align: center; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #64748b; padding: 5px 7px; font-size: 10px; color: #0f172a; }
        th { background: #1e293b; color: #ffffff !important; text-transform: uppercase; font-size: 9px; }
        th small { color: #fcd34d !important; }
        tr:nth-child(even) td { background: #f1f5f9; }
        .cota-val-strong { font-size: 11.5px; font-weight: 800; color: #0f172a !important; }
        .muted { color: #334155 !important; }
        .move-up { color: #047857 !important; font-weight: 800; }
        .move-down { color: #b91c1c !important; font-weight: 800; }
        .move-zero { color: #0369a1 !important; font-weight: 800; }
        .no-print-bar { margin-bottom: 12px; padding: 10px; background: #fffbeb; border: 1px solid #d97706; border-radius: 6px; display: flex; justify-content: space-between; align-items: center; }
        .btn-print { background: #d97706; color: #ffffff; border: none; padding: 8px 16px; border-radius: 6px; font-weight: bold; cursor: pointer; }
        @media print { .no-print-bar { display: none !important; } body { padding: 0; } }
      </style>
    </head>
    <body>
      <div class="no-print-bar">
        <span>📄 <strong>Planilla y Planos del Perfil Transversal (Alto Contraste para Impresión / PDF).</strong> Elegí <strong>"Guardar como PDF"</strong>.</span>
        <button class="btn-print" onclick="window.print()">🖨️ Guardar como PDF / Imprimir</button>
      </div>
      <div class="header-sheet">
        <div>
          <h1>TOPITO — PERFIL TRANSVERSAL, DISTANCIAS ENTRE CAPAS Y PAQUETE ESTRUCTURAL</h1>
          <div style="color:#1e293b; margin-top:3px;">Carpeta / Obra: <strong>${escapeHtml(folderName)}</strong> &nbsp;|&nbsp; Sección: <strong>${escapeHtml(calc.label)}</strong></div>
        </div>
        <div style="text-align:right; color:#0f172a;">
          <div><strong>Fecha:</strong> ${escapeHtml(calc.timestamp)}</div>
          <div><strong>Paquete Estructural:</strong> ${calc.applyPkg ? calc.layers.map((l) => `${escapeHtml(l.name)} (${l.thicknessCm} cm)`).join(' + ') : 'Sin paquete'}</div>
        </div>
      </div>

      <div class="summary-boxes">
        <div class="s-box"><span class="lbl">Ancho Total Sección</span><span class="val">${calc.dh.toFixed(2)} m (${calc.sectionRows.length} puntos)</span></div>
        <div class="s-box" style="background:#fffbeb; border-color:#d97706;"><span class="lbl">Espesor Paquete</span><span class="val" style="color:#b45309;">${calc.totalThicknessCm.toFixed(1)} cm (${calc.totalThicknessM.toFixed(3)} m)</span></div>
        <div class="s-box"><span class="lbl">Cota Eje (TN → Proy.)</span><span class="val">${calc.z1.toFixed(3)} → ${calc.z2.toFixed(3)} m</span></div>
        <div class="s-box"><span class="lbl">Área Corte / Excavación</span><span class="val" style="color:#b91c1c;">${calc.areaCorteM2.toFixed(3)} m²</span></div>
        <div class="s-box"><span class="lbl">Área Relleno / Terraplén</span><span class="val" style="color:#047857;">${calc.areaRellenoM2.toFixed(3)} m²</span></div>
      </div>

      <div class="drawings-grid">
        <div class="svg-box">
          <svg viewBox="0 0 980 485" width="100%" height="285">${svgInner}</svg>
        </div>
        <div class="svg-box">
          <svg viewBox="0 0 530 475" width="100%" height="285">${svgDetailInner}</svg>
        </div>
      </div>

      ${breakdownTableHtml}
      <script>window.onload = function() { setTimeout(function() { window.print(); }, 350); };</script>
    </body>
    </html>
  `);
  printWin.document.close();
}

function exportCrossSectionCsv(recordObj) {
  const calc = recordObj || csState.computedRecord;
  if (!calc || !calc.sectionRows) return;
  const extraInterfaces = calc.interfaces.slice(1);
  const extraHeaders = extraInterfaces.map((ifc) => `"${ifc.title} [m]"`).join(';');

  const lines = [
    'PERFIL TRANSVERSAL (TERRENO NATURAL, PROYECTO Y PAQUETE ESTRUCTURAL) - TOPITO',
    `Perfil;${calc.label}`,
    `Fecha;${calc.timestamp}`,
    `Espesor Total Paquete [cm];${calc.totalThicknessCm.toFixed(1)}`,
    `Area Corte Excavacion [m2];${calc.areaCorteM2.toFixed(3)}`,
    `Area Relleno Terraplen [m2];${calc.areaRellenoM2.toFixed(3)}`,
    '',
    `Punto;Dist_Eje_m;Cota_Terreno_Natural_m;Cota_Proyecto_Rasante_m;Dif_a_Rasante_m;${extraHeaders};Dif_a_Subrasante_m`,
    ...calc.sectionRows.map((r) =>
      [
        `"${r.name}"`,
        r.offset.toFixed(2),
        r.cotaTn.toFixed(3),
        r.cotaProy.toFixed(3),
        r.diffRasante.toFixed(3),
        ...r.cotasCapas.slice(1).map((c) => c.toFixed(3)),
        r.diffSubrasante.toFixed(3),
      ].join(';')
    ),
  ];
  downloadCsv(`Topito_PerfilTransversal_${calc.label}.csv`, lines.join('\r\n'));
}

// -------------------- Vista 9: Calcular Cota entre 2 Cotas a cierta Distancia --------------------
let lastInterpCotaCalculation = null;
let icQueriedPoints = [];

function renderInterpCotaView(folder) {
  document.getElementById('icFolderBadge').textContent = folder.name;
  if (!lastInterpCotaCalculation) {
    drawIcProfileSvg(null, document.getElementById('icProfileSvg'));
  }
  renderRecordsTable(
    document.getElementById('icHistoryTable'),
    folder.records || [],
    folder.id,
    () => renderInterpCotaView(folder)
  );
}

function resetInterpCotaForm() {
  document.getElementById('formInterpCota').reset();
  document.getElementById('icFromSide').value = 'fromZ1';
  document.getElementById('icCalcError').classList.add('hidden');
  document.getElementById('labelIcMainResult').textContent = '🎯 Cota Calculada a la Distancia Buscada (Zₓ)';
  document.getElementById('resIcCotaBuscada').textContent = '—';
  document.getElementById('resIcDesnivelParcial').textContent = '—';
  document.getElementById('resIcPendiente').textContent = '—';
  document.getElementById('resIcDesnivelTotal').textContent = '—';
  document.getElementById('resIcRestante').textContent = '—';
  document.getElementById('resIcSubirBajarTn').textContent = '—';
  const badge = document.getElementById('icDirectionBadge');
  badge.className = 'direction-badge neutral';
  badge.textContent = 'Sin calcular';

  document.getElementById('btnSaveInterpCota').disabled = true;
  document.getElementById('btnOpenIcLevelingSheet').disabled = true;
  document.getElementById('btnExportIcPdf').disabled = true;
  document.getElementById('btnExportIcSingleCsv').disabled = true;
  document.getElementById('icPointsTableContainer').classList.add('hidden');

  lastInterpCotaCalculation = null;
  icQueriedPoints = [];
  renderProcedureSteps(null, document.getElementById('icProcedureStepsContainer'));
  drawIcProfileSvg(null, document.getElementById('icProfileSvg'));
}

function calculateInterpCota() {
  const labelInput = document.getElementById('icLabel').value.trim();
  const z1 = parseFloat(document.getElementById('icZ1').value);
  const z2 = parseFloat(document.getElementById('icZ2').value);
  const dhTotal = parseFloat(document.getElementById('icDhTotal').value);
  const targetDistInput = parseFloat(document.getElementById('icTargetDist').value);
  const fromSide = document.getElementById('icFromSide').value; // 'fromZ1' | 'fromZ2'
  const rawTn = document.getElementById('icTnAtPoint').value.trim();
  const hasTn = rawTn !== '' && !isNaN(parseFloat(rawTn));
  const cotaTn = hasTn ? parseFloat(rawTn) : null;
  const errorBox = document.getElementById('icCalcError');

  if (isNaN(z1) || isNaN(z2) || isNaN(dhTotal) || isNaN(targetDistInput)) {
    errorBox.textContent =
      'Por favor completá la Cota Inicial (Z₁), Cota Final (Z₂), Distancia Total y Distancia Buscada.';
    errorBox.classList.remove('hidden');
    return;
  }

  if (dhTotal <= 0) {
    errorBox.textContent = 'La Distancia Total entre las 2 cotas debe ser mayor a 0 metros.';
    errorBox.classList.remove('hidden');
    return;
  }

  if (targetDistInput < 0) {
    errorBox.textContent = 'La Distancia Buscada no puede ser negativa.';
    errorBox.classList.remove('hidden');
    return;
  }

  errorBox.classList.add('hidden');

  // Distancia medida desde Z1
  const distFromZ1 = fromSide === 'fromZ1' ? targetDistInput : dhTotal - targetDistInput;
  const distToZ2 = dhTotal - distFromZ1;

  const desnivelTotal = z2 - z1;
  const pendienteUnitaria = desnivelTotal / dhTotal; // m por cada 1 m
  const pendientePct = pendienteUnitaria * 100;
  const desnivelParcial = pendienteUnitaria * distFromZ1;
  const cotaBuscada = z1 + desnivelParcial;
  const desnivelRestante = z2 - cotaBuscada;
  const diffVsTn = hasTn ? cotaBuscada - cotaTn : null;

  const sTot = desnivelTotal > 0 ? '+' : '';
  const sParc = desnivelParcial > 0 ? '+' : '';

  // Si cambiaron Z1, Z2 o DhTotal respecto al cálculo anterior, reiniciamos la lista de puntos consultados de esa recta
  if (
    !lastInterpCotaCalculation ||
    Math.abs(lastInterpCotaCalculation.z1 - z1) > 1e-6 ||
    Math.abs(lastInterpCotaCalculation.z2 - z2) > 1e-6 ||
    Math.abs(lastInterpCotaCalculation.dh - dhTotal) > 1e-6
  ) {
    icQueriedPoints = [];
  }

  // Agregar o actualizar esta distancia en la lista de puntos consultados
  const existingPtIdx = icQueriedPoints.findIndex((p) => Math.abs(p.distFromZ1 - distFromZ1) < 1e-4);
  const ptEntry = {
    distFromZ1,
    distToZ2,
    inputDist: targetDistInput,
    fromSide,
    desnivelParcial,
    cota: cotaBuscada,
    cotaTn,
    diffVsTn,
    operacion: `${z1.toFixed(3)} ${desnivelParcial >= 0 ? '+' : '−'} (${Math.abs(pendienteUnitaria).toFixed(5)} × ${distFromZ1.toFixed(2)}m) = ${cotaBuscada.toFixed(3)} m`,
  };
  if (existingPtIdx >= 0) {
    icQueriedPoints[existingPtIdx] = ptEntry;
  } else {
    icQueriedPoints.push(ptEntry);
  }
  icQueriedPoints.sort((a, b) => a.distFromZ1 - b.distFromZ1);

  const procedureSteps = [
    {
      title: '1. Desnivel Total entre Cota 1 y Cota 2 (ΔZ_total)',
      formula: `ΔZ_total = Z₂ − Z₁ = ${z2.toFixed(3)} m − ${z1.toFixed(3)} m`,
      result: `ΔZ_total = ${sTot}${desnivelTotal.toFixed(3)} m (${sTot}${(desnivelTotal * 100).toFixed(1)} cm en ${dhTotal.toFixed(2)} m)`,
    },
    {
      title: '2. Pendiente Unitaria (variación de cota por cada 1 metro)',
      formula: `m = ΔZ_total / D_total = ${sTot}${desnivelTotal.toFixed(3)} m / ${dhTotal.toFixed(2)} m`,
      result: `m = ${sTot}${pendienteUnitaria.toFixed(5)} m/m (${sTot}${pendientePct.toFixed(3)} % = ${sTot}${(pendienteUnitaria * 100).toFixed(2)} cm por cada 1 m)`,
    },
    ...(fromSide === 'fromZ2'
      ? [
          {
            title: '3. Conversión de Distancia medida desde Cota Final (Z₂) hacia Cota Inicial (Z₁)',
            formula: `d_desde_Z₁ = D_total − d_desde_Z₂ = ${dhTotal.toFixed(2)} m − ${targetDistInput.toFixed(2)} m`,
            result: `Distancia desde Z₁ = ${distFromZ1.toFixed(2)} m`,
          },
        ]
      : []),
    {
      title: `${fromSide === 'fromZ2' ? '4' : '3'}. Desnivel Parcial a los ${distFromZ1.toFixed(2)} m desde Z₁ (ΔZₓ)`,
      formula: `ΔZₓ = m × dₓ = ${sTot}${pendienteUnitaria.toFixed(5)} m/m × ${distFromZ1.toFixed(2)} m`,
      result: `ΔZₓ = ${sParc}${desnivelParcial.toFixed(3)} m (${sParc}${(desnivelParcial * 100).toFixed(1)} cm)`,
    },
    {
      title: `${fromSide === 'fromZ2' ? '5' : '4'}. Cálculo de la Cota Buscada a los ${distFromZ1.toFixed(2)} m (Zₓ)`,
      formula: `Zₓ = Z₁ + ΔZₓ = ${z1.toFixed(3)} m ${desnivelParcial >= 0 ? '+' : '−'} ${Math.abs(desnivelParcial).toFixed(3)} m`,
      result: `🎯 Cota Calculada Zₓ = ${cotaBuscada.toFixed(3)} m`,
    },
    ...(hasTn
      ? [
          {
            title: 'Comparación contra Cota de Terreno Natural en ese Punto',
            formula: `Dif = Cota Calculada (${cotaBuscada.toFixed(3)} m) − Cota Terreno (${cotaTn.toFixed(3)} m)`,
            result: `${diffVsTn >= 0 ? '▲ SUBIR +' : '▼ BAJAR '}${diffVsTn.toFixed(3)} m (${diffVsTn >= 0 ? '+' : ''}${(diffVsTn * 100).toFixed(1)} cm)`,
          },
        ]
      : []),
  ];

  // Construir lista completa de progresivas (Inicio Z1 + todos los puntos intermedios consultados + Final Z2)
  const allRows = [
    {
      nro: 0,
      progresiva: 'Inicio (Z₁)',
      distancia: 0,
      distRestante: dhTotal,
      dzParcial: 0,
      cota: z1,
      cotaTn: null,
      diffVsTn: null,
      operacion: `Cota Inicial Z₁ = ${z1.toFixed(3)} m`,
      isEndpoint: true,
    },
    ...icQueriedPoints.map((p, i) => ({
      nro: i + 1,
      progresiva: `A ${p.distFromZ1.toFixed(2)} m de Z₁`,
      distancia: p.distFromZ1,
      distRestante: p.distToZ2,
      dzParcial: p.desnivelParcial,
      cota: p.cota,
      cotaTn: p.cotaTn,
      diffVsTn: p.diffVsTn,
      operacion: p.operacion,
      isEndpoint: false,
      isCurrentTarget: Math.abs(p.distFromZ1 - distFromZ1) < 1e-4,
    })),
    {
      nro: icQueriedPoints.length + 1,
      progresiva: 'Final (Z₂)',
      distancia: dhTotal,
      distRestante: 0,
      dzParcial: desnivelTotal,
      cota: z2,
      cotaTn: null,
      diffVsTn: null,
      operacion: `Cota Final Z₂ = ${z2.toFixed(3)} m`,
      isEndpoint: true,
    },
  ];

  lastInterpCotaCalculation = {
    id: lastInterpCotaCalculation ? lastInterpCotaCalculation.id : 'calc_' + Date.now(),
    taskType: 'Cota a cierta Distancia',
    label: labelInput || `Cota a ${distFromZ1.toFixed(2)} m (entre ${z1.toFixed(2)} y ${z2.toFixed(2)})`,
    z1,
    z2,
    dh: dhTotal,
    intervalo: distFromZ1 > 0 ? distFromZ1 : dhTotal,
    targetDistInput,
    fromSide,
    distFromZ1,
    distToZ2,
    desnivel: desnivelTotal,
    desnivelParcial,
    desnivelRestante,
    cotaBuscada,
    cotaTn,
    diffVsTn,
    pendienteUnitaria,
    pendientePct,
    desnivelPorIntervalo: desnivelParcial,
    anguloDeg: Math.atan(Math.abs(pendienteUnitaria)) * (180 / Math.PI),
    distInclinada: Math.sqrt(dhTotal * dhTotal + desnivelTotal * desnivelTotal),
    queriedPoints: JSON.parse(JSON.stringify(icQueriedPoints)),
    allRows,
    procedureSteps,
    progresivas: allRows.map((r, idx) => ({
      nro: idx,
      progresiva: r.progresiva,
      distancia: r.distancia,
      tramoParcial: idx === 0 ? 0 : r.distancia - allRows[idx - 1].distancia,
      dzTramo: idx === 0 ? 0 : r.cota - allRows[idx - 1].cota,
      dzAcumulado: r.dzParcial,
      operacion: r.operacion,
      cota: r.cota,
    })),
    timestamp: new Date().toLocaleString('es-AR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  };

  updateInterpCotaUI(lastInterpCotaCalculation);
}

function updateInterpCotaUI(calc) {
  const sTot = calc.desnivel > 0 ? '+' : '';
  const sParc = calc.desnivelParcial > 0 ? '+' : '';
  const sRest = calc.desnivelRestante > 0 ? '+' : '';

  document.getElementById('labelIcMainResult').textContent =
    calc.fromSide === 'fromZ2'
      ? `🎯 Cota Calculada a ${calc.targetDistInput.toFixed(2)} m de Z₂ (${calc.distFromZ1.toFixed(2)} m desde Z₁)`
      : `🎯 Cota Calculada a los ${calc.distFromZ1.toFixed(2)} m desde Z₁`;

  document.getElementById('resIcCotaBuscada').textContent = `${calc.cotaBuscada.toFixed(3)} m`;
  document.getElementById('resIcDesnivelParcial').textContent = `${sParc}${calc.desnivelParcial.toFixed(3)} m (${sParc}${(calc.desnivelParcial * 100).toFixed(1)} cm)`;
  document.getElementById('resIcPendiente').textContent = `${sTot}${calc.pendientePct.toFixed(2)} % (${sTot}${(calc.pendienteUnitaria * 100).toFixed(2)} cm/m)`;
  document.getElementById('resIcDesnivelTotal').textContent = `${sTot}${calc.desnivel.toFixed(3)} m (en ${calc.dh.toFixed(2)} m)`;
  document.getElementById('resIcRestante').textContent = `Faltan ${calc.distToZ2.toFixed(2)} m (${sRest}${calc.desnivelRestante.toFixed(3)} m)`;

  if (calc.diffVsTn !== null && !isNaN(calc.diffVsTn)) {
    document.getElementById('resIcSubirBajarTn').innerHTML = `TN: ${calc.cotaTn.toFixed(3)} m → ${formatSubirBajarHtml(calc.diffVsTn, false)}`;
  } else {
    document.getElementById('resIcSubirBajarTn').innerHTML = `<span class="muted">Opcional: cargá la Cota de Terreno Natural en ese punto para ver cuánto Subir o Bajar</span>`;
  }

  const badge = document.getElementById('icDirectionBadge');
  badge.className = 'direction-badge';
  if (Math.abs(calc.desnivel) < 1e-6) {
    badge.classList.add('flat');
    badge.textContent = '▬ Tramo Nivelado (0%)';
  } else if (calc.desnivel > 0) {
    badge.classList.add('up');
    badge.textContent = '▲ Pendiente en Subida';
  } else {
    badge.classList.add('down');
    badge.textContent = '▼ Pendiente en Bajada';
  }

  document.getElementById('btnSaveInterpCota').disabled = false;
  document.getElementById('btnSaveInterpCota').textContent =
    '💾 Guardar cálculo completo (Procedimiento + Cotas) en la carpeta';
  document.getElementById('btnOpenIcLevelingSheet').disabled = false;
  document.getElementById('btnExportIcPdf').disabled = false;
  document.getElementById('btnExportIcSingleCsv').disabled = false;

  drawIcProfileSvg(calc, document.getElementById('icProfileSvg'));
  renderProcedureSteps(calc, document.getElementById('icProcedureStepsContainer'));
  renderIcPointsTable(calc, document.getElementById('icPointsTableContainer'));
}

function drawIcProfileSvg(calc, svgEl) {
  const svg = svgEl || document.getElementById('icProfileSvg');
  if (!svg) return;

  if (!calc) {
    svg.innerHTML = `
      <line x1="60" y1="140" x2="440" y2="140" stroke="#475569" stroke-width="2" stroke-dasharray="5,5" />
      <text x="250" y="105" text-anchor="middle" fill="#94a3b8" font-size="13">
        Ingresá Cota 1, Cota 2, Distancia Total y Distancia Buscada para ver el gráfico
      </text>
    `;
    return;
  }

  const x1 = 70;
  const x2 = 430;
  let y1 = 115;
  let y2 = 115;

  if (calc.desnivel > 0) {
    y1 = 152;
    y2 = 62;
  } else if (calc.desnivel < 0) {
    y1 = 62;
    y2 = 152;
  }

  const ratio = Math.max(0, Math.min(1, calc.distFromZ1 / calc.dh));
  const xTarget = x1 + ratio * (x2 - x1);
  const yTarget = y1 + ratio * (y2 - y1);

  const strokeColor = calc.desnivel > 0 ? '#10b981' : calc.desnivel < 0 ? '#ef4444' : '#38bdf8';
  const sParc = calc.desnivelParcial >= 0 ? '+' : '';

  svg.innerHTML = `
    <!-- Cotas de distancia horizontal arriba (d1 y resto d2) -->
    <line x1="${x1}" y1="24" x2="${xTarget.toFixed(1)}" y2="24" stroke="#f59e0b" stroke-width="1.8" />
    <line x1="${xTarget.toFixed(1)}" y1="24" x2="${x2}" y2="24" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3,3" />
    <line x1="${x1}" y1="18" x2="${x1}" y2="30" stroke="#f59e0b" stroke-width="1.8" />
    <line x1="${xTarget.toFixed(1)}" y1="18" x2="${xTarget.toFixed(1)}" y2="30" stroke="#38bdf8" stroke-width="2" />
    <line x1="${x2}" y1="18" x2="${x2}" y2="30" stroke="#64748b" stroke-width="1.5" />

    <text x="${((x1 + xTarget) / 2).toFixed(1)}" y="16" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="bold">
      ◄── dₓ = ${calc.distFromZ1.toFixed(2)} m ──►
    </text>
    <text x="${((xTarget + x2) / 2).toFixed(1)}" y="16" text-anchor="middle" fill="#cbd5e1" font-size="10">
      Resto: ${calc.distToZ2.toFixed(2)} m
    </text>

    <!-- Línea horizontal de nivel Z1 -->
    <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y1}" stroke="#475569" stroke-width="1.4" stroke-dasharray="4,4" />

    <!-- Línea vertical en la distancia buscada dx -->
    <line x1="${xTarget.toFixed(1)}" y1="32" x2="${xTarget.toFixed(1)}" y2="178" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="3,3" />

    <!-- Recta de pendiente entre Z1 y Z2 -->
    <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${strokeColor}" stroke-width="3.5" />

    <!-- Puntos Z1, Zx (Buscado) y Z2 -->
    <circle cx="${x1}" cy="${y1}" r="5.5" fill="#f59e0b" />
    <circle cx="${x2}" cy="${y2}" r="5.5" fill="#f59e0b" />
    <circle cx="${xTarget.toFixed(1)}" cy="${yTarget.toFixed(1)}" r="7" fill="#38bdf8" stroke="#0b1324" stroke-width="2" />

    <!-- Etiquetas Z1 y Z2 -->
    <text x="${x1}" y="${y1 + 20}" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="bold">
      Z₁: ${calc.z1.toFixed(3)} m
    </text>
    <text x="${x2}" y="${y2 - 12}" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="bold">
      Z₂: ${calc.z2.toFixed(3)} m
    </text>

    <!-- Etiqueta destacada de la Cota Buscada Zx -->
    <rect x="${(xTarget - 82).toFixed(1)}" y="${(yTarget - 36).toFixed(1)}" width="164" height="22" rx="5" fill="#0b1324" stroke="#38bdf8" stroke-width="1.5" />
    <text x="${xTarget.toFixed(1)}" y="${(yTarget - 21).toFixed(1)}" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="bold">
      🎯 Zₓ = ${calc.cotaBuscada.toFixed(3)} m (${sParc}${calc.desnivelParcial.toFixed(3)}m)
    </text>

    <!-- Leyenda inferior -->
    <text x="250" y="206" text-anchor="middle" fill="#cbd5e1" font-size="11">
      Distancia Total D = ${calc.dh.toFixed(2)} m  |  Pendiente = ${(calc.desnivel >= 0 ? '+' : '') + calc.pendientePct.toFixed(2)}%
    </text>
  `;
}

function renderIcPointsTable(calc, container) {
  if (!calc || !calc.allRows) {
    container.classList.add('hidden');
    return;
  }

  container.innerHTML = `
    <h4 style="margin-bottom:0.6rem; color:var(--primary);">
      Tabla de Cotas en el Tramo (Inicio Z₁, Distancias Consultadas y Final Z₂)
    </h4>
    <div class="records-table-wrapper">
      <table class="records-table">
        <thead>
          <tr>
            <th>Punto / Referencia</th>
            <th>Dist. desde Z₁ [m]</th>
            <th>Dist. hasta Z₂ [m]</th>
            <th>Desnivel desde Z₁ (ΔZₓ)</th>
            <th>Procedimiento (Z₁ + m × dₓ)</th>
            <th>Cota Calculada [m]</th>
            <th>Terreno Nat. / Subir o Bajar</th>
          </tr>
        </thead>
        <tbody>
          ${calc.allRows
            .map((r) => {
              const sParc = r.dzParcial > 0 ? '+' : '';
              const highlightStyle = r.isCurrentTarget
                ? 'background:rgba(56, 189, 248, 0.14);'
                : '';
              const tnHtml =
                r.diffVsTn !== null && !isNaN(r.diffVsTn)
                  ? `<div>TN: ${r.cotaTn.toFixed(3)} m → ${formatSubirBajarHtml(r.diffVsTn, false)}</div>`
                  : '<span class="muted">—</span>';

              return `
                <tr style="${highlightStyle}">
                  <td><strong>${r.isCurrentTarget ? '🎯 ' : ''}${escapeHtml(r.progresiva)}</strong></td>
                  <td><strong>${r.distancia.toFixed(2)} m</strong></td>
                  <td>${r.distRestante.toFixed(2)} m</td>
                  <td style="color:var(--accent-blue); font-weight:700;">${sParc}${r.dzParcial.toFixed(3)} m (${sParc}${(r.dzParcial * 100).toFixed(1)} cm)</td>
                  <td><code style="font-size:0.82rem;">${escapeHtml(r.operacion)}</code></td>
                  <td><div class="cota-val-strong">${r.cota.toFixed(3)} m</div></td>
                  <td>${tnHtml}</td>
                </tr>
              `;
            })
            .join('')}
        </tbody>
      </table>
    </div>
  `;
  container.classList.remove('hidden');
}

function generateInterpCotaPdf(recordObj) {
  const calc = recordObj || lastInterpCotaCalculation;
  if (!calc || !calc.allRows) return;
  const folder = getActiveFolder();
  const folderName = folder ? folder.name : 'Trabajo General';

  const tempSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  drawIcProfileSvg(calc, tempSvg);
  const svgInner = adaptSvgForLightPdf(tempSvg.innerHTML);

  const tempTableDiv = document.createElement('div');
  renderIcPointsTable(calc, tempTableDiv);
  const tableHtml = tempTableDiv.innerHTML;

  const printWin = window.open('', '_blank', 'width=1100,height=800');
  if (!printWin) {
    alert('Por favor permití las ventanas emergentes para generar el PDF.');
    return;
  }

  const sTot = calc.desnivel >= 0 ? '+' : '';
  const sParc = calc.desnivelParcial >= 0 ? '+' : '';

  printWin.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <title>Cota a cierta Distancia - ${escapeHtml(calc.label)}</title>
      <style>
        :root { --primary: #b45309; --accent-blue: #0369a1; --text: #0f172a; }
        * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
        @page { size: A4 landscape; margin: 11mm; }
        body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; background: #ffffff; margin: 0; padding: 14px; font-size: 11.5px; }
        .header-sheet { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #d97706; padding-bottom: 8px; margin-bottom: 12px; }
        .header-sheet h1 { margin: 0; font-size: 19px; color: #0f172a; }
        .summary-boxes { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin-bottom: 12px; }
        .s-box { border: 1px solid #94a3b8; border-radius: 6px; padding: 7px 10px; background: #f8fafc; }
        .s-box .lbl { font-size: 9.5px; text-transform: uppercase; color: #334155; font-weight: 700; display: block; }
        .s-box .val { font-size: 13px; font-weight: 800; color: #0f172a; }
        .svg-box { background: #ffffff; border: 1.5px solid #94a3b8; border-radius: 8px; padding: 8px; text-align: center; margin-bottom: 12px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #64748b; padding: 6px 8px; font-size: 11px; color: #0f172a; }
        th { background: #1e293b; color: #ffffff !important; text-transform: uppercase; font-size: 9.5px; }
        tr:nth-child(even) td { background: #f1f5f9; }
        .cota-val-strong { font-size: 12px; font-weight: 800; color: #0f172a !important; }
        .muted { color: #334155 !important; }
        .move-up { color: #047857 !important; font-weight: 800; }
        .move-down { color: #b91c1c !important; font-weight: 800; }
        .move-zero { color: #0369a1 !important; font-weight: 800; }
        .no-print-bar { margin-bottom: 12px; padding: 10px; background: #fffbeb; border: 1px solid #d97706; border-radius: 6px; display: flex; justify-content: space-between; align-items: center; }
        .btn-print { background: #d97706; color: #ffffff; border: none; padding: 8px 16px; border-radius: 6px; font-weight: bold; cursor: pointer; }
        @media print { .no-print-bar { display: none !important; } body { padding: 0; } }
      </style>
    </head>
    <body>
      <div class="no-print-bar">
        <span>📄 <strong>Ficha de Cálculo de Cota Intermedia a cierta Distancia (Alto Contraste).</strong> Elegí <strong>"Guardar como PDF"</strong>.</span>
        <button class="btn-print" onclick="window.print()">🖨️ Guardar como PDF / Imprimir</button>
      </div>
      <div class="header-sheet">
        <div>
          <h1>TOPITO — CÁLCULO DE COTA ENTRE 2 COTAS A CIERTA DISTANCIA</h1>
          <div style="color:#1e293b; margin-top:3px;">Carpeta / Obra: <strong>${escapeHtml(folderName)}</strong> &nbsp;|&nbsp; Referencia: <strong>${escapeHtml(calc.label)}</strong></div>
        </div>
        <div style="text-align:right;">
          <div><strong>Fecha:</strong> ${escapeHtml(calc.timestamp)}</div>
        </div>
      </div>

      <div class="summary-boxes">
        <div class="s-box"><span class="lbl">Cota Inicial (Z₁)</span><span class="val">${calc.z1.toFixed(3)} m</span></div>
        <div class="s-box"><span class="lbl">Cota Final (Z₂)</span><span class="val">${calc.z2.toFixed(3)} m</span></div>
        <div class="s-box"><span class="lbl">Distancia Total / Pendiente</span><span class="val">${calc.dh.toFixed(2)} m (${sTot}${calc.pendientePct.toFixed(2)}%)</span></div>
        <div class="s-box" style="background:#f0f9ff; border-color:#0284c7;"><span class="lbl">Distancia Buscada (dₓ)</span><span class="val" style="color:#0369a1;">A ${calc.distFromZ1.toFixed(2)} m de Z₁ (${sParc}${calc.desnivelParcial.toFixed(3)} m)</span></div>
        <div class="s-box" style="background:#fffbeb; border-color:#d97706;"><span class="lbl">🎯 Cota Calculada (Zₓ)</span><span class="val" style="color:#b45309; font-size:15px;">${calc.cotaBuscada.toFixed(3)} m</span></div>
      </div>

      <div class="svg-box">
        <svg viewBox="0 0 500 220" width="680" height="220">${svgInner}</svg>
      </div>

      ${tableHtml}
      <script>window.onload = function() { setTimeout(function() { window.print(); }, 350); };</script>
    </body>
    </html>
  `);
  printWin.document.close();
}

function exportInterpCotaCsv(recordObj) {
  const calc = recordObj || lastInterpCotaCalculation;
  if (!calc || !calc.allRows) return;
  const lines = [
    'CALCULO DE COTA ENTRE 2 COTAS A CIERTA DISTANCIA - TOPITO',
    `Referencia;${calc.label}`,
    `Fecha;${calc.timestamp}`,
    `Cota Inicial Z1 [m];${calc.z1.toFixed(3)}`,
    `Cota Final Z2 [m];${calc.z2.toFixed(3)}`,
    `Distancia Total [m];${calc.dh.toFixed(2)}`,
    `Pendiente [%];${calc.pendientePct.toFixed(3)}`,
    `Distancia Buscada desde Z1 [m];${calc.distFromZ1.toFixed(2)}`,
    `Desnivel Parcial [m];${calc.desnivelParcial.toFixed(3)}`,
    `Cota Calculada Zx [m];${calc.cotaBuscada.toFixed(3)}`,
    '',
    'Punto;Dist_desde_Z1_m;Dist_hasta_Z2_m;Desnivel_desde_Z1_m;Procedimiento;Cota_Calculada_m;Cota_Terreno_m;Subir_Bajar_m',
    ...calc.allRows.map((r) =>
      [
        `"${r.progresiva}"`,
        r.distancia.toFixed(2),
        r.distRestante.toFixed(2),
        r.dzParcial.toFixed(3),
        `"${r.operacion}"`,
        r.cota.toFixed(3),
        r.cotaTn !== null && r.cotaTn !== undefined ? r.cotaTn.toFixed(3) : '',
        r.diffVsTn !== null && r.diffVsTn !== undefined ? r.diffVsTn.toFixed(3) : '',
      ].join(';')
    ),
  ];
  downloadCsv(`Topito_CotaADistancia_${calc.label}.csv`, lines.join('\r\n'));
}

// -------------------- Vista 10: Perfil Longitudinal (Traza Completa con Guitarra Topográfica) --------------------
const LP_DEFAULT_7_PROFILES = [
  { name: 'P1', tn: 272.84, proy: 273.95, pipe: 272.7, camara: null },
  { name: 'P2', tn: 273.117, proy: 273.689, pipe: 272.49, camara: 272.13 },
  { name: 'P3', tn: 272.872, proy: 273.53, pipe: 272.27, camara: 271.91 },
  { name: 'P4', tn: 272.62, proy: 273.464, pipe: 272.2, camara: 271.91 },
  { name: 'P5', tn: 272.555, proy: 273.396, pipe: 272.13, camara: 272.86 },
  { name: 'P6', tn: 272.468, proy: 273.331, pipe: 272.05, camara: 271.77 },
  { name: 'P7', tn: 272.428, proy: 273.262, pipe: 271.98, camara: 271.71 },
];

const lpState = {
  id: null,
  stations: LP_DEFAULT_7_PROFILES.map((p, i) => ({
    name: p.name,
    dist: i * 20,
    tn: p.tn,
    proy: p.proy,
    pipe: p.pipe,
    camara: p.camara,
  })),
  computedRecord: null,
};

function renderLongProfileView(folder) {
  document.getElementById('lpFolderBadge').textContent = folder.name;
  if (!lpState.id) lpState.id = 'calc_' + Date.now();
  renderLpStationsInputs();
  calculateLongProfile();
  renderRecordsTable(
    document.getElementById('lpHistoryTable'),
    folder.records || [],
    folder.id,
    () => renderLongProfileView(folder)
  );
}

function loadLpSevenPresets() {
  const step = Math.max(0.5, parseFloat(document.getElementById('lpStepDist').value) || 20);
  lpState.id = 'calc_' + Date.now();
  lpState.stations = LP_DEFAULT_7_PROFILES.map((p, i) => ({
    name: p.name,
    dist: Number((i * step).toFixed(2)),
    tn: p.tn,
    proy: p.proy,
    pipe: p.pipe,
    camara: p.camara,
  }));
  document.getElementById('lpLabel').value = `Perfil Longitudinal — Traza P1 a P7 (cada ${step} m)`;
  renderLpStationsInputs();
  calculateLongProfile();
}

function importLpFromFolder() {
  const folder = getActiveFolder();
  if (!folder || !folder.records) {
    alert('No hay perfiles transversales guardados en esta carpeta todavía.');
    return;
  }
  const csRecs = folder.records.filter((r) => r.taskType === 'Perfil Transversal').reverse();
  if (csRecs.length < 2) {
    alert('Necesitás al menos 2 Perfiles Transversales guardados en esta carpeta para importar. Podés usar el botón "Cargar mis 7 Perfiles (P1 → P7)".');
    return;
  }
  const step = Math.max(0.5, parseFloat(document.getElementById('lpStepDist').value) || 20);
  lpState.id = 'calc_' + Date.now();
  lpState.stations = csRecs.map((r, i) => ({
    name: (r.label || `P${i + 1}`).slice(0, 14),
    dist: Number((i * step).toFixed(2)),
    tn: Number((r.z1 || 0).toFixed(3)),
    proy: Number((r.z2 || 0).toFixed(3)),
    pipe: r.pipeInfo && r.pipeInfo.enabled ? Number(r.pipeInfo.cotaSolera.toFixed(3)) : null,
    camara: r.pipeInfo && r.pipeInfo.hasCamara && r.pipeInfo.cotaCamara !== null ? Number(r.pipeInfo.cotaCamara.toFixed(3)) : null,
  }));
  document.getElementById('lpLabel').value = `Perfil Longitudinal — ${csRecs.length} Perfiles de ${folder.name}`;
  renderLpStationsInputs();
  calculateLongProfile();
}

function applyLpStepDistance() {
  const step = Math.max(0.5, parseFloat(document.getElementById('lpStepDist').value) || 20);
  lpState.stations.forEach((st, i) => {
    st.dist = Number((i * step).toFixed(2));
  });
  renderLpStationsInputs();
  calculateLongProfile();
}

function renderLpStationsInputs() {
  lpState.stations.sort((a, b) => a.dist - b.dist);
  const badge = document.getElementById('lpStationsCountBadge');
  if (badge) badge.textContent = `${lpState.stations.length} estaciones`;

  const container = document.getElementById('lpStationsList');
  if (!container) return;

  container.innerHTML = `
    <table class="records-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Estación / Nombre</th>
          <th>Progresiva [m]</th>
          <th>Terreno Natural (Eje) [m]</th>
          <th>Proyecto Asfalto (Eje) [m]</th>
          <th>Caño Abajo / Solera [m]</th>
          <th>Cámara Abajo [m]</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        ${lpState.stations
          .map(
            (st, idx) => `
          <tr>
            <td>${idx + 1}</td>
            <td><input type="text" class="table-input" style="width:92px;" data-lp-name="${idx}" value="${escapeHtml(st.name)}" /></td>
            <td><input type="number" step="any" min="0" class="table-input" style="width:88px;" data-lp-dist="${idx}" value="${st.dist}" /></td>
            <td><input type="number" step="any" class="table-input" style="width:108px; border-color:rgba(16,185,129,0.55);" data-lp-tn="${idx}" value="${st.tn}" /></td>
            <td><input type="number" step="any" class="table-input" style="width:108px; border-color:rgba(245,158,11,0.55);" data-lp-proy="${idx}" value="${st.proy}" /></td>
            <td><input type="number" step="any" class="table-input" style="width:108px; border-color:rgba(56,189,248,0.55);" data-lp-pipe="${idx}" value="${st.pipe !== null && st.pipe !== undefined ? st.pipe : ''}" placeholder="—" /></td>
            <td><input type="number" step="any" class="table-input" style="width:108px; border-color:rgba(168,85,247,0.55);" data-lp-cam="${idx}" value="${st.camara !== null && st.camara !== undefined ? st.camara : ''}" placeholder="—" /></td>
            <td><button type="button" class="btn-delete-folder" data-lp-del="${idx}" title="Eliminar estación">✕</button></td>
          </tr>
        `
          )
          .join('')}
      </tbody>
    </table>
  `;

  container.querySelectorAll('[data-lp-name]').forEach((inp) => {
    inp.addEventListener('input', (e) => {
      const idx = parseInt(e.target.getAttribute('data-lp-name'), 10);
      lpState.stations[idx].name = e.target.value;
      calculateLongProfile();
    });
  });

  container.querySelectorAll('[data-lp-dist]').forEach((inp) => {
    inp.addEventListener('change', (e) => {
      const idx = parseInt(e.target.getAttribute('data-lp-dist'), 10);
      const val = parseFloat(e.target.value);
      if (!isNaN(val) && val >= 0) {
        lpState.stations[idx].dist = val;
        renderLpStationsInputs();
        calculateLongProfile();
      }
    });
  });

  container.querySelectorAll('[data-lp-tn]').forEach((inp) => {
    inp.addEventListener('input', (e) => {
      const idx = parseInt(e.target.getAttribute('data-lp-tn'), 10);
      const val = parseFloat(e.target.value);
      if (!isNaN(val)) {
        lpState.stations[idx].tn = val;
        calculateLongProfile();
      }
    });
  });

  container.querySelectorAll('[data-lp-proy]').forEach((inp) => {
    inp.addEventListener('input', (e) => {
      const idx = parseInt(e.target.getAttribute('data-lp-proy'), 10);
      const val = parseFloat(e.target.value);
      if (!isNaN(val)) {
        lpState.stations[idx].proy = val;
        calculateLongProfile();
      }
    });
  });

  container.querySelectorAll('[data-lp-pipe]').forEach((inp) => {
    inp.addEventListener('input', (e) => {
      const idx = parseInt(e.target.getAttribute('data-lp-pipe'), 10);
      const raw = e.target.value.trim();
      lpState.stations[idx].pipe = raw !== '' && !isNaN(parseFloat(raw)) ? parseFloat(raw) : null;
      calculateLongProfile();
    });
  });

  container.querySelectorAll('[data-lp-cam]').forEach((inp) => {
    inp.addEventListener('input', (e) => {
      const idx = parseInt(e.target.getAttribute('data-lp-cam'), 10);
      const raw = e.target.value.trim();
      lpState.stations[idx].camara = raw !== '' && !isNaN(parseFloat(raw)) ? parseFloat(raw) : null;
      calculateLongProfile();
    });
  });

  container.querySelectorAll('[data-lp-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-lp-del'), 10);
      if (lpState.stations.length <= 2) {
        alert('El perfil longitudinal necesita al menos 2 estaciones.');
        return;
      }
      lpState.stations.splice(idx, 1);
      renderLpStationsInputs();
      calculateLongProfile();
    });
  });
}

function calculateLongProfile() {
  const stations = [...lpState.stations].sort((a, b) => a.dist - b.dist);
  if (stations.length < 2) return;

  const label = document.getElementById('lpLabel').value.trim() || 'Perfil Longitudinal';
  const pkgCm = Math.max(0, parseFloat(document.getElementById('lpPkgCm').value) || 0);
  const pkgM = pkgCm / 100;
  const pipeDiamMm = parseInt(document.getElementById('lpPipeDiamMm').value, 10) || 450;
  const pipeWallMm = getDefaultPipeWallMm(pipeDiamMm);
  const pipeIntM = pipeDiamMm / 1000;
  const pipeExtHeightM = (pipeDiamMm + pipeWallMm) / 1000;

  const showSub = document.getElementById('lpShowSub').checked;
  const showPipe = document.getElementById('lpShowPipe').checked;
  const showCamara = document.getElementById('lpShowCamara').checked;

  const rows = stations.map((st, idx) => {
    const prev = idx > 0 ? stations[idx - 1] : null;
    const distParcial = prev ? st.dist - prev.dist : 0;
    const subrasante = st.proy - pkgM;
    const diffRasante = st.proy - st.tn;
    const diffSubrasante = subrasante - st.tn;

    const hasPipe = st.pipe !== null && st.pipe !== undefined && !isNaN(st.pipe);
    const pipeLomo = hasPipe ? st.pipe + pipeExtHeightM : null;
    const pipeTapada = hasPipe ? st.proy - pipeLomo : null;
    const sepSubToPipe = hasPipe ? subrasante - pipeLomo : null;
    const diffPipeVsTn = hasPipe ? st.pipe - st.tn : null;

    const hasCam = st.camara !== null && st.camara !== undefined && !isNaN(st.camara);
    const escalonCam = hasPipe && hasCam ? st.pipe - st.camara : null;
    const diffCamVsTn = hasCam ? st.camara - st.tn : null;

    const slopeProyPct = prev && distParcial > 0 ? ((st.proy - prev.proy) / distParcial) * 100 : null;
    const slopeTnPct = prev && distParcial > 0 ? ((st.tn - prev.tn) / distParcial) * 100 : null;
    const prevHasPipe = prev && prev.pipe !== null && prev.pipe !== undefined && !isNaN(prev.pipe);
    const slopePipePct = prevHasPipe && hasPipe && distParcial > 0 ? ((st.pipe - prev.pipe) / distParcial) * 100 : null;

    return {
      nro: idx + 1,
      name: st.name || `P${idx + 1}`,
      dist: st.dist,
      progresiva: formatProgresiva(st.dist),
      distParcial,
      tn: st.tn,
      proy: st.proy,
      subrasante,
      diffRasante,
      diffSubrasante,
      pipe: hasPipe ? st.pipe : null,
      pipeLomo,
      pipeTapada,
      sepSubToPipe,
      diffPipeVsTn,
      camara: hasCam ? st.camara : null,
      escalonCam,
      diffCamVsTn,
      slopeProyPct,
      slopeTnPct,
      slopePipePct,
    };
  });

  const first = rows[0];
  const last = rows[rows.length - 1];
  const totalLen = Math.max(last.dist - first.dist, 0.001);
  const dzProyTotal = last.proy - first.proy;
  const avgSlopeProy = (dzProyTotal / totalLen) * 100;

  const pipeRows = rows.filter((r) => r.pipe !== null);
  let avgSlopePipe = null;
  let minTapada = null;
  let pipeCheckTxt = 'Sin caño cargado';
  let pipeCheckColor = '#94a3b8';

  if (pipeRows.length >= 2) {
    const pFirst = pipeRows[0];
    const pLast = pipeRows[pipeRows.length - 1];
    const pSpan = Math.max(pLast.dist - pFirst.dist, 0.001);
    avgSlopePipe = ((pLast.pipe - pFirst.pipe) / pSpan) * 100;
    minTapada = Math.min(...pipeRows.map((r) => r.pipeTapada));

    const segSlopes = rows.map((r) => r.slopePipePct).filter((s) => s !== null);
    const hasUps = segSlopes.some((s) => s > 0.001);
    const hasDowns = segSlopes.some((s) => s < -0.001);
    const hasFlat = segSlopes.some((s) => Math.abs(s) <= 0.001);

    if (hasUps && hasDowns) {
      pipeCheckTxt = '⚠️ Cambio de sentido / Contrapendiente';
      pipeCheckColor = '#f87171';
    } else if (hasFlat) {
      pipeCheckTxt = '⚠️ Tramo horizontal (0.00%)';
      pipeCheckColor = '#fbbf24';
    } else {
      const dir = avgSlopePipe < 0 ? '▼ Bajada continua' : '▲ Subida continua';
      pipeCheckTxt = `✓ ${dir} (OK)`;
      pipeCheckColor = '#34d399';
    }
  } else if (pipeRows.length === 1) {
    minTapada = pipeRows[0].pipeTapada;
  }

  const maxDiffRas = Math.max(...rows.map((r) => r.diffRasante));
  const minDiffRas = Math.min(...rows.map((r) => r.diffRasante));

  document.getElementById('resLpLength').textContent = `${totalLen.toFixed(2)} m (${rows.length} est.)`;
  const sProy = avgSlopeProy >= 0 ? '+' : '';
  document.getElementById('resLpAvgSlopeProy').textContent = `${sProy}${avgSlopeProy.toFixed(2)}% (ΔZ: ${sProy}${dzProyTotal.toFixed(3)} m)`;
  document.getElementById('resLpAvgSlopePipe').textContent =
    avgSlopePipe !== null
      ? `${avgSlopePipe >= 0 ? '+' : ''}${avgSlopePipe.toFixed(2)}%`
      : '—';
  document.getElementById('resLpMinTapada').textContent =
    minTapada !== null ? `${minTapada.toFixed(3)} m (${(minTapada * 100).toFixed(1)} cm)` : '—';
  document.getElementById('resLpMaxDiff').textContent = `${minDiffRas >= 0 ? '+' : ''}${minDiffRas.toFixed(3)} a ${maxDiffRas >= 0 ? '+' : ''}${maxDiffRas.toFixed(3)} m`;
  const checkEl = document.getElementById('resLpPipeCheck');
  checkEl.textContent = pipeCheckTxt;
  checkEl.style.color = pipeCheckColor;

  const procedureSteps = [
    {
      title: '1. Longitud Total y Pendiente Media de Rasante (Asfalto)',
      formula: `i_asfalto = (${last.proy.toFixed(3)} − ${first.proy.toFixed(3)}) / ${totalLen.toFixed(2)} × 100`,
      result: `Pendiente Media Asfalto = ${sProy}${avgSlopeProy.toFixed(2)}%  (ΔZ = ${sProy}${dzProyTotal.toFixed(3)} m en ${totalLen.toFixed(2)} m)`,
    },
    {
      title: '2. Paquete Estructural y Fondo de Caja (Sub-rasante)',
      formula: `Cota Sub-rasante = Cota Proyecto Asfalto − ${pkgM.toFixed(3)} m (${pkgCm.toFixed(1)} cm)`,
      result: `Desde ${first.subrasante.toFixed(3)} m (${first.name}) hasta ${last.subrasante.toFixed(3)} m (${last.name})`,
    },
    ...(avgSlopePipe !== null
      ? [
          {
            title: `3. Pendiente Hidráulica del Caño Ø ${pipeDiamMm} mm y Tapada Mínima`,
            formula: `Solera inicial: ${pipeRows[0].pipe.toFixed(3)} m → Solera final: ${pipeRows[pipeRows.length - 1].pipe.toFixed(3)} m`,
            result: `Pendiente Media Caño = ${avgSlopePipe >= 0 ? '+' : ''}${avgSlopePipe.toFixed(2)}%  |  Tapada Mínima = ${minTapada.toFixed(3)} m  |  ${pipeCheckTxt}`,
          },
        ]
      : []),
  ];

  lpState.computedRecord = {
    id: lpState.id || 'calc_' + Date.now(),
    taskType: 'Perfil Longitudinal',
    label,
    pkgCm,
    pkgM,
    pipeDiamMm,
    pipeWallMm,
    pipeIntM,
    pipeExtHeightM,
    showSub,
    showPipe,
    showCamara,
    z1: first.proy,
    z2: last.proy,
    dh: totalLen,
    intervalo: rows.length > 1 ? rows[1].distParcial || 20 : 20,
    desnivel: dzProyTotal,
    pendienteUnitaria: dzProyTotal / totalLen,
    pendientePct: avgSlopeProy,
    desnivelPorIntervalo: (dzProyTotal / totalLen) * (rows.length > 1 ? rows[1].distParcial || 20 : 20),
    anguloDeg: (Math.atan(dzProyTotal / totalLen) * 180) / Math.PI,
    distInclinada: Math.sqrt(totalLen * totalLen + dzProyTotal * dzProyTotal),
    avgSlopePipe,
    minTapada,
    pipeCheckTxt,
    stations: JSON.parse(JSON.stringify(stations)),
    rows,
    procedureSteps,
    progresivas: rows.map((r) => ({
      nro: r.nro,
      progresiva: `${r.name} (${r.progresiva})`,
      distancia: r.dist,
      tramoParcial: r.distParcial,
      dzTramo: r.nro === 1 ? 0 : r.proy - rows[r.nro - 2].proy,
      dzAcumulado: r.proy - first.proy,
      operacion: `TN: ${r.tn.toFixed(3)} m | Sub-ras: ${r.subrasante.toFixed(3)} m${r.pipe !== null ? ` | Caño: ${r.pipe.toFixed(3)} m` : ''}`,
      cota: r.proy,
    })),
    timestamp: new Date().toLocaleString('es-AR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  };

  drawLpProfileSvg(lpState.computedRecord, document.getElementById('lpProfileSvg'));
  renderLpDetailTable(lpState.computedRecord, document.getElementById('lpTableContainer'));
}

function drawLpProfileSvg(calc, svgEl) {
  const svg = svgEl || document.getElementById('lpProfileSvg');
  if (!svg) return;

  if (!calc || !calc.rows || calc.rows.length < 2) {
    svg.innerHTML = `<text x="560" y="260" text-anchor="middle" fill="#64748b" font-size="14">Agregá al menos 2 estaciones para dibujar el Perfil Longitudinal</text>`;
    return;
  }

  const rows = calc.rows;
  const minD = rows[0].dist;
  const maxD = rows[rows.length - 1].dist;
  const spanD = Math.max(maxD - minD, 1);

  const allZ = [];
  rows.forEach((r) => {
    allZ.push(r.tn, r.proy);
    if (calc.showSub) allZ.push(r.subrasante);
    if (calc.showPipe && r.pipe !== null) allZ.push(r.pipe, r.pipeLomo);
    if (calc.showCamara && r.camara !== null) allZ.push(r.camara);
  });

  const rawMinZ = Math.min(...allZ);
  const rawMaxZ = Math.max(...allZ);
  const padZ = Math.max((rawMaxZ - rawMinZ) * 0.14, 0.25);
  const minZ = rawMinZ - padZ;
  const maxZ = rawMaxZ + padZ;
  const spanZ = Math.max(maxZ - minZ, 0.5);

  // Coordenadas del área de gráfico y de la guitarra inferior
  const padL = 152;
  const padR = 1072;
  const topY = 46;
  const botY = 315;
  const guitarTop = 335;
  const rowH = 27;

  const mapX = (d) => padL + ((d - minD) / spanD) * (padR - padL);
  const mapY = (z) => botY - ((z - minZ) / spanZ) * (botY - topY);

  let html = '';

  // 1. Leyenda superior limpia
  html += `
    <text x="${padL}" y="20" text-anchor="start" fill="#f8fafc" font-size="11.5" font-weight="bold">
      PERFIL LONGITUDINAL — ${escapeHtml(calc.label)}
    </text>
    <text x="${padR}" y="20" text-anchor="end" fill="#cbd5e1" font-size="10">
      <tspan fill="#f59e0b" font-weight="bold">━━ Asfalto</tspan>  |  <tspan fill="#10b981" font-weight="bold">┅┅ Terreno Nat.</tspan>  |  <tspan fill="#38bdf8" font-weight="bold">┈┈ Sub-rasante (-${calc.pkgCm.toFixed(0)}cm)</tspan>  |  <tspan fill="#38bdf8" font-weight="bold">▬ Caño Ø${calc.pipeDiamMm}</tspan>  |  <tspan fill="#a855f7" font-weight="bold">▮ Cámara</tspan>
    </text>
  `;

  // 2. Cuadrícula horizontal de cotas (Z)
  const gridSteps = 5;
  for (let g = 0; g <= gridSteps; g++) {
    const zVal = minZ + (spanZ * g) / gridSteps;
    const yG = mapY(zVal);
    html += `
      <line x1="${padL}" y1="${yG.toFixed(1)}" x2="${padR}" y2="${yG.toFixed(1)}" stroke="#334155" stroke-width="1" stroke-dasharray="3,4" />
      <text x="${padL - 8}" y="${(yG + 4).toFixed(1)}" text-anchor="end" fill="#94a3b8" font-size="9.5" font-weight="bold">${zVal.toFixed(2)} m</text>
    `;
  }

  // Marco del área del perfil
  html += `<rect x="${padL}" y="${topY}" width="${padR - padL}" height="${botY - topY}" fill="none" stroke="#475569" stroke-width="1.2" />`;

  // 3. Líneas verticales guía de cada estación (bajan hasta la guitarra)
  const guitarRows = [
    { label: 'PROGRESIVA', color: '#f8fafc' },
    { label: 'DIST. PARCIAL', color: '#94a3b8' },
    { label: 'TERRENO NAT.', color: '#34d399' },
    { label: 'PROY. ASFALTO', color: '#fbbf24' },
    { label: `SUB-RAS (-${calc.pkgCm.toFixed(0)}cm)`, color: '#38bdf8' },
    { label: 'SUBIR(+) / BAJ(-)', color: '#e2e8f0' },
    { label: `CAÑO Ø${calc.pipeDiamMm} SOL.`, color: '#f59e0b' },
    { label: 'TAPADA / CÁM.', color: '#a855f7' },
  ];
  const guitarBot = guitarTop + guitarRows.length * rowH;

  rows.forEach((r) => {
    const x = mapX(r.dist);
    html += `<line x1="${x.toFixed(1)}" y1="${topY}" x2="${x.toFixed(1)}" y2="${guitarBot}" stroke="#334155" stroke-width="1" stroke-dasharray="2,3" />`;
  });

  // 4. Banda del Paquete Estructural (entre Asfalto Terminado y Sub-rasante)
  if (calc.showSub && calc.pkgM > 0) {
    const topPts = rows.map((r) => `${mapX(r.dist).toFixed(1)},${mapY(r.proy).toFixed(1)}`);
    const botPts = [...rows].reverse().map((r) => `${mapX(r.dist).toFixed(1)},${mapY(r.subrasante).toFixed(1)}`);
    html += `<polygon points="${[...topPts, ...botPts].join(' ')}" fill="#f59e0b" fill-opacity="0.16" />`;

    const subLine = rows.map((r) => `${mapX(r.dist).toFixed(1)},${mapY(r.subrasante).toFixed(1)}`).join(' ');
    html += `<polyline fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4,3" points="${subLine}" />`;
  }

  // 5. Caño Longitudinal (banda entre Lomo Exterior y Solera) + pendientes del caño tramo por tramo
  if (calc.showPipe) {
    const pipePts = rows.filter((r) => r.pipe !== null);
    if (pipePts.length >= 2) {
      const lomoPts = pipePts.map((r) => `${mapX(r.dist).toFixed(1)},${mapY(r.pipeLomo).toFixed(1)}`);
      const solPts = [...pipePts].reverse().map((r) => `${mapX(r.dist).toFixed(1)},${mapY(r.pipe).toFixed(1)}`);
      html += `
        <polygon points="${[...lomoPts, ...solPts].join(' ')}" fill="#38bdf8" fill-opacity="0.28" stroke="#38bdf8" stroke-width="1.5" />
        <polyline fill="none" stroke="#f59e0b" stroke-width="2.2" points="${pipePts.map((r) => `${mapX(r.dist).toFixed(1)},${mapY(r.pipe).toFixed(1)}`).join(' ')}" />
      `;
      // Etiquetas de pendiente del caño en cada tramo
      for (let i = 1; i < pipePts.length; i++) {
        const a = pipePts[i - 1];
        const b = pipePts[i];
        const segD = b.dist - a.dist;
        if (segD <= 0) continue;
        const iPipe = ((b.pipe - a.pipe) / segD) * 100;
        const midX = (mapX(a.dist) + mapX(b.dist)) / 2;
        const midY = (mapY(a.pipe) + mapY(b.pipe)) / 2 + 13;
        html += `
          <text x="${midX.toFixed(1)}" y="${Math.min(midY, botY - 4).toFixed(1)}" text-anchor="middle" fill="#38bdf8" font-size="9" font-weight="bold">
            Caño: ${iPipe >= 0 ? '+' : ''}${iPipe.toFixed(2)}%
          </text>
        `;
      }
    }
  }

  // 6. Cámaras verticales en cada progresiva que tenga Cota de Cámara
  if (calc.showCamara) {
    rows.forEach((r) => {
      if (r.camara === null) return;
      const x = mapX(r.dist);
      const yTop = mapY(r.proy);
      const yBot = mapY(r.camara);
      html += `
        <rect x="${(x - 6).toFixed(1)}" y="${Math.min(yTop, yBot).toFixed(1)}" width="12" height="${Math.max(6, Math.abs(yBot - yTop)).toFixed(1)}" fill="#a855f7" fill-opacity="0.28" stroke="#a855f7" stroke-width="1.6" />
        <circle cx="${x.toFixed(1)}" cy="${yBot.toFixed(1)}" r="3.5" fill="#a855f7" />
      `;
    });
  }

  // 7. Curvas principales: Terreno Natural (verde punteado) y Proyecto Asfalto (ámbar sólido)
  const tnPoly = rows.map((r) => `${mapX(r.dist).toFixed(1)},${mapY(r.tn).toFixed(1)}`).join(' ');
  const proyPoly = rows.map((r) => `${mapX(r.dist).toFixed(1)},${mapY(r.proy).toFixed(1)}`).join(' ');
  html += `
    <polyline fill="none" stroke="#10b981" stroke-width="2.8" stroke-dasharray="6,4" points="${tnPoly}" />
    <polyline fill="none" stroke="#f59e0b" stroke-width="3.2" points="${proyPoly}" />
  `;

  // Pendientes de Asfalto (%) en cada tramo arriba de la rasante
  for (let i = 1; i < rows.length; i++) {
    const a = rows[i - 1];
    const b = rows[i];
    if (b.slopeProyPct === null) continue;
    const midX = (mapX(a.dist) + mapX(b.dist)) / 2;
    const midY = (mapY(a.proy) + mapY(b.proy)) / 2 - 11;
    html += `
      <text x="${midX.toFixed(1)}" y="${Math.max(midY, topY + 14).toFixed(1)}" text-anchor="middle" fill="#fbbf24" font-size="9.5" font-weight="bold">
        ${b.slopeProyPct >= 0 ? '+' : ''}${b.slopeProyPct.toFixed(2)}%
      </text>
    `;
  }

  // Puntos y nombre de estación arriba del perfil
  rows.forEach((r) => {
    const x = mapX(r.dist);
    html += `
      <circle cx="${x.toFixed(1)}" cy="${mapY(r.tn).toFixed(1)}" r="4" fill="#10b981" stroke="#0b1324" stroke-width="1.2" />
      <circle cx="${x.toFixed(1)}" cy="${mapY(r.proy).toFixed(1)}" r="4.5" fill="#f59e0b" stroke="#0b1324" stroke-width="1.2" />
      <text x="${x.toFixed(1)}" y="${topY - 6}" text-anchor="middle" fill="#f8fafc" font-size="10" font-weight="bold">${escapeHtml(r.name)}</text>
    `;
  });

  // 8. GUITARRA TOPOGRÁFICA INFERIOR (Tabla alineada con cada progresiva)
  html += `<rect x="14" y="${guitarTop}" width="${padR - 14 + 36}" height="${guitarRows.length * rowH}" fill="#0b1324" fill-opacity="0.55" stroke="#475569" stroke-width="1.3" />`;
  html += `<line x1="${padL - 10}" y1="${guitarTop}" x2="${padL - 10}" y2="${guitarBot}" stroke="#64748b" stroke-width="1.2" />`;

  guitarRows.forEach((gr, rowIdx) => {
    const yRowTop = guitarTop + rowIdx * rowH;
    const yText = yRowTop + 17;
    if (rowIdx > 0) {
      html += `<line x1="14" y1="${yRowTop}" x2="${padR + 36}" y2="${yRowTop}" stroke="#334155" stroke-width="1" />`;
    }
    html += `<text x="22" y="${yText}" text-anchor="start" fill="${gr.color}" font-size="9.2" font-weight="bold">${gr.label}</text>`;

    rows.forEach((r, cIdx) => {
      const x = mapX(r.dist);
      if (rowIdx === 0) {
        html += `<text x="${x.toFixed(1)}" y="${yText}" text-anchor="middle" fill="#f8fafc" font-size="9.5" font-weight="bold">${r.progresiva}</text>`;
      } else if (rowIdx === 1) {
        if (cIdx > 0) {
          const midX = (mapX(rows[cIdx - 1].dist) + x) / 2;
          html += `<text x="${midX.toFixed(1)}" y="${yText}" text-anchor="middle" fill="#cbd5e1" font-size="9">${r.distParcial.toFixed(1)} m</text>`;
        }
      } else if (rowIdx === 2) {
        html += `<text x="${x.toFixed(1)}" y="${yText}" text-anchor="middle" fill="#34d399" font-size="9.3" font-weight="bold">${r.tn.toFixed(3)}</text>`;
      } else if (rowIdx === 3) {
        html += `<text x="${x.toFixed(1)}" y="${yText}" text-anchor="middle" fill="#fbbf24" font-size="9.3" font-weight="bold">${r.proy.toFixed(3)}</text>`;
      } else if (rowIdx === 4) {
        html += `<text x="${x.toFixed(1)}" y="${yText}" text-anchor="middle" fill="#38bdf8" font-size="9.3" font-weight="bold">${r.subrasante.toFixed(3)}</text>`;
      } else if (rowIdx === 5) {
        const dCol = r.diffRasante > 0.0005 ? '#34d399' : r.diffRasante < -0.0005 ? '#f87171' : '#38bdf8';
        const dTxt = `${r.diffRasante >= 0 ? '+' : ''}${r.diffRasante.toFixed(3)}`;
        html += `<text x="${x.toFixed(1)}" y="${yText}" text-anchor="middle" fill="${dCol}" font-size="9.3" font-weight="bold">${dTxt}</text>`;
      } else if (rowIdx === 6) {
        html += `<text x="${x.toFixed(1)}" y="${yText}" text-anchor="middle" fill="#f59e0b" font-size="9.3" font-weight="bold">${r.pipe !== null ? r.pipe.toFixed(3) : '—'}</text>`;
      } else if (rowIdx === 7) {
        const tapTxt = r.pipeTapada !== null ? `${(r.pipeTapada * 100).toFixed(0)}cm` : '—';
        const camTxt = r.camara !== null ? r.camara.toFixed(2) : '—';
        html += `<text x="${x.toFixed(1)}" y="${yText}" text-anchor="middle" fill="#a855f7" font-size="8.6" font-weight="bold">${tapTxt} / ${camTxt}</text>`;
      }
    });
  });

  svg.innerHTML = html;
}

function renderLpDetailTable(calc, container) {
  if (!calc || !calc.rows || !container) return;

  container.innerHTML = `
    <table class="records-table">
      <thead>
        <tr>
          <th>Est.</th>
          <th>Progresiva</th>
          <th>Dist. Tramo</th>
          <th>Terreno Nat.</th>
          <th>Proy. Asfalto</th>
          <th>Pend. Asfalto</th>
          <th>Sub-rasante (−${calc.pkgCm.toFixed(0)} cm)</th>
          <th>Subir / Bajar (Rasante)</th>
          <th>Subir / Bajar (Caja)</th>
          <th>Caño Solera (Ø${calc.pipeDiamMm})</th>
          <th>Pend. Caño</th>
          <th>Tapada Ext.</th>
          <th>Cámara Abajo</th>
        </tr>
      </thead>
      <tbody>
        ${calc.rows
          .map(
            (r) => `
          <tr>
            <td><strong>${escapeHtml(r.name)}</strong></td>
            <td><strong>${r.progresiva}</strong></td>
            <td>${r.nro === 1 ? 'Inicio' : r.distParcial.toFixed(2) + ' m'}</td>
            <td>${r.tn.toFixed(3)} m</td>
            <td><span class="cota-val-strong">${r.proy.toFixed(3)} m</span></td>
            <td style="color:var(--primary); font-weight:700;">${r.slopeProyPct !== null ? (r.slopeProyPct >= 0 ? '+' : '') + r.slopeProyPct.toFixed(2) + '%' : '—'}</td>
            <td style="color:var(--accent-blue); font-weight:700;">${r.subrasante.toFixed(3)} m</td>
            <td>${formatSubirBajarHtml(r.diffRasante, false)}</td>
            <td>${formatSubirBajarHtml(r.diffSubrasante, false)}</td>
            <td><strong>${r.pipe !== null ? r.pipe.toFixed(3) + ' m' : '—'}</strong></td>
            <td style="color:var(--accent-blue); font-weight:700;">${r.slopePipePct !== null ? (r.slopePipePct >= 0 ? '+' : '') + r.slopePipePct.toFixed(2) + '%' : '—'}</td>
            <td>${r.pipeTapada !== null ? `${r.pipeTapada.toFixed(3)} m (${(r.pipeTapada * 100).toFixed(1)} cm)` : '—'}</td>
            <td><strong style="color:#a855f7;">${r.camara !== null ? r.camara.toFixed(3) + ' m' : '—'}</strong>${r.escalonCam !== null ? `<div style="font-size:0.76rem;" class="muted">↕ ${(r.escalonCam * 100).toFixed(1)} cm</div>` : ''}</td>
          </tr>
        `
          )
          .join('')}
      </tbody>
    </table>
  `;
}

function generateLongProfilePdf(recordObj) {
  const calc = recordObj || lpState.computedRecord;
  if (!calc || !calc.rows) return;
  const folder = getActiveFolder();
  const folderName = folder ? folder.name : 'Trabajo General';

  const tempSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  drawLpProfileSvg(calc, tempSvg);
  const svgInner = adaptSvgForLightPdf(tempSvg.innerHTML);

  const tempTableDiv = document.createElement('div');
  renderLpDetailTable(calc, tempTableDiv);
  const tableHtml = tempTableDiv.innerHTML;

  const printWin = window.open('', '_blank', 'width=1200,height=860');
  if (!printWin) {
    alert('Por favor permití las ventanas emergentes para generar el PDF.');
    return;
  }

  const sProy = calc.pendientePct >= 0 ? '+' : '';

  printWin.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <title>Perfil Longitudinal - ${escapeHtml(calc.label)}</title>
      <style>
        :root { --primary: #b45309; --accent-blue: #0369a1; --text: #0f172a; }
        * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
        @page { size: A4 landscape; margin: 9mm; }
        body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; background: #ffffff; margin: 0; padding: 10px; font-size: 10.5px; }
        .header-sheet { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #d97706; padding-bottom: 6px; margin-bottom: 8px; }
        .header-sheet h1 { margin: 0; font-size: 17px; color: #0f172a; }
        .summary-boxes { display: grid; grid-template-columns: repeat(5, 1fr); gap: 7px; margin-bottom: 8px; }
        .s-box { border: 1px solid #94a3b8; border-radius: 6px; padding: 5px 8px; background: #f8fafc; }
        .s-box .lbl { font-size: 8.5px; text-transform: uppercase; color: #334155; font-weight: 700; display: block; }
        .s-box .val { font-size: 11.5px; font-weight: 800; color: #0f172a; }
        .svg-box { background: #ffffff; border: 1.5px solid #94a3b8; border-radius: 8px; padding: 5px; text-align: center; margin-bottom: 10px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #64748b; padding: 4px 5px; font-size: 9.2px; color: #0f172a; text-align: center; }
        th { background: #1e293b; color: #ffffff !important; text-transform: uppercase; font-size: 8.2px; }
        tr:nth-child(even) td { background: #f1f5f9; }
        .cota-val-strong { font-size: 10.2px; font-weight: 800; color: #0f172a !important; }
        .muted { color: #334155 !important; }
        .move-up { color: #047857 !important; font-weight: 800; }
        .move-down { color: #b91c1c !important; font-weight: 800; }
        .move-zero { color: #0369a1 !important; font-weight: 800; }
        .no-print-bar { margin-bottom: 10px; padding: 9px; background: #fffbeb; border: 1px solid #d97706; border-radius: 6px; display: flex; justify-content: space-between; align-items: center; }
        .btn-print { background: #d97706; color: #ffffff; border: none; padding: 7px 15px; border-radius: 6px; font-weight: bold; cursor: pointer; }
        @media print { .no-print-bar { display: none !important; } body { padding: 0; } }
      </style>
    </head>
    <body>
      <div class="no-print-bar">
        <span>📄 <strong>Plano del Perfil Longitudinal + Guitarra Topográfica + Planilla (Alto Contraste).</strong> Elegí <strong>"Guardar como PDF"</strong>.</span>
        <button class="btn-print" onclick="window.print()">🖨️ Guardar como PDF / Imprimir</button>
      </div>
      <div class="header-sheet">
        <div>
          <h1>TOPITO — PERFIL LONGITUDINAL Y GUITARRA TOPOGRÁFICA</h1>
          <div style="color:#1e293b; margin-top:2px;">Carpeta / Obra: <strong>${escapeHtml(folderName)}</strong> &nbsp;|&nbsp; Traza: <strong>${escapeHtml(calc.label)}</strong></div>
        </div>
        <div style="text-align:right;">
          <div><strong>Fecha:</strong> ${escapeHtml(calc.timestamp)}</div>
          <div><strong>Paquete:</strong> ${calc.pkgCm.toFixed(1)} cm &nbsp;|&nbsp; <strong>Caño:</strong> Ø ${calc.pipeDiamMm} mm</div>
        </div>
      </div>

      <div class="summary-boxes">
        <div class="s-box"><span class="lbl">Longitud Total</span><span class="val">${calc.dh.toFixed(2)} m (${calc.rows.length} est.)</span></div>
        <div class="s-box" style="background:#fffbeb; border-color:#d97706;"><span class="lbl">Pend. Media Asfalto</span><span class="val" style="color:#b45309;">${sProy}${calc.pendientePct.toFixed(2)}% (ΔZ: ${sProy}${calc.desnivel.toFixed(3)} m)</span></div>
        <div class="s-box"><span class="lbl">Pend. Media Caño</span><span class="val" style="color:#0369a1;">${calc.avgSlopePipe !== null ? (calc.avgSlopePipe >= 0 ? '+' : '') + calc.avgSlopePipe.toFixed(2) + '%' : '—'}</span></div>
        <div class="s-box"><span class="lbl">Tapada Mín. Caño</span><span class="val">${calc.minTapada !== null ? calc.minTapada.toFixed(3) + ' m' : '—'}</span></div>
        <div class="s-box"><span class="lbl">Control Escurrimiento</span><span class="val">${escapeHtml(calc.pipeCheckTxt)}</span></div>
      </div>

      <div class="svg-box">
        <svg viewBox="0 0 1120 565" width="100%" height="360">${svgInner}</svg>
      </div>

      ${tableHtml}
      <script>window.onload = function() { setTimeout(function() { window.print(); }, 350); };</script>
    </body>
    </html>
  `);
  printWin.document.close();
}

function exportLongProfileCsv(recordObj) {
  const calc = recordObj || lpState.computedRecord;
  if (!calc || !calc.rows) return;
  const lines = [
    'PERFIL LONGITUDINAL - TOPITO',
    `Traza;${calc.label}`,
    `Fecha;${calc.timestamp}`,
    `Longitud Total [m];${calc.dh.toFixed(2)}`,
    `Espesor Paquete [cm];${calc.pkgCm.toFixed(1)}`,
    `Diametro Cano [mm];${calc.pipeDiamMm}`,
    `Pendiente Media Asfalto [%];${calc.pendientePct.toFixed(3)}`,
    `Pendiente Media Cano [%];${calc.avgSlopePipe !== null ? calc.avgSlopePipe.toFixed(3) : ''}`,
    '',
    'Estacion;Progresiva;Distancia_m;Tramo_m;Terreno_Nat_m;Proyecto_Asfalto_m;Pend_Asfalto_Pct;Subrasante_m;Subir_Bajar_Rasante_m;Subir_Bajar_Caja_m;Cano_Solera_m;Pend_Cano_Pct;Tapada_Ext_m;Camara_Abajo_m',
    ...calc.rows.map((r) =>
      [
        `"${r.name}"`,
        r.progresiva,
        r.dist.toFixed(2),
        r.distParcial.toFixed(2),
        r.tn.toFixed(3),
        r.proy.toFixed(3),
        r.slopeProyPct !== null ? r.slopeProyPct.toFixed(3) : '',
        r.subrasante.toFixed(3),
        r.diffRasante.toFixed(3),
        r.diffSubrasante.toFixed(3),
        r.pipe !== null ? r.pipe.toFixed(3) : '',
        r.slopePipePct !== null ? r.slopePipePct.toFixed(3) : '',
        r.pipeTapada !== null ? r.pipeTapada.toFixed(3) : '',
        r.camara !== null ? r.camara.toFixed(3) : '',
      ].join(';')
    ),
  ];
  downloadCsv(`Topito_PerfilLongitudinal_${calc.label}.csv`, lines.join('\r\n'));
}

// -------------------- Vista 11: Procesador de Puntos .TXT (P, N, E, Z, D + Paquete Estructural) --------------------
const txtState = {
  id: null,
  sourceFileName: 'Replanteo_Obra',
  points: [],
  layers: [
    { id: 'txt_lyr_1', name: 'Carpeta Asfáltica', thicknessCm: 5 },
    { id: 'txt_lyr_2', name: 'Base Asfáltica', thicknessCm: 6 },
    { id: 'txt_lyr_3', name: 'Base Granular', thicknessCm: 15 },
    { id: 'txt_lyr_4', name: 'Sub-base', thicknessCm: 15 },
    { id: 'txt_lyr_5', name: 'Sub-rasante', thicknessCm: 30 },
  ],
  activePreviewLayerIdx: null,
  computedRecord: null,
};

function renderTxtPointsView(folder) {
  document.getElementById('txtFolderBadge').textContent = folder.name;
  if (!txtState.id) txtState.id = 'calc_' + Date.now();
  renderTxtLayersInputs();
  refreshTxtAll();
  renderRecordsTable(
    document.getElementById('txtHistoryTable'),
    folder.records || [],
    folder.id,
    () => renderTxtPointsView(folder)
  );
}

function downloadTextFile(filename, content) {
  const safeName = filename.replace(/[^a-zA-Z0-9_\-\.]/g, '_');
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = safeName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function parseTxtPointsContent(rawText, colOrder) {
  const lines = String(rawText || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const parsed = [];
  let skipped = 0;

  lines.forEach((line) => {
    let parts = [];
    if (line.includes('\t')) {
      parts = line.split('\t').map((s) => s.trim());
    } else if (line.includes(';')) {
      parts = line.split(';').map((s) => s.trim());
    } else if (line.includes(',')) {
      parts = line.split(',').map((s) => s.trim());
    } else {
      parts = line.split(/\s+/).map((s) => s.trim());
    }

    if (parts.length < 4) {
      skipped++;
      return;
    }

    const name = parts[0];
    const c1 = parseFloat(parts[1].replace(',', '.'));
    const c2 = parseFloat(parts[2].replace(',', '.'));
    const z = parseFloat(parts[3].replace(',', '.'));
    const desc = parts.slice(4).join(' ').trim();

    if (isNaN(c1) || isNaN(c2) || isNaN(z)) {
      skipped++;
      return;
    }

    const n = colOrder === 'PENZD' ? c2 : c1;
    const e = colOrder === 'PENZD' ? c1 : c2;

    parsed.push({
      id: 'pt_' + Date.now() + '_' + parsed.length,
      name,
      n,
      e,
      z,
      zOrig: z,
      desc: desc || '',
    });
  });

  return { parsed, skipped };
}

function buildTxtLayerInterfaces() {
  const refMode = document.getElementById('txtPkgRefMode') ? document.getElementById('txtPkgRefMode').value : 'top';
  const layers = txtState.layers || [];
  const interfaces = [];

  if (refMode === 'top') {
    interfaces.push({
      idx: 0,
      title: 'Asfalto Terminado (Nivel Original del .TXT)',
      shortCode: 'ASFALTO',
      fileSuffix: '01_Asfalto_Terminado_0cm',
      deltaM: 0,
      deltaCm: 0,
    });
    let accumCm = 0;
    layers.forEach((lyr, i) => {
      const cm = parseFloat(lyr.thicknessCm) || 0;
      accumCm += cm;
      const slug = lyr.name
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9]+/g, '_')
        .replace(/^_|_$/g, '');
      interfaces.push({
        idx: i + 1,
        title: `Bajo ${lyr.name} (−${accumCm.toFixed(1)} cm)`,
        shortCode: slug.slice(0, 10).toUpperCase(),
        fileSuffix: `${String(i + 2).padStart(2, '0')}_Bajo_${slug}_-${accumCm.toFixed(0)}cm`,
        deltaM: -(accumCm / 100),
        deltaCm: -accumCm,
      });
    });
  } else {
    interfaces.push({
      idx: 0,
      title: 'Sub-rasante / Fondo de Caja (Nivel Original del .TXT)',
      shortCode: 'SUBRAS',
      fileSuffix: '01_Subrasante_Original_0cm',
      deltaM: 0,
      deltaCm: 0,
    });
    let accumCm = 0;
    const rev = [...layers].reverse();
    rev.forEach((lyr, i) => {
      const cm = parseFloat(lyr.thicknessCm) || 0;
      accumCm += cm;
      const slug = lyr.name
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9]+/g, '_')
        .replace(/^_|_$/g, '');
      interfaces.push({
        idx: i + 1,
        title: `Sobre ${lyr.name} (+${accumCm.toFixed(1)} cm)`,
        shortCode: slug.slice(0, 10).toUpperCase(),
        fileSuffix: `${String(i + 2).padStart(2, '0')}_Sobre_${slug}_+${accumCm.toFixed(0)}cm`,
        deltaM: accumCm / 100,
        deltaCm: accumCm,
      });
    });
  }

  return interfaces;
}

function getTxtOutSep() {
  const val = document.getElementById('txtOutSep') ? document.getElementById('txtOutSep').value : ',';
  if (val === 'tab') return '\t';
  return val;
}

function buildTxtFileContentForLayer(ifc) {
  const sep = getTxtOutSep();
  const order = document.getElementById('txtOutOrder') ? document.getElementById('txtOutOrder').value : 'PNEZD';
  const dec = parseInt(document.getElementById('txtOutDecimals') ? document.getElementById('txtOutDecimals').value : '3', 10) || 3;
  const includeHeader = document.getElementById('txtOutHeader') ? document.getElementById('txtOutHeader').checked : false;
  const tagDesc = document.getElementById('txtOutTagDesc') ? document.getElementById('txtOutTagDesc').checked : false;
  const descFilter = document.getElementById('txtDescFilter') ? document.getElementById('txtDescFilter').value : '__ALL__';

  const lines = [];
  if (includeHeader) {
    lines.push(
      order === 'PENZD'
        ? ['Punto', 'Este', 'Norte', 'Altura', 'Descripcion'].join(sep)
        : ['Punto', 'Norte', 'Este', 'Altura', 'Descripcion'].join(sep)
    );
  }

  txtState.points.forEach((pt) => {
    const matchesFilter = descFilter === '__ALL__' || (pt.desc || '(Sin descripción)') === descFilter;
    const zLayer = matchesFilter ? pt.z + ifc.deltaM : pt.z;
    const baseDesc = pt.desc || '';
    const outDesc = tagDesc && matchesFilter ? (baseDesc ? `${baseDesc}_${ifc.shortCode}` : ifc.shortCode) : baseDesc;

    const cols =
      order === 'PENZD'
        ? [pt.name, pt.e.toFixed(dec), pt.n.toFixed(dec), zLayer.toFixed(dec), outDesc]
        : [pt.name, pt.n.toFixed(dec), pt.e.toFixed(dec), zLayer.toFixed(dec), outDesc];

    lines.push(cols.join(sep));
  });

  return lines.join('\r\n');
}

function renderTxtLayersInputs() {
  const listEl = document.getElementById('txtLayersList');
  if (!listEl) return;

  const totalCm = txtState.layers.reduce((acc, l) => acc + (parseFloat(l.thicknessCm) || 0), 0);
  const badge = document.getElementById('txtTotalPkgBadge');
  if (badge) badge.textContent = `Total: ${totalCm.toFixed(1)} cm (${(totalCm / 100).toFixed(3)} m)`;

  let accumCm = 0;
  listEl.innerHTML = txtState.layers
    .map((lyr, idx) => {
      accumCm += parseFloat(lyr.thicknessCm) || 0;
      return `
        <div style="display:flex; align-items:center; gap:0.5rem; background:var(--bg-input); border:1px solid var(--border); padding:0.42rem 0.65rem; border-radius:8px;">
          <span class="badge" style="min-width:54px; text-align:center;">Capa ${idx + 1}</span>
          <input type="text" class="table-input" style="flex:1.4; width:auto;" data-txt-lyr-name="${idx}" value="${escapeHtml(lyr.name)}" />
          <input type="number" step="any" min="0.1" class="table-input" style="width:72px;" data-txt-lyr-cm="${idx}" value="${lyr.thicknessCm}" />
          <span class="muted" style="font-size:0.78rem;">cm (${accumCm.toFixed(0)} cm)</span>
          <button type="button" class="btn-delete-folder" data-txt-lyr-del="${idx}" title="Quitar capa">✕</button>
        </div>
      `;
    })
    .join('');

  listEl.querySelectorAll('[data-txt-lyr-name]').forEach((inp) => {
    inp.addEventListener('input', (e) => {
      const idx = parseInt(e.target.getAttribute('data-txt-lyr-name'), 10);
      txtState.layers[idx].name = e.target.value;
      refreshTxtAll();
    });
  });

  listEl.querySelectorAll('[data-txt-lyr-cm]').forEach((inp) => {
    inp.addEventListener('change', (e) => {
      const idx = parseInt(e.target.getAttribute('data-txt-lyr-cm'), 10);
      const val = parseFloat(e.target.value);
      if (!isNaN(val) && val > 0) {
        txtState.layers[idx].thicknessCm = val;
        renderTxtLayersInputs();
        refreshTxtAll();
      }
    });
  });

  listEl.querySelectorAll('[data-txt-lyr-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-txt-lyr-del'), 10);
      txtState.layers.splice(idx, 1);
      renderTxtLayersInputs();
      refreshTxtAll();
    });
  });
}

function updateTxtDescFilterOptions() {
  const sel = document.getElementById('txtDescFilter');
  if (!sel) return;
  const prev = sel.value || '__ALL__';
  const uniqueDescs = Array.from(new Set(txtState.points.map((p) => p.desc || '(Sin descripción)'))).sort();

  sel.innerHTML =
    `<option value="__ALL__">Todos los puntos (${txtState.points.length})</option>` +
    uniqueDescs
      .map((d) => {
        const cnt = txtState.points.filter((p) => (p.desc || '(Sin descripción)') === d).length;
        return `<option value="${escapeHtml(d)}">Solo descripción: ${escapeHtml(d)} (${cnt} pts)</option>`;
      })
      .join('');

  if (Array.from(sel.options).some((o) => o.value === prev)) {
    sel.value = prev;
  }
}

function drawTxtGuideSvg(points, interfaces, svgEl) {
  const svg = svgEl || document.getElementById('txtGuideSvg');
  if (!svg) return;

  const sel = document.getElementById('txtGuidePointSelect');
  const ptIdx = sel ? Math.min(Math.max(0, parseInt(sel.value, 10) || 0), Math.max(0, points.length - 1)) : 0;
  const pt = points && points.length > 0 ? points[ptIdx] : null;

  if (!pt || !interfaces || interfaces.length === 0) {
    svg.innerHTML = `
      <text x="270" y="150" text-anchor="middle" fill="#64748b" font-size="13">
        Cargá un archivo .TXT o tocá "Cargar Puntos de Ejemplo" para ver la guía visual de cotas
      </text>
    `;
    return;
  }

  const refMode = document.getElementById('txtPkgRefMode') ? document.getElementById('txtPkgRefMode').value : 'top';
  const layers = txtState.layers || [];
  const layerColors = ['#f59e0b', '#38bdf8', '#10b981', '#a855f7', '#ec4899', '#eab308'];
  const activeIdx = txtState.activePreviewLayerIdx;

  // Orden visual de arriba hacia abajo (Asfalto arriba, Sub-rasante abajo)
  const numLayers = layers.length;
  const boxLeft = 148;
  const boxWidth = 205;
  const boxRight = boxLeft + boxWidth;
  const topY = 44;
  const availH = 236;
  const layerH = numLayers > 0 ? Math.min(46, Math.max(30, availH / numLayers)) : 40;

  let html = `
    <!-- Título guía con el punto seleccionado -->
    <text x="270" y="18" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="bold">
      Guía para Punto "${escapeHtml(pt.name)}"${pt.desc ? ` (${escapeHtml(pt.desc)})` : ''} — Altura Base: ${pt.z.toFixed(3)} m
    </text>
    <text x="72" y="34" text-anchor="middle" fill="#94a3b8" font-size="9" font-weight="bold">DIST. / ACUM.</text>
    <text x="${boxLeft + boxWidth / 2}" y="34" text-anchor="middle" fill="#f59e0b" font-size="9" font-weight="bold">CAPA DEL PAQUETE</text>
    <text x="${boxRight + 92}" y="34" text-anchor="middle" fill="#38bdf8" font-size="9" font-weight="bold">COTA (Z) Y ARCHIVO</text>
  `;

  // Construir los niveles visuales desde arriba (índice visual 0) hasta abajo (índice visual numLayers)
  // En modo 'top': interface[0] es arriba, interface[k] es abajo de la capa k-1.
  // En modo 'bottom': interface[numLayers] es arriba, interface[0] es abajo de todo.
  const getIfcAtVisualLevel = (visLevel) => {
    if (refMode === 'top') return interfaces[visLevel];
    return interfaces[numLayers - visLevel];
  };

  // Nivel superior (0: Asfalto Terminado)
  const topIfc = getIfcAtVisualLevel(0);
  const topZ = pt.z + (topIfc ? topIfc.deltaM : 0);
  const topIsSel = activeIdx === (topIfc ? topIfc.idx : -1);
  html += `
    <line x1="${boxLeft - 12}" y1="${topY}" x2="${boxRight + 12}" y2="${topY}" stroke="${topIsSel ? '#fbbf24' : '#f59e0b'}" stroke-width="${topIsSel ? '3.2' : '2.2'}" />
    <text x="${boxLeft - 16}" y="${topY + 4}" text-anchor="end" fill="#fbbf24" font-size="9.5" font-weight="bold">
      ${topIfc && topIfc.deltaCm === 0 ? '0 cm (Base)' : `${topIfc.deltaCm > 0 ? '+' : ''}${topIfc.deltaCm.toFixed(0)} cm`}
    </text>
    <text x="${boxRight + 16}" y="${topY + 4}" text-anchor="start" fill="${topIsSel ? '#fbbf24' : '#f8fafc'}" font-size="10" font-weight="bold">
      ${topZ.toFixed(3)} m  (#${topIfc.idx + 1})${topIsSel ? ' ◄' : ''}
    </text>
  `;

  let curY = topY;
  layers.forEach((lyr, i) => {
    const cm = parseFloat(lyr.thicknessCm) || 0;
    const col = layerColors[i % layerColors.length];
    const botIfc = getIfcAtVisualLevel(i + 1);
    const botZ = pt.z + (botIfc ? botIfc.deltaM : 0);
    const isSel = activeIdx === (botIfc ? botIfc.idx : -1);

    html += `
      <!-- Bloque de capa -->
      <rect x="${boxLeft}" y="${curY}" width="${boxWidth}" height="${layerH}" fill="${col}" fill-opacity="${isSel ? '0.38' : '0.2'}" stroke="${col}" stroke-width="${isSel ? '2.5' : '1.5'}" />
      <text x="${boxLeft + boxWidth / 2}" y="${curY + layerH / 2 + 4}" text-anchor="middle" fill="#f8fafc" font-size="10.2" font-weight="bold">
        ${escapeHtml(lyr.name)} (${cm.toFixed(0)} cm)
      </text>

      <!-- Espesor a la izquierda -->
      <line x1="94" y1="${curY + 3}" x2="94" y2="${curY + layerH - 3}" stroke="${col}" stroke-width="1.4" />
      <text x="88" y="${curY + layerH / 2 + 3}" text-anchor="end" fill="${col}" font-size="9" font-weight="bold">↕ ${cm.toFixed(0)}cm</text>

      <!-- Línea divisoria inferior + cota + número de archivo -->
      <line x1="${boxLeft - 10}" y1="${curY + layerH}" x2="${boxRight + 10}" y2="${curY + layerH}" stroke="${isSel ? '#fbbf24' : '#94a3b8'}" stroke-width="${isSel ? '2.5' : '1.1'}" stroke-dasharray="${isSel ? '' : '3,2'}" />
      <text x="${boxLeft - 14}" y="${curY + layerH + 4}" text-anchor="end" fill="#cbd5e1" font-size="9" font-weight="bold">
        ${botIfc.deltaCm === 0 ? '0 cm (Base)' : `${botIfc.deltaCm > 0 ? '+' : ''}${botIfc.deltaCm.toFixed(0)} cm`}
      </text>
      <text x="${boxRight + 16}" y="${curY + layerH + 4}" text-anchor="start" fill="${isSel ? '#fbbf24' : '#38bdf8'}" font-size="10" font-weight="bold">
        ${botZ.toFixed(3)} m  (#${botIfc.idx + 1})${isSel ? ' ◄' : ''}
      </text>
    `;
    curY += layerH;
  });

  html += `
    <text x="270" y="${Math.min(302, curY + 20)}" text-anchor="middle" fill="#94a3b8" font-size="9">
      (#1 a #${interfaces.length}) indica el número del archivo .TXT en la lista de arriba • Las coordenadas N, E no cambian
    </text>
  `;

  svg.innerHTML = html;
}

function drawTxtPlanSvg(points, svgEl) {
  const svg = svgEl || document.getElementById('txtPlanSvg');
  if (!svg) return;

  if (!points || points.length === 0) {
    svg.innerHTML = `
      <text x="250" y="112" text-anchor="middle" fill="#64748b" font-size="13">
        Cargá un archivo .TXT o tocá "Cargar Puntos de Ejemplo" para ver los puntos en planta (N, E)
      </text>
    `;
    return;
  }

  const minE = Math.min(...points.map((p) => p.e));
  const maxE = Math.max(...points.map((p) => p.e));
  const minN = Math.min(...points.map((p) => p.n));
  const maxN = Math.max(...points.map((p) => p.n));
  const spanE = Math.max(maxE - minE, 1);
  const spanN = Math.max(maxN - minN, 1);

  const padL = 55;
  const padR = 455;
  const padT = 26;
  const padB = 192;

  const mapX = (eVal) => (spanE <= 0.001 ? 250 : padL + ((eVal - minE) / spanE) * (padR - padL));
  const mapY = (nVal) => (spanN <= 0.001 ? 110 : padB - ((nVal - minN) / spanN) * (padB - padT));

  let html = `
    <rect x="${padL}" y="${padT}" width="${padR - padL}" height="${padB - padT}" fill="none" stroke="#334155" stroke-width="1" stroke-dasharray="3,3" />
    <text x="480" y="20" text-anchor="end" fill="#f59e0b" font-size="10.5" font-weight="bold">▲ NORTE</text>
    <text x="${padL}" y="210" text-anchor="start" fill="#94a3b8" font-size="9">E min: ${minE.toFixed(2)} | N min: ${minN.toFixed(2)}</text>
    <text x="${padR}" y="210" text-anchor="end" fill="#94a3b8" font-size="9">E max: ${maxE.toFixed(2)} | N max: ${maxN.toFixed(2)}</text>
  `;

  const showLabels = points.length <= 45;
  points.forEach((pt) => {
    const x = mapX(pt.e);
    const y = mapY(pt.n);
    html += `
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#38bdf8" stroke="#0b1324" stroke-width="1.2" />
      ${
        showLabels
          ? `<text x="${(x + 6).toFixed(1)}" y="${(y - 4).toFixed(1)}" fill="#e2e8f0" font-size="8.5" font-weight="bold">${escapeHtml(pt.name)} (${pt.z.toFixed(2)})</text>`
          : ''
      }
    `;
  });

  svg.innerHTML = html;
}

function refreshTxtAll() {
  const count = txtState.points.length;
  const badge = document.getElementById('txtPointsCountBadge');
  if (badge) badge.textContent = `${count} puntos`;

  const hasPts = count > 0;
  const btnAll = document.getElementById('btnTxtDownloadAllLayers');
  const btnCsv = document.getElementById('btnTxtExportMasterCsv');
  const btnSave = document.getElementById('btnSaveTxtProject');
  if (btnAll) btnAll.disabled = !hasPts;
  if (btnCsv) btnCsv.disabled = !hasPts;
  if (btnSave) btnSave.disabled = !hasPts;

  updateTxtDescFilterOptions();

  const interfaces = buildTxtLayerInterfaces();
  const baseName = (document.getElementById('txtBaseFileName') ? document.getElementById('txtBaseFileName').value.trim() : '') || 'Replanteo_Obra';
  const descFilter = document.getElementById('txtDescFilter') ? document.getElementById('txtDescFilter').value : '__ALL__';

  // Render tarjetas de descarga por capa
  const dlContainer = document.getElementById('txtLayerDownloadsContainer');
  if (dlContainer) {
    if (!hasPts) {
      dlContainer.innerHTML = `<p class="muted" style="font-size:0.86rem;">Cargá tu archivo <strong>.TXT</strong> a la izquierda para habilitar la descarga de un archivo independiente por cada capa del paquete estructural.</p>`;
    } else {
      dlContainer.innerHTML = interfaces
        .map((ifc, idx) => {
          const fileName = `${baseName}_${ifc.fileSuffix}.txt`;
          const deltaStr = ifc.deltaCm === 0 ? '±0.0 cm (Original)' : `${ifc.deltaCm > 0 ? '+' : ''}${ifc.deltaCm.toFixed(1)} cm (${ifc.deltaM > 0 ? '+' : ''}${ifc.deltaM.toFixed(3)} m)`;
          return `
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap; background:var(--bg-input); border:1px solid var(--border); padding:0.5rem 0.7rem; border-radius:8px;">
              <div>
                <div style="font-weight:700; font-size:0.88rem; color:${idx === 0 ? 'var(--primary)' : 'var(--text)'};">${idx + 1}. ${escapeHtml(ifc.title)}</div>
                <div class="muted" style="font-size:0.77rem;">Archivo: <code>${escapeHtml(fileName)}</code> &nbsp;|&nbsp; ΔZ: <strong>${deltaStr}</strong></div>
              </div>
              <div style="display:flex; gap:0.4rem;">
                <button type="button" class="btn btn-secondary btn-sm" data-txt-preview="${idx}" title="Ver contenido del archivo .txt">👁️ Ver</button>
                <button type="button" class="btn btn-primary btn-sm" data-txt-dl="${idx}" title="Descargar este archivo .txt">⬇ .TXT</button>
              </div>
            </div>
          `;
        })
        .join('');

      dlContainer.querySelectorAll('[data-txt-dl]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-txt-dl'), 10);
          const ifc = interfaces[idx];
          if (!ifc) return;
          const content = buildTxtFileContentForLayer(ifc);
          downloadTextFile(`${baseName}_${ifc.fileSuffix}.txt`, content);
        });
      });

      dlContainer.querySelectorAll('[data-txt-preview]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-txt-preview'), 10);
          txtState.activePreviewLayerIdx = idx;
          showTxtLayerPreview(interfaces[idx], baseName);
          drawTxtGuideSvg(txtState.points, interfaces);
        });
      });
    }
  }

  // Si había una vista previa abierta, actualizarla
  if (hasPts && txtState.activePreviewLayerIdx !== null && interfaces[txtState.activePreviewLayerIdx]) {
    showTxtLayerPreview(interfaces[txtState.activePreviewLayerIdx], baseName);
  } else {
    const prevBox = document.getElementById('txtPreviewBox');
    if (prevBox && !hasPts) prevBox.classList.add('hidden');
  }

  // Render tabla editable de puntos + alturas resultantes por capa
  const tableContainer = document.getElementById('txtPointsTableContainer');
  if (tableContainer) {
    if (!hasPts) {
      tableContainer.innerHTML = `<p class="muted">Todavía no hay puntos cargados. Subí un archivo <code>.txt</code> arriba, pegá las coordenadas o tocá <strong>"📋 Cargar Puntos de Ejemplo"</strong>.</p>`;
    } else {
      tableContainer.innerHTML = `
        <table class="records-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Punto</th>
              <th>Norte (N) [m]</th>
              <th>Este (E) [m]</th>
              <th>Altura Base (Z) [m]</th>
              <th>Descripción</th>
              ${interfaces.slice(1).map((ifc) => `<th>${escapeHtml(ifc.shortCode)}<br/><small style="color:var(--primary);">${ifc.deltaCm > 0 ? '+' : ''}${ifc.deltaCm.toFixed(0)}cm</small></th>`).join('')}
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${txtState.points
              .map((pt, idx) => {
                const matches = descFilter === '__ALL__' || (pt.desc || '(Sin descripción)') === descFilter;
                return `
                  <tr>
                    <td>${idx + 1}</td>
                    <td><input type="text" class="table-input" style="width:74px;" data-txt-pt-name="${idx}" value="${escapeHtml(pt.name)}" /></td>
                    <td><input type="number" step="any" class="table-input" style="width:115px;" data-txt-pt-n="${idx}" value="${pt.n}" /></td>
                    <td><input type="number" step="any" class="table-input" style="width:115px;" data-txt-pt-e="${idx}" value="${pt.e}" /></td>
                    <td><input type="number" step="any" class="table-input" style="width:98px; border-color:rgba(245,158,11,0.65); font-weight:700;" data-txt-pt-z="${idx}" value="${pt.z}" /></td>
                    <td><input type="text" class="table-input" style="width:105px;" data-txt-pt-desc="${idx}" value="${escapeHtml(pt.desc)}" /></td>
                    ${interfaces
                      .slice(1)
                      .map((ifc) => {
                        const zVal = matches ? pt.z + ifc.deltaM : pt.z;
                        return `<td style="font-weight:700; color:${matches ? 'var(--accent-blue)' : '#64748b'};">${zVal.toFixed(3)}</td>`;
                      })
                      .join('')}
                    <td><button type="button" class="btn-delete-folder" data-txt-pt-del="${idx}" title="Eliminar punto">✕</button></td>
                  </tr>
                `;
              })
              .join('')}
          </tbody>
        </table>
      `;

      tableContainer.querySelectorAll('[data-txt-pt-name]').forEach((inp) => {
        inp.addEventListener('input', (e) => {
          const i = parseInt(e.target.getAttribute('data-txt-pt-name'), 10);
          txtState.points[i].name = e.target.value;
          drawTxtGuideSvg(txtState.points, interfaces);
          drawTxtPlanSvg(txtState.points);
        });
      });
      tableContainer.querySelectorAll('[data-txt-pt-n]').forEach((inp) => {
        inp.addEventListener('change', (e) => {
          const i = parseInt(e.target.getAttribute('data-txt-pt-n'), 10);
          const v = parseFloat(e.target.value);
          if (!isNaN(v)) {
            txtState.points[i].n = v;
            drawTxtPlanSvg(txtState.points);
          }
        });
      });
      tableContainer.querySelectorAll('[data-txt-pt-e]').forEach((inp) => {
        inp.addEventListener('change', (e) => {
          const i = parseInt(e.target.getAttribute('data-txt-pt-e'), 10);
          const v = parseFloat(e.target.value);
          if (!isNaN(v)) {
            txtState.points[i].e = v;
            drawTxtPlanSvg(txtState.points);
          }
        });
      });
      tableContainer.querySelectorAll('[data-txt-pt-z]').forEach((inp) => {
        inp.addEventListener('change', (e) => {
          const i = parseInt(e.target.getAttribute('data-txt-pt-z'), 10);
          const v = parseFloat(e.target.value);
          if (!isNaN(v)) {
            txtState.points[i].z = v;
            refreshTxtAll();
          }
        });
      });
      tableContainer.querySelectorAll('[data-txt-pt-desc]').forEach((inp) => {
        inp.addEventListener('change', (e) => {
          const i = parseInt(e.target.getAttribute('data-txt-pt-desc'), 10);
          txtState.points[i].desc = e.target.value;
          refreshTxtAll();
        });
      });
      tableContainer.querySelectorAll('[data-txt-pt-del]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = parseInt(btn.getAttribute('data-txt-pt-del'), 10);
          txtState.points.splice(i, 1);
          refreshTxtAll();
        });
      });
    }
  }

  // Actualizar selector de punto de la Guía Visual de Cotas
  const guideSel = document.getElementById('txtGuidePointSelect');
  if (guideSel) {
    const prevIdx = guideSel.value;
    if (!hasPts) {
      guideSel.innerHTML = '<option value="0">Sin puntos cargados</option>';
    } else {
      guideSel.innerHTML = txtState.points
        .map(
          (p, i) =>
            `<option value="${i}">Punto ${escapeHtml(p.name)}${p.desc ? ` — ${escapeHtml(p.desc)}` : ''} (Z: ${p.z.toFixed(3)})</option>`
        )
        .join('');
      if (parseInt(prevIdx, 10) < txtState.points.length) {
        guideSel.value = prevIdx;
      }
    }
  }

  drawTxtGuideSvg(txtState.points, interfaces);
  drawTxtPlanSvg(txtState.points);

  // Construir objeto computable para guardar en la carpeta
  if (hasPts) {
    const zMin = Math.min(...txtState.points.map((p) => p.z));
    const zMax = Math.max(...txtState.points.map((p) => p.z));
    const totalCm = txtState.layers.reduce((acc, l) => acc + (parseFloat(l.thicknessCm) || 0), 0);
    txtState.computedRecord = {
      id: txtState.id || 'calc_' + Date.now(),
      taskType: 'Puntos .TXT (Paquete)',
      label: `${baseName} (${count} pts, ${interfaces.length} capas)`,
      baseName,
      refMode: document.getElementById('txtPkgRefMode') ? document.getElementById('txtPkgRefMode').value : 'top',
      totalThicknessCm: totalCm,
      z1: zMin,
      z2: zMax,
      dh: count,
      intervalo: interfaces.length,
      desnivel: zMax - zMin,
      pendienteUnitaria: 0,
      pendientePct: 0,
      desnivelPorIntervalo: -(totalCm / 100),
      anguloDeg: 0,
      distInclinada: count,
      points: JSON.parse(JSON.stringify(txtState.points)),
      layers: JSON.parse(JSON.stringify(txtState.layers)),
      interfaces,
      procedureSteps: [
        {
          title: '1. Nube de Puntos .TXT Cargada',
          formula: `${count} puntos con coordenadas (N, E) intactas y alturas Z entre ${zMin.toFixed(3)} m y ${zMax.toFixed(3)} m`,
          result: `Archivo base: ${baseName}  |  Filtro: ${descFilter === '__ALL__' ? 'Todos los puntos' : descFilter}`,
        },
        {
          title: '2. Paquete Estructural Aplicado',
          formula: txtState.layers.map((l) => `${l.name} (${l.thicknessCm} cm)`).join(' + '),
          result: `Espesor total: ${totalCm.toFixed(1)} cm → ${interfaces.length} archivos .TXT generados`,
        },
      ],
      progresivas: txtState.points.map((p, i) => ({
        nro: i + 1,
        progresiva: `${p.name} (${p.desc || 'PT'})`,
        distancia: i,
        tramoParcial: 0,
        dzTramo: 0,
        dzAcumulado: 0,
        operacion: `N: ${p.n.toFixed(3)} | E: ${p.e.toFixed(3)}`,
        cota: p.z,
      })),
      timestamp: new Date().toLocaleString('es-AR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
  } else {
    txtState.computedRecord = null;
  }
}

function showTxtLayerPreview(ifc, baseName) {
  const prevBox = document.getElementById('txtPreviewBox');
  const prevTitle = document.getElementById('txtPreviewTitle');
  const prevContent = document.getElementById('txtPreviewContent');
  if (!prevBox || !ifc) return;
  const content = buildTxtFileContentForLayer(ifc);
  prevTitle.textContent = `👁️ Vista Previa: ${baseName}_${ifc.fileSuffix}.txt`;
  prevContent.textContent = content;
  prevBox.classList.remove('hidden');
}

function exportTxtMasterCsv(recordObj) {
  const pts = recordObj && recordObj.points ? recordObj.points : txtState.points;
  const interfaces = recordObj && recordObj.interfaces ? recordObj.interfaces : buildTxtLayerInterfaces();
  const baseName = (recordObj && recordObj.baseName) || (document.getElementById('txtBaseFileName') ? document.getElementById('txtBaseFileName').value.trim() : 'Replanteo_Obra');
  if (!pts || pts.length === 0) return;

  const header = [
    'Punto',
    'Norte_N',
    'Este_E',
    'Descripcion',
    ...interfaces.map((ifc) => `"${ifc.title} [m]"`),
  ];

  const lines = [
    header.join(';'),
    ...pts.map((pt) =>
      [
        `"${pt.name}"`,
        pt.n.toFixed(3),
        pt.e.toFixed(3),
        `"${pt.desc || ''}"`,
        ...interfaces.map((ifc) => (pt.z + ifc.deltaM).toFixed(3)),
      ].join(';')
    ),
  ];

  downloadCsv(`Topito_Maestro_Capas_${baseName}.csv`, lines.join('\r\n'));
}

// -------------------- Vista 12: Taludes de Ruta y Sobreanchos (Terraplén / Desmonte) --------------------
const TR_PKG_LAYERS = [
  { name: 'Asfalto Terminado (Rasante)', depthCm: 0 },
  { name: 'Bajo Carpeta Asfáltica', depthCm: 5 },
  { name: 'Bajo Base Asfáltica', depthCm: 11 },
  { name: 'Bajo Base Granular', depthCm: 26 },
  { name: 'Bajo Sub-base', depthCm: 41 },
  { name: 'Bajo Sub-rasante (Fondo Caja)', depthCm: 71 },
];

const trState = {
  id: null,
  computedRecord: null,
};

function renderTaludRutaView(folder) {
  document.getElementById('trFolderBadge').textContent = folder.name;
  if (!trState.id) trState.id = 'calc_' + Date.now();
  calculateTaludRuta();
  renderRecordsTable(
    document.getElementById('trHistoryTable'),
    folder.records || [],
    folder.id,
    () => renderTaludRutaView(folder)
  );
}

function solveTaludSide(sideLabel, signDir, zEje, calzW, bombPct, banqW, pendBanqPct, sobreExtra, taludH, zTnRef, tnSlopePct, stakeStep) {
  const xCalz = calzW;
  const zCalz = zEje + calzW * (bombPct / 100);
  const xBanq = calzW + banqW;
  const zBanq = zCalz + banqW * (pendBanqPct / 100);
  const xHombro = xBanq + sobreExtra;
  const zHombro = zBanq + sobreExtra * (pendBanqPct / 100);

  const isTerraplen = zHombro >= zTnRef;
  const tipo = isTerraplen ? 'Terraplén' : 'Desmonte';
  const slopeTaludDec = 1 / taludH;
  const slopeTnDec = (tnSlopePct || 0) / 100;

  let proyH = 0;
  let zPie = zTnRef;
  let dH = Math.abs(zHombro - zTnRef);

  if (Math.abs(slopeTnDec) < 1e-6) {
    proyH = dH * taludH;
    zPie = zTnRef;
  } else {
    const denom = isTerraplen ? slopeTaludDec + slopeTnDec : slopeTaludDec - slopeTnDec;
    if (denom <= 0.005) {
      return { error: `En el lado ${sideLabel}, la pendiente del terreno natural (${tnSlopePct}%) no intercepta al talud 1:${taludH}. Revisá el signo de la pendiente del terreno.` };
    }
    proyH = dH / denom;
    zPie = zTnRef + slopeTnDec * proyH;
    dH = Math.abs(zHombro - zPie);
  }

  const xPie = xHombro + proyH;
  const longInclinada = Math.sqrt(proyH * proyH + dH * dH);
  const taludPct = slopeTaludDec * 100;

  // Estacas intermedias sobre el talud desde el hombro hacia el pie
  const stakes = [];
  if (proyH > 0.01 && stakeStep > 0) {
    let u = stakeStep;
    let idx = 1;
    while (u < proyH - 0.05 && idx <= 60) {
      const zStake = isTerraplen ? zHombro - u * slopeTaludDec : zHombro + u * slopeTaludDec;
      stakes.push({
        label: `Talud ${sideLabel} #${idx} (+${u.toFixed(2)}m desde hombro)`,
        offsetSigned: signDir * (xHombro + u),
        distFromHombro: u,
        z: zStake,
        dzFromHombro: zStake - zHombro,
      });
      u += stakeStep;
      idx++;
    }
  }

  return {
    error: null,
    sideLabel,
    signDir,
    tipo,
    isTerraplen,
    calzW,
    bombPct,
    banqW,
    pendBanqPct,
    sobreExtra,
    taludH,
    taludPct,
    zTnRef,
    tnSlopePct,
    xCalz,
    zCalz,
    xBanq,
    zBanq,
    xHombro,
    zHombro,
    dH,
    proyH,
    xPie,
    zPie,
    longInclinada,
    stakes,
  };
}

function calculateTaludRuta() {
  const errEl = document.getElementById('trCalcError');
  const label = document.getElementById('trLabel').value.trim() || 'Sección de Ruta y Taludes';
  const zEje = parseFloat(document.getElementById('trCotaEje').value);
  const stakeStep = Math.max(0.2, parseFloat(document.getElementById('trStakeStep').value) || 1.0);
  const applyPkg = document.getElementById('trApplyPkg').checked;

  const calzIzq = Math.max(0, parseFloat(document.getElementById('trCalzIzq').value) || 0);
  const bombIzq = parseFloat(document.getElementById('trBombIzq').value) || 0;
  const banqIzq = Math.max(0, parseFloat(document.getElementById('trBanqIzq').value) || 0);
  const pendBanqIzq = parseFloat(document.getElementById('trPendBanqIzq').value) || 0;
  const sobreExtraIzq = Math.max(0, parseFloat(document.getElementById('trSobreExtraIzq').value) || 0);
  const taludHIzq = Math.max(0.1, parseFloat(document.getElementById('trTaludHIzq').value) || 2.0);
  const tnIzq = parseFloat(document.getElementById('trTnIzq').value);
  const tnSlopeIzq = parseFloat(document.getElementById('trTnSlopeIzq').value) || 0;

  const calzDer = Math.max(0, parseFloat(document.getElementById('trCalzDer').value) || 0);
  const bombDer = parseFloat(document.getElementById('trBombDer').value) || 0;
  const banqDer = Math.max(0, parseFloat(document.getElementById('trBanqDer').value) || 0);
  const pendBanqDer = parseFloat(document.getElementById('trPendBanqDer').value) || 0;
  const sobreExtraDer = Math.max(0, parseFloat(document.getElementById('trSobreExtraDer').value) || 0);
  const taludHDer = Math.max(0.1, parseFloat(document.getElementById('trTaludHDer').value) || 2.0);
  const tnDer = parseFloat(document.getElementById('trTnDer').value);
  const tnSlopeDer = parseFloat(document.getElementById('trTnSlopeDer').value) || 0;

  if (isNaN(zEje) || isNaN(tnIzq) || isNaN(tnDer)) {
    errEl.textContent = 'Completá la Cota Proyecto en Eje y las Cotas de Terreno Natural de ambos lados.';
    errEl.classList.remove('hidden');
    return;
  }

  const left = solveTaludSide('Izq.', -1, zEje, calzIzq, bombIzq, banqIzq, pendBanqIzq, sobreExtraIzq, taludHIzq, tnIzq, tnSlopeIzq, stakeStep);
  const right = solveTaludSide('Der.', 1, zEje, calzDer, bombDer, banqDer, pendBanqDer, sobreExtraDer, taludHDer, tnDer, tnSlopeDer, stakeStep);

  if (left.error || right.error) {
    errEl.textContent = left.error || right.error;
    errEl.classList.remove('hidden');
    return;
  }
  errEl.classList.add('hidden');

  const anchoTotalPieAPie = left.xPie + right.xPie;
  const anchoCoronamiento = left.xHombro + right.xHombro;

  // Sobreanchos por cada capa del paquete estructural (a medida que se baja por el paquete, la plataforma se ensancha según el talud 1:H)
  const overwidthRows = (applyPkg ? TR_PKG_LAYERS : [TR_PKG_LAYERS[0]]).map((lyr) => {
    const dM = lyr.depthCm / 100;
    const extraIzq = dM * left.taludH;
    const extraDer = dM * right.taludH;
    const distIzq = left.xHombro + extraIzq;
    const distDer = right.xHombro + extraDer;
    return {
      name: lyr.name,
      depthCm: lyr.depthCm,
      depthM: dM,
      zEjeCapa: zEje - dM,
      zHombroIzqCapa: left.zHombro - dM,
      zHombroDerCapa: right.zHombro - dM,
      extraIzq,
      extraDer,
      distIzq,
      distDer,
      anchoTotalCapa: distIzq + distDer,
    };
  });

  // Lista ordenada de todos los puntos clave + estacas intermedias de izquierda a derecha
  const allStakes = [];
  allStakes.push({
    zona: `Pie / Chaflán Izq. (${left.tipo})`,
    offset: -left.xPie,
    z: left.zPie,
    nota: `Talud 1:${left.taludH} (${left.taludPct.toFixed(1)}%) | Proy.H: ${left.proyH.toFixed(2)} m | ΔH: ${left.dH.toFixed(3)} m`,
  });
  [...left.stakes].reverse().forEach((s) => {
    allStakes.push({
      zona: s.label,
      offset: s.offsetSigned,
      z: s.z,
      nota: `A ${s.distFromHombro.toFixed(2)} m del hombro izq. (${s.dzFromHombro >= 0 ? '+' : ''}${s.dzFromHombro.toFixed(3)} m)`,
    });
  });
  allStakes.push({
    zona: left.sobreExtra > 0 ? 'Hombro Izq. (c/Sobreancho)' : 'Borde Banquina / Hombro Izq.',
    offset: -left.xHombro,
    z: left.zHombro,
    nota: left.sobreExtra > 0 ? `Calz ${left.calzW}m + Banq ${left.banqW}m + Sobreancho ${left.sobreExtra}m` : `Calz ${left.calzW}m + Banq ${left.banqW}m`,
  });
  if (left.banqW > 0 || left.sobreExtra > 0) {
    allStakes.push({
      zona: 'Borde Calzada Izq.',
      offset: -left.xCalz,
      z: left.zCalz,
      nota: `Bombeo ${left.bombPct}% desde Eje`,
    });
  }
  allStakes.push({
    zona: 'EJE DE RUTA (0.00 m)',
    offset: 0,
    z: zEje,
    nota: 'Cota Proyecto Rasante en Eje',
  });
  if (right.banqW > 0 || right.sobreExtra > 0) {
    allStakes.push({
      zona: 'Borde Calzada Der.',
      offset: right.xCalz,
      z: right.zCalz,
      nota: `Bombeo ${right.bombPct}% desde Eje`,
    });
  }
  allStakes.push({
    zona: right.sobreExtra > 0 ? 'Hombro Der. (c/Sobreancho)' : 'Borde Banquina / Hombro Der.',
    offset: right.xHombro,
    z: right.zHombro,
    nota: right.sobreExtra > 0 ? `Calz ${right.calzW}m + Banq ${right.banqW}m + Sobreancho ${right.sobreExtra}m` : `Calz ${right.calzW}m + Banq ${right.banqW}m`,
  });
  right.stakes.forEach((s) => {
    allStakes.push({
      zona: s.label,
      offset: s.offsetSigned,
      z: s.z,
      nota: `A ${s.distFromHombro.toFixed(2)} m del hombro der. (${s.dzFromHombro >= 0 ? '+' : ''}${s.dzFromHombro.toFixed(3)} m)`,
    });
  });
  allStakes.push({
    zona: `Pie / Chaflán Der. (${right.tipo})`,
    offset: right.xPie,
    z: right.zPie,
    nota: `Talud 1:${right.taludH} (${right.taludPct.toFixed(1)}%) | Proy.H: ${right.proyH.toFixed(2)} m | ΔH: ${right.dH.toFixed(3)} m`,
  });

  const procedureSteps = [
    {
      title: '1. Cotas de Hombros (Calzada + Banquina + Sobreancho Extra)',
      formula: `Izq: ${zEje.toFixed(3)} → Calz(${left.xCalz}m): ${left.zCalz.toFixed(3)} → Hombro(${left.xHombro.toFixed(2)}m): ${left.zHombro.toFixed(3)} m  |  Der: Hombro(${right.xHombro.toFixed(2)}m): ${right.zHombro.toFixed(3)} m`,
      result: `Ancho Coronamiento = ${anchoCoronamiento.toFixed(2)} m`,
    },
    {
      title: `2. Talud Izquierdo (${left.tipo}, 1:${left.taludH} = ${left.taludPct.toFixed(1)}%)`,
      formula: `ΔH_izq = |${left.zHombro.toFixed(3)} − ${left.zPie.toFixed(3)}| = ${left.dH.toFixed(3)} m  →  Proy.H = ${left.proyH.toFixed(2)} m`,
      result: `Estaca Pie Izq. a −${left.xPie.toFixed(2)} m del Eje (Cota ${left.zPie.toFixed(3)} m | Long. Inclinada: ${left.longInclinada.toFixed(2)} m)`,
    },
    {
      title: `3. Talud Derecho (${right.tipo}, 1:${right.taludH} = ${right.taludPct.toFixed(1)}%)`,
      formula: `ΔH_der = |${right.zHombro.toFixed(3)} − ${right.zPie.toFixed(3)}| = ${right.dH.toFixed(3)} m  →  Proy.H = ${right.proyH.toFixed(2)} m`,
      result: `Estaca Pie Der. a +${right.xPie.toFixed(2)} m del Eje (Cota ${right.zPie.toFixed(3)} m | Long. Inclinada: ${right.longInclinada.toFixed(2)} m)`,
    },
    {
      title: '4. Ancho Total de Ocupación y Sobreancho en Sub-rasante',
      formula: `Pie a Pie = ${left.xPie.toFixed(2)} + ${right.xPie.toFixed(2)} = ${anchoTotalPieAPie.toFixed(2)} m`,
      result: applyPkg
        ? `En Sub-rasante (−71 cm): +${(0.71 * left.taludH).toFixed(2)} m Izq y +${(0.71 * right.taludH).toFixed(2)} m Der (Ancho Sub-rasante: ${overwidthRows[overwidthRows.length - 1].anchoTotalCapa.toFixed(2)} m)`
        : `Ancho Coronamiento: ${anchoCoronamiento.toFixed(2)} m | Ocupación Total: ${anchoTotalPieAPie.toFixed(2)} m`,
    },
  ];

  // Actualizar métricas UI
  document.getElementById('resTrPieIzq').textContent = `−${left.xPie.toFixed(2)} m (Z: ${left.zPie.toFixed(3)})`;
  document.getElementById('resTrPieDer').textContent = `+${right.xPie.toFixed(2)} m (Z: ${right.zPie.toFixed(3)})`;
  document.getElementById('resTrHombroIzq').textContent = `${left.zHombro.toFixed(3)} m (a −${left.xHombro.toFixed(2)} m)`;
  document.getElementById('resTrHombroDer').textContent = `${right.zHombro.toFixed(3)} m (a +${right.xHombro.toFixed(2)} m)`;
  document.getElementById('resTrAnchoTotal').textContent = `${anchoTotalPieAPie.toFixed(2)} m`;
  document.getElementById('resTrAltProy').textContent = `Izq: ΔH ${left.dH.toFixed(2)}m / L ${left.proyH.toFixed(2)}m | Der: ΔH ${right.dH.toFixed(2)}m / L ${right.proyH.toFixed(2)}m`;

  const badge = document.getElementById('trTypeBadge');
  if (left.tipo === right.tipo) {
    badge.className = left.isTerraplen ? 'direction-badge up' : 'direction-badge down';
    badge.textContent = left.isTerraplen ? 'Sección en Terraplén' : 'Sección en Desmonte';
  } else {
    badge.className = 'direction-badge flat';
    badge.textContent = `Mixta (${left.tipo} Izq / ${right.tipo} Der)`;
  }

  trState.computedRecord = {
    id: trState.id || 'calc_' + Date.now(),
    taskType: 'Taludes y Sobreanchos',
    label,
    zEje,
    stakeStep,
    applyPkg,
    left,
    right,
    anchoCoronamiento,
    anchoTotalPieAPie,
    overwidthRows,
    allStakes,
    procedureSteps,
    z1: left.zPie,
    z2: right.zPie,
    dh: anchoTotalPieAPie,
    intervalo: stakeStep,
    desnivel: zEje - Math.min(left.zPie, right.zPie),
    pendienteUnitaria: 1 / left.taludH,
    pendientePct: left.taludPct,
    desnivelPorIntervalo: stakeStep / left.taludH,
    anguloDeg: (Math.atan(1 / left.taludH) * 180) / Math.PI,
    distInclinada: left.longInclinada + right.longInclinada,
    progresivas: allStakes.map((s, i) => ({
      nro: i + 1,
      progresiva: `${s.zona} (${s.offset > 0 ? '+' : ''}${s.offset.toFixed(2)}m)`,
      distancia: s.offset + left.xPie,
      tramoParcial: i === 0 ? 0 : s.offset - allStakes[i - 1].offset,
      dzTramo: i === 0 ? 0 : s.z - allStakes[i - 1].z,
      dzAcumulado: s.z - zEje,
      operacion: s.nota,
      cota: s.z,
    })),
    timestamp: new Date().toLocaleString('es-AR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  };

  renderTrOverwidthTable(trState.computedRecord, document.getElementById('trOverwidthTableBox'));
  drawTrProfileSvg(trState.computedRecord, document.getElementById('trProfileSvg'));
  renderTrStakesTable(trState.computedRecord, document.getElementById('trStakesTableContainer'));
  renderProcedureSteps(trState.computedRecord, document.getElementById('trProcedureStepsContainer'));
}

function renderTrOverwidthTable(calc, container) {
  if (!calc || !container) return;
  container.innerHTML = `
    <table class="records-table" style="font-size:0.82rem;">
      <thead>
        <tr>
          <th>Nivel / Capa</th>
          <th>Cota Eje</th>
          <th>Sobreancho Izq.</th>
          <th>Dist. Eje→Izq.</th>
          <th>Sobreancho Der.</th>
          <th>Dist. Eje→Der.</th>
          <th>Ancho Total Capa</th>
        </tr>
      </thead>
      <tbody>
        ${calc.overwidthRows
          .map(
            (r) => `
          <tr>
            <td><strong>${escapeHtml(r.name)}</strong> <small class="muted">(−${r.depthCm}cm)</small></td>
            <td><span class="cota-val-strong">${r.zEjeCapa.toFixed(3)} m</span></td>
            <td style="color:#38bdf8; font-weight:700;">+${r.extraIzq.toFixed(2)} m</td>
            <td><strong>−${r.distIzq.toFixed(2)} m</strong> <small class="muted">(${r.zHombroIzqCapa.toFixed(3)})</small></td>
            <td style="color:#f59e0b; font-weight:700;">+${r.extraDer.toFixed(2)} m</td>
            <td><strong>+${r.distDer.toFixed(2)} m</strong> <small class="muted">(${r.zHombroDerCapa.toFixed(3)})</small></td>
            <td><strong style="color:#34d399;">${r.anchoTotalCapa.toFixed(2)} m</strong></td>
          </tr>
        `
          )
          .join('')}
      </tbody>
    </table>
  `;
}

function renderTrStakesTable(calc, container) {
  if (!calc || !container) return;
  container.innerHTML = `
    <table class="records-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Punto / Estaca de Replanteo</th>
          <th>Dist. al Eje [m] (−Izq / +Der)</th>
          <th>Cota de Proyecto [m]</th>
          <th>Dif. respecto al Eje (ΔZ)</th>
          <th>Referencia / Detalle</th>
        </tr>
      </thead>
      <tbody>
        ${calc.allStakes
          .map((s, i) => {
            const dzEje = s.z - calc.zEje;
            const isEje = Math.abs(s.offset) < 0.001;
            return `
              <tr style="${isEje ? 'background:rgba(245,158,11,0.12);' : ''}">
                <td>${i + 1}</td>
                <td><strong>${escapeHtml(s.zona)}</strong></td>
                <td style="font-weight:700; color:${s.offset < 0 ? '#38bdf8' : s.offset > 0 ? '#f59e0b' : '#34d399'};">${s.offset > 0 ? '+' : ''}${s.offset.toFixed(2)} m</td>
                <td><span class="cota-val-strong">${s.z.toFixed(3)} m</span></td>
                <td>${dzEje >= 0 ? '+' : ''}${dzEje.toFixed(3)} m</td>
                <td class="muted" style="font-size:0.83rem;">${escapeHtml(s.nota)}</td>
              </tr>
            `;
          })
          .join('')}
      </tbody>
    </table>
  `;
}

function drawTrProfileSvg(calc, svgEl) {
  const svg = svgEl || document.getElementById('trProfileSvg');
  if (!svg || !calc) return;

  const { left, right, zEje } = calc;
  const pts = [
    { x: -left.xPie, z: left.zPie },
    { x: -left.xHombro, z: left.zHombro },
    { x: -left.xCalz, z: left.zCalz },
    { x: 0, z: zEje },
    { x: right.xCalz, z: right.zCalz },
    { x: right.xHombro, z: right.zHombro },
    { x: right.xPie, z: right.zPie },
  ];

  const allX = pts.map((p) => p.x);
  const allZ = pts.map((p) => p.z);
  if (calc.applyPkg && calc.overwidthRows.length > 1) {
    const subRow = calc.overwidthRows[calc.overwidthRows.length - 1];
    allZ.push(subRow.zEjeCapa, subRow.zHombroIzqCapa, subRow.zHombroDerCapa);
  }

  const minX = Math.min(...allX);
  const maxX = Math.max(...allX);
  const spanX = Math.max(maxX - minX, 2);
  const rawMinZ = Math.min(...allZ);
  const rawMaxZ = Math.max(...allZ);
  const padZ = Math.max((rawMaxZ - rawMinZ) * 0.16, 0.35);
  const minZ = rawMinZ - padZ;
  const maxZ = rawMaxZ + padZ;
  const spanZ = Math.max(maxZ - minZ, 0.5);

  const padL = 95;
  const padR = 885;
  const topY = 92;
  const botY = 335;

  const mapX = (x) => padL + ((x - minX) / spanX) * (padR - padL);
  const mapY = (z) => botY - ((z - minZ) / spanZ) * (botY - topY);

  let html = '';

  // 1. Acotaciones horizontales superiores (Talud Izq | Hombro Izq | Hombro Der | Talud Der)
  const dimSegments = [
    { x1: -left.xPie, x2: -left.xHombro, lbl: `Talud Izq: ${left.proyH.toFixed(2)}m`, col: '#38bdf8' },
    { x1: -left.xHombro, x2: 0, lbl: `Coron. Izq: ${left.xHombro.toFixed(2)}m`, col: '#fbbf24' },
    { x1: 0, x2: right.xHombro, lbl: `Coron. Der: ${right.xHombro.toFixed(2)}m`, col: '#fbbf24' },
    { x1: right.xHombro, x2: right.xPie, lbl: `Talud Der: ${right.proyH.toFixed(2)}m`, col: '#f59e0b' },
  ];

  dimSegments.forEach((seg, idx) => {
    const px1 = mapX(seg.x1);
    const px2 = mapX(seg.x2);
    if (Math.abs(px2 - px1) < 18) return;
    const mid = (px1 + px2) / 2;
    const yDim = idx % 2 === 0 ? 28 : 48;
    html += `
      <line x1="${px1.toFixed(1)}" y1="${yDim}" x2="${px2.toFixed(1)}" y2="${yDim}" stroke="${seg.col}" stroke-width="1.4" />
      <line x1="${px1.toFixed(1)}" y1="${yDim - 5}" x2="${px1.toFixed(1)}" y2="${yDim + 5}" stroke="${seg.col}" stroke-width="1.4" />
      <line x1="${px2.toFixed(1)}" y1="${yDim - 5}" x2="${px2.toFixed(1)}" y2="${yDim + 5}" stroke="${seg.col}" stroke-width="1.4" />
      <text x="${mid.toFixed(1)}" y="${yDim - 6}" text-anchor="middle" fill="${seg.col}" font-size="9.8" font-weight="bold">${seg.lbl}</text>
    `;
  });

  // 2. Línea vertical de Eje Central
  const xZero = mapX(0);
  html += `
    <line x1="${xZero.toFixed(1)}" y1="62" x2="${xZero.toFixed(1)}" y2="${botY + 28}" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,4" />
    <rect x="${(xZero - 54).toFixed(1)}" y="56" width="108" height="16" rx="4" fill="#1e293b" stroke="#f59e0b" stroke-width="1" />
    <text x="${xZero.toFixed(1)}" y="67.5" text-anchor="middle" fill="#f59e0b" font-size="9.5" font-weight="bold">EJE (0.00 m)</text>
  `;

  // 3. Polígono del Terraplén / Cuerpo de Ruta + Línea de Terreno Natural (verde)
  const roadPolyStr = pts.map((p) => `${mapX(p.x).toFixed(1)},${mapY(p.z).toFixed(1)}`).join(' ');
  const fillPolyStr = [
    ...pts.map((p) => `${mapX(p.x).toFixed(1)},${mapY(p.z).toFixed(1)}`),
    `${mapX(right.xPie).toFixed(1)},${mapY(right.zPie).toFixed(1)}`,
    `${mapX(-left.xPie).toFixed(1)},${mapY(left.zPie).toFixed(1)}`,
  ].join(' ');

  html += `
    <polygon points="${fillPolyStr}" fill="#f59e0b" fill-opacity="0.16" />
    <!-- Línea de Terreno Natural entre Pies de Talud -->
    <line x1="${(mapX(-left.xPie) - 24).toFixed(1)}" y1="${mapY(left.zPie).toFixed(1)}" x2="${mapX(-left.xPie).toFixed(1)}" y2="${mapY(left.zPie).toFixed(1)}" stroke="#10b981" stroke-width="2.5" stroke-dasharray="6,4" />
    <line x1="${mapX(-left.xPie).toFixed(1)}" y1="${mapY(left.zPie).toFixed(1)}" x2="${mapX(right.xPie).toFixed(1)}" y2="${mapY(right.zPie).toFixed(1)}" stroke="#10b981" stroke-width="2.5" stroke-dasharray="6,4" />
    <line x1="${mapX(right.xPie).toFixed(1)}" y1="${mapY(right.zPie).toFixed(1)}" x2="${(mapX(right.xPie) + 24).toFixed(1)}" y2="${mapY(right.zPie).toFixed(1)}" stroke="#10b981" stroke-width="2.5" stroke-dasharray="6,4" />
  `;

  // 4. Línea de Sub-rasante (-71 cm) con sus sobreanchos proyectados sobre el talud
  if (calc.applyPkg && calc.overwidthRows.length > 1) {
    const sub = calc.overwidthRows[calc.overwidthRows.length - 1];
    const subPts = [
      `${mapX(-sub.distIzq).toFixed(1)},${mapY(sub.zHombroIzqCapa).toFixed(1)}`,
      `${mapX(0).toFixed(1)},${mapY(sub.zEjeCapa).toFixed(1)}`,
      `${mapX(sub.distDer).toFixed(1)},${mapY(sub.zHombroDerCapa).toFixed(1)}`,
    ].join(' ');
    html += `
      <polyline fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="4,3" points="${subPts}" />
      <text x="${xZero.toFixed(1)}" y="${(mapY(sub.zEjeCapa) + 14).toFixed(1)}" text-anchor="middle" fill="#38bdf8" font-size="9.5" font-weight="bold">
        Sub-rasante (−71cm): ${sub.zEjeCapa.toFixed(3)} m | Ancho: ${sub.anchoTotalCapa.toFixed(2)} m
      </text>
    `;
  }

  // 5. Poligonal principal de Rasante + Taludes
  html += `<polyline fill="none" stroke="#f59e0b" stroke-width="3.2" points="${roadPolyStr}" />`;

  // Etiquetas de pendiente de los taludes en el punto medio de cada talud
  const midIzqX = (mapX(-left.xPie) + mapX(-left.xHombro)) / 2;
  const midIzqY = (mapY(left.zPie) + mapY(left.zHombro)) / 2;
  const midDerX = (mapX(right.xHombro) + mapX(right.xPie)) / 2;
  const midDerY = (mapY(right.zHombro) + mapY(right.zPie)) / 2;

  html += `
    <text x="${(midIzqX - 10).toFixed(1)}" y="${(midIzqY - 10).toFixed(1)}" text-anchor="end" fill="#38bdf8" font-size="10.5" font-weight="bold">
      Talud 1:${left.taludH} (${left.taludPct.toFixed(0)}%)
    </text>
    <text x="${(midIzqX - 10).toFixed(1)}" y="${(midIzqY + 3).toFixed(1)}" text-anchor="end" fill="#cbd5e1" font-size="9">
      ΔH: ${left.dH.toFixed(2)}m | Inclin: ${left.longInclinada.toFixed(2)}m
    </text>

    <text x="${(midDerX + 10).toFixed(1)}" y="${(midDerY - 10).toFixed(1)}" text-anchor="start" fill="#f59e0b" font-size="10.5" font-weight="bold">
      Talud 1:${right.taludH} (${right.taludPct.toFixed(0)}%)
    </text>
    <text x="${(midDerX + 10).toFixed(1)}" y="${(midDerY + 3).toFixed(1)}" text-anchor="start" fill="#cbd5e1" font-size="9">
      ΔH: ${right.dH.toFixed(2)}m | Inclin: ${right.longInclinada.toFixed(2)}m
    </text>
  `;

  // 6. Puntos clave con cotas y distancias
  const keyMarkers = [
    { x: -left.xPie, z: left.zPie, col: '#10b981', lbl: `PIE IZQ (${left.zPie.toFixed(3)}m)`, sub: `−${left.xPie.toFixed(2)} m`, dy: 18, align: 'middle' },
    { x: -left.xHombro, z: left.zHombro, col: '#38bdf8', lbl: `Hombro: ${left.zHombro.toFixed(3)}m`, sub: `−${left.xHombro.toFixed(2)} m`, dy: -12, align: 'end' },
    { x: 0, z: zEje, col: '#fbbf24', lbl: `Eje: ${zEje.toFixed(3)}m`, sub: '', dy: -12, align: 'middle' },
    { x: right.xHombro, z: right.zHombro, col: '#f59e0b', lbl: `Hombro: ${right.zHombro.toFixed(3)}m`, sub: `+${right.xHombro.toFixed(2)} m`, dy: -12, align: 'start' },
    { x: right.xPie, z: right.zPie, col: '#10b981', lbl: `PIE DER (${right.zPie.toFixed(3)}m)`, sub: `+${right.xPie.toFixed(2)} m`, dy: 18, align: 'middle' },
  ];

  keyMarkers.forEach((m) => {
    const px = mapX(m.x);
    const py = mapY(m.z);
    html += `
      <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="5" fill="${m.col}" stroke="#0b1324" stroke-width="1.5" />
      <text x="${px.toFixed(1)}" y="${(py + m.dy).toFixed(1)}" text-anchor="${m.align}" fill="${m.col}" font-size="10" font-weight="bold">${m.lbl}</text>
      ${m.sub ? `<text x="${px.toFixed(1)}" y="${(py + m.dy + (m.dy > 0 ? 13 : -12)).toFixed(1)}" text-anchor="${m.align}" fill="#e2e8f0" font-size="9.2" font-weight="bold">${m.sub}</text>` : ''}
    `;
  });

  // Estacas intermedias dibujadas como puntitos pequeños sobre los taludes
  [...left.stakes, ...right.stakes].forEach((s) => {
    html += `<circle cx="${mapX(s.offsetSigned).toFixed(1)}" cy="${mapY(s.z).toFixed(1)}" r="2.8" fill="#f8fafc" />`;
  });

  // Leyenda inferior con ancho total de ocupación
  html += `
    <text x="490" y="408" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="bold">
      Ancho Total de Ocupación (Pie a Pie): ${calc.anchoTotalPieAPie.toFixed(2)} m   |   Coronamiento: ${calc.anchoCoronamiento.toFixed(2)} m
    </text>
  `;

  svg.innerHTML = html;
}

function generateTaludRutaPdf(recordObj) {
  const calc = recordObj || trState.computedRecord;
  if (!calc) return;
  const folder = getActiveFolder();
  const folderName = folder ? folder.name : 'Trabajo General';

  const tempSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  drawTrProfileSvg(calc, tempSvg);
  const svgInner = adaptSvgForLightPdf(tempSvg.innerHTML);

  const tempOw = document.createElement('div');
  renderTrOverwidthTable(calc, tempOw);
  const tempStakes = document.createElement('div');
  renderTrStakesTable(calc, tempStakes);

  const printWin = window.open('', '_blank', 'width=1180,height=850');
  if (!printWin) {
    alert('Por favor permití las ventanas emergentes para generar el PDF.');
    return;
  }

  printWin.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <title>Taludes y Sobreanchos - ${escapeHtml(calc.label)}</title>
      <style>
        :root { --primary: #b45309; --accent-blue: #0369a1; --text: #0f172a; }
        * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
        @page { size: A4 landscape; margin: 10mm; }
        body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; background: #ffffff; margin: 0; padding: 12px; font-size: 10.5px; }
        .header-sheet { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #d97706; padding-bottom: 6px; margin-bottom: 8px; }
        .header-sheet h1 { margin: 0; font-size: 17px; color: #0f172a; }
        .summary-boxes { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 10px; }
        .s-box { border: 1px solid #94a3b8; border-radius: 6px; padding: 6px 8px; background: #f8fafc; }
        .s-box .lbl { font-size: 8.5px; text-transform: uppercase; color: #334155; font-weight: 700; display: block; }
        .s-box .val { font-size: 12px; font-weight: 800; color: #0f172a; }
        .svg-box { background: #ffffff; border: 1.5px solid #94a3b8; border-radius: 8px; padding: 6px; text-align: center; margin-bottom: 10px; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 10px; }
        th, td { border: 1px solid #64748b; padding: 4px 6px; font-size: 9.5px; color: #0f172a; }
        th { background: #1e293b; color: #ffffff !important; text-transform: uppercase; font-size: 8.5px; }
        tr:nth-child(even) td { background: #f1f5f9; }
        .cota-val-strong { font-weight: 800; color: #0f172a !important; }
        .muted { color: #334155 !important; }
        .no-print-bar { margin-bottom: 10px; padding: 9px; background: #fffbeb; border: 1px solid #d97706; border-radius: 6px; display: flex; justify-content: space-between; align-items: center; }
        .btn-print { background: #d97706; color: #ffffff; border: none; padding: 7px 15px; border-radius: 6px; font-weight: bold; cursor: pointer; }
        @media print { .no-print-bar { display: none !important; } body { padding: 0; } }
      </style>
    </head>
    <body>
      <div class="no-print-bar">
        <span>📄 <strong>Planilla y Plano de Taludes de Ruta y Sobreanchos (Alto Contraste).</strong> Elegí <strong>"Guardar como PDF"</strong>.</span>
        <button class="btn-print" onclick="window.print()">🖨️ Guardar como PDF / Imprimir</button>
      </div>
      <div class="header-sheet">
        <div>
          <h1>TOPITO — TALUDES DE RUTA, CHAFLANES Y SOBREANCHOS</h1>
          <div style="color:#1e293b; margin-top:2px;">Carpeta / Obra: <strong>${escapeHtml(folderName)}</strong> &nbsp;|&nbsp; Tramo: <strong>${escapeHtml(calc.label)}</strong></div>
        </div>
        <div style="text-align:right;">
          <div><strong>Fecha:</strong> ${escapeHtml(calc.timestamp)}</div>
          <div><strong>Talud Izq:</strong> 1:${calc.left.taludH} (${calc.left.tipo}) &nbsp;|&nbsp; <strong>Talud Der:</strong> 1:${calc.right.taludH} (${calc.right.tipo})</div>
        </div>
      </div>
      <div class="summary-boxes">
        <div class="s-box"><span class="lbl">Pie / Chaflán Izq.</span><span class="val" style="color:#0369a1;">−${calc.left.xPie.toFixed(2)} m (Z: ${calc.left.zPie.toFixed(3)} m)</span></div>
        <div class="s-box"><span class="lbl">Cota Eje Rasante</span><span class="val">${calc.zEje.toFixed(3)} m</span></div>
        <div class="s-box"><span class="lbl">Pie / Chaflán Der.</span><span class="val" style="color:#b45309;">+${calc.right.xPie.toFixed(2)} m (Z: ${calc.right.zPie.toFixed(3)} m)</span></div>
        <div class="s-box" style="background:#fffbeb; border-color:#d97706;"><span class="lbl">Ocupación Total (Pie a Pie)</span><span class="val">${calc.anchoTotalPieAPie.toFixed(2)} m</span></div>
      </div>
      <div class="svg-box"><svg viewBox="0 0 980 430" width="100%" height="265">${svgInner}</svg></div>
      <h3 style="margin:6px 0 4px;">Sobreanchos de Plataforma por Capa del Paquete</h3>
      ${tempOw.innerHTML}
      <h3 style="margin:6px 0 4px;">Planilla de Replanteo de Puntos Clave y Estacas sobre el Talud</h3>
      ${tempStakes.innerHTML}
      <script>window.onload = function() { setTimeout(function() { window.print(); }, 350); };</script>
    </body>
    </html>
  `);
  printWin.document.close();
}

function exportTaludRutaCsv(recordObj) {
  const calc = recordObj || trState.computedRecord;
  if (!calc) return;
  const lines = [
    'TALUDES DE RUTA Y SOBREANCHOS - TOPITO',
    `Tramo;${calc.label}`,
    `Fecha;${calc.timestamp}`,
    `Cota Eje Rasante [m];${calc.zEje.toFixed(3)}`,
    `Pie Izq Dist [m];-${calc.left.xPie.toFixed(2)}`,
    `Pie Izq Cota [m];${calc.left.zPie.toFixed(3)}`,
    `Pie Der Dist [m];+${calc.right.xPie.toFixed(2)}`,
    `Pie Der Cota [m];${calc.right.zPie.toFixed(3)}`,
    `Ancho Total Pie a Pie [m];${calc.anchoTotalPieAPie.toFixed(2)}`,
    '',
    'SOBREANCHOS POR CAPA DEL PAQUETE',
    'Capa;Prof_cm;Cota_Eje_m;Sobreancho_Izq_m;Dist_Eje_Izq_m;Sobreancho_Der_m;Dist_Eje_Der_m;Ancho_Total_m',
    ...calc.overwidthRows.map((r) =>
      [`"${r.name}"`, r.depthCm, r.zEjeCapa.toFixed(3), r.extraIzq.toFixed(2), (-r.distIzq).toFixed(2), r.extraDer.toFixed(2), r.distDer.toFixed(2), r.anchoTotalCapa.toFixed(2)].join(';')
    ),
    '',
    'ESTACAS DE REPLANTEO',
    'Nro;Punto;Dist_Eje_m;Cota_Proyecto_m;Detalle',
    ...calc.allStakes.map((s, i) => [i + 1, `"${s.zona}"`, s.offset.toFixed(2), s.z.toFixed(3), `"${s.nota}"`].join(';')),
  ];
  downloadCsv(`Topito_TaludesRuta_${calc.label}.csv`, lines.join('\r\n'));
}

// -------------------- Vista 13: Cálculo de Cámaras y Caños (Colector Pluvial / Cloacal) --------------------
// Cotas de Asfalto Terminado ya trasladadas al CORDÓN (−2.67% en 6.00 m = −0.160 m respecto al Eje)
const PL_DEFAULT_CHAMBERS = [
  { name: 'Cámara 1', prog: 460.11, asfalto: 273.078, tn: 272.494, slopePct: 0, stepCm: 0 },
  { name: 'Cámara 2', prog: 501.18, asfalto: 273.14, tn: 272.516, slopePct: 0.15, stepCm: 0 },
  { name: 'Cámara 3', prog: 549.02, asfalto: 273.308, tn: 272.745, slopePct: 0.15, stepCm: 0 },
  { name: 'Cámara 4', prog: 584.82, asfalto: 273.512, tn: 272.988, slopePct: 0.15, stepCm: 0 },
  { name: 'Cámara 5', prog: 662.36, asfalto: 273.431, tn: 272.99, slopePct: 0.15, stepCm: 0 },
  { name: 'Cámara 6', prog: 675.0, asfalto: 273.328, tn: 272.802, slopePct: 0.15, stepCm: 0 },
  { name: 'Cámara 7', prog: 730.85, asfalto: 273.085, tn: 272.43, slopePct: 0.15, stepCm: 0 },
  { name: 'Cámara 8', prog: 791.0, asfalto: 272.892, tn: 271.835, slopePct: 0.15, stepCm: 0 },
  { name: 'Cámara 9', prog: 824.0, asfalto: 272.961, tn: 271.976, slopePct: 0.15, stepCm: 0 },
];

const plState = {
  id: null,
  chambers: JSON.parse(JSON.stringify(PL_DEFAULT_CHAMBERS)),
  computedRecord: null,
};

function renderPipeLineView(folder) {
  document.getElementById('plFolderBadge').textContent = folder.name;
  if (!plState.id) plState.id = 'calc_' + Date.now();
  renderPlChambersInputs();
  calculatePipeLine();
  renderRecordsTable(
    document.getElementById('plHistoryTable'),
    folder.records || [],
    folder.id,
    () => renderPipeLineView(folder)
  );
}

function renderPlChambersInputs() {
  const badge = document.getElementById('plChambersCountBadge');
  if (badge) badge.textContent = `${plState.chambers.length} cámaras`;

  const container = document.getElementById('plChambersList');
  if (!container) return;

  container.innerHTML = `
    <table class="records-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Cámara</th>
          <th>Progresiva Real [m]</th>
          <th>Dist. Tramo</th>
          <th>Asfalto Terminado [m]</th>
          <th>Terreno Natural [m]</th>
          <th>Pendiente Caño Tramo (%)</th>
          <th>Escalón en Cám. [cm]</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        ${plState.chambers
          .map((ch, idx) => {
            const segDist = idx === 0 ? 0 : Math.max(0, (ch.prog || 0) - (plState.chambers[idx - 1].prog || 0));
            return `
          <tr>
            <td>${idx + 1}</td>
            <td><input type="text" class="table-input" style="width:100px;" data-pl-name="${idx}" value="${escapeHtml(ch.name)}" /></td>
            <td><input type="number" step="any" min="0" class="table-input" style="width:98px; border-color:rgba(245,158,11,0.45);" data-pl-prog="${idx}" value="${ch.prog}" /></td>
            <td class="muted" style="font-size:0.84rem; font-weight:700;">${idx === 0 ? 'Inicio' : segDist.toFixed(2) + ' m'}</td>
            <td><input type="number" step="any" class="table-input" style="width:105px; border-color:rgba(245,158,11,0.55);" data-pl-asf="${idx}" value="${ch.asfalto}" /></td>
            <td><input type="number" step="any" class="table-input" style="width:105px; border-color:rgba(16,185,129,0.55);" data-pl-tn="${idx}" value="${ch.tn}" /></td>
            <td>${
              idx === 0
                ? '<span class="muted">—</span>'
                : `<input type="number" step="any" min="0" class="table-input" style="width:82px; border-color:rgba(56,189,248,0.55);" data-pl-slope="${idx}" value="${ch.slopePct}" />`
            }</td>
            <td>${
              idx === 0
                ? '<span class="muted">0 cm</span>'
                : `<input type="number" step="any" min="0" class="table-input" style="width:72px;" data-pl-step="${idx}" value="${ch.stepCm || 0}" />`
            }</td>
            <td>${
              idx === 0
                ? ''
                : `<button type="button" class="btn-delete-folder" data-pl-del="${idx}" title="Eliminar cámara">✕</button>`
            }</td>
          </tr>
        `;
          })
          .join('')}
      </tbody>
    </table>
  `;

  container.querySelectorAll('[data-pl-name]').forEach((inp) => {
    inp.addEventListener('input', (e) => {
      const i = parseInt(e.target.getAttribute('data-pl-name'), 10);
      plState.chambers[i].name = e.target.value;
      calculatePipeLine();
    });
  });
  container.querySelectorAll('[data-pl-prog]').forEach((inp) => {
    inp.addEventListener('change', (e) => {
      const i = parseInt(e.target.getAttribute('data-pl-prog'), 10);
      const v = parseFloat(e.target.value);
      if (!isNaN(v) && v >= 0) {
        plState.chambers[i].prog = v;
        renderPlChambersInputs();
        calculatePipeLine();
      }
    });
  });
  container.querySelectorAll('[data-pl-asf]').forEach((inp) => {
    inp.addEventListener('input', (e) => {
      const i = parseInt(e.target.getAttribute('data-pl-asf'), 10);
      const v = parseFloat(e.target.value);
      if (!isNaN(v)) {
        plState.chambers[i].asfalto = v;
        calculatePipeLine();
      }
    });
  });
  container.querySelectorAll('[data-pl-tn]').forEach((inp) => {
    inp.addEventListener('input', (e) => {
      const i = parseInt(e.target.getAttribute('data-pl-tn'), 10);
      const v = parseFloat(e.target.value);
      if (!isNaN(v)) {
        plState.chambers[i].tn = v;
        calculatePipeLine();
      }
    });
  });
  container.querySelectorAll('[data-pl-slope]').forEach((inp) => {
    inp.addEventListener('input', (e) => {
      const i = parseInt(e.target.getAttribute('data-pl-slope'), 10);
      const v = parseFloat(e.target.value);
      if (!isNaN(v) && v >= 0) {
        plState.chambers[i].slopePct = v;
        calculatePipeLine();
      }
    });
  });
  container.querySelectorAll('[data-pl-step]').forEach((inp) => {
    inp.addEventListener('input', (e) => {
      const i = parseInt(e.target.getAttribute('data-pl-step'), 10);
      const v = parseFloat(e.target.value);
      if (!isNaN(v) && v >= 0) {
        plState.chambers[i].stepCm = v;
        calculatePipeLine();
      }
    });
  });
  container.querySelectorAll('[data-pl-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = parseInt(btn.getAttribute('data-pl-del'), 10);
      if (plState.chambers.length <= 2) {
        alert('El colector necesita al menos 2 cámaras.');
        return;
      }
      plState.chambers.splice(i, 1);
      renderPlChambersInputs();
      calculatePipeLine();
    });
  });
}

function calculatePipeLine() {
  if (!plState.chambers || plState.chambers.length < 2) return;

  const label = document.getElementById('plLabel').value.trim() || 'Colector Pluvial';
  const diamMm = parseInt(document.getElementById('plPipeDiamMm').value, 10) || 1200;
  const wallMm = Math.max(0, parseFloat(document.getElementById('plPipeWallMm').value) || 0);
  const beddingCm = Math.max(0, parseFloat(document.getElementById('plBeddingCm').value) || 0);
  const pkgCm = Math.max(0, parseFloat(document.getElementById('plPkgCm').value) || 0);
  const initTapadaCm = Math.max(0, parseFloat(document.getElementById('plInitTapadaCm').value) || 0);
  const tapadaRef = document.getElementById('plTapadaRef').value;
  const flowDir = document.getElementById('plFlowDir').value;
  const minTapadaCm = Math.max(0, parseFloat(document.getElementById('plMinTapadaCm').value) || 0);

  const diamIntM = diamMm / 1000;
  const wallM = wallMm / 1000;
  const beddingM = beddingCm / 100;
  const pkgM = pkgCm / 100;
  const initTapadaM = initTapadaCm / 100;
  const flowSign = flowDir === 'up' ? 1 : -1;

  const rows = [];
  const firstProg = plState.chambers[0].prog || 0;
  let prevProg = firstProg;
  let prevLomoSalida = 0;

  plState.chambers.forEach((ch, idx) => {
    const curProg = ch.prog !== undefined ? ch.prog : prevProg + (ch.distSeg || 0);
    const distSeg = idx === 0 ? 0 : Math.max(0, curProg - prevProg);
    const distAcum = Math.max(0, curProg - firstProg);
    prevProg = curProg;

    const subrasante = ch.asfalto - pkgM;
    let lomoEntrada = 0;
    let lomoSalida = 0;
    let dzTramo = 0;
    let slopeSigned = 0;
    const stepM = idx === 0 ? 0 : (parseFloat(ch.stepCm) || 0) / 100;

    if (idx === 0) {
      const refZ = tapadaRef === 'asfalto' ? ch.asfalto : tapadaRef === 'subrasante' ? subrasante : ch.tn;
      lomoEntrada = refZ - initTapadaM;
      lomoSalida = lomoEntrada;
    } else {
      slopeSigned = flowSign * Math.abs(parseFloat(ch.slopePct) || 0);
      dzTramo = distSeg * (slopeSigned / 100);
      lomoEntrada = prevLomoSalida + dzTramo;
      lomoSalida = lomoEntrada - stepM;
    }

    prevLomoSalida = lomoSalida;

    const techoInt = lomoEntrada - wallM;
    const soleraEntrada = techoInt - diamIntM;
    const soleraSalida = lomoSalida - wallM - diamIntM;
    const baseExt = soleraSalida - wallM;
    const fondoZanja = baseExt - beddingM;

    const tapadaTn = ch.tn - lomoEntrada;
    const tapadaSub = subrasante - lomoEntrada;
    const tapadaAsf = ch.asfalto - lomoEntrada;
    const excavTnSolera = ch.tn - soleraSalida;
    const excavTnZanja = ch.tn - fondoZanja;
    const tapadaOk = tapadaTn * 100 >= minTapadaCm - 0.05;

    rows.push({
      nro: idx + 1,
      name: ch.name || `Cámara ${idx + 1}`,
      prog: curProg,
      distSeg,
      distAcum,
      progresiva: formatProgresiva(curProg),
      asfalto: ch.asfalto,
      subrasante,
      tn: ch.tn,
      slopeSigned,
      dzTramo,
      stepCm: idx === 0 ? 0 : ch.stepCm || 0,
      lomoEntrada,
      lomoSalida,
      techoInt,
      soleraEntrada,
      soleraSalida,
      baseExt,
      fondoZanja,
      tapadaTn,
      tapadaSub,
      tapadaAsf,
      excavTnSolera,
      excavTnZanja,
      tapadaOk,
    });
  });

  const first = rows[0];
  const last = rows[rows.length - 1];
  const totalLen = Math.max(last.distAcum, 0.001);
  const allOk = rows.every((r) => r.tapadaOk);
  const minTapFoundCm = Math.min(...rows.map((r) => r.tapadaTn * 100));

  document.getElementById('resPlTotalLen').textContent = `${totalLen.toFixed(2)} m (${rows.length} cám.)`;
  document.getElementById('resPlStartCotas').textContent = `Lomo: ${first.lomoEntrada.toFixed(3)} | Sol: ${first.soleraSalida.toFixed(3)}`;
  document.getElementById('resPlEndCotas').textContent = `Lomo: ${last.lomoEntrada.toFixed(3)} | Sol: ${last.soleraSalida.toFixed(3)}`;
  document.getElementById('resPlEndTapadaTn').textContent = `${last.tapadaTn.toFixed(3)} m (${(last.tapadaTn * 100).toFixed(1)} cm)`;
  document.getElementById('resPlEndTapadaAsf').textContent = `${last.tapadaAsf.toFixed(3)} m (${(last.tapadaAsf * 100).toFixed(1)} cm)`;
  const chkEl = document.getElementById('resPlTapadaCheck');
  chkEl.textContent = allOk
    ? `✓ OK (Mín: ${minTapFoundCm.toFixed(1)} cm ≥ ${minTapadaCm} cm)`
    : `⚠️ Baja (${minTapFoundCm.toFixed(1)} cm < ${minTapadaCm} cm)`;
  chkEl.style.color = allOk ? '#34d399' : '#f87171';

  const refLabel = tapadaRef === 'asfalto' ? 'Asfalto Terminado' : tapadaRef === 'subrasante' ? 'Fondo Sub-rasante' : 'Terreno Natural (TN)';
  const procedureSteps = [
    {
      title: `1. Arranque en ${first.name} (Caño Ø ${diamMm} mm, pared ${wallMm} mm)`,
      formula: `Lomo = ${refLabel} − ${initTapadaM.toFixed(3)} m = ${first.lomoEntrada.toFixed(3)} m  |  Solera = Lomo − ${wallM.toFixed(3)} − ${diamIntM.toFixed(3)}`,
      result: `Lomo = ${first.lomoEntrada.toFixed(3)} m  |  Solera = ${first.soleraSalida.toFixed(3)} m  |  Fondo Zanja = ${first.fondoZanja.toFixed(3)} m`,
    },
    ...rows.slice(1).map((r, i) => ({
      title: `${i + 2}. Tramo ${rows[i].name} → ${r.name} (D = ${r.distSeg.toFixed(2)} m, i = ${r.slopeSigned >= 0 ? '+' : ''}${r.slopeSigned.toFixed(2)}%)`,
      formula: `ΔZ = ${r.distSeg.toFixed(2)} × (${r.slopeSigned.toFixed(2)} / 100) = ${r.dzTramo >= 0 ? '+' : ''}${r.dzTramo.toFixed(4)} m`,
      result: `Lomo = ${r.lomoEntrada.toFixed(3)} m | Solera = ${r.soleraEntrada.toFixed(3)} m | Tapada TN = ${(r.tapadaTn * 100).toFixed(1)} cm | Tapada Asfalto = ${(r.tapadaAsf * 100).toFixed(1)} cm`,
    })),
  ];

  const totalDzPipe = last.soleraSalida - first.soleraSalida;
  const avgSlopePipe = (totalDzPipe / totalLen) * 100;

  plState.computedRecord = {
    id: plState.id || 'calc_' + Date.now(),
    taskType: 'Cámaras y Caños',
    label,
    diamMm,
    wallMm,
    beddingCm,
    pkgCm,
    initTapadaCm,
    tapadaRef,
    flowDir,
    minTapadaCm,
    chambers: JSON.parse(JSON.stringify(plState.chambers)),
    rows,
    procedureSteps,
    z1: first.soleraSalida,
    z2: last.soleraSalida,
    dh: totalLen,
    intervalo: rows.length > 1 ? rows[1].distSeg : 40,
    desnivel: totalDzPipe,
    pendienteUnitaria: totalDzPipe / totalLen,
    pendientePct: avgSlopePipe,
    desnivelPorIntervalo: (totalDzPipe / totalLen) * (rows.length > 1 ? rows[1].distSeg : 40),
    anguloDeg: (Math.atan(totalDzPipe / totalLen) * 180) / Math.PI,
    distInclinada: Math.sqrt(totalLen * totalLen + totalDzPipe * totalDzPipe),
    progresivas: rows.map((r) => ({
      nro: r.nro,
      progresiva: `${r.name} (${r.progresiva})`,
      distancia: r.distAcum,
      tramoParcial: r.distSeg,
      dzTramo: r.dzTramo,
      dzAcumulado: r.soleraSalida - first.soleraSalida,
      operacion: `Lomo: ${r.lomoEntrada.toFixed(3)} | Tap.TN: ${(r.tapadaTn * 100).toFixed(1)}cm | Zanja: ${r.fondoZanja.toFixed(3)}`,
      cota: r.soleraSalida,
    })),
    timestamp: new Date().toLocaleString('es-AR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  };

  drawPlProfileSvg(plState.computedRecord, document.getElementById('plProfileSvg'));
  renderPlDetailTable(plState.computedRecord, document.getElementById('plTableContainer'));
  renderPlTramoDepths(plState.computedRecord);
  renderProcedureSteps(plState.computedRecord, document.getElementById('plProcedureStepsContainer'));
  refreshPlCrossSectionUI();
  refreshPlStakesUI();
  const obsArea = document.getElementById('plRepAutoObs');
  if (obsArea && !obsArea.dataset.userEdited) {
    obsArea.value = buildPlAutoObservations(plState.computedRecord);
  }
}

function renderPlTramoDepths(calc) {
  const sumEl = document.getElementById('plTramoDepthsSummary');
  const boxEl = document.getElementById('plTramoDepthsContainer');
  if (!boxEl || !calc || !calc.rows || calc.rows.length < 2) return;

  const rows = calc.rows;
  let totalLen = 0;
  let weightedSum = 0;
  let minDepth = Infinity;
  let maxDepth = -Infinity;
  let minWhere = '';
  let maxWhere = '';

  rows.forEach((r) => {
    if (r.excavacion < minDepth) {
      minDepth = r.excavacion;
      minWhere = r.name;
    }
    if (r.excavacion > maxDepth) {
      maxDepth = r.excavacion;
      maxWhere = r.name;
    }
  });

  const tramos = [];
  for (let i = 1; i < rows.length; i++) {
    const a = rows[i - 1];
    const b = rows[i];
    const len = b.distSeg;
    const dIni = a.excavacion;
    const dFin = b.excavacion;
    const dProm = (dIni + dFin) / 2;
    const dMax = Math.max(dIni, dFin);
    const bajada = Math.abs(a.soleraSalida - b.soleraEntrada);
    totalLen += len;
    weightedSum += dProm * len;
    tramos.push({
      idx: i,
      label: `Tramo ${i}: ${a.name} → ${b.name}`,
      len,
      dIni,
      dFin,
      dProm,
      dMax,
      tapIni: a.tapadaTn,
      tapFin: b.tapadaTn,
      bajada,
    });
  }

  const avgTotal = totalLen > 0 ? weightedSum / totalLen : 0;

  if (sumEl) {
    sumEl.innerHTML = `
      <strong>⛏️ Resumen de Excavación Total (${totalLen.toFixed(2)} m):</strong> &nbsp;
      Mínima: <strong style="color:#34d399;">${minDepth.toFixed(2)} m</strong> (${escapeHtml(minWhere)}) &nbsp;|&nbsp;
      Promedio de Obra: <strong style="color:#38bdf8;">${avgTotal.toFixed(2)} m</strong> &nbsp;|&nbsp;
      Máxima: <strong style="color:#f87171;">${maxDepth.toFixed(2)} m</strong> (${escapeHtml(maxWhere)})
    `;
  }

  boxEl.innerHTML = `
    <table class="records-table" style="font-size:0.84rem;">
      <thead>
        <tr>
          <th>Tramo entre Cámaras</th>
          <th>Largo [m]</th>
          <th>Prof. Inicio<br/><small>(TN → Zanja)</small></th>
          <th>Prof. Final<br/><small>(TN → Zanja)</small></th>
          <th>Prof. Promedio<br/><small>del Tramo</small></th>
          <th>Prof. Máxima<br/><small>del Tramo</small></th>
          <th>Prof. al Lomo<br/><small>(Tapada TN)</small></th>
          <th>Bajada Caño<br/><small>(ΔZ)</small></th>
        </tr>
      </thead>
      <tbody>
        ${tramos
          .map(
            (t) => `
          <tr>
            <td><strong>${escapeHtml(t.label)}</strong></td>
            <td>${t.len.toFixed(2)} m</td>
            <td><strong>${t.dIni.toFixed(2)} m</strong></td>
            <td><strong>${t.dFin.toFixed(2)} m</strong></td>
            <td><span class="pl-lomo">${t.dProm.toFixed(2)} m</span></td>
            <td><span class="pl-excav">${t.dMax.toFixed(2)} m</span></td>
            <td>${t.tapIni.toFixed(2)} m → ${t.tapFin.toFixed(2)} m</td>
            <td>−${(t.bajada * 100).toFixed(1)} cm</td>
          </tr>
        `
          )
          .join('')}
      </tbody>
    </table>
  `;
}

function drawPlProfileSvg(calc, svgEl) {
  const svg = svgEl || document.getElementById('plProfileSvg');
  if (!svg || !calc || !calc.rows || calc.rows.length < 2) return;

  const rows = calc.rows;
  const maxD = Math.max(rows[rows.length - 1].distAcum, 1);

  const allZ = [];
  rows.forEach((r) => {
    allZ.push(r.asfalto, r.subrasante, r.tn, r.lomoEntrada, r.soleraSalida, r.fondoZanja);
  });
  const rawMinZ = Math.min(...allZ);
  const rawMaxZ = Math.max(...allZ);
  const padZ = Math.max((rawMaxZ - rawMinZ) * 0.14, 0.35);
  const minZ = rawMinZ - padZ;
  const maxZ = rawMaxZ + padZ;
  const spanZ = Math.max(maxZ - minZ, 1);

  const padL = 154;
  const padR = 1118;
  const topY = 66;
  const botY = 266;
  const guitarTop = 302;
  const rowH = 26;

  const mapX = (d) => padL + (d / maxD) * (padR - padL);
  const mapY = (z) => botY - ((z - minZ) / spanZ) * (botY - topY);

  // Columnas equiespaciadas en la guitarra inferior (cero solapamiento incluso con 9+ cámaras)
  const guitarLeft = padL - 6;
  const guitarRight = padR + 28;
  const colW = (guitarRight - guitarLeft) / rows.length;
  const colCenterX = (idx) => guitarLeft + colW * (idx + 0.5);

  // Encabezado en 2 renglones bien separados para que el título nunca choque con la leyenda
  let html = `
    <text x="${padL}" y="18" text-anchor="start" fill="#f8fafc" font-size="12" font-weight="bold">
      PERFIL DE CÁMARAS Y CAÑO Ø ${calc.diamMm} mm — ${escapeHtml(calc.label)}
    </text>
    <text x="${padL}" y="35" text-anchor="start" fill="#cbd5e1" font-size="10" font-weight="bold">
      <tspan fill="#f59e0b">━━ Asfalto Terminado</tspan>   |   <tspan fill="#38bdf8">┈┈ Sub-rasante (−${calc.pkgCm} cm)</tspan>   |   <tspan fill="#10b981">┅┅ Terreno Natural (TN)</tspan>   |   <tspan fill="#38bdf8">▬ Caño Ø ${calc.diamMm} mm</tspan>   |   <tspan fill="#a855f7">▮ Cámaras</tspan>
    </text>
  `;

  // Grilla horizontal Z
  for (let g = 0; g <= 5; g++) {
    const zVal = minZ + (spanZ * g) / 5;
    const yG = mapY(zVal);
    html += `
      <line x1="${padL}" y1="${yG.toFixed(1)}" x2="${padR}" y2="${yG.toFixed(1)}" stroke="#334155" stroke-width="1" stroke-dasharray="3,4" />
      <text x="${padL - 8}" y="${(yG + 3.5).toFixed(1)}" text-anchor="end" fill="#cbd5e1" font-size="9.5" font-weight="bold">${zVal.toFixed(2)} m</text>
    `;
  }
  html += `<rect x="${padL}" y="${topY}" width="${padR - padL}" height="${botY - topY}" fill="none" stroke="#475569" stroke-width="1.3" />`;

  // Paquete estructural translúcido + curvas de Asfalto, Sub-rasante y TN
  const asfPts = rows.map((r) => `${mapX(r.distAcum).toFixed(1)},${mapY(r.asfalto).toFixed(1)}`);
  const subPts = [...rows].reverse().map((r) => `${mapX(r.distAcum).toFixed(1)},${mapY(r.subrasante).toFixed(1)}`);
  html += `
    <polygon points="${[...asfPts, ...subPts].join(' ')}" fill="#f59e0b" fill-opacity="0.16" />
    <polyline fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="4,3" points="${rows.map((r) => `${mapX(r.distAcum).toFixed(1)},${mapY(r.subrasante).toFixed(1)}`).join(' ')}" />
    <polyline fill="none" stroke="#10b981" stroke-width="2.5" stroke-dasharray="6,4" points="${rows.map((r) => `${mapX(r.distAcum).toFixed(1)},${mapY(r.tn).toFixed(1)}`).join(' ')}" />
    <polyline fill="none" stroke="#f59e0b" stroke-width="3" points="${asfPts.join(' ')}" />
  `;

  // Tramos de Caño (Lomo a Solera + Base Exterior) con etiquetas solo donde hay ancho cómodo
  for (let i = 1; i < rows.length; i++) {
    const a = rows[i - 1];
    const b = rows[i];
    const xA = mapX(a.distAcum);
    const xB = mapX(b.distAcum);
    const segPx = xB - xA;

    const pipePoly = [
      `${xA.toFixed(1)},${mapY(a.lomoSalida).toFixed(1)}`,
      `${xB.toFixed(1)},${mapY(b.lomoEntrada).toFixed(1)}`,
      `${xB.toFixed(1)},${mapY(b.baseExt).toFixed(1)}`,
      `${xA.toFixed(1)},${mapY(a.baseExt).toFixed(1)}`,
    ].join(' ');

    html += `
      <polygon points="${pipePoly}" fill="#38bdf8" fill-opacity="0.30" stroke="#38bdf8" stroke-width="1.6" />
      <line x1="${xA.toFixed(1)}" y1="${mapY(a.soleraSalida).toFixed(1)}" x2="${xB.toFixed(1)}" y2="${mapY(b.soleraEntrada).toFixed(1)}" stroke="#f59e0b" stroke-width="2.2" />
    `;

    const midX = (xA + xB) / 2;
    const midY = (mapY((a.lomoSalida + a.soleraSalida) / 2) + mapY((b.lomoEntrada + b.soleraEntrada) / 2)) / 2;
    if (segPx >= 115) {
      html += `
        <text x="${midX.toFixed(1)}" y="${(midY + 3).toFixed(1)}" text-anchor="middle" fill="#f8fafc" font-size="9.5" font-weight="bold">
          ${b.distSeg.toFixed(1)}m (${b.slopeSigned >= 0 ? '+' : ''}${b.slopeSigned.toFixed(2)}%)
        </text>
      `;
    } else if (segPx >= 64) {
      html += `
        <text x="${midX.toFixed(1)}" y="${(midY + 3).toFixed(1)}" text-anchor="middle" fill="#f8fafc" font-size="9" font-weight="bold">
          ${b.distSeg.toFixed(1)}m
        </text>
      `;
    }
  }

  // Cámaras verticales + rótulos escalonados arriba + líneas guía diagonales hacia la guitarra
  let lastLblX = -999;
  let staggerUp = false;
  rows.forEach((r, idx) => {
    const x = mapX(r.distAcum);
    const xCol = colCenterX(idx);
    const yAsf = mapY(r.asfalto);
    const yZanja = mapY(r.fondoZanja);

    const shortLabel = rows.length > 5 ? `C${r.nro}` : escapeHtml(r.name);
    if (x - lastLblX < 36) {
      staggerUp = !staggerUp;
    } else {
      staggerUp = false;
    }
    lastLblX = x;
    const yLbl = staggerUp ? topY - 16 : topY - 4;

    html += `
      <!-- Cámara vertical -->
      <rect x="${(x - 6).toFixed(1)}" y="${yAsf.toFixed(1)}" width="12" height="${Math.max(10, yZanja - yAsf).toFixed(1)}" fill="#a855f7" fill-opacity="0.26" stroke="#a855f7" stroke-width="1.6" />
      <text x="${x.toFixed(1)}" y="${yLbl}" text-anchor="middle" fill="${r.tapadaOk ? '#f8fafc' : '#f87171'}" font-size="10" font-weight="bold">${shortLabel}</text>

      <!-- Línea conectora desde posición real en el plano hasta su columna en la guitarra -->
      <line x1="${x.toFixed(1)}" y1="${botY}" x2="${xCol.toFixed(1)}" y2="${guitarTop}" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3,2" />
    `;
  });

  // Guitarra inferior equiespaciada con Tapada en metros y centímetros por cada cámara
  const gRows = [
    { label: 'CÁMARA', color: '#f8fafc' },
    { label: 'PROGRESIVA', color: '#cbd5e1' },
    { label: 'DIST. TRAMO', color: '#cbd5e1' },
    { label: 'ASFALTO TERM.', color: '#fbbf24' },
    { label: `SUB-RAS (−${calc.pkgCm}cm)`, color: '#38bdf8' },
    { label: 'TERRENO NAT.', color: '#34d399' },
    { label: 'LOMO EXT. CAÑO', color: '#38bdf8' },
    { label: 'SOLERA CAÑO', color: '#f59e0b' },
    { label: 'TAPADA TN (m / cm)', color: '#34d399' },
    { label: 'TAPADA ASF. (m / cm)', color: '#fbbf24' },
  ];
  const gBot = guitarTop + gRows.length * rowH;

  html += `<rect x="12" y="${guitarTop}" width="${guitarRight - 12}" height="${gRows.length * rowH}" fill="#0b1324" fill-opacity="0.72" stroke="#475569" stroke-width="1.4" />`;
  html += `<line x1="${guitarLeft}" y1="${guitarTop}" x2="${guitarLeft}" y2="${gBot}" stroke="#64748b" stroke-width="1.3" />`;

  for (let c = 1; c < rows.length; c++) {
    const xDiv = guitarLeft + colW * c;
    html += `<line x1="${xDiv.toFixed(1)}" y1="${guitarTop}" x2="${xDiv.toFixed(1)}" y2="${gBot}" stroke="#334155" stroke-width="1" />`;
  }

  gRows.forEach((gr, rIdx) => {
    const yTop = guitarTop + rIdx * rowH;
    const yTxt = yTop + 17;
    if (rIdx > 0) html += `<line x1="12" y1="${yTop}" x2="${guitarRight}" y2="${yTop}" stroke="#334155" stroke-width="1" />`;
    html += `<text x="18" y="${yTxt}" text-anchor="start" fill="${gr.color}" font-size="9.2" font-weight="bold">${gr.label}</text>`;

    rows.forEach((r, idx) => {
      const x = colCenterX(idx);
      let val = '';
      let col = gr.color;
      if (rIdx === 0) val = `Cám. ${r.nro}`;
      else if (rIdx === 1) val = r.progresiva;
      else if (rIdx === 2) val = r.nro === 1 ? 'Inicio' : `${r.distSeg.toFixed(2)} m`;
      else if (rIdx === 3) val = `${r.asfalto.toFixed(3)} m`;
      else if (rIdx === 4) val = `${r.subrasante.toFixed(3)} m`;
      else if (rIdx === 5) val = `${r.tn.toFixed(3)} m`;
      else if (rIdx === 6) val = `${r.lomoEntrada.toFixed(3)} m`;
      else if (rIdx === 7) val = `${r.soleraSalida.toFixed(3)} m`;
      else if (rIdx === 8) {
        val = `${r.tapadaTn.toFixed(2)}m (${(r.tapadaTn * 100).toFixed(0)}cm)`;
        col = r.tapadaOk ? '#34d399' : '#f87171';
      } else if (rIdx === 9) {
        val = `${r.tapadaAsf.toFixed(2)}m (${(r.tapadaAsf * 100).toFixed(0)}cm)`;
      }

      html += `<text x="${x.toFixed(1)}" y="${yTxt}" text-anchor="middle" fill="${col}" font-size="9.3" font-weight="bold">${val}</text>`;
    });
  });

  svg.innerHTML = html;
}

function renderPlDetailTable(calc, container) {
  if (!calc || !calc.rows || !container) return;
  container.innerHTML = `
    <table class="records-table">
      <thead>
        <tr>
          <th>Cámara</th>
          <th>Progresiva</th>
          <th>Dist. Tramo</th>
          <th>Pend. Caño</th>
          <th>Asfalto Term.</th>
          <th>Sub-ras (−${calc.pkgCm}cm)</th>
          <th>Terreno Nat.</th>
          <th>Lomo Caño</th>
          <th>Solera Caño</th>
          <th>Fondo Zanja</th>
          <th>Tapada TN (m / cm)</th>
          <th>Tapada Sub-ras</th>
          <th>Tapada Asfalto (m / cm)</th>
          <th>Excav. TN→Zanja</th>
        </tr>
      </thead>
      <tbody>
        ${calc.rows
          .map(
            (r) => `
          <tr>
            <td><strong>${escapeHtml(r.name)}</strong></td>
            <td><strong>${r.progresiva}</strong></td>
            <td>${r.nro === 1 ? 'Inicio' : r.distSeg.toFixed(2) + ' m'}</td>
            <td class="pl-lomo">${r.nro === 1 ? '—' : `${r.slopeSigned >= 0 ? '+' : ''}${r.slopeSigned.toFixed(2)}%`}</td>
            <td>${r.asfalto.toFixed(3)} m</td>
            <td>${r.subrasante.toFixed(3)} m</td>
            <td>${r.tn.toFixed(3)} m</td>
            <td class="pl-lomo">${r.lomoEntrada.toFixed(3)} m</td>
            <td><span class="cota-val-strong">${r.soleraSalida.toFixed(3)} m</span></td>
            <td>${r.fondoZanja.toFixed(3)} m</td>
            <td class="${r.tapadaOk ? 'pl-tap-ok' : 'pl-tap-warn'}">${r.tapadaTn.toFixed(3)} m (${(r.tapadaTn * 100).toFixed(1)} cm)</td>
            <td>${r.tapadaSub.toFixed(3)} m (${(r.tapadaSub * 100).toFixed(1)} cm)</td>
            <td class="pl-tap-asf">${r.tapadaAsf.toFixed(3)} m (${(r.tapadaAsf * 100).toFixed(1)} cm)</td>
            <td class="pl-excav">▼ −${r.excavTnZanja.toFixed(3)} m</td>
          </tr>
        `
          )
          .join('')}
      </tbody>
    </table>
  `;
}

function generatePipeLinePdf(recordObj) {
  const calc = recordObj || plState.computedRecord;
  if (!calc || !calc.rows) return;
  const folder = getActiveFolder();
  const folderName = folder ? folder.name : 'Trabajo General';

  const tempSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  drawPlProfileSvg(calc, tempSvg);
  const svgInner = adaptSvgForLightPdf(tempSvg.innerHTML);

  const tempTable = document.createElement('div');
  renderPlDetailTable(calc, tempTable);

  const printWin = window.open('', '_blank', 'width=1220,height=860');
  if (!printWin) {
    alert('Por favor permití las ventanas emergentes para generar el PDF.');
    return;
  }

  const last = calc.rows[calc.rows.length - 1];
  printWin.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <title>Cámaras y Caños - ${escapeHtml(calc.label)}</title>
      <style>
        :root { --primary: #9a3412; --accent-blue: #0c4a6e; --text: #0f172a; }
        * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
        @page { size: A4 landscape; margin: 8mm; }
        body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; background: #ffffff; margin: 0; padding: 10px; font-size: 10px; }
        .header-sheet { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #b45309; padding-bottom: 6px; margin-bottom: 8px; }
        .header-sheet h1 { margin: 0; font-size: 16.5px; color: #0f172a; }
        .svg-box { background: #ffffff; border: 1.5px solid #475569; border-radius: 8px; padding: 6px; text-align: center; margin-bottom: 10px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #475569; padding: 4px 5px; font-size: 8.8px; color: #0f172a; text-align: center; }
        th { background: #0f172a; color: #ffffff !important; text-transform: uppercase; font-size: 7.8px; }
        tr:nth-child(even) td { background: #f1f5f9; }
        .cota-val-strong { font-weight: 800; color: #0f172a !important; }
        .pl-lomo { color: #0c4a6e !important; font-weight: 800; }
        .pl-tap-ok { color: #065f46 !important; font-weight: 800; }
        .pl-tap-warn { color: #991b1b !important; font-weight: 800; background: #fee2e2 !important; }
        .pl-tap-asf { color: #9a3412 !important; font-weight: 800; }
        .pl-excav { color: #991b1b !important; font-weight: 800; }
        .no-print-bar { margin-bottom: 10px; padding: 9px; background: #fffbeb; border: 1px solid #b45309; border-radius: 6px; display: flex; justify-content: space-between; align-items: center; }
        .btn-print { background: #b45309; color: #ffffff; border: none; padding: 7px 15px; border-radius: 6px; font-weight: bold; cursor: pointer; }
        @media print { .no-print-bar { display: none !important; } body { padding: 0; } }
      </style>
    </head>
    <body>
      <div class="no-print-bar">
        <span>📄 <strong>Planilla y Plano Longitudinal de Cámaras y Caños (Alto Contraste).</strong> Elegí <strong>"Guardar como PDF"</strong>.</span>
        <button class="btn-print" onclick="window.print()">🖨️ Guardar como PDF / Imprimir</button>
      </div>
      <div class="header-sheet">
        <div>
          <h1>TOPITO — CÁLCULO DE CÁMARAS, CAÑOS Y TAPADAS (Ø ${calc.diamMm} mm)</h1>
          <div style="color:#0f172a; margin-top:2px;">Carpeta / Obra: <strong>${escapeHtml(folderName)}</strong> &nbsp;|&nbsp; Colector: <strong>${escapeHtml(calc.label)}</strong></div>
        </div>
        <div style="text-align:right; color:#0f172a;">
          <div><strong>Fecha:</strong> ${escapeHtml(calc.timestamp)}</div>
          <div><strong>Pared:</strong> ${calc.wallMm} mm | <strong>Cama:</strong> ${calc.beddingCm} cm | <strong>Tapada Final TN:</strong> ${last.tapadaTn.toFixed(2)} m (${(last.tapadaTn * 100).toFixed(1)} cm)</div>
        </div>
      </div>
      <div class="svg-box"><svg viewBox="0 0 1160 575" width="100%" height="360">${svgInner}</svg></div>
      ${tempTable.innerHTML}
      <script>window.onload = function() { setTimeout(function() { window.print(); }, 350); };</script>
    </body>
    </html>
  `);
  printWin.document.close();
}

function exportPipeLineCsv(recordObj) {
  const calc = recordObj || plState.computedRecord;
  if (!calc || !calc.rows) return;
  const lines = [
    'CALCULO DE CAMARAS Y CANOS - TOPITO',
    `Colector;${calc.label}`,
    `Fecha;${calc.timestamp}`,
    `Diametro Cano [mm];${calc.diamMm}`,
    `Pared [mm];${calc.wallMm}`,
    `Cama de Asiento [cm];${calc.beddingCm}`,
    `Paquete Estructural [cm];${calc.pkgCm}`,
    '',
    'Camara;Progresiva;Dist_Tramo_m;Pend_Cano_Pct;Asfalto_m;Subrasante_m;Terreno_Nat_m;Lomo_Cano_m;Solera_Cano_m;Fondo_Zanja_m;Tapada_TN_m;Tapada_Subras_m;Tapada_Asfalto_m;Excav_TN_Zanja_m',
    ...calc.rows.map((r) =>
      [
        `"${r.name}"`,
        r.progresiva,
        r.distSeg.toFixed(2),
        r.slopeSigned.toFixed(3),
        r.asfalto.toFixed(3),
        r.subrasante.toFixed(3),
        r.tn.toFixed(3),
        r.lomoEntrada.toFixed(3),
        r.soleraSalida.toFixed(3),
        r.fondoZanja.toFixed(3),
        r.tapadaTn.toFixed(3),
        r.tapadaSub.toFixed(3),
        r.tapadaAsf.toFixed(3),
        r.excavTnZanja.toFixed(3),
      ].join(';')
    ),
  ];
  downloadCsv(`Topito_CamarasCanos_${calc.label}.csv`, lines.join('\r\n'));
}

// Perfiles Transversales Automáticos por Cámara (dentro de Vista 13: Cámaras y Caños)
const PL_CS_STD_LAYERS = [
  { name: 'Asfalto Terminado', depthCm: 0, thickCm: 0, color: '#f59e0b' },
  { name: 'Bajo Carpeta Asfáltica', depthCm: 5, thickCm: 5, color: '#f59e0b' },
  { name: 'Bajo Base Asfáltica', depthCm: 11, thickCm: 6, color: '#38bdf8' },
  { name: 'Bajo Base Granular', depthCm: 26, thickCm: 15, color: '#10b981' },
  { name: 'Bajo Sub-base', depthCm: 41, thickCm: 15, color: '#a855f7' },
  { name: 'Bajo Sub-rasante', depthCm: 71, thickCm: 30, color: '#ec4899' },
];

function refreshPlCrossSectionUI() {
  const calc = plState.computedRecord;
  const sel = document.getElementById('plCsSelectChamber');
  if (!calc || !calc.rows || !sel) return;

  const prevVal = parseInt(sel.value, 10);
  sel.innerHTML = calc.rows
    .map(
      (r, idx) =>
        `<option value="${idx}">${escapeHtml(r.name)} (${r.progresiva}) — Eje: ${r.asfalto.toFixed(3)} m | Tap. TN: ${(r.tapadaTn * 100).toFixed(1)} cm</option>`
    )
    .join('');

  if (!isNaN(prevVal) && prevVal >= 0 && prevVal < calc.rows.length) {
    sel.value = String(prevVal);
  } else {
    sel.value = '0';
  }

  renderPlSelectedCrossSection();
}

function renderPlSelectedCrossSection() {
  const calc = plState.computedRecord;
  const sel = document.getElementById('plCsSelectChamber');
  if (!calc || !calc.rows || !sel) return;
  const idx = Math.min(Math.max(0, parseInt(sel.value, 10) || 0), calc.rows.length - 1);
  const row = calc.rows[idx];
  const halfW = Math.max(0.5, parseFloat(document.getElementById('plCsHalfWidth').value) || 6.0);
  const slopePct = Math.abs(parseFloat(document.getElementById('plCsCrossSlopePct').value) || 2.67);
  const pipePos = document.getElementById('plCsPipePos') ? document.getElementById('plCsPipePos').value : 'right';

  drawPlCrossSectionSvg(calc, row, halfW, slopePct, document.getElementById('plCrossSectionSvg'), pipePos);
  renderPlCrossSectionTable(calc, row, halfW, slopePct, document.getElementById('plCsSummaryTableBox'), pipePos);
}

function drawPlCrossSectionSvg(calc, row, halfW, slopePct, svgEl, pipePosArg) {
  const svg = svgEl || document.getElementById('plCrossSectionSvg');
  if (!svg || !calc || !row) return;

  const pipePos = pipePosArg || (document.getElementById('plCsPipePos') ? document.getElementById('plCsPipePos').value : 'right');
  const isSidePipe = pipePos === 'right' || pipePos === 'left';
  const dropSideM = halfW * (slopePct / 100);
  // Si el caño va por el cordón, row.asfalto es la cota en el cordón y el eje está +dropSideM más arriba
  const zAsfSide = isSidePipe ? row.asfalto : row.asfalto - dropSideM;
  const zAsfEje = isSidePipe ? row.asfalto + dropSideM : row.asfalto;
  const zSubSide = zAsfSide - calc.pkgCm / 100;
  const zTn = row.tn;
  const diamIntM = calc.diamMm / 1000;
  const wallM = calc.wallMm / 1000;
  const diamExtM = diamIntM + 2 * wallM;

  const allZ = [zAsfEje, zAsfSide, zSubSide, zTn, row.lomoEntrada, row.soleraSalida, row.fondoZanja];
  const minZ = Math.min(...allZ) - 0.25;
  const maxZ = Math.max(...allZ) + 0.35;
  const spanZ = Math.max(maxZ - minZ, 1);

  const padL = 175;
  const padR = 710;
  const topY = 78;
  const botY = 365;

  const mapX = (off) => padL + ((off + halfW) / (2 * halfW)) * (padR - padL);
  const mapY = (z) => botY - ((z - minZ) / spanZ) * (botY - topY);

  const xLeft = mapX(-halfW);
  const xZero = mapX(0);
  const xRight = mapX(halfW);
  const pipeXCenter = pipePos === 'right' ? xRight : pipePos === 'left' ? xLeft : xZero;
  const posLabel =
    pipePos === 'right'
      ? `Cordón Der. (+${halfW.toFixed(2)} m)`
      : pipePos === 'left'
        ? `Cordón Izq. (−${halfW.toFixed(2)} m)`
        : 'Eje Central (0.00 m)';

  let html = `
    <!-- Título y datos de la Cámara -->
    <text x="16" y="20" text-anchor="start" fill="#f8fafc" font-size="11.5" font-weight="bold">
      PERFIL TRANSVERSAL — ${escapeHtml(row.name)} (${row.progresiva})  |  Caño Ø ${calc.diamMm} mm en ${posLabel}  |  Bombeo: −${slopePct.toFixed(2)}% (−${(dropSideM * 100).toFixed(1)} cm)
    </text>

    <!-- Cotas horizontales de semianchos -->
    <line x1="${xLeft.toFixed(1)}" y1="40" x2="${xZero.toFixed(1)}" y2="40" stroke="#94a3b8" stroke-width="1.4" />
    <line x1="${xZero.toFixed(1)}" y1="40" x2="${xRight.toFixed(1)}" y2="40" stroke="#94a3b8" stroke-width="1.4" />
    <line x1="${xLeft.toFixed(1)}" y1="34" x2="${xLeft.toFixed(1)}" y2="46" stroke="#94a3b8" stroke-width="1.4" />
    <line x1="${xZero.toFixed(1)}" y1="34" x2="${xZero.toFixed(1)}" y2="46" stroke="#94a3b8" stroke-width="1.4" />
    <line x1="${xRight.toFixed(1)}" y1="34" x2="${xRight.toFixed(1)}" y2="46" stroke="#94a3b8" stroke-width="1.4" />
    <text x="${((xLeft + xZero) / 2).toFixed(1)}" y="34" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="bold">◄ ${halfW.toFixed(2)} m (Izq.) ►</text>
    <text x="${((xZero + xRight) / 2).toFixed(1)}" y="34" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="bold">◄ ${halfW.toFixed(2)} m (Der.) ►</text>

    <!-- Línea vertical de Eje -->
    <line x1="${xZero.toFixed(1)}" y1="50" x2="${xZero.toFixed(1)}" y2="${botY + 20}" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,4" />
  `;

  // Capas del Paquete Estructural
  const useStd5 = Math.abs(calc.pkgCm - 71) < 0.5;
  const layersToDraw = useStd5
    ? PL_CS_STD_LAYERS.slice(1)
    : [{ name: `Fondo Sub-rasante`, depthCm: calc.pkgCm, thickCm: calc.pkgCm, color: '#38bdf8' }];

  let prevDepthM = 0;
  let lastRightY = topY + 8;
  layersToDraw.forEach((lyr) => {
    const dM = lyr.depthCm / 100;
    const ptsPoly = [
      `${xLeft.toFixed(1)},${mapY(zAsfSide - prevDepthM).toFixed(1)}`,
      `${xZero.toFixed(1)},${mapY(zAsfEje - prevDepthM).toFixed(1)}`,
      `${xRight.toFixed(1)},${mapY(zAsfSide - prevDepthM).toFixed(1)}`,
      `${xRight.toFixed(1)},${mapY(zAsfSide - dM).toFixed(1)}`,
      `${xZero.toFixed(1)},${mapY(zAsfEje - dM).toFixed(1)}`,
      `${xLeft.toFixed(1)},${mapY(zAsfSide - dM).toFixed(1)}`,
    ].join(' ');
    html += `<polygon points="${ptsPoly}" fill="${lyr.color}" fill-opacity="0.22" stroke="${lyr.color}" stroke-width="1.2" />`;

    const yBotR = mapY(zAsfSide - dM);
    const lblY = Math.max(yBotR, lastRightY + 17);
    lastRightY = lblY;
    html += `
      <line x1="${xRight.toFixed(1)}" y1="${yBotR.toFixed(1)}" x2="${(xRight + 16).toFixed(1)}" y2="${lblY.toFixed(1)}" stroke="${lyr.color}" stroke-width="1" stroke-dasharray="2,2" />
      <text x="${(xRight + 20).toFixed(1)}" y="${(lblY + 3).toFixed(1)}" text-anchor="start" fill="${lyr.color}" font-size="9.2" font-weight="bold">
        −${lyr.depthCm}cm: Eje ${(zAsfEje - dM).toFixed(3)} | Cordón ${(zAsfSide - dM).toFixed(3)}
      </text>
    `;
    prevDepthM = dM;
  });

  // Terreno Natural (línea verde horizontal de referencia)
  const yTn = mapY(zTn);
  html += `
    <line x1="${(xLeft - 24).toFixed(1)}" y1="${yTn.toFixed(1)}" x2="${(xRight + 24).toFixed(1)}" y2="${yTn.toFixed(1)}" stroke="#10b981" stroke-width="2.6" stroke-dasharray="6,4" />
    <text x="${(xLeft - 12).toFixed(1)}" y="${(yTn + 4).toFixed(1)}" text-anchor="end" fill="#34d399" font-size="10.2" font-weight="bold">
      TN: ${zTn.toFixed(3)} m
    </text>
  `;

  // Poligonal de Asfalto Terminado
  html += `
    <polyline fill="none" stroke="#f59e0b" stroke-width="3.2" points="${xLeft.toFixed(1)},${mapY(zAsfSide).toFixed(1)} ${xZero.toFixed(1)},${mapY(zAsfEje).toFixed(1)} ${xRight.toFixed(1)},${mapY(zAsfSide).toFixed(1)}" />
    <circle cx="${xLeft.toFixed(1)}" cy="${mapY(zAsfSide).toFixed(1)}" r="4.5" fill="#f59e0b" />
    <circle cx="${xZero.toFixed(1)}" cy="${mapY(zAsfEje).toFixed(1)}" r="5" fill="#f59e0b" />
    <circle cx="${xRight.toFixed(1)}" cy="${mapY(zAsfSide).toFixed(1)}" r="4.5" fill="#f59e0b" />

    <text x="${(xLeft - 10).toFixed(1)}" y="${(mapY(zAsfSide) - 8).toFixed(1)}" text-anchor="end" fill="#fbbf24" font-size="10.2" font-weight="bold">
      Cordón Izq: ${zAsfSide.toFixed(3)} m
    </text>
    <text x="${xZero.toFixed(1)}" y="${(mapY(zAsfEje) - 10).toFixed(1)}" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="bold">
      Asfalto Eje: ${zAsfEje.toFixed(3)} m
    </text>
    <text x="${(xRight + 10).toFixed(1)}" y="${(mapY(zAsfSide) - 8).toFixed(1)}" text-anchor="start" fill="#fbbf24" font-size="10.2" font-weight="bold">
      Cordón Der: ${zAsfSide.toFixed(3)} m
    </text>
  `;

  // Zanja, Cama y Caño Ø 1200 mm en la ubicación elegida (Cordón Derecho, Cordón Izquierdo o Eje)
  const trenchHalfPx = Math.max(28, ((diamExtM / 2 + 0.35) / (2 * halfW)) * (padR - padL));
  const xTrL = pipeXCenter - trenchHalfPx;
  const xTrR = pipeXCenter + trenchHalfPx;
  const yLomo = mapY(row.lomoEntrada);
  const yBaseExt = mapY(row.baseExt);
  const yZanja = mapY(row.fondoZanja);
  const zCenter = (row.lomoEntrada + row.baseExt) / 2;
  const yCenter = mapY(zCenter);
  const rxExt = Math.max(22, ((diamExtM / 2) / (2 * halfW)) * (padR - padL));
  const ryExt = Math.max(22, ((diamExtM / 2) / spanZ) * (botY - topY));
  const rxInt = Math.max(17, rxExt * (diamIntM / diamExtM));
  const ryInt = Math.max(17, ryExt * (diamIntM / diamExtM));

  // Ubicar las cotas y tapadas del caño donde haya espacio libre según la posición del caño
  const tapX = pipePos === 'left' ? xTrR + 14 : xTrL - 14;
  const tapAlign = pipePos === 'left' ? 'start' : 'end';
  const cotaX = pipePos === 'right' ? xTrR + 14 : pipePos === 'left' ? xTrL - 14 : xTrR + 14;
  const cotaAlign = pipePos === 'left' ? 'end' : 'start';
  const cotaBaseY = pipePos === 'right' ? Math.max(yLomo + 6, lastRightY + 24) : yLomo + 4;

  html += `
    <!-- Zanja y Cama de Asiento -->
    <rect x="${xTrL.toFixed(1)}" y="${Math.min(yTn, yLomo).toFixed(1)}" width="${(xTrR - xTrL).toFixed(1)}" height="${Math.max(12, yZanja - Math.min(yTn, yLomo)).toFixed(1)}" fill="#0284c7" fill-opacity="0.16" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4,3" />
    <rect x="${xTrL.toFixed(1)}" y="${yBaseExt.toFixed(1)}" width="${(xTrR - xTrL).toFixed(1)}" height="${Math.max(4, yZanja - yBaseExt).toFixed(1)}" fill="#eab308" fill-opacity="0.4" />

    <!-- Caño Circular en el Cordón o Eje -->
    <ellipse cx="${pipeXCenter.toFixed(1)}" cy="${yCenter.toFixed(1)}" rx="${rxExt.toFixed(1)}" ry="${ryExt.toFixed(1)}" fill="#94a3b8" stroke="#f8fafc" stroke-width="1.8" />
    <ellipse cx="${pipeXCenter.toFixed(1)}" cy="${yCenter.toFixed(1)}" rx="${rxInt.toFixed(1)}" ry="${ryInt.toFixed(1)}" fill="#0b1324" stroke="#38bdf8" stroke-width="1.6" />
    <text x="${pipeXCenter.toFixed(1)}" y="${(yCenter + 4).toFixed(1)}" text-anchor="middle" fill="#f8fafc" font-size="10" font-weight="bold">Ø ${calc.diamMm}</text>

    <!-- Etiquetas de Tapadas y Excavación -->
    <text x="${tapX.toFixed(1)}" y="${(yLomo + 4).toFixed(1)}" text-anchor="${tapAlign}" fill="${row.tapadaOk ? '#34d399' : '#f87171'}" font-size="10.2" font-weight="bold">
      Tapada TN: ${row.tapadaTn.toFixed(2)} m (${(row.tapadaTn * 100).toFixed(1)} cm)
    </text>
    <text x="${tapX.toFixed(1)}" y="${(yLomo + 20).toFixed(1)}" text-anchor="${tapAlign}" fill="#38bdf8" font-size="9.8" font-weight="bold">
      Tap. Sub-ras: ${row.tapadaSub.toFixed(2)} m (${(row.tapadaSub * 100).toFixed(1)} cm)
    </text>
    <text x="${tapX.toFixed(1)}" y="${(yLomo + 36).toFixed(1)}" text-anchor="${tapAlign}" fill="#fbbf24" font-size="9.8" font-weight="bold">
      Tap. Asfalto: ${row.tapadaAsf.toFixed(2)} m (${(row.tapadaAsf * 100).toFixed(1)} cm)
    </text>
    <text x="${tapX.toFixed(1)}" y="${(yZanja - 2).toFixed(1)}" text-anchor="${tapAlign}" fill="#f87171" font-size="10" font-weight="bold">
      Excav. TN→Zanja: −${row.excavTnZanja.toFixed(3)} m
    </text>

    <!-- Cotas de Lomo, Solera y Fondo Zanja -->
    <text x="${cotaX.toFixed(1)}" y="${cotaBaseY.toFixed(1)}" text-anchor="${cotaAlign}" fill="#38bdf8" font-size="10" font-weight="bold">
      Lomo Ext: ${row.lomoEntrada.toFixed(3)} m
    </text>
    <text x="${cotaX.toFixed(1)}" y="${(cotaBaseY + 17).toFixed(1)}" text-anchor="${cotaAlign}" fill="#f59e0b" font-size="10.2" font-weight="bold">
      Solera Caño: ${row.soleraSalida.toFixed(3)} m
    </text>
    <text x="${cotaX.toFixed(1)}" y="${(cotaBaseY + 34).toFixed(1)}" text-anchor="${cotaAlign}" fill="#34d399" font-size="9.8" font-weight="bold">
      Fondo Zanja: ${row.fondoZanja.toFixed(3)} m
    </text>

    <!-- Pie de gráfico -->
    <text x="${xLeft.toFixed(1)}" y="${botY + 38}" text-anchor="middle" fill="${pipePos === 'left' ? '#38bdf8' : '#cbd5e1'}" font-size="10" font-weight="bold">Cordón Izq. (−${halfW.toFixed(2)} m)${pipePos === 'left' ? ' • CAÑO' : ''}</text>
    <text x="${xZero.toFixed(1)}" y="${botY + 38}" text-anchor="middle" fill="#f8fafc" font-size="10.5" font-weight="bold">EJE CENTRAL (0.00 m)</text>
    <text x="${xRight.toFixed(1)}" y="${botY + 38}" text-anchor="middle" fill="${pipePos === 'right' ? '#38bdf8' : '#cbd5e1'}" font-size="10" font-weight="bold">Cordón Der. (+${halfW.toFixed(2)} m)${pipePos === 'right' ? ' • CAÑO' : ''}</text>
  `;

  svg.innerHTML = html;
}

function renderPlCrossSectionTable(calc, row, halfW, slopePct, container, pipePosArg) {
  if (!calc || !row || !container) return;
  const pipePos = pipePosArg || (document.getElementById('plCsPipePos') ? document.getElementById('plCsPipePos').value : 'right');
  const isSidePipe = pipePos === 'right' || pipePos === 'left';
  const dropSideM = halfW * (slopePct / 100);
  const zAsfSide = isSidePipe ? row.asfalto : row.asfalto - dropSideM;
  const zAsfEje = isSidePipe ? row.asfalto + dropSideM : row.asfalto;

  const useStd5 = Math.abs(calc.pkgCm - 71) < 0.5;
  const layers = useStd5
    ? PL_CS_STD_LAYERS
    : [
        { name: 'Asfalto Terminado', depthCm: 0, thickCm: 0 },
        { name: 'Fondo Sub-rasante', depthCm: calc.pkgCm, thickCm: calc.pkgCm },
      ];

  container.innerHTML = `
    <table class="records-table">
      <thead>
        <tr>
          <th>Nivel / Elemento — ${escapeHtml(row.name)} (${row.progresiva})</th>
          <th>Prof. desde Asfalto</th>
          <th>Cota Borde Izq. (−${halfW.toFixed(2)}m)</th>
          <th>Cota EJE (0.00m)</th>
          <th>Cota Borde Der. (+${halfW.toFixed(2)}m)</th>
          <th>Relación vs. Terreno Nat. (${row.tn.toFixed(3)} m)</th>
        </tr>
      </thead>
      <tbody>
        ${layers
          .map((l) => {
            const dM = l.depthCm / 100;
            const zE = zAsfEje - dM;
            const zS = zAsfSide - dM;
            const diffEje = zE - row.tn;
            return `
              <tr>
                <td><strong>${escapeHtml(l.name)}</strong>${l.thickCm > 0 ? ` <small class="muted">(${l.thickCm} cm)</small>` : ''}</td>
                <td>−${l.depthCm} cm (−${dM.toFixed(2)} m)</td>
                <td>${zS.toFixed(3)} m</td>
                <td><span class="cota-val-strong">${zE.toFixed(3)} m</span></td>
                <td>${zS.toFixed(3)} m</td>
                <td>${formatSubirBajarHtml(diffEje, false)}</td>
              </tr>
            `;
          })
          .join('')}
        <tr style="background:rgba(56,189,248,0.08);">
          <td><strong>Caño Ø ${calc.diamMm} mm — Lomo Exterior (Arriba)</strong></td>
          <td>Tap. Asfalto: ${row.tapadaAsf.toFixed(2)} m (${(row.tapadaAsf * 100).toFixed(1)} cm)</td>
          <td class="muted">—</td>
          <td class="pl-lomo">${row.lomoEntrada.toFixed(3)} m</td>
          <td class="muted">—</td>
          <td class="${row.tapadaOk ? 'pl-tap-ok' : 'pl-tap-warn'}">Tapada TN: ${row.tapadaTn.toFixed(2)} m (${(row.tapadaTn * 100).toFixed(1)} cm)</td>
        </tr>
        <tr style="background:rgba(245,158,11,0.09);">
          <td><strong>Caño Ø ${calc.diamMm} mm — Solera (Abajo Caño)</strong></td>
          <td>Pared ${calc.wallMm}mm + Ø ${calc.diamMm}mm</td>
          <td class="muted">—</td>
          <td><span class="cota-val-strong">${row.soleraSalida.toFixed(3)} m</span></td>
          <td class="muted">—</td>
          <td class="pl-excav">▼ Excavar desde TN: −${row.excavTnSolera.toFixed(3)} m</td>
        </tr>
        <tr>
          <td><strong>Fondo de Zanja (c/cama ${calc.beddingCm} cm)</strong></td>
          <td>Pared inf. ${calc.wallMm}mm + Cama ${calc.beddingCm}cm</td>
          <td class="muted">—</td>
          <td><strong>${row.fondoZanja.toFixed(3)} m</strong></td>
          <td class="muted">—</td>
          <td class="pl-excav">▼ Excavar desde TN: −${row.excavTnZanja.toFixed(3)} m</td>
        </tr>
      </tbody>
    </table>
  `;
}

function generatePlCrossSectionPdf(allChambers) {
  const calc = plState.computedRecord;
  if (!calc || !calc.rows) return;
  const folder = getActiveFolder();
  const folderName = folder ? folder.name : 'Trabajo General';
  const halfW = Math.max(0.5, parseFloat(document.getElementById('plCsHalfWidth').value) || 6.0);
  const slopePct = Math.abs(parseFloat(document.getElementById('plCsCrossSlopePct').value) || 2.0);
  const selIdx = parseInt(document.getElementById('plCsSelectChamber').value, 10) || 0;

  const targetRows = allChambers ? calc.rows : [calc.rows[selIdx]];
  const pagesHtml = targetRows
    .map((row, pIdx) => {
      const tempSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      drawPlCrossSectionSvg(calc, row, halfW, slopePct, tempSvg);
      const svgInner = adaptSvgForLightPdf(tempSvg.innerHTML);

      const tempTbl = document.createElement('div');
      renderPlCrossSectionTable(calc, row, halfW, slopePct, tempTbl);

      return `
        <div class="page-block" style="${pIdx > 0 ? 'page-break-before: always;' : ''}">
          <div class="header-sheet">
            <div>
              <h1>TOPITO — PERFIL TRANSVERSAL: ${escapeHtml(row.name)} (${row.progresiva})</h1>
              <div style="color:#0f172a; margin-top:2px;">Obra: <strong>${escapeHtml(folderName)}</strong> &nbsp;|&nbsp; Colector: <strong>${escapeHtml(calc.label)}</strong></div>
            </div>
            <div style="text-align:right;">
              <div><strong>Caño:</strong> Ø ${calc.diamMm} mm | <strong>Bombeo:</strong> −${slopePct.toFixed(2)}% | <strong>Ancho:</strong> ${(halfW * 2).toFixed(2)} m</div>
              <div><strong>Tapada TN:</strong> ${row.tapadaTn.toFixed(2)} m (${(row.tapadaTn * 100).toFixed(1)} cm) | <strong>Tapada Asfalto:</strong> ${row.tapadaAsf.toFixed(2)} m</div>
            </div>
          </div>
          <div class="svg-box"><svg viewBox="0 0 980 435" width="100%" height="315">${svgInner}</svg></div>
          ${tempTbl.innerHTML}
        </div>
      `;
    })
    .join('');

  const printWin = window.open('', '_blank', 'width=1200,height=860');
  if (!printWin) {
    alert('Por favor permití las ventanas emergentes para generar el PDF.');
    return;
  }

  printWin.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <title>Perfiles Transversales Colector - ${escapeHtml(calc.label)}</title>
      <style>
        :root { --primary: #9a3412; --accent-blue: #0c4a6e; --text: #0f172a; }
        * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
        @page { size: A4 landscape; margin: 9mm; }
        body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; background: #ffffff; margin: 0; padding: 10px; font-size: 10px; }
        .header-sheet { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #b45309; padding-bottom: 6px; margin-bottom: 8px; }
        .header-sheet h1 { margin: 0; font-size: 16px; color: #0f172a; }
        .svg-box { background: #ffffff; border: 1.5px solid #475569; border-radius: 8px; padding: 6px; text-align: center; margin-bottom: 10px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #475569; padding: 4px 6px; font-size: 9.2px; color: #0f172a; text-align: center; }
        th { background: #0f172a; color: #ffffff !important; text-transform: uppercase; font-size: 8px; }
        tr:nth-child(even) td { background: #f1f5f9; }
        .cota-val-strong { font-weight: 800; color: #0f172a !important; }
        .pl-lomo { color: #0c4a6e !important; font-weight: 800; }
        .pl-tap-ok { color: #065f46 !important; font-weight: 800; }
        .pl-tap-warn { color: #991b1b !important; font-weight: 800; background: #fee2e2 !important; }
        .pl-excav { color: #991b1b !important; font-weight: 800; }
        .move-up { color: #065f46 !important; font-weight: 800; }
        .move-down { color: #991b1b !important; font-weight: 800; }
        .muted { color: #334155 !important; }
        .no-print-bar { margin-bottom: 10px; padding: 9px; background: #fffbeb; border: 1px solid #b45309; border-radius: 6px; display: flex; justify-content: space-between; align-items: center; }
        .btn-print { background: #b45309; color: #ffffff; border: none; padding: 7px 15px; border-radius: 6px; font-weight: bold; cursor: pointer; }
        @media print { .no-print-bar { display: none !important; } body { padding: 0; } }
      </style>
    </head>
    <body>
      <div class="no-print-bar">
        <span>📄 <strong>${allChambers ? `Los ${targetRows.length} Perfiles Transversales de las Cámaras` : 'Perfil Transversal de la Cámara'} (Alto Contraste).</strong> Elegí <strong>"Guardar como PDF"</strong>.</span>
        <button class="btn-print" onclick="window.print()">🖨️ Guardar como PDF / Imprimir</button>
      </div>
      ${pagesHtml}
      <script>window.onload = function() { setTimeout(function() { window.print(); }, 350); };</script>
    </body>
    </html>
  `);
  printWin.document.close();
}

// Dibujo Guía Visual Mejorado (2 vistas: Corte de Zanja con Mira Topográfica + Corte de Cámara de Costado)
function buildPlTrenchGuideSvg(diamMm, wallMm, beddingCm, targetLvl) {
  const wallCm = (wallMm / 10).toFixed(0);
  const hlZanja = targetLvl === 'zanja';
  const hlBase = targetLvl === 'base';
  const hlSolera = targetLvl === 'solera';

  // Posición vertical donde apoya la Mira Topográfica según el nivel elegido
  const rodBottomY = hlSolera ? 228 : hlBase ? 244 : 272;
  const rodLabel = hlSolera ? 'MIRA EN SOLERA (3º)' : hlBase ? 'MIRA EN BASE/CAMA (2º)' : 'MIRA EN ZANJA (1º)';

  return `
    <!-- Encabezado general -->
    <text x="480" y="18" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="bold">
      GUÍA VISUAL DE OBRA — CAÑO Ø ${diamMm} mm (Pared ${wallCm} cm | Cama ${beddingCm} cm) — ORDEN: 1º ZANJA → 2º CAMA/BASE → 3º SOLERA
    </text>

    <!-- ================= VISTA IZQUIERDA: CORTE DE ZANJA (DE FRENTE) ================= -->
    <rect x="10" y="28" width="590" height="282" rx="8" fill="#0b1324" fill-opacity="0.35" stroke="#334155" stroke-width="1.2" />
    <text x="305" y="45" text-anchor="middle" fill="#fbbf24" font-size="10.2" font-weight="bold">
      1. CORTE TRANSVERSAL DE ZANJA (Mirando el caño de frente)
    </text>

    <!-- Paquete de Asfalto arriba (calzada futura) -->
    <rect x="155" y="54" width="230" height="16" fill="#f59e0b" fill-opacity="0.22" stroke="#f59e0b" stroke-width="1.3" />
    <text x="270" y="65" text-anchor="middle" fill="#fbbf24" font-size="8.8" font-weight="bold">ASFALTO TERMINADO / PAQUETE</text>

    <!-- Bloques de Tierra Natural a izquierda y derecha de la zanja -->
    <rect x="155" y="82" width="50" height="190" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1" stroke-dasharray="3,2" />
    <rect x="335" y="82" width="50" height="190" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1" stroke-dasharray="3,2" />
    <line x1="145" y1="82" x2="395" y2="82" stroke="#10b981" stroke-width="2.5" stroke-dasharray="6,3" />
    <text x="140" y="86" text-anchor="end" fill="#34d399" font-size="9.5" font-weight="bold">TERRENO NATURAL (TN)</text>

    <!-- Paredes y piso de la zanja excavada -->
    <polyline fill="none" stroke="#f87171" stroke-width="2.2" points="205,82 205,272 335,272 335,82" />

    <!-- Cama de Asiento con textura de granos -->
    <rect x="206" y="244" width="128" height="27" fill="#eab308" fill-opacity="0.35" stroke="#eab308" stroke-width="1.3" />
    <text x="270" y="261" text-anchor="middle" fill="#fbbf24" font-size="9" font-weight="bold">CAMA DE ASIENTO (${beddingCm} cm)</text>

    <!-- Caño Circular (Pared + Interior + Agua en la Solera) -->
    <circle cx="270" cy="186" r="58" fill="#64748b" fill-opacity="0.6" stroke="#f8fafc" stroke-width="2" />
    <circle cx="270" cy="186" r="42" fill="#0b1324" stroke="#38bdf8" stroke-width="2" />
    <!-- Nivel simbólico de agua en el fondo interior (Solera) -->
    <path d="M 237 212 Q 270 218 303 212 A 42 42 0 0 1 237 212 Z" fill="#0284c7" fill-opacity="0.55" />
    <text x="270" y="176" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="bold">Ø ${diamMm} mm</text>
    <text x="270" y="191" text-anchor="middle" fill="#38bdf8" font-size="8.5">(Agua corre abajo)</text>

    <!-- Mira Topográfica apoyada exactamente en el NIVEL ACTIVO -->
    <rect x="266" y="70" width="8" height="${rodBottomY - 70}" fill="#f8fafc" stroke="#f87171" stroke-width="1.4" />
    <line x1="266" y1="95" x2="274" y2="95" stroke="#f87171" stroke-width="2" />
    <line x1="266" y1="120" x2="274" y2="120" stroke="#f87171" stroke-width="2" />
    <line x1="266" y1="145" x2="274" y2="145" stroke="#f87171" stroke-width="2" />
    <polygon points="270,${rodBottomY} 264,${rodBottomY - 8} 276,${rodBottomY - 8}" fill="#f87171" />
    <text x="270" y="297" text-anchor="middle" fill="#fbbf24" font-size="9.5" font-weight="bold">
      ▲ ${rodLabel} (Mira roja apoyada en el nivel elegido)
    </text>

    <!-- Cotas a la izquierda: Tapada TN y Excavación Total -->
    <line x1="175" y1="84" x2="175" y2="128" stroke="#34d399" stroke-width="2" />
    <line x1="169" y1="84" x2="181" y2="84" stroke="#34d399" stroke-width="1.8" />
    <line x1="169" y1="128" x2="181" y2="128" stroke="#34d399" stroke-width="1.8" />
    <text x="166" y="110" text-anchor="end" fill="#34d399" font-size="9.5" font-weight="bold">TAPADA TN</text>

    <line x1="122" y1="84" x2="122" y2="272" stroke="#f87171" stroke-width="2" />
    <line x1="116" y1="84" x2="128" y2="84" stroke="#f87171" stroke-width="2" />
    <line x1="116" y1="272" x2="128" y2="272" stroke="#f87171" stroke-width="2" />
    <text x="112" y="176" text-anchor="end" fill="#f87171" font-size="9.8" font-weight="bold">EXCAVACIÓN</text>
    <text x="112" y="189" text-anchor="end" fill="#cbd5e1" font-size="8.8">(TN → Zanja)</text>

    <!-- Señaladores a la derecha del caño (bien espaciados) -->
    <!-- Lomo Exterior -->
    <line x1="270" y1="128" x2="395" y2="128" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="3,2" />
    <circle cx="270" cy="128" r="3.5" fill="#38bdf8" />
    <text x="402" y="131" text-anchor="start" fill="#38bdf8" font-size="9.6" font-weight="bold">LOMO EXT. (arriba caño)</text>

    <!-- Techo Interior -->
    <line x1="270" y1="144" x2="395" y2="152" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="2,2" />
    <text x="402" y="155" text-anchor="start" fill="#cbd5e1" font-size="8.8">Techo Int. (−${wallCm}cm pared)</text>

    <!-- 3º SOLERA -->
    <line x1="270" y1="228" x2="395" y2="214" stroke="${hlSolera ? '#fbbf24' : '#f59e0b'}" stroke-width="${hlSolera ? '2.8' : '1.8'}" />
    <circle cx="270" cy="228" r="4.5" fill="#f59e0b" />
    <text x="402" y="217" text-anchor="start" fill="${hlSolera ? '#fbbf24' : '#f59e0b'}" font-size="${hlSolera ? '10.4' : '9.6'}" font-weight="bold">
      3º SOLERA (piso agua)${hlSolera ? ' ◄' : ''}
    </text>

    <!-- 2º BASE EXTERIOR -->
    <line x1="270" y1="244" x2="395" y2="244" stroke="${hlBase ? '#fbbf24' : '#cbd5e1'}" stroke-width="${hlBase ? '2.8' : '1.6'}" />
    <circle cx="270" cy="244" r="4.5" fill="#cbd5e1" />
    <text x="402" y="247" text-anchor="start" fill="${hlBase ? '#fbbf24' : '#e2e8f0'}" font-size="${hlBase ? '10.4' : '9.5'}" font-weight="bold">
      2º BASE EXT. (sobre cama)${hlBase ? ' ◄' : ''}
    </text>

    <!-- 1º FONDO DE ZANJA -->
    <line x1="335" y1="272" x2="395" y2="272" stroke="#f87171" stroke-width="${hlZanja ? '3' : '2'}" />
    <circle cx="335" cy="272" r="4" fill="#f87171" />
    <text x="402" y="275" text-anchor="start" fill="#f87171" font-size="${hlZanja ? '10.4' : '9.6'}" font-weight="bold">
      1º FONDO ZANJA (pala)${hlZanja ? ' ◄' : ''}
    </text>

    <!-- ================= VISTA DERECHA: CORTE DE CÁMARA (DE COSTADO) ================= -->
    <rect x="612" y="28" width="338" height="282" rx="8" fill="#0b1324" fill-opacity="0.35" stroke="#334155" stroke-width="1.2" />
    <text x="781" y="45" text-anchor="middle" fill="#a855f7" font-size="10.2" font-weight="bold">
      2. VISTA DE COSTADO EN LA CÁMARA
    </text>

    <!-- Asfalto y Tapa de Cámara -->
    <line x1="628" y1="68" x2="932" y2="68" stroke="#f59e0b" stroke-width="2.5" />
    <rect x="748" y="62" width="56" height="8" fill="#a855f7" stroke="#f8fafc" stroke-width="1" />
    <text x="812" y="64" text-anchor="start" fill="#fbbf24" font-size="8.8" font-weight="bold">Tapa en Asfalto</text>

    <!-- Línea de TN -->
    <line x1="628" y1="92" x2="932" y2="92" stroke="#10b981" stroke-width="2" stroke-dasharray="5,3" />
    <text x="632" y="88" text-anchor="start" fill="#34d399" font-size="8.8" font-weight="bold">Terreno Natural</text>

    <!-- Caño entrando por izquierda y saliendo por derecha -->
    <rect x="628" y="150" width="98" height="72" fill="#38bdf8" fill-opacity="0.28" stroke="#38bdf8" stroke-width="1.6" />
    <line x1="628" y1="210" x2="726" y2="210" stroke="#f59e0b" stroke-width="2.2" />
    <text x="677" y="184" text-anchor="middle" fill="#f8fafc" font-size="9" font-weight="bold">Caño entra</text>
    <text x="677" y="198" text-anchor="middle" fill="#fbbf24" font-size="8.2">Solera</text>

    <rect x="826" y="156" width="106" height="72" fill="#38bdf8" fill-opacity="0.28" stroke="#38bdf8" stroke-width="1.6" />
    <line x1="826" y1="216" x2="932" y2="216" stroke="#f59e0b" stroke-width="2.2" />
    <text x="879" y="190" text-anchor="middle" fill="#f8fafc" font-size="9" font-weight="bold">Caño sale</text>
    <text x="879" y="204" text-anchor="middle" fill="#fbbf24" font-size="8.2">−0.15% →</text>

    <!-- Estructura vertical de la Cámara -->
    <rect x="726" y="70" width="100" height="190" fill="#a855f7" fill-opacity="0.18" stroke="#a855f7" stroke-width="2.2" />
    <text x="776" y="132" text-anchor="middle" fill="#e2e8f0" font-size="10" font-weight="bold">CÁMARA</text>
    <text x="776" y="146" text-anchor="middle" fill="#cbd5e1" font-size="8.5">(Inspección)</text>

    <!-- Fondo de Cámara (piso de hormigón abajo de la solera) -->
    <rect x="726" y="242" width="100" height="18" fill="#a855f7" fill-opacity="0.45" stroke="#a855f7" stroke-width="1.8" />
    <text x="776" y="276" text-anchor="middle" fill="#a855f7" font-size="9.8" font-weight="bold">
      ▲ FONDO DE CÁMARA (Piso hormigón)
    </text>
    <text x="776" y="294" text-anchor="middle" fill="#cbd5e1" font-size="8.6">
      Si no hay escalón, el cojinete sigue la Solera
    </text>
  `;
}

// Planilla de Estacas Intermedias y Excavación para Caños de 6 m (3 estacas por caño)
function buildPlStakeRows(calc, tramoFilterVal) {
  if (!calc || !calc.rows || calc.rows.length < 2) return [];
  const pipeLen = Math.max(0.5, parseFloat(document.getElementById('plStakePipeLen').value) || 6.0);
  const stakesPerPipe = parseInt(document.getElementById('plStakesPerPipe').value, 10) || 3;
  // Con 3 estacas por caño de 6 m (Inicio 0m, Centro 3m, Fin 6m), el paso entre estacas es pipeLen / (stakesPerPipe - 1)
  const stepM = pipeLen / Math.max(1, stakesPerPipe - 1);

  const allStakes = [];
  let globalIdx = 1;

  for (let t = 1; t < calc.rows.length; t++) {
    if (tramoFilterVal && tramoFilterVal !== 'ALL' && parseInt(tramoFilterVal, 10) !== t) continue;
    const a = calc.rows[t - 1];
    const b = calc.rows[t];
    const segLen = Math.max(b.distSeg, 0.01);
    const tramoName = `${a.name} → ${b.name}`;

    // Generar distancias locales dentro del tramo: 0, stepM, 2*stepM, ... hasta segLen exacto
    const localDists = [0];
    let d = stepM;
    while (d < segLen - 0.15) {
      localDists.push(d);
      d += stepM;
    }
    localDists.push(segLen);

    localDists.forEach((ld, k) => {
      // Evitar duplicar la cámara intermedia cuando se muestran todos los tramos
      if (tramoFilterVal === 'ALL' && t > 1 && k === 0) return;

      const frac = ld / segLen;
      const prog = a.prog + ld;
      const tn = a.tn + (b.tn - a.tn) * frac;
      const asfalto = a.asfalto + (b.asfalto - a.asfalto) * frac;
      const lomo = a.lomoSalida + (b.lomoEntrada - a.lomoSalida) * frac;
      const solera = a.soleraSalida + (b.soleraEntrada - a.soleraSalida) * frac;
      const baseExt = a.baseExt + (b.baseExt - a.baseExt) * frac;
      const fondoZanja = a.fondoZanja + (b.fondoZanja - a.fondoZanja) * frac;

      const canoNum = Math.floor(ld / pipeLen) + 1;
      const posInCano = ld % pipeLen;
      let refLabel = '';
      if (k === 0) {
        refLabel = `${a.name} (Arranque)`;
      } else if (k === localDists.length - 1) {
        refLabel = `${b.name} (Llegada)`;
      } else if (Math.abs(posInCano) < 0.05) {
        refLabel = `Caño #${canoNum} — Junta (0.0m)`;
      } else if (Math.abs(posInCano - pipeLen / 2) < 0.05) {
        refLabel = `Caño #${canoNum} — Centro (${(pipeLen / 2).toFixed(1)}m)`;
      } else {
        refLabel = `Caño #${canoNum} (+${posInCano.toFixed(1)}m)`;
      }

      allStakes.push({
        nro: globalIdx++,
        tramoIdx: t,
        tramoName,
        isChamber: k === 0 || k === localDists.length - 1,
        refLabel,
        prog,
        progresiva: formatProgresiva(prog),
        distEnTramo: ld,
        tn,
        asfalto,
        lomo,
        solera,
        baseExt,
        fondoZanja,
        bajarSolera: tn - solera,
        bajarBase: tn - baseExt,
        bajarZanja: tn - fondoZanja,
        tapadaTn: tn - lomo,
      });
    });
  }

  return allStakes;
}

function refreshPlStakesUI() {
  const calc = plState.computedRecord;
  const selTramo = document.getElementById('plStakeTramoFilter');
  if (!calc || !calc.rows || !selTramo) return;

  const prev = selTramo.value || 'ALL';
  selTramo.innerHTML =
    `<option value="ALL">Todo el recorrido (${calc.rows.length} Cámaras — ${calc.dh.toFixed(2)} m)</option>` +
    calc.rows
      .slice(1)
      .map(
        (r, i) =>
          `<option value="${i + 1}">Tramo ${i + 1}: ${escapeHtml(calc.rows[i].name)} → ${escapeHtml(r.name)} (${r.distSeg.toFixed(2)} m)</option>`
      )
      .join('');

  if (Array.from(selTramo.options).some((o) => o.value === prev)) {
    selTramo.value = prev;
  }
  renderPlStakesTable();
}

function renderPlStakesTable() {
  const calc = plState.computedRecord;
  if (!calc) return;
  const tramoFilter = document.getElementById('plStakeTramoFilter').value;
  const pipeLen = Math.max(0.5, parseFloat(document.getElementById('plStakePipeLen').value) || 6.0);
  const stakesPerPipe = parseInt(document.getElementById('plStakesPerPipe').value, 10) || 3;
  const stepM = pipeLen / Math.max(1, stakesPerPipe - 1);

  const stakes = buildPlStakeRows(calc, tramoFilter);
  const totalLen =
    tramoFilter === 'ALL'
      ? calc.dh
      : calc.rows[parseInt(tramoFilter, 10)]
        ? calc.rows[parseInt(tramoFilter, 10)].distSeg
        : calc.dh;
  const cantCanos = Math.ceil(totalLen / pipeLen);

  const sumBar = document.getElementById('plStakesSummaryBar');
  if (sumBar) {
    sumBar.innerHTML = `
      <strong>Resumen de Replanteo:</strong>
      <span style="color:var(--primary); font-weight:700;">${stakes.length} estacas</span> (cada <strong>${stepM.toFixed(2)} m</strong>) &nbsp;|&nbsp;
      Longitud seleccionada: <strong>${totalLen.toFixed(2)} m</strong> &nbsp;|&nbsp;
      Caños de ${pipeLen.toFixed(1)} m estimados: <strong style="color:var(--accent-blue);">${cantCanos} caños</strong> (${(totalLen / pipeLen).toFixed(2)} unid.)
    `;
  }

  const guideSvg = document.getElementById('plGuideDiagramSvg');
  if (guideSvg) {
    const targetLvl = document.getElementById('plStakeTargetLevel').value;
    guideSvg.innerHTML = buildPlTrenchGuideSvg(calc.diamMm, calc.wallMm, calc.beddingCm, targetLvl);
  }

  const box = document.getElementById('plStakesTableBox');
  if (!box) return;
  box.innerHTML = `
    <table class="records-table" style="font-size:0.84rem;">
      <thead>
        <tr>
          <th>#</th>
          <th>Tramo</th>
          <th>Progresiva</th>
          <th>Dist. Tramo</th>
          <th>Ubicación / Caño (${pipeLen.toFixed(0)}m)</th>
          <th>TN Interp. [m]</th>
          <th>Lomo Caño [m]</th>
          <th>Solera Caño [m]</th>
          <th>Fondo Zanja [m]</th>
          <th>Bajar TN→Solera</th>
          <th>Bajar TN→Zanja (Excav.)</th>
        </tr>
      </thead>
      <tbody>
        ${stakes
          .map(
            (s) => `
          <tr style="${s.isChamber ? 'background:rgba(168,85,247,0.14); font-weight:700;' : ''}">
            <td>${s.nro}</td>
            <td class="muted">${escapeHtml(s.tramoName)}</td>
            <td><strong>${s.progresiva}</strong></td>
            <td>${s.distEnTramo.toFixed(2)} m</td>
            <td>${escapeHtml(s.refLabel)}</td>
            <td>${s.tn.toFixed(3)} m</td>
            <td class="pl-lomo">${s.lomo.toFixed(3)} m</td>
            <td><span class="cota-val-strong">${s.solera.toFixed(3)} m</span></td>
            <td><strong>${s.fondoZanja.toFixed(3)} m</strong></td>
            <td style="color:#f59e0b; font-weight:700;">▼ −${s.bajarSolera.toFixed(3)} m</td>
            <td class="pl-excav">▼ −${s.bajarZanja.toFixed(3)} m</td>
          </tr>
        `
          )
          .join('')}
      </tbody>
    </table>
  `;
}

function openPlStakesLevelingSheet() {
  const calc = plState.computedRecord;
  if (!calc) return;
  const tramoFilter = document.getElementById('plStakeTramoFilter').value;
  const targetLvl = document.getElementById('plStakeTargetLevel').value;
  const stakes = buildPlStakeRows(calc, tramoFilter);
  if (stakes.length === 0) return;

  const lvlName =
    targetLvl === 'solera'
      ? '3º PASO: Solera / Caño Abajo (Control Caño Colocado)'
      : targetLvl === 'base'
        ? '2º PASO: Base Exterior Caño (Nivel Cama de Asiento)'
        : '1º PASO: Fondo de Zanja (Excavación con Retroexcavadora)';

  const lvlNote =
    targetLvl === 'solera'
      ? 'Apoyar la mira ADENTRO de la boca del caño (piso interior por donde corre el agua).'
      : targetLvl === 'base'
        ? 'Nivel superior de la cama de arena/piedra compactada donde apoya la panza exterior del caño.'
        : 'Nivel más profundo de tierra firme excavada por la retroexcavadora antes de cargar la cama de asiento.';

  const stakeCalc = {
    id: `${calc.id}_stakes_${tramoFilter}_${targetLvl}`,
    taskType: `Colector Ø${calc.diamMm} mm — ${lvlName}`,
    levelingNote: lvlNote,
    trenchGuideParams: { diamMm: calc.diamMm, wallMm: calc.wallMm, beddingCm: calc.beddingCm, targetLvl },
    label: `${calc.label} [${lvlName}]`,
    z1: targetLvl === 'solera' ? stakes[0].solera : targetLvl === 'base' ? stakes[0].baseExt : stakes[0].fondoZanja,
    z2:
      targetLvl === 'solera'
        ? stakes[stakes.length - 1].solera
        : targetLvl === 'base'
          ? stakes[stakes.length - 1].baseExt
          : stakes[stakes.length - 1].fondoZanja,
    dh: stakes[stakes.length - 1].prog - stakes[0].prog,
    intervalo: (parseFloat(document.getElementById('plStakePipeLen').value) || 6) / Math.max(1, (parseInt(document.getElementById('plStakesPerPipe').value, 10) || 3) - 1),
    desnivel: 0,
    pendienteUnitaria: calc.pendienteUnitaria,
    pendientePct: calc.pendientePct,
    desnivelPorIntervalo: 0,
    anguloDeg: 0,
    distInclinada: stakes[stakes.length - 1].prog - stakes[0].prog,
    timestamp: calc.timestamp,
    procedureSteps: calc.procedureSteps,
    progresivas: stakes.map((s, i) => {
      const cotaObj = targetLvl === 'solera' ? s.solera : targetLvl === 'base' ? s.baseExt : s.fondoZanja;
      const bajarObj = s.tn - cotaObj;
      return {
        nro: i + 1,
        progresiva: `${s.progresiva} (${s.refLabel})`,
        distancia: s.prog - stakes[0].prog,
        tramoParcial: i === 0 ? 0 : s.prog - stakes[i - 1].prog,
        dzTramo: 0,
        dzAcumulado: 0,
        operacion: `TN: ${s.tn.toFixed(3)} m → Bajar: −${bajarObj.toFixed(3)} m`,
        cota: cotaObj,
      };
    }),
  };

  openLevelingModal(stakeCalc);
}

function generatePlStakesDirectPdf() {
  const calc = plState.computedRecord;
  if (!calc) return;
  const folder = getActiveFolder();
  const folderName = folder ? folder.name : 'Trabajo General';
  const tramoFilter = document.getElementById('plStakeTramoFilter').value;
  const pipeLen = Math.max(0.5, parseFloat(document.getElementById('plStakePipeLen').value) || 6.0);
  const stakes = buildPlStakeRows(calc, tramoFilter);
  if (stakes.length === 0) return;

  const rowsHtml = stakes
    .map(
      (s) => `
      <tr style="${s.isChamber ? 'background:#ede9fe !important; font-weight:700;' : ''}">
        <td>${s.nro}</td>
        <td>${escapeHtml(s.tramoName)}</td>
        <td><strong>${s.progresiva}</strong></td>
        <td>${s.distEnTramo.toFixed(2)} m</td>
        <td>${escapeHtml(s.refLabel)}</td>
        <td>${s.tn.toFixed(3)} m</td>
        <td style="color:#0c4a6e; font-weight:700;">${s.lomo.toFixed(3)} m</td>
        <td style="font-weight:800;">${s.solera.toFixed(3)} m</td>
        <td style="font-weight:800; background:#fef3c7;">${s.fondoZanja.toFixed(3)} m</td>
        <td style="color:#9a3412; font-weight:700;">▼ −${s.bajarSolera.toFixed(3)} m</td>
        <td style="color:#991b1b; font-weight:800;">▼ −${s.bajarZanja.toFixed(3)} m</td>
      </tr>
    `
    )
    .join('');

  const printWin = window.open('', '_blank', 'width=1180,height=860');
  if (!printWin) {
    alert('Por favor permití las ventanas emergentes para generar el PDF.');
    return;
  }

  const targetLvl = document.getElementById('plStakeTargetLevel').value;
  const targetTitle =
    targetLvl === 'solera'
      ? '3º PASO: Solera / Caño Abajo (Control Caño Colocado)'
      : targetLvl === 'base'
        ? '2º PASO: Base Exterior Caño (Nivel Cama de Asiento)'
        : '1º PASO: Fondo de Zanja (Excavación con Retroexcavadora)';

  printWin.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <title>Planilla Estacas - ${escapeHtml(targetTitle)} - ${escapeHtml(calc.label)}</title>
      <style>
        * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
        @page { size: A4 landscape; margin: 9mm; }
        body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; background: #ffffff; margin: 0; padding: 10px; font-size: 9.5px; }
        .level-banner { background: #fef3c7; color: #0f172a; border: 2.5px solid #0f172a; border-left: 10px solid #b45309; border-radius: 6px; padding: 8px 14px; margin-bottom: 8px; }
        .level-banner .lb-tag { font-size: 9px; text-transform: uppercase; color: #9a3412; font-weight: 800; display: block; }
        .level-banner .lb-title { font-size: 15px; font-weight: 900; color: #0f172a; }
        .header-sheet { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #b45309; padding-bottom: 6px; margin-bottom: 8px; }
        .header-sheet h1 { margin: 0; font-size: 15px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #475569; padding: 3.5px 5px; font-size: 8.8px; text-align: center; }
        th { background: #e2e8f0; color: #0f172a !important; font-weight: 800; text-transform: uppercase; font-size: 7.8px; }
        tr:nth-child(even) td { background: #f8fafc; }
        .no-print-bar { margin-bottom: 10px; padding: 9px; background: #fffbeb; border: 1px solid #b45309; border-radius: 6px; display: flex; justify-content: space-between; align-items: center; }
        .btn-print { background: #b45309; color: #ffffff; border: none; padding: 7px 15px; border-radius: 6px; font-weight: bold; cursor: pointer; }
        @media print { .no-print-bar { display: none !important; } body { padding: 0; } }
      </style>
    </head>
    <body>
      <div class="no-print-bar">
        <span>📄 <strong>Planilla de Estacas y Excavación para Caños de ${pipeLen.toFixed(1)} m (${stakes.length} estacas).</strong> Elegí <strong>"Guardar como PDF"</strong>.</span>
        <button class="btn-print" onclick="window.print()">🖨️ Guardar como PDF / Imprimir</button>
      </div>
      <div class="level-banner">
        <span class="lb-tag">📌 ESTA PLANILLA CORRESPONDE A:</span>
        <span class="lb-title">Colector Ø ${calc.diamMm} mm — ${escapeHtml(targetTitle)} (Caños de ${pipeLen.toFixed(1)} m)</span>
      </div>
      <div style="border:1.5px solid #475569; border-radius:6px; padding:4px; margin-bottom:8px; text-align:center; background:#ffffff;">
        <svg viewBox="0 0 960 320" width="100%" height="190">${adaptSvgForLightPdf(buildPlTrenchGuideSvg(calc.diamMm, calc.wallMm, calc.beddingCm, targetLvl))}</svg>
      </div>
      <div class="header-sheet">
        <div>
          <h1>TOPITO — PLANILLA DE ESTACAS Y BAJADAS DE EXCAVACIÓN (CAÑOS DE ${pipeLen.toFixed(1)} m)</h1>
          <div>Obra: <strong>${escapeHtml(folderName)}</strong> &nbsp;|&nbsp; Colector: <strong>${escapeHtml(calc.label)}</strong></div>
        </div>
        <div style="text-align:right;">
          <div><strong>Caño:</strong> Ø ${calc.diamMm} mm (Pared ${calc.wallMm} mm + Cama ${calc.beddingCm} cm)</div>
          <div><strong>Total Estacas:</strong> ${stakes.length} &nbsp;|&nbsp; <strong>Fecha:</strong> ${escapeHtml(calc.timestamp)}</div>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Tramo</th>
            <th>Progresiva</th>
            <th>Dist. Tramo</th>
            <th>Ubicación / Caño</th>
            <th>Terreno Nat.</th>
            <th>Lomo Caño</th>
            <th>Solera Caño</th>
            <th>Fondo Zanja</th>
            <th>Bajar TN→Solera</th>
            <th>Bajar TN→Zanja</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <script>window.onload = function() { setTimeout(function() { window.print(); }, 350); };</script>
    </body>
    </html>
  `);
  printWin.document.close();
}

function exportPlStakesCsv() {
  const calc = plState.computedRecord;
  if (!calc) return;
  const tramoFilter = document.getElementById('plStakeTramoFilter').value;
  const stakes = buildPlStakeRows(calc, tramoFilter);
  if (stakes.length === 0) return;

  const lines = [
    'PLANILLA DE ESTACAS Y EXCAVACION COLECTOR - TOPITO',
    `Colector;${calc.label}`,
    `Diametro Cano [mm];${calc.diamMm}`,
    '',
    'Nro;Tramo;Progresiva;Dist_Tramo_m;Ubicacion_Cano;Terreno_Nat_m;Lomo_Cano_m;Solera_Cano_m;Base_Ext_Cano_m;Fondo_Zanja_m;Bajar_TN_Solera_m;Bajar_TN_Zanja_m',
    ...stakes.map((s) =>
      [
        s.nro,
        `"${s.tramoName}"`,
        s.progresiva,
        s.distEnTramo.toFixed(2),
        `"${s.refLabel}"`,
        s.tn.toFixed(3),
        s.lomo.toFixed(3),
        s.solera.toFixed(3),
        s.baseExt.toFixed(3),
        s.fondoZanja.toFixed(3),
        (-s.bajarSolera).toFixed(3),
        (-s.bajarZanja).toFixed(3),
      ].join(';')
    ),
  ];
  downloadCsv(`Topito_Estacas_Colector_${calc.label}.csv`, lines.join('\r\n'));
}

// Generador de Observaciones Técnicas Automáticas e Informe Técnico Completo en PDF
function buildPlAutoObservations(calc) {
  if (!calc || !calc.rows || calc.rows.length < 2) return '';
  const rows = calc.rows;
  const first = rows[0];
  const last = rows[rows.length - 1];
  const pipeLen = Math.max(0.5, parseFloat(document.getElementById('plStakePipeLen')?.value) || 6.0);
  const cantCanos = Math.ceil(calc.dh / pipeLen);
  const halfW = parseFloat(document.getElementById('plCsHalfWidth')?.value) || 6.0;
  const crossSlope = parseFloat(document.getElementById('plCsCrossSlopePct')?.value) || 2.0;

  const minTapTnRow = rows.reduce((a, b) => (b.tapadaTn < a.tapadaTn ? b : a));
  const maxTapTnRow = rows.reduce((a, b) => (b.tapadaTn > a.tapadaTn ? b : a));
  const maxExcavRow = rows.reduce((a, b) => (b.excavTnZanja > a.excavTnZanja ? b : a));
  const lowTapRows = rows.filter((r) => !r.tapadaOk);
  const deepRows = rows.filter((r) => r.excavTnZanja >= 2.5);

  const lines = [
    `1. TRAZA Y PENDIENTE HIDRÁULICA: Se relevó y proyectó el colector Ø ${calc.diamMm} mm (pared ${calc.wallMm} mm, cama de asiento ${calc.beddingCm} cm) entre ${first.name} (${first.progresiva}) y ${last.name} (${last.progresiva}), totalizando ${calc.dh.toFixed(2)} m en ${rows.length} cámaras (${rows.length - 1} tramos). La solera desciende de forma continua desde ${first.soleraSalida.toFixed(3)} m hasta ${last.soleraSalida.toFixed(3)} m (ΔZ = ${calc.desnivel.toFixed(3)} m, pendiente media ${calc.pendientePct.toFixed(2)}%), sin contrapendientes.`,
    `2. PAQUETE ESTRUCTURAL Y BOMBEO: Partiendo de la cota de asfalto terminado en el eje, se aplicó el paquete estructural de ${calc.pkgCm.toFixed(0)} cm (Carpeta 5 cm + Base Asfáltica 6 cm + Base Granular 15 cm + Sub-base 15 cm + Sub-rasante 30 cm) y bombeo transversal de −${crossSlope.toFixed(2)}% hacia ambos bordes (semiancho ${halfW.toFixed(2)} m, caída ${(halfW * crossSlope).toFixed(1)} cm).`,
    `3. ANÁLISIS DE TAPADAS: La tapada mínima contra Terreno Natural se registra en ${minTapTnRow.name} (${minTapTnRow.progresiva}) con ${minTapTnRow.tapadaTn.toFixed(2)} m (${(minTapTnRow.tapadaTn * 100).toFixed(1)} cm), mientras que la máxima alcanza ${maxTapTnRow.tapadaTn.toFixed(2)} m (${(maxTapTnRow.tapadaTn * 100).toFixed(1)} cm) en ${maxTapTnRow.name}. Bajo el asfalto terminado la cobertura oscila entre ${Math.min(...rows.map((r) => r.tapadaAsf)).toFixed(2)} m y ${Math.max(...rows.map((r) => r.tapadaAsf)).toFixed(2)} m.`,
  ];

  if (lowTapRows.length > 0) {
    lines.push(
      `4. ⚠️ ALERTA DE TAPADA PROVISORIA: En ${lowTapRows.map((r) => `${r.name} (${(r.tapadaTn * 100).toFixed(1)} cm vs TN, pero ${(r.tapadaSub * 100).toFixed(1)} cm bajo Sub-rasante y ${(r.tapadaAsf * 100).toFixed(1)} cm bajo Asfalto)`).join('; ')} la tapada respecto al terreno natural actual queda por debajo del mínimo de ${calc.minTapadaCm} cm. Se recomienda restringir el tránsito pesado sobre la zanja en ese sector hasta completar el terraplén y paquete estructural.`
    );
  } else {
    lines.push(
      `4. CONTROL DE TAPADA MÍNIMA: Todas las cámaras cumplen con la tapada mínima exigida de ${calc.minTapadaCm} cm respecto al Terreno Natural.`
    );
  }

  if (deepRows.length > 0) {
    lines.push(
      `5. ⚠️ SEGURIDAD EN EXCAVACIÓN PROFUNDA: La profundidad máxima de excavación desde TN hasta Fondo de Zanja alcanza ${maxExcavRow.excavTnZanja.toFixed(3)} m en ${maxExcavRow.name} (${maxExcavRow.progresiva}). En los sectores que superan 2.50 m (${deepRows.map((r) => `${r.name}: ${r.excavTnZanja.toFixed(2)}m`).join(', ')}) se recomienda prever talud de seguridad o entibamiento reglamentario.`
    );
  }

  lines.push(
    `6. REPLANTEO EN ZANJA Y CÓMPUTO DE CAÑOS: Para caños de ${pipeLen.toFixed(1)} m de longitud se estiman ${cantCanos} unidades (${(calc.dh / pipeLen).toFixed(2)} caños teóricos). Se replantearán 3 estacas por caño (Inicio, Centro y Fin) controlando secuencialmente: 1º Fondo de Zanja (excavadora), 2º Base Exterior sobre cama compactada de ${calc.beddingCm} cm, y 3º Solera interior (control de pendiente con mira dentro del caño).`
  );

  return lines.join('\n\n');
}

function generatePipeLineTechnicalReportPdf() {
  const calc = plState.computedRecord;
  if (!calc || !calc.rows) return;
  const folder = getActiveFolder();
  const folderName = folder ? folder.name : 'Trabajo General';

  const obra = document.getElementById('plRepObra').value.trim() || calc.label;
  const responsable = document.getElementById('plRepResponsable').value.trim() || 'Responsable de Topografía';
  const inspector = document.getElementById('plRepInspector').value.trim() || 'Inspección de Obra';
  const equipo = document.getElementById('plRepEquipo').value.trim() || 'Nivel Óptico / Estación Total';
  const obsText = document.getElementById('plRepAutoObs').value.trim() || buildPlAutoObservations(calc);
  const extraNotes = document.getElementById('plRepExtraNotes').value.trim();
  const incChart = document.getElementById('plRepIncludeChart').checked;
  const incGuide = document.getElementById('plRepIncludeGuide').checked;
  const incStakesSum = document.getElementById('plRepIncludeStakesSummary').checked;

  const pipeLen = Math.max(0.5, parseFloat(document.getElementById('plStakePipeLen').value) || 6.0);
  const cantCanos = Math.ceil(calc.dh / pipeLen);
  const first = calc.rows[0];
  const last = calc.rows[calc.rows.length - 1];

  let chartHtml = '';
  if (incChart) {
    const tempSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    drawPlProfileSvg(calc, tempSvg);
    chartHtml = `
      <div class="sec-title">3. Plano Longitudinal del Colector y Guitarra Topográfica</div>
      <div class="svg-box"><svg viewBox="0 0 1160 575" width="100%" height="325">${adaptSvgForLightPdf(tempSvg.innerHTML)}</svg></div>
    `;
  }

  let guideHtml = '';
  if (incGuide) {
    const targetLvl = document.getElementById('plStakeTargetLevel').value;
    guideHtml = `
      <div class="sec-title">4. Esquema Guía de Replanteo en Zanja y Cámara (1º Fondo Zanja → 2º Base/Cama → 3º Solera)</div>
      <div class="svg-box"><svg viewBox="0 0 960 320" width="100%" height="205">${adaptSvgForLightPdf(buildPlTrenchGuideSvg(calc.diamMm, calc.wallMm, calc.beddingCm, targetLvl))}</svg></div>
    `;
  }

  const tempTable = document.createElement('div');
  renderPlDetailTable(calc, tempTable);

  const obsHtml = obsText
    .split(/\n+/)
    .filter((l) => l.trim())
    .map((p) => `<p style="margin:0 0 7px; line-height:1.45;">${escapeHtml(p)}</p>`)
    .join('');

  const extraHtml = extraNotes
    ? `<div class="notes-box"><strong>Notas Adicionales de Campo:</strong><br/>${escapeHtml(extraNotes).replace(/\n/g, '<br/>')}</div>`
    : '';

  const printWin = window.open('', '_blank', 'width=1180,height=880');
  if (!printWin) {
    alert('Por favor permití las ventanas emergentes para generar el Informe PDF.');
    return;
  }

  printWin.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <title>Informe Tecnico Topografico - ${escapeHtml(obra)}</title>
      <style>
        * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
        @page { size: A4 landscape; margin: 10mm; }
        body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; background: #ffffff; margin: 0; padding: 12px; font-size: 10.5px; }
        .top-banner { border: 2.5px solid #0f172a; border-left: 10px solid #b45309; background: #fef3c7; border-radius: 6px; padding: 10px 14px; margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center; }
        .top-banner h1 { margin: 0; font-size: 17px; color: #0f172a; }
        .meta-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 10px; }
        .m-box { border: 1px solid #475569; border-radius: 5px; padding: 6px 9px; background: #f8fafc; }
        .m-box .lbl { font-size: 8.5px; text-transform: uppercase; color: #334155; font-weight: 800; display: block; }
        .m-box .val { font-size: 11px; font-weight: 800; color: #0f172a; }
        .sec-title { font-size: 12px; font-weight: 900; text-transform: uppercase; color: #0f172a; border-bottom: 2px solid #b45309; padding-bottom: 3px; margin: 12px 0 7px; }
        .obs-box { border: 1.5px solid #475569; border-radius: 6px; padding: 10px 12px; background: #ffffff; font-size: 10.2px; }
        .notes-box { margin-top: 8px; border: 1.5px dashed #b45309; background: #fffbeb; border-radius: 6px; padding: 8px 11px; font-size: 10px; }
        .svg-box { border: 1.5px solid #475569; border-radius: 6px; padding: 5px; background: #ffffff; text-align: center; margin-bottom: 8px; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 8px; }
        th, td { border: 1px solid #475569; padding: 4px 5px; font-size: 8.8px; color: #0f172a; text-align: center; }
        th { background: #e2e8f0; color: #0f172a !important; font-weight: 800; text-transform: uppercase; font-size: 7.8px; }
        tr:nth-child(even) td { background: #f8fafc; }
        .cota-val-strong { font-weight: 800; color: #0f172a !important; }
        .pl-lomo { color: #0c4a6e !important; font-weight: 800; }
        .pl-tap-ok { color: #065f46 !important; font-weight: 800; }
        .pl-tap-warn { color: #991b1b !important; font-weight: 800; background: #fee2e2 !important; }
        .pl-tap-asf { color: #9a3412 !important; font-weight: 800; }
        .pl-excav { color: #991b1b !important; font-weight: 800; }
        .signs-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-top: 26px; padding-top: 10px; }
        .sign-box { text-align: center; }
        .sign-line { border-top: 1.5px solid #0f172a; margin: 34px 40px 6px; }
        .no-print-bar { margin-bottom: 10px; padding: 9px; background: #fffbeb; border: 1px solid #b45309; border-radius: 6px; display: flex; justify-content: space-between; align-items: center; }
        .btn-print { background: #b45309; color: #ffffff; border: none; padding: 7px 15px; border-radius: 6px; font-weight: bold; cursor: pointer; }
        @media print { .no-print-bar { display: none !important; } body { padding: 0; } }
      </style>
    </head>
    <body>
      <div class="no-print-bar">
        <span>📋 <strong>Informe Técnico Topográfico de Obra listo para imprimir o guardar en PDF.</strong></span>
        <button class="btn-print" onclick="window.print()">🖨️ Guardar Informe en PDF / Imprimir</button>
      </div>

      <div class="top-banner">
        <div>
          <div style="font-size:9px; font-weight:800; color:#9a3412; text-transform:uppercase;">TOPITO — INFORME TÉCNICO TOPOGRÁFICO DE OBRA</div>
          <h1>${escapeHtml(obra)}</h1>
          <div style="font-size:10px; margin-top:2px;">Carpeta: <strong>${escapeHtml(folderName)}</strong> &nbsp;|&nbsp; Colector: <strong>${escapeHtml(calc.label)}</strong></div>
        </div>
        <div style="text-align:right; font-size:10px;">
          <div><strong>Fecha:</strong> ${escapeHtml(calc.timestamp)}</div>
          <div><strong>Tramo:</strong> ${first.progresiva} → ${last.progresiva} (${calc.dh.toFixed(2)} m)</div>
        </div>
      </div>

      <div class="meta-grid">
        <div class="m-box"><span class="lbl">Responsable / Topógrafo</span><span class="val">${escapeHtml(responsable)}</span></div>
        <div class="m-box"><span class="lbl">Inspección / Dirección</span><span class="val">${escapeHtml(inspector)}</span></div>
        <div class="m-box"><span class="lbl">Instrumental</span><span class="val">${escapeHtml(equipo)}</span></div>
        <div class="m-box"><span class="lbl">Conducto y Cómputo</span><span class="val">Ø ${calc.diamMm} mm | ${calc.rows.length} cám.${incStakesSum ? ` | ~${cantCanos} caños de ${pipeLen}m` : ''}</span></div>
      </div>

      <div class="sec-title">1. Observaciones Técnicas, Alertas y Criterios de Obra</div>
      <div class="obs-box">
        ${obsHtml}
        ${extraHtml}
      </div>

      <div class="sec-title">2. Planilla Resumen de Cámaras, Cotas, Tapadas y Excavaciones</div>
      ${tempTable.innerHTML}

      <div style="page-break-before: always;">
        ${chartHtml}
        ${guideHtml}
        <div class="signs-grid">
          <div class="sign-box">
            <div class="sign-line"></div>
            <strong>${escapeHtml(responsable)}</strong><br/>
            <span style="font-size:9px; color:#334155;">Topografía / Responsable Técnico</span>
          </div>
          <div class="sign-box">
            <div class="sign-line"></div>
            <strong>${escapeHtml(inspector)}</strong><br/>
            <span style="font-size:9px; color:#334155;">Inspección de Obra / Conforme</span>
          </div>
        </div>
      </div>

      <script>window.onload = function() { setTimeout(function() { window.print(); }, 350); };</script>
    </body>
    </html>
  `);
  printWin.document.close();
}

function formatProgresiva(meters) {
  const km = Math.floor(meters / 1000);
  const rem = (meters % 1000).toFixed(2).padStart(6, '0');
  return `${km}+${rem}`;
}

function drawSlopeSvg(calc, svgElement) {
  const svg = svgElement || document.getElementById('slopeSvg');
  if (!svg) return;

  if (!calc) {
    svg.innerHTML = `
      <line x1="50" y1="125" x2="370" y2="125" stroke="#475569" stroke-width="2" stroke-dasharray="5,5" />
      <text x="210" y="95" text-anchor="middle" fill="#64748b" font-size="13">
        Ingresá las cotas, distancia e intervalo para visualizar el perfil
      </text>
    `;
    return;
  }

  const x1 = 65;
  const x2 = 355;
  let y1 = 95;
  let y2 = 95;

  if (calc.desnivel > 0) {
    y1 = 130;
    y2 = 50;
  } else if (calc.desnivel < 0) {
    y1 = 50;
    y2 = 130;
  }

  const strokeColor = calc.desnivel > 0 ? '#10b981' : calc.desnivel < 0 ? '#ef4444' : '#38bdf8';
  const sign = calc.desnivel > 0 ? '+' : '';
  const intervalo = calc.intervalo || 10;
  const dzInt = calc.desnivelPorIntervalo !== undefined ? calc.desnivelPorIntervalo : (calc.desnivel / calc.dh) * intervalo;

  svg.innerHTML = `
    <!-- Línea horizontal de referencia (Distancia Horizontal) -->
    <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y1}" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,4" />
    <!-- Línea vertical de desnivel -->
    <line x1="${x2}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3,3" />
    <!-- Línea de pendiente del terreno -->
    <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${strokeColor}" stroke-width="3.5" />

    <!-- Puntos inicial y final -->
    <circle cx="${x1}" cy="${y1}" r="5.5" fill="#f59e0b" />
    <circle cx="${x2}" cy="${y2}" r="5.5" fill="#f59e0b" />

    <!-- Etiquetas de cotas -->
    <text x="${x1}" y="${y1 + 22}" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="bold">
      Z₁: ${calc.z1.toFixed(3)} m
    </text>
    <text x="${x2}" y="${y2 - 12}" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="bold">
      Z₂: ${calc.z2.toFixed(3)} m
    </text>

    <!-- Etiqueta Distancia Horizontal e Intervalo -->
    <text x="${(x1 + x2) / 2}" y="${Math.max(y1, y2) + 32}" text-anchor="middle" fill="#94a3b8" font-size="11.5">
      Dₕ = ${calc.dh.toFixed(2)} m  |  Cada ${intervalo.toFixed(2)} m: ${sign}${dzInt.toFixed(3)} m
    </text>

    <!-- Etiqueta Pendiente y Desnivel -->
    <text x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 - 10}" text-anchor="middle" fill="${strokeColor}" font-size="12.5" font-weight="bold">
      ${sign}${calc.pendientePct.toFixed(2)}% (ΔZ = ${sign}${calc.desnivel.toFixed(3)} m)
    </text>
  `;
}

// -------------------- Tabla de Registros Guardados y Modal de Ficha Completa --------------------
function ensureCompleteRecord(r) {
  if (r.procedureSteps && r.progresivas) return r;
  const intervalo = r.intervalo || 10;
  const rebuilt = buildProcedureAndProgresivas(
    r.z1,
    r.z2,
    r.dh,
    intervalo,
    r.label,
    r.cotasPuntuales || []
  );
  rebuilt.id = r.id;
  rebuilt.timestamp = r.timestamp;
  return rebuilt;
}

function renderRecordsTable(container, records, folderId, onUpdate) {
  if (!records || records.length === 0) {
    container.innerHTML = `<p class="muted">No hay cálculos guardados en esta carpeta todavía.</p>`;
    return;
  }

  container.innerHTML = `
    <div class="records-table-wrapper">
      <table class="records-table">
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Tarea</th>
            <th>Tramo</th>
            <th>Cotas (Z₁ → Z₂)</th>
            <th>Dist. (Dₕ)</th>
            <th>Desnivel (ΔZ)</th>
            <th>Pendiente (%)</th>
            <th>Pendiente por Intervalo</th>
            <th>Cotas Calc.</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${records
            .map((rawRec) => {
              const r = ensureCompleteRecord(rawRec);
              const sign = r.desnivel > 0 ? '+' : '';
              const totalCotas = (r.progresivas ? r.progresivas.length : 0) + (r.cotasPuntuales ? r.cotasPuntuales.length : 0);
              return `
                <tr>
                  <td>${escapeHtml(r.timestamp)}</td>
                  <td><span class="badge">${escapeHtml(r.taskType || 'Pendiente con Cotas')}</span></td>
                  <td><strong>${escapeHtml(r.label)}</strong></td>
                  <td>${r.z1.toFixed(3)} m → ${r.z2.toFixed(3)} m</td>
                  <td>${r.dh.toFixed(2)} m</td>
                  <td>${sign}${r.desnivel.toFixed(3)} m</td>
                  <td><strong style="color:var(--primary);">${sign}${r.pendientePct.toFixed(2)} %</strong></td>
                  <td style="color:var(--accent-blue);">
                    Cada ${r.intervalo.toFixed(2)} m: <strong>${sign}${r.desnivelPorIntervalo.toFixed(3)} m</strong>
                  </td>
                  <td><span class="badge">${totalCotas} cotas</span></td>
                  <td>
                    <div class="record-actions-cell">
                      <button class="btn btn-primary btn-sm" data-view-rec="${r.id}" title="Ver procedimiento completo y todas las cotas calculadas">
                        👁️ Ver Todo
                      </button>
                      <button class="btn-delete-folder" data-del-rec="${r.id}" title="Borrar registro">✕</button>
                    </div>
                  </td>
                </tr>
              `;
            })
            .join('')}
        </tbody>
      </table>
    </div>
  `;

  // Evento Ver Ficha Completa
  container.querySelectorAll('[data-view-rec]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const recId = btn.getAttribute('data-view-rec');
      const folder = state.folders.find((f) => f.id === folderId);
      if (!folder) return;
      const found = (folder.records || []).find((r) => r.id === recId);
      if (!found) return;
      openRecordModal(ensureCompleteRecord(found));
    });
  });

  // Evento Eliminar Registro
  container.querySelectorAll('[data-del-rec]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const recId = btn.getAttribute('data-del-rec');
      const folder = state.folders.find((f) => f.id === folderId);
      if (!folder) return;
      if (confirm('¿Eliminar este cálculo guardado de la carpeta?')) {
        folder.records = (folder.records || []).filter((r) => r.id !== recId);
        saveFolders();
        if (onUpdate) onUpdate();
      }
    });
  });
}

function openRecordModal(calc) {
  state.modalRecord = calc;
  const modal = document.getElementById('recordDetailModal');
  document.getElementById('modalTaskBadge').textContent = calc.taskType || 'Pendiente con Cotas';
  document.getElementById('modalRecordTitle').textContent = calc.label;

  const body = document.getElementById('modalRecordBody');

  if (calc.taskType === 'Cámaras y Caños') {
    const last = calc.rows ? calc.rows[calc.rows.length - 1] : null;
    document.getElementById('modalRecordMeta').textContent = `Guardado el ${calc.timestamp}  •  Caño Ø ${calc.diamMm} mm  |  Longitud: ${calc.dh.toFixed(2)} m${last ? `  |  Tapada Final TN: ${(last.tapadaTn * 100).toFixed(1)} cm` : ''}`;
    body.innerHTML = `
      <div class="profile-preview" style="margin-bottom:0; overflow-x:auto;">
        <svg id="modalSlopeSvg" viewBox="0 0 1060 510" width="100%" height="320" style="min-width:720px;"></svg>
      </div>
      <div>
        <h4 style="margin-bottom:0.5rem; color:var(--primary);">Planilla de Cámaras, Caños y Tapadas</h4>
        <div id="modalCotasContainer" class="records-table-wrapper"></div>
      </div>
    `;
    drawPlProfileSvg(calc, document.getElementById('modalSlopeSvg'));
    renderPlDetailTable(calc, document.getElementById('modalCotasContainer'));
    modal.classList.remove('hidden');
    return;
  }

  if (calc.taskType === 'Taludes y Sobreanchos') {
    document.getElementById('modalRecordMeta').textContent = `Guardado el ${calc.timestamp}  •  Pie Izq: −${calc.left.xPie.toFixed(2)} m | Pie Der: +${calc.right.xPie.toFixed(2)} m | Ocupación: ${calc.anchoTotalPieAPie.toFixed(2)} m`;
    body.innerHTML = `
      <div class="profile-preview" style="margin-bottom:0; overflow-x:auto;">
        <svg id="modalSlopeSvg" viewBox="0 0 980 430" width="100%" height="280" style="min-width:680px;"></svg>
      </div>
      <div>
        <h4 style="margin-bottom:0.5rem; color:var(--primary);">Sobreanchos por Capa</h4>
        <div id="modalProcContainer" class="records-table-wrapper"></div>
      </div>
      <div>
        <h4 style="margin-bottom:0.5rem; color:var(--primary);">Estacas de Replanteo</h4>
        <div id="modalCotasContainer" class="records-table-wrapper"></div>
      </div>
    `;
    drawTrProfileSvg(calc, document.getElementById('modalSlopeSvg'));
    renderTrOverwidthTable(calc, document.getElementById('modalProcContainer'));
    renderTrStakesTable(calc, document.getElementById('modalCotasContainer'));
    modal.classList.remove('hidden');
    return;
  }

  if (calc.taskType === 'Puntos .TXT (Paquete)') {
    document.getElementById('modalRecordMeta').textContent = `Guardado el ${calc.timestamp}  •  ${calc.points ? calc.points.length : 0} puntos  |  Espesor Paquete: ${(calc.totalThicknessCm || 0).toFixed(1)} cm  |  ${calc.interfaces ? calc.interfaces.length : 0} archivos .TXT`;
    body.innerHTML = `
      <div class="profile-preview" style="margin-bottom:0;">
        <svg id="modalSlopeSvg" viewBox="0 0 500 220" width="100%" height="220"></svg>
      </div>
      <div>
        <h4 style="margin-bottom:0.5rem; color:var(--primary);">Resumen de Puntos Cargados</h4>
        <div id="modalProcContainer"></div>
      </div>
    `;
    drawTxtPlanSvg(calc.points || [], document.getElementById('modalSlopeSvg'));
    renderProcedureSteps(calc, document.getElementById('modalProcContainer'));
    modal.classList.remove('hidden');
    return;
  }

  if (calc.taskType === 'Perfil Longitudinal') {
    const sProy = calc.pendientePct >= 0 ? '+' : '';
    document.getElementById('modalRecordMeta').textContent = `Guardado el ${calc.timestamp}  •  Longitud: ${calc.dh.toFixed(2)} m (${calc.rows ? calc.rows.length : 0} estaciones)  |  Pend. Asfalto: ${sProy}${calc.pendientePct.toFixed(2)}%`;

    body.innerHTML = `
      <div class="metrics-grid" style="grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); margin-bottom:0;">
        <div class="metric-box highlight">
          <span class="metric-label">Longitud Total</span>
          <span class="metric-value">${calc.dh.toFixed(2)} m</span>
        </div>
        <div class="metric-box highlight">
          <span class="metric-label">Pend. Media Asfalto</span>
          <span class="metric-value">${sProy}${calc.pendientePct.toFixed(2)} %</span>
        </div>
        <div class="metric-box highlight-blue">
          <span class="metric-label">Pend. Media Caño</span>
          <span class="metric-value">${calc.avgSlopePipe !== null && calc.avgSlopePipe !== undefined ? (calc.avgSlopePipe >= 0 ? '+' : '') + calc.avgSlopePipe.toFixed(2) + ' %' : '—'}</span>
        </div>
        <div class="metric-box highlight-blue">
          <span class="metric-label">Tapada Mínima Caño</span>
          <span class="metric-value">${calc.minTapada !== null && calc.minTapada !== undefined ? calc.minTapada.toFixed(3) + ' m' : '—'}</span>
        </div>
      </div>

      <div class="profile-preview" style="margin-bottom:0; overflow-x:auto;">
        <svg id="modalSlopeSvg" viewBox="0 0 1120 565" width="100%" height="340" style="min-width:740px;"></svg>
      </div>

      <div>
        <h4 style="margin-bottom:0.65rem; color:var(--primary);">Planilla del Perfil Longitudinal</h4>
        <div id="modalCotasContainer" class="records-table-wrapper"></div>
      </div>
    `;

    drawLpProfileSvg(calc, document.getElementById('modalSlopeSvg'));
    renderLpDetailTable(calc, document.getElementById('modalCotasContainer'));
    modal.classList.remove('hidden');
    return;
  }

  if (calc.taskType === 'Cota a cierta Distancia') {
    document.getElementById('modalRecordMeta').textContent = `Guardado el ${calc.timestamp}  •  Z₁: ${calc.z1.toFixed(3)} m → Z₂: ${calc.z2.toFixed(3)} m (D = ${calc.dh.toFixed(2)} m)  |  Distancia buscada: a ${calc.distFromZ1.toFixed(2)} m → Cota Zₓ = ${calc.cotaBuscada.toFixed(3)} m`;
    const sTot = calc.desnivel >= 0 ? '+' : '';
    const sParc = calc.desnivelParcial >= 0 ? '+' : '';

    body.innerHTML = `
      <div class="metrics-grid" style="grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); margin-bottom:0;">
        <div class="metric-box highlight">
          <span class="metric-label">🎯 Cota a ${calc.distFromZ1.toFixed(2)} m (Zₓ)</span>
          <span class="metric-value">${calc.cotaBuscada.toFixed(3)} m</span>
        </div>
        <div class="metric-box highlight-blue">
          <span class="metric-label">Desnivel Parcial (ΔZₓ)</span>
          <span class="metric-value">${sParc}${calc.desnivelParcial.toFixed(3)} m</span>
        </div>
        <div class="metric-box">
          <span class="metric-label">Cotas Extremos (Z₁ → Z₂)</span>
          <span class="metric-value" style="font-size:1rem;">${calc.z1.toFixed(3)} → ${calc.z2.toFixed(3)} m</span>
        </div>
        <div class="metric-box">
          <span class="metric-label">Pendiente (%)</span>
          <span class="metric-value">${sTot}${calc.pendientePct.toFixed(2)} %</span>
        </div>
      </div>

      <div class="profile-preview" style="margin-bottom:0;">
        <svg id="modalSlopeSvg" viewBox="0 0 500 220" width="100%" height="220"></svg>
      </div>

      <div>
        <h4 style="margin-bottom:0.65rem; color:var(--primary);">Procedimiento Matemático Paso a Paso</h4>
        <div id="modalProcContainer"></div>
      </div>

      <div id="modalCotasContainer"></div>
    `;

    drawIcProfileSvg(calc, document.getElementById('modalSlopeSvg'));
    renderProcedureSteps(calc, document.getElementById('modalProcContainer'));
    renderIcPointsTable(calc, document.getElementById('modalCotasContainer'));
    modal.classList.remove('hidden');
    return;
  }

  if (calc.taskType === 'Perfil Transversal') {
    document.getElementById('modalRecordMeta').textContent = `Guardado el ${calc.timestamp}  •  Ancho Sección: ${calc.dh.toFixed(2)} m  |  Espesor Paquete: ${calc.totalThicknessCm.toFixed(1)} cm  |  Área Corte: ${calc.areaCorteM2.toFixed(3)} m²  |  Área Relleno: ${calc.areaRellenoM2.toFixed(3)} m²`;

    body.innerHTML = `
      <div class="metrics-grid" style="grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); margin-bottom:0;">
        <div class="metric-box highlight">
          <span class="metric-label">Cota Eje (TN → Proy.)</span>
          <span class="metric-value" style="font-size:1.05rem;">${calc.z1.toFixed(3)} → ${calc.z2.toFixed(3)} m</span>
        </div>
        <div class="metric-box highlight">
          <span class="metric-label">Espesor Total Paquete</span>
          <span class="metric-value">${calc.totalThicknessCm.toFixed(1)} cm (${calc.totalThicknessM.toFixed(3)} m)</span>
        </div>
        <div class="metric-box highlight-blue">
          <span class="metric-label">Área Corte / Excavación</span>
          <span class="metric-value" style="color:#f87171;">${calc.areaCorteM2.toFixed(3)} m²</span>
        </div>
        <div class="metric-box highlight-blue">
          <span class="metric-label">Área Relleno / Terraplén</span>
          <span class="metric-value" style="color:#34d399;">${calc.areaRellenoM2.toFixed(3)} m²</span>
        </div>
      </div>

      <div class="profile-preview" style="margin-bottom:0;">
        <svg id="modalSlopeSvg" viewBox="0 0 460 235" width="100%" height="235"></svg>
      </div>

      <div>
        <h4 style="margin-bottom:0.65rem; color:var(--primary);">Procedimiento Matemático Paso a Paso</h4>
        <div id="modalProcContainer"></div>
      </div>

      <div>
        <h4 style="margin-bottom:0.65rem; color:var(--primary);">Planilla del Perfil Transversal y Capas</h4>
        <div id="modalCotasContainer" class="records-table-wrapper"></div>
      </div>
    `;

    drawCsProfileSvg(calc, document.getElementById('modalSlopeSvg'));
    renderProcedureSteps(calc, document.getElementById('modalProcContainer'));
    renderCsMatrixTable(calc, document.getElementById('modalCotasContainer'));
    modal.classList.remove('hidden');
    return;
  }

  if (calc.taskType === 'Paquete Estructural y Cotas') {
    document.getElementById('modalRecordMeta').textContent = `Guardado el ${calc.timestamp}  •  Espesor Paquete: ${calc.totalThicknessCm.toFixed(1)} cm (${calc.totalThicknessM.toFixed(3)} m)  |  Distancia Dₕ: ${calc.dh.toFixed(2)} m  |  Intervalo: cada ${calc.intervalo.toFixed(2)} m`;
    const sign = calc.desnivel > 0 ? '+' : '';

    body.innerHTML = `
      <div class="metrics-grid" style="grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); margin-bottom:0;">
        <div class="metric-box highlight">
          <span class="metric-label">Pendiente (%)</span>
          <span class="metric-value">${sign}${calc.pendientePct.toFixed(2)} %</span>
        </div>
        <div class="metric-box highlight">
          <span class="metric-label">Espesor Total Paquete</span>
          <span class="metric-value">${calc.totalThicknessCm.toFixed(1)} cm (${calc.totalThicknessM.toFixed(3)} m)</span>
        </div>
        <div class="metric-box highlight-blue">
          <span class="metric-label">Pendiente cada ${calc.intervalo.toFixed(2)} m</span>
          <span class="metric-value">${sign}${calc.desnivelPorIntervalo.toFixed(3)} m</span>
        </div>
        <div class="metric-box highlight-blue">
          <span class="metric-label">Desnivel Total (ΔZ)</span>
          <span class="metric-value">${sign}${calc.desnivel.toFixed(3)} m</span>
        </div>
        <div class="metric-box">
          <span class="metric-label">Cotas Rasante</span>
          <span class="metric-value" style="font-size:1rem;">${calc.z1.toFixed(3)} → ${calc.z2.toFixed(3)} m</span>
        </div>
        <div class="metric-box">
          <span class="metric-label">Cotas Subrasante</span>
          <span class="metric-value" style="font-size:1rem;">${calc.z1Subrasante.toFixed(3)} → ${calc.z2Subrasante.toFixed(3)} m</span>
        </div>
      </div>

      <div class="profile-preview" style="margin-bottom:0;">
        <svg id="modalSlopeSvg" viewBox="0 0 420 210" width="100%" height="210"></svg>
      </div>

      <div>
        <h4 style="margin-bottom:0.65rem; color:var(--primary);">Procedimiento Matemático Paso a Paso</h4>
        <div id="modalProcContainer"></div>
      </div>

      <div>
        <h4 style="margin-bottom:0.65rem; color:var(--primary);">Tabla de Cotas Calculadas por Capa y Progresiva</h4>
        <div id="modalCotasContainer"></div>
      </div>
    `;

    drawSpLayersSvg(calc, document.getElementById('modalSlopeSvg'));
    renderProcedureSteps(calc, document.getElementById('modalProcContainer'));
    renderSpMatrixTable(calc, document.getElementById('modalCotasContainer'));
    modal.classList.remove('hidden');
    return;
  }

  if (calc.taskType === 'Inverso de Coordenadas (N, E)') {
    document.getElementById('modalRecordMeta').textContent = `Guardado el ${calc.timestamp}  •  ${calc.p1Name} (N: ${calc.n1.toFixed(3)}, E: ${calc.e1.toFixed(3)}) → ${calc.p2Name} (N: ${calc.n2.toFixed(3)}, E: ${calc.e2.toFixed(3)})`;
    const sN = calc.dN >= 0 ? '+' : '';
    const sE = calc.dE >= 0 ? '+' : '';

    body.innerHTML = `
      <div class="metrics-grid" style="grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); margin-bottom:0;">
        <div class="metric-box highlight">
          <span class="metric-label">Distancia Horizontal (Dₕ)</span>
          <span class="metric-value">${calc.dh.toFixed(3)} m</span>
        </div>
        <div class="metric-box highlight">
          <span class="metric-label">Acimut (${escapeHtml(calc.p1Name)} → ${escapeHtml(calc.p2Name)})</span>
          <span class="metric-value" style="font-size:1.15rem;">${calc.acimutDms}</span>
        </div>
        <div class="metric-box highlight-blue">
          <span class="metric-label">Rumbo y Cuadrante</span>
          <span class="metric-value" style="font-size:1.1rem;">${calc.rumboStr}</span>
        </div>
        <div class="metric-box highlight-blue">
          <span class="metric-label">Contra-Acimut</span>
          <span class="metric-value" style="font-size:1.1rem;">${calc.contraAcimutDms}</span>
        </div>
        <div class="metric-box">
          <span class="metric-label">Proyección Norte (ΔN)</span>
          <span class="metric-value">${sN}${calc.dN.toFixed(3)} m</span>
        </div>
        <div class="metric-box">
          <span class="metric-label">Proyección Este (ΔE)</span>
          <span class="metric-value">${sE}${calc.dE.toFixed(3)} m</span>
        </div>
      </div>

      <div class="profile-preview" style="margin-bottom:0;">
        <svg id="modalSlopeSvg" viewBox="0 0 420 190" width="100%" height="190"></svg>
      </div>

      <div>
        <h4 style="margin-bottom:0.65rem; color:var(--primary);">Procedimiento Matemático Paso a Paso</h4>
        <div id="modalProcContainer"></div>
      </div>

      <div id="modalCotasContainer"></div>
    `;

    drawInvPlanSvg(calc, document.getElementById('modalSlopeSvg'));
    renderProcedureSteps(calc, document.getElementById('modalProcContainer'));
    renderInvCoordTable(calc, document.getElementById('modalCotasContainer'));
    modal.classList.remove('hidden');
    return;
  }

  document.getElementById('modalRecordMeta').textContent = `Guardado el ${calc.timestamp}  •  Cota Inicial Z₁: ${calc.z1.toFixed(3)} m  |  Cota Final Z₂: ${calc.z2.toFixed(3)} m  |  Distancia Dₕ: ${calc.dh.toFixed(2)} m  |  Intervalo: cada ${calc.intervalo.toFixed(2)} m`;

  const sign = calc.desnivel > 0 ? '+' : '';

  body.innerHTML = `
    <!-- Resumen de resultados guardados -->
    <div class="metrics-grid" style="grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); margin-bottom:0;">
      <div class="metric-box highlight">
        <span class="metric-label">Pendiente (%)</span>
        <span class="metric-value">${sign}${calc.pendientePct.toFixed(2)} %</span>
      </div>
      <div class="metric-box highlight">
        <span class="metric-label">Desnivel Total (ΔZ)</span>
        <span class="metric-value">${sign}${calc.desnivel.toFixed(3)} m</span>
      </div>
      <div class="metric-box highlight-blue">
        <span class="metric-label">Pendiente cada ${calc.intervalo.toFixed(2)} m</span>
        <span class="metric-value">${sign}${calc.desnivelPorIntervalo.toFixed(3)} m (${sign}${(calc.desnivelPorIntervalo * 100).toFixed(1)} cm)</span>
      </div>
      <div class="metric-box highlight-blue">
        <span class="metric-label">Variación cada 1 metro</span>
        <span class="metric-value">${sign}${calc.pendienteUnitaria.toFixed(4)} m/m</span>
      </div>
      <div class="metric-box">
        <span class="metric-label">Ángulo (α)</span>
        <span class="metric-value">${calc.anguloDeg.toFixed(2)}°</span>
      </div>
      <div class="metric-box">
        <span class="metric-label">Distancia Inclinada</span>
        <span class="metric-value">${calc.distInclinada.toFixed(3)} m</span>
      </div>
    </div>

    <!-- Perfil gráfico -->
    <div class="profile-preview" style="margin-bottom:0;">
      <svg id="modalSlopeSvg" viewBox="0 0 420 175" width="100%" height="175"></svg>
    </div>

    <!-- Procedimiento Paso a Paso -->
    <div>
      <h4 style="margin-bottom:0.65rem; color:var(--primary);">Procedimiento Matemático Paso a Paso</h4>
      <div id="modalProcContainer"></div>
    </div>

    <!-- Tabla completa de cotas calculadas -->
    <div id="modalCotasContainer"></div>
  `;

  drawSlopeSvg(calc, document.getElementById('modalSlopeSvg'));
  renderProcedureSteps(calc, document.getElementById('modalProcContainer'));
  renderProgresivasSection(calc, document.getElementById('modalCotasContainer'), false);

  modal.classList.remove('hidden');
}

function closeRecordModal() {
  document.getElementById('recordDetailModal').classList.add('hidden');
  state.modalRecord = null;
}

// -------------------- Planilla de Nivelación de Terreno (PDF) --------------------
let activeLevelingCalc = null;

function ensureLevelingData(calc) {
  if (!calc.levelingData) {
    const pf = calc.z1;
    const lectAtras = 1.5;
    calc.levelingData = {
      puntoFijo: pf,
      lecturaAtras: lectAtras,
      planoVisual: pf + lectAtras,
      lecturasTerreno: {},
    };
  }
  return calc.levelingData;
}

function syncLevelingToStorage(calc) {
  const folder = getActiveFolder();
  if (!folder || !folder.records) return;
  const idx = folder.records.findIndex((r) => r.id === calc.id);
  if (idx >= 0) {
    folder.records[idx] = JSON.parse(JSON.stringify(calc));
    saveFolders();
  }
}

function openLevelingModal(calc) {
  activeLevelingCalc = ensureCompleteRecord(calc);
  const lvl = ensureLevelingData(activeLevelingCalc);

  document.getElementById('levelingModalTitle').textContent = `Planilla de Nivelación de Terreno — ${activeLevelingCalc.label}`;
  document.getElementById('lvlPuntoFijo').value = lvl.puntoFijo.toFixed(3);
  document.getElementById('lvlLecturaAtras').value = lvl.lecturaAtras.toFixed(3);
  document.getElementById('lvlPlanoVisual').value = lvl.planoVisual.toFixed(3);

  renderLevelingTable();
  document.getElementById('levelingSheetModal').classList.remove('hidden');
}

function closeLevelingModal() {
  document.getElementById('levelingSheetModal').classList.add('hidden');
}

function formatSubirBajarHtml(diffMeters, isVsPf = false) {
  const cm = diffMeters * 100;
  const suffix = isVsPf ? ' (vs PF)' : '';
  if (Math.abs(diffMeters) < 0.0005) {
    return `<span class="move-zero">▬ A NIVEL (0.000 m)${suffix}</span>`;
  } else if (diffMeters > 0) {
    return `<span class="move-up">▲ SUBIR +${diffMeters.toFixed(3)} m (+${cm.toFixed(1)} cm)${suffix}</span>`;
  } else {
    return `<span class="move-down">▼ BAJAR ${diffMeters.toFixed(3)} m (${cm.toFixed(1)} cm)${suffix}</span>`;
  }
}

function parseDecimalField(raw) {
  if (raw === undefined || raw === null) return NaN;
  const normalized = String(raw).trim().replace(',', '.');
  if (normalized === '' || normalized === '.' || normalized === '-' || normalized === '-.') return NaN;
  return parseFloat(normalized);
}

function renderLevelingTable() {
  if (!activeLevelingCalc) return;
  const calc = activeLevelingCalc;
  const lvl = ensureLevelingData(calc);
  const wrapper = document.getElementById('levelingTableWrapper');

  const pf = lvl.puntoFijo;
  const pv = lvl.planoVisual;

  wrapper.innerHTML = `
    <table class="records-table">
      <thead>
        <tr>
          <th>Progresiva</th>
          <th>Dist. [m]</th>
          <th>Valor Punto Fijo (PF)</th>
          <th>Plano Visual (PV)</th>
          <th>Cota Calculada (Proy.)</th>
          <th>Lect. Mira Proyecto<br/><small>(PV − Cota Calc.)</small></th>
          <th>Lect. Mira Terreno<br/><small>(Opcional en campo)</small></th>
          <th>Cota Terreno<br/><small>(PV − Lect. Terr.)</small></th>
          <th>Cuánto Subir (+) o Bajar (−) en Terreno</th>
        </tr>
      </thead>
      <tbody>
        ${calc.progresivas
          .map((row, idx) => {
            const lectMiraProy = pv - row.cota;
            const rawTerr = lvl.lecturasTerreno[idx];
            const parsedTerr = parseDecimalField(rawTerr);
            const hasTerr = !isNaN(parsedTerr);
            const cotaTerr = hasTerr ? pv - parsedTerr : null;
            // Si cargó lectura de terreno: Subir/Bajar = Cota Calculada - Cota Terreno.
            // Si aún no cargó lectura de terreno: muestra cuánto sube o baja la Cota Calculada respecto al Punto Fijo (o cota de arranque).
            const diff = hasTerr ? row.cota - cotaTerr : row.cota - pf;

            return `
              <tr>
                <td><strong>${row.progresiva}</strong></td>
                <td>${row.distancia.toFixed(2)} m</td>
                <td>${pf.toFixed(3)} m</td>
                <td style="color:var(--accent-blue); font-weight:700;">${pv.toFixed(3)} m</td>
                <td><strong style="color:var(--primary);">${row.cota.toFixed(3)} m</strong></td>
                <td><strong>${lectMiraProy.toFixed(3)} m</strong></td>
                <td>
                  <input
                    type="text"
                    inputmode="decimal"
                    autocomplete="off"
                    class="table-input"
                    data-terr-idx="${idx}"
                    placeholder="Ej: ${lectMiraProy.toFixed(3)}"
                    value="${rawTerr !== undefined ? escapeHtml(String(rawTerr)) : ''}"
                  />
                </td>
                <td id="cellCotaTerr_${idx}">${hasTerr ? `<strong>${cotaTerr.toFixed(3)} m</strong>` : '<span class="muted">—</span>'}</td>
                <td id="cellMove_${idx}">${formatSubirBajarHtml(diff, !hasTerr)}</td>
              </tr>
            `;
          })
          .join('')}
      </tbody>
    </table>
  `;

  wrapper.querySelectorAll('[data-terr-idx]').forEach((inp) => {
    inp.addEventListener('input', (e) => {
      const idx = parseInt(e.target.getAttribute('data-terr-idx'), 10);
      const rawVal = e.target.value;
      lvl.lecturasTerreno[idx] = rawVal.trim();
      syncLevelingToStorage(calc);

      // Actualizar SOLO las celdas calculadas de esta fila (sin destruir el input ni bloquear coma/punto)
      const row = calc.progresivas[idx];
      if (!row) return;
      const curPf = lvl.puntoFijo;
      const curPv = lvl.planoVisual;
      const parsed = parseDecimalField(rawVal);
      const hasVal = !isNaN(parsed);
      const cotaT = hasVal ? curPv - parsed : null;
      const diff = hasVal ? row.cota - cotaT : row.cota - curPf;

      const cotaCell = document.getElementById(`cellCotaTerr_${idx}`);
      const moveCell = document.getElementById(`cellMove_${idx}`);
      if (cotaCell) {
        cotaCell.innerHTML = hasVal ? `<strong>${cotaT.toFixed(3)} m</strong>` : '<span class="muted">—</span>';
      }
      if (moveCell) {
        moveCell.innerHTML = formatSubirBajarHtml(diff, !hasVal);
      }
    });
  });
}

function generateLevelingPdf() {
  if (!activeLevelingCalc) return;
  const calc = activeLevelingCalc;
  const lvl = ensureLevelingData(calc);
  const folder = getActiveFolder();
  const folderName = folder ? folder.name : 'Trabajo General';
  const pf = lvl.puntoFijo;
  const lectAtras = lvl.lecturaAtras;
  const pv = lvl.planoVisual;
  const sign = calc.desnivel > 0 ? '+' : '';

  const rowsHtml = calc.progresivas
    .map((row, idx) => {
      const lectMiraProy = pv - row.cota;
      const rawTerr = lvl.lecturasTerreno[idx];
      const lectTerrVal = parseDecimalField(rawTerr);
      const hasTerr = !isNaN(lectTerrVal);
      const lectTerr = hasTerr ? lectTerrVal : null;
      const cotaTerr = hasTerr ? pv - lectTerr : null;
      const diff = hasTerr ? row.cota - cotaTerr : row.cota - pf;
      const cm = diff * 100;

      let accionTexto = '';
      let colorStyle = '#0284c7';
      if (Math.abs(diff) < 0.0005) {
        accionTexto = `A NIVEL (0.000 m)`;
      } else if (diff > 0) {
        colorStyle = '#059669';
        accionTexto = `SUBIR +${diff.toFixed(3)} m (+${cm.toFixed(1)} cm)${!hasTerr ? ' [vs PF]' : ''}`;
      } else {
        colorStyle = '#dc2626';
        accionTexto = `BAJAR ${diff.toFixed(3)} m (${cm.toFixed(1)} cm)${!hasTerr ? ' [vs PF]' : ''}`;
      }

      return `
        <tr>
          <td style="text-align:center;">${row.nro}</td>
          <td><strong>${row.progresiva}</strong></td>
          <td style="text-align:right;">${row.distancia.toFixed(2)} m</td>
          <td style="text-align:right;">${pf.toFixed(3)} m</td>
          <td style="text-align:right; font-weight:bold;">${pv.toFixed(3)} m</td>
          <td style="text-align:right; font-weight:bold; background:#fef3c7;">${row.cota.toFixed(3)} m</td>
          <td style="text-align:right; font-weight:bold;">${lectMiraProy.toFixed(3)} m</td>
          <td style="text-align:right;">${hasTerr ? `${lectTerr.toFixed(3)} m` : '...........'}</td>
          <td style="text-align:right;">${hasTerr ? `${cotaTerr.toFixed(3)} m` : '...........'}</td>
          <td style="font-weight:bold; color:${colorStyle};">${accionTexto}</td>
        </tr>
      `;
    })
    .join('');

  const printWin = window.open('', '_blank', 'width=1050,height=800');
  if (!printWin) {
    alert('Por favor permití las ventanas emergentes para generar el PDF.');
    return;
  }

  const tipoPlanilla = calc.taskType || 'Replanteo de Cotas de Proyecto';
  const notaPlanilla = calc.levelingNote || '';

  printWin.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <title>Planilla Nivelacion - ${escapeHtml(tipoPlanilla)} - ${escapeHtml(calc.label)}</title>
      <style>
        * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
        @page { size: A4 landscape; margin: 12mm; }
        body {
          font-family: 'Segoe UI', Arial, sans-serif;
          color: #0f172a;
          margin: 0;
          padding: 15px;
          font-size: 12px;
        }
        .level-banner {
          background: #fef3c7;
          color: #0f172a;
          border: 2.5px solid #0f172a;
          border-left: 10px solid #b45309;
          border-radius: 6px;
          padding: 9px 14px;
          margin-bottom: 10px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }
        .level-banner .lb-tag {
          font-size: 9.5px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #9a3412;
          font-weight: 800;
          display: block;
        }
        .level-banner .lb-title {
          font-size: 16px;
          font-weight: 900;
          color: #0f172a;
        }
        .level-banner .lb-note {
          font-size: 10.5px;
          color: #1e293b;
          font-weight: 600;
          text-align: right;
          max-width: 45%;
        }
        .header-sheet {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          border-bottom: 3px solid #f59e0b;
          padding-bottom: 10px;
          margin-bottom: 14px;
        }
        .header-sheet h1 {
          margin: 0;
          font-size: 20px;
          color: #0f172a;
        }
        .header-sheet .sub {
          color: #475569;
          font-size: 12px;
          margin-top: 3px;
        }
        .summary-boxes {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 8px;
          margin-bottom: 14px;
        }
        .s-box {
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          padding: 7px 10px;
          background: #f8fafc;
        }
        .s-box .lbl {
          font-size: 10px;
          text-transform: uppercase;
          color: #64748b;
          display: block;
        }
        .s-box .val {
          font-size: 13.5px;
          font-weight: 700;
          color: #0f172a;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 6px;
        }
        th, td {
          border: 1px solid #94a3b8;
          padding: 6px 8px;
          font-size: 11.5px;
        }
        th {
          background: #e2e8f0;
          color: #0f172a;
          font-weight: 800;
          text-transform: uppercase;
          font-size: 10px;
          letter-spacing: 0.03em;
        }
        tr:nth-child(even) td {
          background: #f8fafc;
        }
        .footer-note {
          margin-top: 12px;
          font-size: 11px;
          color: #475569;
          display: flex;
          justify-content: space-between;
        }
        .no-print-bar {
          margin-bottom: 14px;
          padding: 10px;
          background: #fffbeb;
          border: 1px solid #f59e0b;
          border-radius: 6px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .btn-print {
          background: #f59e0b;
          color: #1c1917;
          border: none;
          padding: 8px 16px;
          border-radius: 6px;
          font-weight: bold;
          cursor: pointer;
          font-size: 13px;
        }
        @media print {
          .no-print-bar { display: none !important; }
          body { padding: 0; }
        }
      </style>
    </head>
    <body>
      <div class="no-print-bar">
        <span>📄 <strong>Vista previa de la Planilla de Nivelación.</strong> En la ventana de impresión elegí <strong>"Guardar como PDF"</strong> como destino.</span>
        <button class="btn-print" onclick="window.print()">🖨️ Guardar como PDF / Imprimir</button>
      </div>

      <div class="level-banner">
        <div>
          <span class="lb-tag">📌 ESTA PLANILLA DE NIVELACIÓN CORRESPONDE A:</span>
          <span class="lb-title">${escapeHtml(tipoPlanilla)}</span>
        </div>
        ${notaPlanilla ? `<div class="lb-note">💡 ${escapeHtml(notaPlanilla)}</div>` : ''}
      </div>
      ${
        calc.trenchGuideParams
          ? `<div style="border:1.5px solid #475569; border-radius:6px; padding:4px; margin-bottom:10px; text-align:center; background:#ffffff;">
               <svg viewBox="0 0 960 320" width="100%" height="190">${adaptSvgForLightPdf(
                 buildPlTrenchGuideSvg(
                   calc.trenchGuideParams.diamMm,
                   calc.trenchGuideParams.wallMm,
                   calc.trenchGuideParams.beddingCm,
                   calc.trenchGuideParams.targetLvl
                 )
               )}</svg>
             </div>`
          : ''
      }

      <div class="header-sheet">
        <div>
          <h1>TOPITO — PLANILLA DE NIVELACIÓN Y REPLANTEO DE TERRENO</h1>
          <div class="sub">Carpeta / Obra: <strong>${escapeHtml(folderName)}</strong> &nbsp;|&nbsp; Tramo: <strong>${escapeHtml(calc.label)}</strong></div>
        </div>
        <div style="text-align:right; font-size:11.5px;">
          <div><strong>Fecha:</strong> ${escapeHtml(calc.timestamp)}</div>
          <div><strong>Intervalo:</strong> cada ${calc.intervalo.toFixed(2)} m (${sign}${calc.desnivelPorIntervalo.toFixed(3)} m)</div>
        </div>
      </div>

      <div class="summary-boxes">
        <div class="s-box">
          <span class="lbl">Valor Punto Fijo (PF)</span>
          <span class="val">${pf.toFixed(3)} m</span>
        </div>
        <div class="s-box">
          <span class="lbl">Lectura Atrás (L+)</span>
          <span class="val">${lectAtras.toFixed(3)} m</span>
        </div>
        <div class="s-box" style="border-color:#0284c7; background:#f0f9ff;">
          <span class="lbl">Plano Visual (PV)</span>
          <span class="val" style="color:#0369a1;">${pv.toFixed(3)} m</span>
        </div>
        <div class="s-box">
          <span class="lbl">Cota Inicial → Final</span>
          <span class="val">${calc.z1.toFixed(3)} → ${calc.z2.toFixed(3)} m</span>
        </div>
        <div class="s-box">
          <span class="lbl">Distancia / Desnivel</span>
          <span class="val">${calc.dh.toFixed(2)} m / ${sign}${calc.desnivel.toFixed(3)} m</span>
        </div>
        <div class="s-box" style="border-color:#f59e0b; background:#fffbeb;">
          <span class="lbl">Pendiente (%)</span>
          <span class="val" style="color:#b45309;">${sign}${calc.pendientePct.toFixed(2)} %</span>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Progresiva</th>
            <th>Distancia</th>
            <th>Valor Punto Fijo (PF)</th>
            <th>Plano Visual (PV)</th>
            <th>Cota Calculada (Proy.)</th>
            <th>Lect. Mira Proyecto (PV - Cota)</th>
            <th>Lect. Mira Terreno</th>
            <th>Cota Terreno</th>
            <th>Subir (+) / Bajar (-) en el Terreno</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>

      <div class="footer-note">
        <span>Fórmulas: Plano Visual (PV) = Valor PF + Lectura Atrás  |  Lect. Mira Proyecto = PV − Cota Calculada  |  Subir (+) / Bajar (−) = Cota Calculada − Cota Terreno</span>
        <span>Generado con TOPITO</span>
      </div>

      <script>
        window.onload = function() {
          setTimeout(function() { window.print(); }, 350);
        };
      </script>
    </body>
    </html>
  `);
  printWin.document.close();
}

// -------------------- Exportación CSV (Excel) --------------------
function downloadCsv(filename, csvContent) {
  const safeName = filename.replace(/[^a-zA-Z0-9_\-\.]/g, '_');
  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = safeName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function exportSingleCalculationCsv(calc) {
  const r = ensureCompleteRecord(calc);
  const lines = [
    'FICHA DE CALCULO TOPOGRAFICO - TOPITO',
    `Tramo;${r.label}`,
    `Fecha;${r.timestamp}`,
    `Cota Inicial Z1 [m];${r.z1.toFixed(3)}`,
    `Cota Final Z2 [m];${r.z2.toFixed(3)}`,
    `Distancia Horizontal Dh [m];${r.dh.toFixed(2)}`,
    `Intervalo elegido [m];${r.intervalo.toFixed(2)}`,
    `Desnivel Total [m];${r.desnivel.toFixed(3)}`,
    `Pendiente Porcentual [%];${r.pendientePct.toFixed(3)}`,
    `Pendiente cada ${r.intervalo.toFixed(2)} m [m];${r.desnivelPorIntervalo.toFixed(3)}`,
    `Variacion por 1 metro [m/m];${r.pendienteUnitaria.toFixed(5)}`,
    `Angulo [grados];${r.anguloDeg.toFixed(2)}`,
    `Distancia Inclinada [m];${r.distInclinada.toFixed(3)}`,
    '',
    'PROCEDIMIENTO PASO A PASO',
    'Paso;Formula Aplicada;Resultado',
    ...r.procedureSteps.map((s) => `"${s.title}";"${s.formula}";"${s.result}"`),
    '',
    'TABLA DE COTAS CALCULADAS POR INTERVALO',
    'Nro;Progresiva;Distancia_m;Tramo_Parcial_m;Pendiente_Tramo_m;Desnivel_Acumulado_m;Procedimiento;Cota_Calculada_m',
    ...r.progresivas.map((p) =>
      [
        p.nro,
        p.progresiva,
        p.distancia.toFixed(2),
        p.tramoParcial.toFixed(2),
        p.dzTramo.toFixed(3),
        p.dzAcumulado.toFixed(3),
        `"${p.operacion}"`,
        p.cota.toFixed(3),
      ].join(';')
    ),
  ];

  if (r.cotasPuntuales && r.cotasPuntuales.length > 0) {
    lines.push('');
    lines.push('COTAS PUNTUALES ADICIONALES');
    lines.push('Distancia_m;Desnivel_Parcial_m;Procedimiento;Cota_Calculada_m');
    r.cotasPuntuales.forEach((p) => {
      lines.push(
        [p.distancia.toFixed(2), p.deltaZ.toFixed(3), `"${p.operacion}"`, p.cota.toFixed(3)].join(';')
      );
    });
  }

  downloadCsv(`Topito_Ficha_${r.label}.csv`, lines.join('\r\n'));
}

function exportActiveFolderCsv() {
  const folder = getActiveFolder();
  if (!folder || !folder.records || folder.records.length === 0) {
    alert('No hay registros guardados en esta carpeta para exportar.');
    return;
  }

  const header = [
    'Fecha',
    'Tarea',
    'Tramo',
    'Cota_Inicial_Z1_m',
    'Cota_Final_Z2_m',
    'Distancia_Horizontal_m',
    'Intervalo_m',
    'Desnivel_Total_m',
    'Pendiente_Pct',
    'Pendiente_Por_Intervalo_m',
    'Variacion_Por_1m',
    'Angulo_Grados',
    'Distancia_Inclinada_m',
    'Cantidad_Cotas_Calculadas',
  ];

  const lines = [
    header.join(';'),
    ...folder.records.map((raw) => {
      const r = ensureCompleteRecord(raw);
      return [
        `"${r.timestamp}"`,
        `"${r.taskType || 'Pendiente con Cotas'}"`,
        `"${(r.label || '').replace(/"/g, '""')}"`,
        r.z1.toFixed(3),
        r.z2.toFixed(3),
        r.dh.toFixed(2),
        r.intervalo.toFixed(2),
        r.desnivel.toFixed(3),
        r.pendientePct.toFixed(2),
        r.desnivelPorIntervalo.toFixed(3),
        r.pendienteUnitaria.toFixed(5),
        r.anguloDeg.toFixed(2),
        r.distInclinada.toFixed(3),
        r.progresivas.length,
      ].join(';');
    }),
  ];

  downloadCsv(`Topito_${folder.name}.csv`, lines.join('\r\n'));
}

// -------------------- Utilidades --------------------
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function resetSlopeForm() {
  document.getElementById('formSlopeCalc').reset();
  document.getElementById('intervaloEstacas').value = '10';
  document.getElementById('calcError').classList.add('hidden');
  document.getElementById('resPendientePct').textContent = '—';
  document.getElementById('resDesnivel').textContent = '—';
  document.getElementById('labelPendienteIntervalo').textContent = 'Pendiente por Intervalo';
  document.getElementById('resPendienteIntervalo').textContent = '—';
  document.getElementById('resPendienteMetro').textContent = '—';
  document.getElementById('resAngulo').textContent = '—';
  document.getElementById('resDistInclinada').textContent = '—';
  const badge = document.getElementById('slopeDirectionBadge');
  badge.className = 'direction-badge neutral';
  badge.textContent = 'Sin calcular';
  document.getElementById('btnSaveCalculation').disabled = true;
  document.getElementById('btnCalcPuntual').disabled = true;
  document.getElementById('resPuntualBox').classList.add('hidden');
  document.getElementById('progresivasTableContainer').classList.add('hidden');
  state.lastCalculation = null;
  renderProcedureSteps(null, document.getElementById('procedureStepsContainer'));
  drawSlopeSvg(null);
}

// -------------------- Inicialización y Eventos --------------------
document.addEventListener('DOMContentLoaded', () => {
  loadFolders();
  navigateTo('home');

  // Ir al inicio desde el logo
  document.getElementById('brandHome').addEventListener('click', () => navigateTo('home'));

  // Mostrar / ocultar formulario de nueva carpeta
  const formNewFolder = document.getElementById('formNewFolder');
  document.getElementById('btnToggleNewFolder').addEventListener('click', () => {
    formNewFolder.classList.toggle('hidden');
    if (!formNewFolder.classList.contains('hidden')) {
      document.getElementById('folderName').focus();
    }
  });

  document.getElementById('btnCancelFolder').addEventListener('click', () => {
    formNewFolder.reset();
    formNewFolder.classList.add('hidden');
  });

  // Crear nueva carpeta
  formNewFolder.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('folderName').value.trim();
    const description = document.getElementById('folderDesc').value.trim();
    if (!name) return;

    const newFolder = {
      id: 'folder_' + Date.now(),
      name,
      description,
      createdAt: new Date().toLocaleDateString('es-AR'),
      records: [],
    };

    state.folders.unshift(newFolder);
    saveFolders();
    formNewFolder.reset();
    formNewFolder.classList.add('hidden');
    renderFoldersGrid();
  });

  // Botones de retroceso
  document.getElementById('btnBackToHome').addEventListener('click', () => navigateTo('home'));
  document.getElementById('btnBackToFolder').addEventListener('click', () =>
    navigateTo('folder', state.activeFolderId)
  );
  document.getElementById('btnBackToFolderFromFc').addEventListener('click', () =>
    navigateTo('folder', state.activeFolderId)
  );
  document.getElementById('btnBackToFolderFromGl').addEventListener('click', () =>
    navigateTo('folder', state.activeFolderId)
  );
  document.getElementById('btnBackToFolderFromInv').addEventListener('click', () =>
    navigateTo('folder', state.activeFolderId)
  );
  document.getElementById('btnBackToFolderFromSp').addEventListener('click', () =>
    navigateTo('folder', state.activeFolderId)
  );
  document.getElementById('btnBackToFolderFromCs').addEventListener('click', () =>
    navigateTo('folder', state.activeFolderId)
  );
  document.getElementById('btnBackToFolderFromIc').addEventListener('click', () =>
    navigateTo('folder', state.activeFolderId)
  );
  document.getElementById('btnBackToFolderFromLp').addEventListener('click', () =>
    navigateTo('folder', state.activeFolderId)
  );
  document.getElementById('btnBackToFolderFromTxt').addEventListener('click', () =>
    navigateTo('folder', state.activeFolderId)
  );
  document.getElementById('btnBackToFolderFromTr').addEventListener('click', () =>
    navigateTo('folder', state.activeFolderId)
  );
  document.getElementById('btnBackToFolderFromPl').addEventListener('click', () =>
    navigateTo('folder', state.activeFolderId)
  );

  // Abrir tarea 1: Cálculo de Pendiente con Cotas
  document.getElementById('taskSlopeCalc').addEventListener('click', () => {
    resetSlopeForm();
    navigateTo('slope', state.activeFolderId);
  });

  // Abrir tarea 2: Cálculo de Cota Final dada una Pendiente (%)
  document.getElementById('taskFinalCotaCalc').addEventListener('click', () => {
    resetFinalCotaForm();
    navigateTo('final-cota', state.activeFolderId);
  });

  // Abrir tarea 3: Nivelación Geométrica (Libreta de Nivel)
  document.getElementById('taskGeoLeveling').addEventListener('click', () => {
    resetGeoLevelingForm();
    navigateTo('geo-leveling', state.activeFolderId);
  });

  // Abrir tarea 4: Cálculo Inverso de Coordenadas (N, E / X, Y)
  document.getElementById('taskInverseCoord').addEventListener('click', () => {
    resetInverseCoordForm();
    navigateTo('inverse-coord', state.activeFolderId);
  });

  // Abrir tarea 5: Cotas, Pendientes y Paquete Estructural
  document.getElementById('taskStructuralPkg').addEventListener('click', () => {
    updateSpModeFields();
    navigateTo('structural-pkg', state.activeFolderId);
  });

  // Abrir tarea 6: Perfiles Transversales
  document.getElementById('taskCrossSection').addEventListener('click', () => {
    navigateTo('cross-section', state.activeFolderId);
  });

  // Abrir tarea 7: Calcular Cota entre 2 Cotas a cierta Distancia
  document.getElementById('taskInterpCota').addEventListener('click', () => {
    resetInterpCotaForm();
    navigateTo('interp-cota', state.activeFolderId);
  });

  // Abrir tarea 8: Perfil Longitudinal
  document.getElementById('taskLongProfile').addEventListener('click', () => {
    navigateTo('long-profile', state.activeFolderId);
  });

  // Abrir tarea 9: Puntos .TXT y Paquete Estructural
  document.getElementById('taskTxtPoints').addEventListener('click', () => {
    navigateTo('txt-points', state.activeFolderId);
  });

  // Abrir tarea 10: Taludes de Ruta y Sobreanchos
  document.getElementById('taskTaludRuta').addEventListener('click', () => {
    navigateTo('talud-ruta', state.activeFolderId);
  });

  // Abrir tarea 11: Cálculo de Cámaras y Caños
  document.getElementById('taskPipeLine').addEventListener('click', () => {
    navigateTo('pipe-line', state.activeFolderId);
  });

  // Eventos de Cálculo de Cámaras y Caños
  document.getElementById('plPipeDiamMm').addEventListener('change', (e) => {
    const d = parseInt(e.target.value, 10) || 1200;
    document.getElementById('plPipeWallMm').value = getDefaultPipeWallMm(d);
    calculatePipeLine();
  });
  ['plLabel', 'plPipeWallMm', 'plBeddingCm', 'plPkgCm', 'plInitTapadaCm', 'plMinTapadaCm'].forEach((id) => {
    document.getElementById(id).addEventListener('input', calculatePipeLine);
  });
  ['plTapadaRef', 'plFlowDir'].forEach((id) => {
    document.getElementById(id).addEventListener('change', calculatePipeLine);
  });

  document.getElementById('btnAddPlChamber').addEventListener('click', () => {
    const nameInp = document.getElementById('plNewName');
    const distInp = document.getElementById('plNewDistSeg');
    const asfInp = document.getElementById('plNewAsfalto');
    const tnInp = document.getElementById('plNewTn');
    const slopeInp = document.getElementById('plNewSlopePct');
    const stepInp = document.getElementById('plNewStepCm');

    const prog = parseFloat(distInp.value);
    const asfalto = parseFloat(asfInp.value);
    const tn = parseFloat(tnInp.value);
    const slopePct = parseFloat(slopeInp.value);
    const stepCm = parseFloat(stepInp.value) || 0;
    const lastProg = plState.chambers.length > 0 ? plState.chambers[plState.chambers.length - 1].prog : 0;

    if (isNaN(prog) || prog <= lastProg || isNaN(asfalto) || isNaN(tn) || isNaN(slopePct)) {
      alert(`Ingresá una Progresiva Real mayor a ${lastProg.toFixed(2)} m, Cota Asfalto, Cota Terreno Natural y Pendiente (%).`);
      return;
    }

    plState.chambers.push({
      name: nameInp.value.trim() || `Cámara ${plState.chambers.length + 1}`,
      prog,
      asfalto,
      tn,
      slopePct: Math.abs(slopePct),
      stepCm: Math.max(0, stepCm),
    });
    nameInp.value = '';
    distInp.value = '';
    asfInp.value = '';
    tnInp.value = '';
    stepInp.value = '0';
    renderPlChambersInputs();
    calculatePipeLine();
  });

  document.getElementById('btnPlResetDefault').addEventListener('click', () => {
    plState.id = 'calc_' + Date.now();
    plState.chambers = JSON.parse(JSON.stringify(PL_DEFAULT_CHAMBERS));
    document.getElementById('plLabel').value = 'Colector Pluvial Ø 1200 mm por Cordón — 9 Cámaras (0+460.11 a 0+824.00)';
    document.getElementById('plPipeDiamMm').value = '1200';
    document.getElementById('plPipeWallMm').value = '100';
    document.getElementById('plBeddingCm').value = '15';
    document.getElementById('plPkgCm').value = '71';
    document.getElementById('plInitTapadaCm').value = '60';
    document.getElementById('plTapadaRef').value = 'tn';
    document.getElementById('plFlowDir').value = 'down';
    document.getElementById('plMinTapadaCm').value = '60';
    renderPlChambersInputs();
    calculatePipeLine();
  });

  document.getElementById('btnExportPlPdf').addEventListener('click', () =>
    generatePipeLinePdf(plState.computedRecord)
  );
  document.getElementById('plCsSelectChamber').addEventListener('change', renderPlSelectedCrossSection);
  document.getElementById('plCsHalfWidth').addEventListener('input', renderPlSelectedCrossSection);
  document.getElementById('plCsCrossSlopePct').addEventListener('input', renderPlSelectedCrossSection);
  document.getElementById('plCsPipePos').addEventListener('change', renderPlSelectedCrossSection);
  document.getElementById('btnPlCsPrev').addEventListener('click', () => {
    const sel = document.getElementById('plCsSelectChamber');
    const cur = parseInt(sel.value, 10) || 0;
    if (cur > 0) {
      sel.value = String(cur - 1);
      renderPlSelectedCrossSection();
    }
  });
  document.getElementById('btnPlCsNext').addEventListener('click', () => {
    const sel = document.getElementById('plCsSelectChamber');
    const cur = parseInt(sel.value, 10) || 0;
    if (cur < sel.options.length - 1) {
      sel.value = String(cur + 1);
      renderPlSelectedCrossSection();
    }
  });
  document.getElementById('btnExportPlCsOnePdf').addEventListener('click', () => generatePlCrossSectionPdf(false));
  document.getElementById('btnExportPlCsAllPdf').addEventListener('click', () => generatePlCrossSectionPdf(true));
  ['plStakePipeLen', 'plStakesPerPipe', 'plStakeTargetLevel', 'plStakeTramoFilter'].forEach((id) => {
    document.getElementById(id).addEventListener('change', renderPlStakesTable);
    if (id === 'plStakePipeLen') {
      document.getElementById(id).addEventListener('input', renderPlStakesTable);
    }
  });
  document.getElementById('btnPlStakesLevelingPdf').addEventListener('click', openPlStakesLevelingSheet);
  document.getElementById('btnPlStakesDirectPdf').addEventListener('click', generatePlStakesDirectPdf);
  document.getElementById('btnPlStakesCsv').addEventListener('click', exportPlStakesCsv);
  document.getElementById('plRepAutoObs').addEventListener('input', (e) => {
    e.target.dataset.userEdited = '1';
  });
  document.getElementById('btnPlRegenObs').addEventListener('click', () => {
    const obsArea = document.getElementById('plRepAutoObs');
    delete obsArea.dataset.userEdited;
    obsArea.value = buildPlAutoObservations(plState.computedRecord);
  });
  document.getElementById('btnPlGenerateReportPdf').addEventListener('click', generatePipeLineTechnicalReportPdf);
  document.getElementById('btnOpenPlLevelingSheet').addEventListener('click', () => {
    if (plState.computedRecord) openLevelingModal(plState.computedRecord);
  });
  document.getElementById('btnExportPlSingleCsv').addEventListener('click', () =>
    exportPipeLineCsv(plState.computedRecord)
  );
  document.getElementById('btnExportPlFolderCsv').addEventListener('click', exportActiveFolderCsv);

  document.getElementById('btnSavePipeLine').addEventListener('click', () => {
    const folder = getActiveFolder();
    if (!folder || !plState.computedRecord) return;
    folder.records = folder.records || [];
    const existingIdx = folder.records.findIndex((r) => r.id === plState.computedRecord.id);
    const snapshot = JSON.parse(JSON.stringify(plState.computedRecord));
    if (existingIdx >= 0) {
      folder.records[existingIdx] = snapshot;
    } else {
      folder.records.unshift(snapshot);
    }
    saveFolders();

    const btn = document.getElementById('btnSavePipeLine');
    btn.textContent = '✓ Cámaras y Caños guardados en la carpeta';
    setTimeout(() => {
      btn.textContent = '💾 Guardar Cálculo de Cámaras y Caños en la carpeta';
    }, 2000);

    renderRecordsTable(
      document.getElementById('plHistoryTable'),
      folder.records,
      folder.id,
      () => renderPipeLineView(folder)
    );
  });

  // Eventos de Taludes de Ruta y Sobreanchos
  document.getElementById('trTaludPresetIzq').addEventListener('change', (e) => {
    if (e.target.value !== 'custom') {
      document.getElementById('trTaludHIzq').value = e.target.value;
      calculateTaludRuta();
    }
  });
  document.getElementById('trTaludPresetDer').addEventListener('change', (e) => {
    if (e.target.value !== 'custom') {
      document.getElementById('trTaludHDer').value = e.target.value;
      calculateTaludRuta();
    }
  });
  document.getElementById('trTaludHIzq').addEventListener('input', () => {
    document.getElementById('trTaludPresetIzq').value = 'custom';
    calculateTaludRuta();
  });
  document.getElementById('trTaludHDer').addEventListener('input', () => {
    document.getElementById('trTaludPresetDer').value = 'custom';
    calculateTaludRuta();
  });

  [
    'trLabel',
    'trCotaEje',
    'trStakeStep',
    'trCalzIzq',
    'trBombIzq',
    'trBanqIzq',
    'trPendBanqIzq',
    'trSobreExtraIzq',
    'trTnIzq',
    'trTnSlopeIzq',
    'trCalzDer',
    'trBombDer',
    'trBanqDer',
    'trPendBanqDer',
    'trSobreExtraDer',
    'trTnDer',
    'trTnSlopeDer',
  ].forEach((id) => {
    document.getElementById(id).addEventListener('input', calculateTaludRuta);
  });
  document.getElementById('trApplyPkg').addEventListener('change', calculateTaludRuta);
  document.getElementById('btnCalcTaludRuta').addEventListener('click', calculateTaludRuta);

  document.getElementById('btnTrCopyLeftToRight').addEventListener('click', () => {
    document.getElementById('trCalzDer').value = document.getElementById('trCalzIzq').value;
    document.getElementById('trBombDer').value = document.getElementById('trBombIzq').value;
    document.getElementById('trBanqDer').value = document.getElementById('trBanqIzq').value;
    document.getElementById('trPendBanqDer').value = document.getElementById('trPendBanqIzq').value;
    document.getElementById('trSobreExtraDer').value = document.getElementById('trSobreExtraIzq').value;
    document.getElementById('trTaludPresetDer').value = document.getElementById('trTaludPresetIzq').value;
    document.getElementById('trTaludHDer').value = document.getElementById('trTaludHIzq').value;
    document.getElementById('trTnDer').value = document.getElementById('trTnIzq').value;
    document.getElementById('trTnSlopeDer').value = document.getElementById('trTnSlopeIzq').value;
    calculateTaludRuta();
  });

  document.getElementById('btnTrResetDefault').addEventListener('click', () => {
    document.getElementById('trLabel').value = 'Prog. 0+100.00 — Terraplén Ruta (Talud 1:2)';
    document.getElementById('trCotaEje').value = '273.500';
    document.getElementById('trStakeStep').value = '1.00';
    document.getElementById('trApplyPkg').checked = true;
    document.getElementById('trCalzIzq').value = '3.65';
    document.getElementById('trBombIzq').value = '-2.0';
    document.getElementById('trBanqIzq').value = '2.50';
    document.getElementById('trPendBanqIzq').value = '-4.0';
    document.getElementById('trSobreExtraIzq').value = '0.50';
    document.getElementById('trTaludPresetIzq').value = '2';
    document.getElementById('trTaludHIzq').value = '2.0';
    document.getElementById('trTnIzq').value = '271.800';
    document.getElementById('trTnSlopeIzq').value = '0';
    document.getElementById('trCalzDer').value = '3.65';
    document.getElementById('trBombDer').value = '-2.0';
    document.getElementById('trBanqDer').value = '2.50';
    document.getElementById('trPendBanqDer').value = '-4.0';
    document.getElementById('trSobreExtraDer').value = '0.50';
    document.getElementById('trTaludPresetDer').value = '2';
    document.getElementById('trTaludHDer').value = '2.0';
    document.getElementById('trTnDer').value = '272.100';
    document.getElementById('trTnSlopeDer').value = '0';
    trState.id = 'calc_' + Date.now();
    calculateTaludRuta();
  });

  document.getElementById('btnExportTrPdf').addEventListener('click', () =>
    generateTaludRutaPdf(trState.computedRecord)
  );
  document.getElementById('btnOpenTrLevelingSheet').addEventListener('click', () => {
    if (trState.computedRecord) openLevelingModal(trState.computedRecord);
  });
  document.getElementById('btnExportTrSingleCsv').addEventListener('click', () =>
    exportTaludRutaCsv(trState.computedRecord)
  );
  document.getElementById('btnExportTrFolderCsv').addEventListener('click', exportActiveFolderCsv);

  document.getElementById('btnSaveTaludRuta').addEventListener('click', () => {
    const folder = getActiveFolder();
    if (!folder || !trState.computedRecord) return;
    folder.records = folder.records || [];
    const existingIdx = folder.records.findIndex((r) => r.id === trState.computedRecord.id);
    const snapshot = JSON.parse(JSON.stringify(trState.computedRecord));
    if (existingIdx >= 0) {
      folder.records[existingIdx] = snapshot;
    } else {
      folder.records.unshift(snapshot);
    }
    saveFolders();

    const btn = document.getElementById('btnSaveTaludRuta');
    btn.textContent = '✓ Taludes y Sobreanchos guardados en la carpeta';
    setTimeout(() => {
      btn.textContent = '💾 Guardar Cálculo de Taludes y Sobreanchos en la carpeta';
    }, 2000);

    renderRecordsTable(
      document.getElementById('trHistoryTable'),
      folder.records,
      folder.id,
      () => renderTaludRutaView(folder)
    );
  });

  // Eventos de Puntos .TXT (P, N, E, Z, D + Paquete Estructural)
  document.getElementById('txtFileInput').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const base = file.name.replace(/\.[^/.]+$/, '');
    document.getElementById('txtBaseFileName').value = base;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const colOrder = document.getElementById('txtColumnOrder').value;
      const { parsed, skipped } = parseTxtPointsContent(ev.target.result, colOrder);
      if (parsed.length === 0) {
        document.getElementById('txtImportStatus').innerHTML = `<span style="color:#f87171;">⚠️ No se pudieron leer puntos válidos. Verificá que cada línea tenga al menos: Punto, Norte, Este, Altura.</span>`;
        return;
      }
      txtState.id = 'calc_' + Date.now();
      txtState.points = parsed;
      txtState.activePreviewLayerIdx = 0;
      document.getElementById('txtImportStatus').innerHTML = `<span style="color:#34d399; font-weight:700;">✓ Archivo "${escapeHtml(file.name)}" cargado: ${parsed.length} puntos importados${skipped > 0 ? ` (${skipped} líneas de encabezado/vacías omitidas)` : ''}.</span>`;
      refreshTxtAll();
    };
    reader.readAsText(file, 'UTF-8');
  });

  document.getElementById('btnTxtParsePaste').addEventListener('click', () => {
    const raw = document.getElementById('txtPasteArea').value.trim();
    if (!raw) return;
    const colOrder = document.getElementById('txtColumnOrder').value;
    const { parsed, skipped } = parseTxtPointsContent(raw, colOrder);
    if (parsed.length === 0) {
      document.getElementById('txtImportStatus').innerHTML = `<span style="color:#f87171;">⚠️ No se detectaron puntos válidos en el texto pegado.</span>`;
      return;
    }
    txtState.id = 'calc_' + Date.now();
    txtState.points = parsed;
    txtState.activePreviewLayerIdx = 0;
    document.getElementById('txtImportStatus').innerHTML = `<span style="color:#34d399; font-weight:700;">✓ ${parsed.length} puntos importados desde texto pegado${skipped > 0 ? ` (${skipped} líneas omitidas)` : ''}.</span>`;
    refreshTxtAll();
  });

  document.getElementById('btnTxtLoadSample').addEventListener('click', () => {
    const sample = [
      '1, 6154200.000, 452180.000, 273.950, EJE',
      '2, 6154200.000, 452186.000, 273.790, CORDON_DER',
      '3, 6154200.000, 452174.000, 273.790, CORDON_IZQ',
      '4, 6154220.000, 452180.000, 273.689, EJE',
      '5, 6154220.000, 452186.000, 273.529, CORDON_DER',
      '6, 6154220.000, 452174.000, 273.529, CORDON_IZQ',
      '7, 6154240.000, 452180.000, 273.530, EJE',
      '8, 6154240.000, 452186.000, 273.370, CORDON_DER',
      '9, 6154240.000, 452174.000, 273.370, CORDON_IZQ',
    ].join('\n');
    document.getElementById('txtPasteArea').value = sample;
    const { parsed } = parseTxtPointsContent(sample, 'PNEZD');
    txtState.id = 'calc_' + Date.now();
    txtState.points = parsed;
    txtState.activePreviewLayerIdx = 0;
    document.getElementById('txtBaseFileName').value = 'Ejemplo_Calle_Paquete';
    document.getElementById('txtImportStatus').innerHTML = `<span style="color:#34d399; font-weight:700;">✓ Cargados ${parsed.length} puntos de ejemplo (P, N, E, Z, D).</span>`;
    refreshTxtAll();
  });

  document.getElementById('btnTxtClearAll').addEventListener('click', () => {
    txtState.points = [];
    txtState.activePreviewLayerIdx = null;
    document.getElementById('txtPasteArea').value = '';
    document.getElementById('txtFileInput').value = '';
    document.getElementById('txtImportStatus').textContent = '';
    refreshTxtAll();
  });

  document.getElementById('btnAddTxtLayer').addEventListener('click', () => {
    const nameInp = document.getElementById('txtNewLayerName');
    const cmInp = document.getElementById('txtNewLayerCm');
    const name = nameInp.value.trim();
    const cm = parseFloat(cmInp.value);
    if (!name || isNaN(cm) || cm <= 0) {
      alert('Ingresá el nombre de la capa y un espesor en centímetros mayor a 0.');
      return;
    }
    txtState.layers.push({ id: 'txt_lyr_' + Date.now(), name, thicknessCm: cm });
    nameInp.value = '';
    cmInp.value = '';
    renderTxtLayersInputs();
    refreshTxtAll();
  });

  document.getElementById('btnTxtApplyDeltaZ').addEventListener('click', () => {
    const dz = parseFloat(document.getElementById('txtDeltaZ').value);
    if (isNaN(dz) || txtState.points.length === 0) return;
    const descFilter = document.getElementById('txtDescFilter').value;
    txtState.points.forEach((pt) => {
      if (descFilter === '__ALL__' || (pt.desc || '(Sin descripción)') === descFilter) {
        pt.z = Number((pt.z + dz).toFixed(4));
      }
    });
    document.getElementById('txtDeltaZ').value = '';
    refreshTxtAll();
  });

  document.getElementById('btnTxtRestoreOriginalZ').addEventListener('click', () => {
    txtState.points.forEach((pt) => {
      if (pt.zOrig !== undefined) pt.z = pt.zOrig;
    });
    refreshTxtAll();
  });

  document.getElementById('btnTxtAddManualPoint').addEventListener('click', () => {
    const last = txtState.points[txtState.points.length - 1];
    txtState.points.push({
      id: 'pt_' + Date.now(),
      name: String(txtState.points.length + 1),
      n: last ? last.n : 6154200.0,
      e: last ? last.e : 452180.0,
      z: last ? last.z : 273.5,
      zOrig: last ? last.z : 273.5,
      desc: last ? last.desc : 'EJE',
    });
    refreshTxtAll();
  });

  ['txtBaseFileName', 'txtPkgRefMode', 'txtDescFilter', 'txtOutSep', 'txtOutOrder', 'txtOutDecimals', 'txtOutHeader', 'txtOutTagDesc', 'txtGuidePointSelect'].forEach((id) => {
    document.getElementById(id).addEventListener('change', refreshTxtAll);
    if (id === 'txtBaseFileName') {
      document.getElementById(id).addEventListener('input', refreshTxtAll);
    }
  });

  document.getElementById('btnTxtCopyPreview').addEventListener('click', () => {
    const text = document.getElementById('txtPreviewContent').textContent;
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      const btn = document.getElementById('btnTxtCopyPreview');
      btn.textContent = '✓ Copiado';
      setTimeout(() => (btn.textContent = '📋 Copiar Texto'), 1500);
    });
  });

  document.getElementById('btnTxtDownloadAllLayers').addEventListener('click', () => {
    if (txtState.points.length === 0) return;
    const interfaces = buildTxtLayerInterfaces();
    const baseName = document.getElementById('txtBaseFileName').value.trim() || 'Replanteo_Obra';
    interfaces.forEach((ifc, idx) => {
      setTimeout(() => {
        const content = buildTxtFileContentForLayer(ifc);
        downloadTextFile(`${baseName}_${ifc.fileSuffix}.txt`, content);
      }, idx * 240);
    });
  });

  document.getElementById('btnTxtExportMasterCsv').addEventListener('click', () => exportTxtMasterCsv());
  document.getElementById('btnExportTxtFolderCsv').addEventListener('click', exportActiveFolderCsv);

  document.getElementById('btnSaveTxtProject').addEventListener('click', () => {
    const folder = getActiveFolder();
    if (!folder || !txtState.computedRecord) return;
    folder.records = folder.records || [];
    const existingIdx = folder.records.findIndex((r) => r.id === txtState.computedRecord.id);
    const snapshot = JSON.parse(JSON.stringify(txtState.computedRecord));
    if (existingIdx >= 0) {
      folder.records[existingIdx] = snapshot;
    } else {
      folder.records.unshift(snapshot);
    }
    saveFolders();

    const btn = document.getElementById('btnSaveTxtProject');
    btn.textContent = '✓ Nube de Puntos .TXT guardada en la carpeta';
    setTimeout(() => {
      btn.textContent = '💾 Guardar Nube de Puntos y Paquete en la carpeta';
    }, 2000);

    renderRecordsTable(
      document.getElementById('txtHistoryTable'),
      folder.records,
      folder.id,
      () => renderTxtPointsView(folder)
    );
  });

  // Eventos de Perfil Longitudinal
  document.getElementById('btnLpLoad7Presets').addEventListener('click', loadLpSevenPresets);
  document.getElementById('btnLpImportFolder').addEventListener('click', importLpFromFolder);
  document.getElementById('btnLpApplyStep').addEventListener('click', applyLpStepDistance);
  ['lpLabel', 'lpPkgCm', 'lpPipeDiamMm'].forEach((id) => {
    document.getElementById(id).addEventListener('input', calculateLongProfile);
  });
  ['lpShowSub', 'lpShowPipe', 'lpShowCamara', 'lpPipeDiamMm'].forEach((id) => {
    document.getElementById(id).addEventListener('change', calculateLongProfile);
  });

  document.getElementById('btnAddLpStation').addEventListener('click', () => {
    const nameInp = document.getElementById('lpNewName');
    const distInp = document.getElementById('lpNewDist');
    const tnInp = document.getElementById('lpNewTn');
    const proyInp = document.getElementById('lpNewProy');
    const pipeInp = document.getElementById('lpNewPipe');
    const camInp = document.getElementById('lpNewCamara');

    const dist = parseFloat(distInp.value);
    const tn = parseFloat(tnInp.value);
    const proy = parseFloat(proyInp.value);
    if (isNaN(dist) || dist < 0 || isNaN(tn) || isNaN(proy)) {
      alert('Ingresá Progresiva [m], Terreno Natural [m] y Proyecto Asfalto [m].');
      return;
    }
    const name = nameInp.value.trim() || `P${lpState.stations.length + 1}`;
    const pipe = pipeInp.value.trim() !== '' && !isNaN(parseFloat(pipeInp.value)) ? parseFloat(pipeInp.value) : null;
    const camara = camInp.value.trim() !== '' && !isNaN(parseFloat(camInp.value)) ? parseFloat(camInp.value) : null;

    lpState.stations.push({ name, dist, tn, proy, pipe, camara });
    nameInp.value = '';
    distInp.value = '';
    tnInp.value = '';
    proyInp.value = '';
    pipeInp.value = '';
    camInp.value = '';
    renderLpStationsInputs();
    calculateLongProfile();
  });

  document.getElementById('btnExportLpPdf').addEventListener('click', () =>
    generateLongProfilePdf(lpState.computedRecord)
  );
  document.getElementById('btnOpenLpLevelingSheet').addEventListener('click', () => {
    if (lpState.computedRecord) openLevelingModal(lpState.computedRecord);
  });
  document.getElementById('btnExportLpSingleCsv').addEventListener('click', () =>
    exportLongProfileCsv(lpState.computedRecord)
  );
  document.getElementById('btnExportLpFolderCsv').addEventListener('click', exportActiveFolderCsv);

  document.getElementById('btnSaveLongProfile').addEventListener('click', () => {
    const folder = getActiveFolder();
    if (!folder || !lpState.computedRecord) return;

    folder.records = folder.records || [];
    const existingIdx = folder.records.findIndex((r) => r.id === lpState.computedRecord.id);
    const snapshot = JSON.parse(JSON.stringify(lpState.computedRecord));
    if (existingIdx >= 0) {
      folder.records[existingIdx] = snapshot;
    } else {
      folder.records.unshift(snapshot);
    }
    saveFolders();

    const btn = document.getElementById('btnSaveLongProfile');
    btn.textContent = '✓ Perfil Longitudinal guardado en la carpeta';
    setTimeout(() => {
      btn.textContent = '💾 Guardar Perfil Longitudinal completo en la carpeta';
    }, 2000);

    renderRecordsTable(
      document.getElementById('lpHistoryTable'),
      folder.records,
      folder.id,
      () => renderLongProfileView(folder)
    );
  });

  // Eventos de Calcular Cota entre 2 Cotas a cierta Distancia
  document.getElementById('formInterpCota').addEventListener('submit', (e) => {
    e.preventDefault();
    calculateInterpCota();
  });
  document.getElementById('btnClearInterpCota').addEventListener('click', resetInterpCotaForm);
  document.getElementById('btnOpenIcLevelingSheet').addEventListener('click', () => {
    if (lastInterpCotaCalculation) {
      openLevelingModal(lastInterpCotaCalculation);
    }
  });
  document.getElementById('btnExportIcPdf').addEventListener('click', () =>
    generateInterpCotaPdf(lastInterpCotaCalculation)
  );
  document.getElementById('btnExportIcSingleCsv').addEventListener('click', () =>
    exportInterpCotaCsv(lastInterpCotaCalculation)
  );
  document.getElementById('btnExportIcFolderCsv').addEventListener('click', exportActiveFolderCsv);

  document.getElementById('btnSaveInterpCota').addEventListener('click', () => {
    const folder = getActiveFolder();
    if (!folder || !lastInterpCotaCalculation) return;

    folder.records = folder.records || [];
    const existingIdx = folder.records.findIndex((r) => r.id === lastInterpCotaCalculation.id);
    const snapshot = JSON.parse(JSON.stringify(lastInterpCotaCalculation));
    if (existingIdx >= 0) {
      folder.records[existingIdx] = snapshot;
    } else {
      folder.records.unshift(snapshot);
    }
    saveFolders();

    const btn = document.getElementById('btnSaveInterpCota');
    btn.disabled = true;
    btn.textContent = '✓ Cálculo guardado en la carpeta';
    setTimeout(() => {
      btn.textContent = '💾 Guardar cálculo completo (Procedimiento + Cotas) en la carpeta';
    }, 2000);

    renderRecordsTable(
      document.getElementById('icHistoryTable'),
      folder.records,
      folder.id,
      () => renderInterpCotaView(folder)
    );
  });

  // Eventos de Perfiles Transversales
  document.getElementById('btnApplyCsCrown').addEventListener('click', () => applyCsCrownToPoints(false));
  document.getElementById('btnResetCsDefault').addEventListener('click', resetCsDefault);
  document.getElementById('btnCalcCrossSection').addEventListener('click', calculateCrossSection);
  document.getElementById('csLabel').addEventListener('input', calculateCrossSection);
  document.getElementById('csApplyPkg').addEventListener('change', () => {
    renderCsLayersInputs();
    calculateCrossSection();
  });

  // Eventos de Caños (450 mm o 1200 mm, etc.) en Perfil Transversal
  document.getElementById('csIncludePipe').addEventListener('change', calculateCrossSection);
  document.getElementById('csPipeDiameter').addEventListener('change', (e) => {
    const dMm = parseInt(e.target.value, 10) || 450;
    document.getElementById('csPipeWallMm').value = getDefaultPipeWallMm(dMm);
    calculateCrossSection();
  });
  document.getElementById('csPipeRefMode').addEventListener('change', (e) => {
    const isTapada = e.target.value === 'tapada';
    document.getElementById('groupCsPipeTapada').classList.toggle('hidden', !isTapada);
    document.getElementById('groupCsPipeSolera').classList.toggle('hidden', isTapada);
    calculateCrossSection();
  });
  [
    'csPipeCount',
    'csPipeOffset',
    'csPipeTapadaM',
    'csPipeCotaSolera',
    'csPipeCotaCamara',
    'csPipeWallMm',
    'csPipeBeddingCm',
    'csPipeTrenchClearanceCm',
  ].forEach((id) => {
    document.getElementById(id).addEventListener('input', calculateCrossSection);
  });

  // Eventos del Chat Asistente Creador de Perfiles y Presets 1 y 2
  document.getElementById('btnSendCsChat').addEventListener('click', parseAndApplyCsChatText);
  document.getElementById('csChatInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      parseAndApplyCsChatText();
    }
  });
  document.getElementById('btnLoadPresetProfile1').addEventListener('click', () => loadCsPresetProfile(1));
  document.getElementById('btnLoadPresetProfile2').addEventListener('click', () => loadCsPresetProfile(2));
  document.getElementById('btnLoadPresetProfile3').addEventListener('click', () => loadCsPresetProfile(3));
  document.getElementById('btnLoadPresetProfile4').addEventListener('click', () => loadCsPresetProfile(4));
  document.getElementById('btnLoadPresetProfile5').addEventListener('click', () => loadCsPresetProfile(5));
  document.getElementById('btnLoadPresetProfile6').addEventListener('click', () => loadCsPresetProfile(6));
  document.getElementById('btnLoadPresetProfile7').addEventListener('click', () => loadCsPresetProfile(7));

  // Eventos de Caños (450 mm o 1200 mm, etc.) en Paquete Estructural Longitudinal
  document.getElementById('spIncludePipe').addEventListener('change', (e) => {
    const on = e.target.checked;
    document.getElementById('spPipeConfigBox').classList.toggle('hidden', !on);
    const dMm = parseInt(document.getElementById('spPipeDiameter').value, 10) || 450;
    document.getElementById('spPipeBadge').textContent = on ? `Ø ${dMm} mm` : 'Sin caño';
    if (lastStructuralCalculation) calculateStructuralPkg();
  });
  document.getElementById('spPipeDiameter').addEventListener('change', (e) => {
    const dMm = parseInt(e.target.value, 10) || 450;
    document.getElementById('spPipeWallMm').value = getDefaultPipeWallMm(dMm);
    document.getElementById('spPipeBadge').textContent = `Ø ${dMm} mm`;
    if (lastStructuralCalculation) calculateStructuralPkg();
  });
  ['spPipeWallMm', 'spPipeTapadaCm', 'spPipeBeddingCm'].forEach((id) => {
    document.getElementById(id).addEventListener('change', () => {
      if (lastStructuralCalculation) calculateStructuralPkg();
    });
  });

  document.getElementById('btnAddCsPoint').addEventListener('click', () => {
    const nameInp = document.getElementById('csNewPtName');
    const offInp = document.getElementById('csNewPtOffset');
    const tnInp = document.getElementById('csNewPtTn');
    const proyInp = document.getElementById('csNewPtProy');

    const name = nameInp.value.trim() || 'Punto Transversal';
    const offset = parseFloat(offInp.value);
    const cotaTn = parseFloat(tnInp.value);
    const cotaProy = parseFloat(proyInp.value);

    if (isNaN(offset) || isNaN(cotaTn) || isNaN(cotaProy)) {
      alert('Ingresá la Distancia al Eje, la Cota de Terreno Medida y la Cota de Proyecto.');
      return;
    }

    csState.points.push({ name, offset, cotaTn, cotaProy });
    nameInp.value = '';
    offInp.value = '';
    tnInp.value = '';
    proyInp.value = '';
    renderCsPointsInputs();
    calculateCrossSection();
  });

  document.getElementById('btnAddCsLayer').addEventListener('click', () => {
    const nameInp = document.getElementById('csNewLayerName');
    const cmInp = document.getElementById('csNewLayerCm');
    const name = nameInp.value.trim();
    const cm = parseFloat(cmInp.value);
    if (!name || isNaN(cm) || cm <= 0) {
      alert('Ingresá el nombre de la capa y su espesor en centímetros mayor a 0.');
      return;
    }
    csState.layers.push({ id: 'cs_lyr_' + Date.now(), name, thicknessCm: cm });
    nameInp.value = '';
    cmInp.value = '';
    renderCsLayersInputs();
    calculateCrossSection();
  });

  document.getElementById('btnOpenCsLayerLeveling').addEventListener('click', () => {
    if (!csState.computedRecord) return;
    const idx = parseInt(document.getElementById('csSelectLayerForLeveling').value, 10) || 0;
    openCsLayerLevelingModal(csState.computedRecord, idx);
  });

  document.getElementById('btnExportCsPdf').addEventListener('click', () =>
    generateCrossSectionPdf(csState.computedRecord)
  );
  document.getElementById('btnExportCsSingleCsv').addEventListener('click', () =>
    exportCrossSectionCsv(csState.computedRecord)
  );
  document.getElementById('btnExportCsFolderCsv').addEventListener('click', exportActiveFolderCsv);

  document.getElementById('btnSaveCrossSection').addEventListener('click', () => {
    const folder = getActiveFolder();
    if (!folder || !csState.computedRecord) return;

    folder.records = folder.records || [];
    const existingIdx = folder.records.findIndex((r) => r.id === csState.computedRecord.id);
    const snapshot = JSON.parse(JSON.stringify(csState.computedRecord));
    if (existingIdx >= 0) {
      folder.records[existingIdx] = snapshot;
    } else {
      folder.records.unshift(snapshot);
    }
    saveFolders();

    const btn = document.getElementById('btnSaveCrossSection');
    btn.textContent = '✓ Perfil Transversal guardado en la carpeta';
    setTimeout(() => {
      btn.textContent = '💾 Guardar Perfil Transversal completo en la carpeta';
    }, 2000);

    renderRecordsTable(
      document.getElementById('csHistoryTable'),
      folder.records,
      folder.id,
      () => renderCrossSectionView(folder)
    );
  });

  // Eventos de Paquete Estructural
  document.getElementById('spCalcMode').addEventListener('change', updateSpModeFields);
  document.getElementById('spRefLevel').addEventListener('change', () => {
    updateSpModeFields();
    if (lastStructuralCalculation) calculateStructuralPkg();
  });

  document.getElementById('btnAddSpLayer').addEventListener('click', () => {
    const nameInput = document.getElementById('spNewLayerName');
    const cmInput = document.getElementById('spNewLayerCm');
    const name = nameInput.value.trim();
    const cm = parseFloat(cmInput.value);
    if (!name || isNaN(cm) || cm <= 0) {
      alert('Ingresá el nombre de la capa y un espesor válido en centímetros mayor a 0.');
      return;
    }
    spLayers.push({
      id: 'lyr_' + Date.now(),
      name,
      thicknessCm: cm,
    });
    nameInput.value = '';
    cmInput.value = '';
    renderSpLayersInputs();
    if (lastStructuralCalculation) calculateStructuralPkg();
  });

  document.getElementById('btnResetSpForm').addEventListener('click', () => {
    spLayers = [
      { id: 'lyr_1', name: 'Carpeta Asfáltica', thicknessCm: 5 },
      { id: 'lyr_2', name: 'Base Asfáltica', thicknessCm: 6 },
      { id: 'lyr_3', name: 'Base Granular', thicknessCm: 15 },
      { id: 'lyr_4', name: 'Sub-base', thicknessCm: 15 },
      { id: 'lyr_5', name: 'Sub-rasante', thicknessCm: 30 },
    ];
    renderSpLayersInputs();
    if (lastStructuralCalculation) calculateStructuralPkg();
  });

  document.getElementById('formStructuralPkg').addEventListener('submit', (e) => {
    e.preventDefault();
    calculateStructuralPkg();
  });

  document.getElementById('spIntervalo').addEventListener('change', () => {
    if (lastStructuralCalculation) calculateStructuralPkg();
  });

  document.getElementById('btnOpenSpLayerLeveling').addEventListener('click', () => {
    if (!lastStructuralCalculation) return;
    const idx = parseInt(document.getElementById('spSelectLayerForLeveling').value, 10) || 0;
    openSpLayerLevelingModal(lastStructuralCalculation, idx);
  });

  document.getElementById('btnExportSpAllPdf').addEventListener('click', () =>
    generateStructuralPkgPdf(lastStructuralCalculation)
  );
  document.getElementById('btnExportSpSingleCsv').addEventListener('click', () =>
    exportStructuralPkgCsv(lastStructuralCalculation)
  );
  document.getElementById('btnExportSpFolderCsv').addEventListener('click', exportActiveFolderCsv);

  document.getElementById('btnSaveStructuralPkg').addEventListener('click', () => {
    const folder = getActiveFolder();
    if (!folder || !lastStructuralCalculation) return;

    folder.records = folder.records || [];
    const existingIdx = folder.records.findIndex((r) => r.id === lastStructuralCalculation.id);
    const snapshot = JSON.parse(JSON.stringify(lastStructuralCalculation));
    if (existingIdx >= 0) {
      folder.records[existingIdx] = snapshot;
    } else {
      folder.records.unshift(snapshot);
    }
    saveFolders();

    const btn = document.getElementById('btnSaveStructuralPkg');
    btn.disabled = true;
    btn.textContent = '✓ Paquete Estructural y Cotas guardados en la carpeta';
    setTimeout(() => {
      btn.textContent = '💾 Guardar Paquete Estructural y Cotas en la carpeta';
    }, 2000);

    renderRecordsTable(
      document.getElementById('spHistoryTable'),
      folder.records,
      folder.id,
      () => renderStructuralPkgView(folder)
    );
  });

  // Eventos de Cálculo Inverso de Coordenadas
  document.getElementById('formInverseCoord').addEventListener('submit', (e) => {
    e.preventDefault();
    calculateInverseCoord();
  });

  document.getElementById('invIntervalo').addEventListener('change', () => {
    if (lastInverseCalculation) {
      calculateInverseCoord();
    }
  });

  document.getElementById('btnClearInverse').addEventListener('click', resetInverseCoordForm);
  document.getElementById('btnExportInvPdf').addEventListener('click', () =>
    generateInverseCoordPdf(lastInverseCalculation)
  );
  document.getElementById('btnExportInvSingleCsv').addEventListener('click', () =>
    exportInverseCoordCsv(lastInverseCalculation)
  );
  document.getElementById('btnExportInvFolderCsv').addEventListener('click', exportActiveFolderCsv);

  document.getElementById('btnSaveInverse').addEventListener('click', () => {
    const folder = getActiveFolder();
    if (!folder || !lastInverseCalculation) return;

    folder.records = folder.records || [];
    const existingIdx = folder.records.findIndex((r) => r.id === lastInverseCalculation.id);
    const snapshot = JSON.parse(JSON.stringify(lastInverseCalculation));
    if (existingIdx >= 0) {
      folder.records[existingIdx] = snapshot;
    } else {
      folder.records.unshift(snapshot);
    }
    saveFolders();

    const btn = document.getElementById('btnSaveInverse');
    btn.disabled = true;
    btn.textContent = '✓ Cálculo de Coordenadas guardado en la carpeta';
    setTimeout(() => {
      btn.textContent = '💾 Guardar cálculo completo (Procedimiento + Replanteo) en la carpeta';
    }, 2000);

    renderRecordsTable(
      document.getElementById('invHistoryTable'),
      folder.records,
      folder.id,
      () => renderInverseCoordView(folder)
    );
  });

  // Eventos de Nivelación Geométrica (Libreta de Nivel)
  document.getElementById('glPointType').addEventListener('change', updateGlPointTypeFields);
  ['glLabel', 'glPfName', 'glPfCota', 'glPfLectAtras', 'glCotaCierreEsperada'].forEach((id) => {
    document.getElementById(id).addEventListener('input', recalculateGeoLeveling);
  });

  document.getElementById('formAddGlPoint').addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('glPointName').value.trim();
    const tipo = document.getElementById('glPointType').value;
    const lectura = parseFloat(document.getElementById('glPointLectura').value);
    const rawNuevaAtras = document.getElementById('glPointNuevaAtras').value.trim();
    const nuevaAtras = rawNuevaAtras !== '' ? parseFloat(rawNuevaAtras) : null;
    const rawDist = document.getElementById('glPointDist').value.trim();
    const distancia = rawDist !== '' ? parseFloat(rawDist) : null;
    const rawProy = document.getElementById('glPointCotaProy').value.trim();
    const cotaProyecto = rawProy !== '' ? parseFloat(rawProy) : null;
    const errEl = document.getElementById('glFormError');

    if (!nombre || isNaN(lectura)) {
      errEl.textContent = 'Ingresá el nombre del punto y una lectura de mira válida.';
      errEl.classList.remove('hidden');
      return;
    }

    if (tipo === 'PC' && (nuevaAtras === null || isNaN(nuevaAtras))) {
      errEl.textContent = 'Para un Punto de Cambio (PC) debés ingresar la Nueva Lectura Atrás (L+).';
      errEl.classList.remove('hidden');
      return;
    }

    errEl.classList.add('hidden');
    glState.rawPoints.push({
      nombre,
      tipo,
      lectura,
      nuevaAtras,
      distancia,
      cotaProyecto,
    });

    // Limpiar campos del punto recién agregado manteniendo el tipo
    document.getElementById('glPointName').value = '';
    document.getElementById('glPointLectura').value = '';
    document.getElementById('glPointNuevaAtras').value = '';
    document.getElementById('glPointDist').value = '';
    document.getElementById('glPointCotaProy').value = '';
    document.getElementById('glPointName').focus();

    recalculateGeoLeveling();
  });

  document.getElementById('btnClearGlLibreta').addEventListener('click', () => {
    if (glState.rawPoints.length === 0 || confirm('¿Querés reiniciar la libreta actual?')) {
      resetGeoLevelingForm();
    }
  });

  document.getElementById('btnExportGlPdf').addEventListener('click', () =>
    generateGeoLevelingPdf(glState.computedRecord)
  );
  document.getElementById('btnExportGlSingleCsv').addEventListener('click', () =>
    exportGeoLevelingCsv(glState.computedRecord)
  );
  document.getElementById('btnExportGlFolderCsv').addEventListener('click', exportActiveFolderCsv);

  document.getElementById('btnSaveGeoLeveling').addEventListener('click', () => {
    const folder = getActiveFolder();
    if (!folder || !glState.computedRecord) return;

    folder.records = folder.records || [];
    const existingIdx = folder.records.findIndex((r) => r.id === glState.computedRecord.id);
    const snapshot = JSON.parse(JSON.stringify(glState.computedRecord));
    if (existingIdx >= 0) {
      folder.records[existingIdx] = snapshot;
    } else {
      folder.records.unshift(snapshot);
    }
    saveFolders();

    const btn = document.getElementById('btnSaveGeoLeveling');
    btn.textContent = '✓ Libreta y Procedimiento guardados en la carpeta';
    setTimeout(() => {
      btn.textContent = '💾 Guardar Libreta completa (Procedimiento + Tabla) en la carpeta';
    }, 2000);

    renderRecordsTable(
      document.getElementById('glHistoryTable'),
      folder.records,
      folder.id,
      () => renderGeoLevelingView(folder)
    );
  });

  // Calcular Cota Final dada Pendiente (%)
  document.getElementById('formFinalCotaCalc').addEventListener('submit', (e) => {
    e.preventDefault();
    calculateFinalCota();
  });

  document.getElementById('fcIntervaloEstacas').addEventListener('change', () => {
    if (lastFinalCotaCalculation) {
      calculateFinalCota();
    }
  });

  document.getElementById('fcSentidoPendiente').addEventListener('change', () => {
    const valInput = document.getElementById('fcPendientePct');
    const num = parseFloat(valInput.value);
    if (!isNaN(num)) {
      valInput.value = Math.abs(num);
    }
    if (lastFinalCotaCalculation) {
      calculateFinalCota();
    }
  });

  document.getElementById('btnClearFinalCota').addEventListener('click', resetFinalCotaForm);
  document.getElementById('btnFcCalcPuntual').addEventListener('click', calculateFcPuntualElevation);
  document.getElementById('btnExportFcCsv').addEventListener('click', exportActiveFolderCsv);

  // Guardar cálculo de Cota Final dada Pendiente en la carpeta activa
  document.getElementById('btnSaveFinalCota').addEventListener('click', () => {
    const folder = getActiveFolder();
    if (!folder || !lastFinalCotaCalculation) return;

    folder.records = folder.records || [];
    const existingIdx = folder.records.findIndex((r) => r.id === lastFinalCotaCalculation.id);
    const snapshot = JSON.parse(JSON.stringify(lastFinalCotaCalculation));
    if (existingIdx >= 0) {
      folder.records[existingIdx] = snapshot;
    } else {
      folder.records.unshift(snapshot);
    }
    saveFolders();

    document.getElementById('btnSaveFinalCota').disabled = true;
    document.getElementById('btnSaveFinalCota').textContent =
      '✓ Cálculo, Procedimiento y Cotas guardados en la carpeta';
    setTimeout(() => {
      document.getElementById('btnSaveFinalCota').textContent =
        '💾 Guardar cálculo completo (Procedimiento + Cotas) en la carpeta';
    }, 2000);

    renderRecordsTable(
      document.getElementById('fcHistoryTable'),
      folder.records,
      folder.id,
      () => renderFinalCotaView(folder)
    );
  });

  // Calcular pendiente + procedimiento + cotas por intervalo
  document.getElementById('formSlopeCalc').addEventListener('submit', (e) => {
    e.preventDefault();
    calculateSlope();
  });

  // Recalcular automáticamente si cambia el intervalo habiendo ya un cálculo activo
  document.getElementById('intervaloEstacas').addEventListener('change', () => {
    if (state.lastCalculation) {
      calculateSlope();
    }
  });

  // Limpiar formulario de pendiente
  document.getElementById('btnClearSlope').addEventListener('click', resetSlopeForm);

  // Cota puntual extra
  document.getElementById('btnCalcPuntual').addEventListener('click', calculatePuntualElevation);

  // Exportar CSV de la carpeta
  document.getElementById('btnExportFolderCsv').addEventListener('click', exportActiveFolderCsv);
  document.getElementById('btnExportSlopeCsv').addEventListener('click', exportActiveFolderCsv);

  // Guardar cálculo completo en la carpeta activa
  document.getElementById('btnSaveCalculation').addEventListener('click', () => {
    const folder = getActiveFolder();
    if (!folder || !state.lastCalculation) return;

    folder.records = folder.records || [];
    // Si ya se guardó este mismo ID (ej. tras agregar una cota puntual), lo actualiza; si no, lo agrega al principio
    const existingIdx = folder.records.findIndex((r) => r.id === state.lastCalculation.id);
    const snapshot = JSON.parse(JSON.stringify(state.lastCalculation));
    if (existingIdx >= 0) {
      folder.records[existingIdx] = snapshot;
    } else {
      folder.records.unshift(snapshot);
    }
    saveFolders();

    document.getElementById('btnSaveCalculation').disabled = true;
    document.getElementById('btnSaveCalculation').textContent =
      '✓ Cálculo, Procedimiento y Cotas guardados en la carpeta';
    setTimeout(() => {
      document.getElementById('btnSaveCalculation').textContent =
        '💾 Guardar cálculo completo (Procedimiento + Cotas) en la carpeta';
    }, 2000);

    renderRecordsTable(
      document.getElementById('slopeHistoryTable'),
      folder.records,
      folder.id,
      () => renderSlopeView(folder)
    );
  });

  // Eventos del Modal de Ficha Completa
  document.getElementById('btnCloseModal').addEventListener('click', closeRecordModal);
  document.getElementById('recordDetailModal').addEventListener('click', (e) => {
    if (e.target.id === 'recordDetailModal') closeRecordModal();
  });

  document.getElementById('btnExportSingleRecordCsv').addEventListener('click', () => {
    if (state.modalRecord) {
      if (state.modalRecord.taskType === 'Nivelación Geométrica (Libreta)') {
        exportGeoLevelingCsv(state.modalRecord);
      } else if (state.modalRecord.taskType === 'Inverso de Coordenadas (N, E)') {
        exportInverseCoordCsv(state.modalRecord);
      } else if (state.modalRecord.taskType === 'Paquete Estructural y Cotas') {
        exportStructuralPkgCsv(state.modalRecord);
      } else if (state.modalRecord.taskType === 'Perfil Transversal') {
        exportCrossSectionCsv(state.modalRecord);
      } else if (state.modalRecord.taskType === 'Cota a cierta Distancia') {
        exportInterpCotaCsv(state.modalRecord);
      } else if (state.modalRecord.taskType === 'Perfil Longitudinal') {
        exportLongProfileCsv(state.modalRecord);
      } else if (state.modalRecord.taskType === 'Puntos .TXT (Paquete)') {
        exportTxtMasterCsv(state.modalRecord);
      } else if (state.modalRecord.taskType === 'Taludes y Sobreanchos') {
        exportTaludRutaCsv(state.modalRecord);
      } else if (state.modalRecord.taskType === 'Cámaras y Caños') {
        exportPipeLineCsv(state.modalRecord);
      } else {
        exportSingleCalculationCsv(state.modalRecord);
      }
    }
  });

  document.getElementById('btnOpenLevelingFromModal').addEventListener('click', () => {
    if (state.modalRecord) {
      const rec = state.modalRecord;
      if (rec.taskType === 'Nivelación Geométrica (Libreta)') {
        generateGeoLevelingPdf(rec);
      } else if (rec.taskType === 'Inverso de Coordenadas (N, E)') {
        generateInverseCoordPdf(rec);
      } else if (rec.taskType === 'Paquete Estructural y Cotas') {
        generateStructuralPkgPdf(rec);
      } else if (rec.taskType === 'Perfil Transversal') {
        generateCrossSectionPdf(rec);
      } else if (rec.taskType === 'Cota a cierta Distancia') {
        generateInterpCotaPdf(rec);
      } else if (rec.taskType === 'Perfil Longitudinal') {
        generateLongProfilePdf(rec);
      } else if (rec.taskType === 'Taludes y Sobreanchos') {
        generateTaludRutaPdf(rec);
      } else if (rec.taskType === 'Cámaras y Caños') {
        generatePipeLinePdf(rec);
      } else {
        closeRecordModal();
        openLevelingModal(rec);
      }
    }
  });

  // Eventos del Modal de Planilla de Nivelación de Terreno (PDF)
  document.getElementById('btnCloseLevelingModal').addEventListener('click', closeLevelingModal);
  document.getElementById('btnCloseLevelingFooter').addEventListener('click', closeLevelingModal);
  document.getElementById('levelingSheetModal').addEventListener('click', (e) => {
    if (e.target.id === 'levelingSheetModal') closeLevelingModal();
  });

  const updateFromPfOrAtras = () => {
    if (!activeLevelingCalc) return;
    const lvl = ensureLevelingData(activeLevelingCalc);
    const pf = parseFloat(document.getElementById('lvlPuntoFijo').value);
    const la = parseFloat(document.getElementById('lvlLecturaAtras').value);
    if (!isNaN(pf)) lvl.puntoFijo = pf;
    if (!isNaN(la)) lvl.lecturaAtras = la;
    lvl.planoVisual = lvl.puntoFijo + lvl.lecturaAtras;
    document.getElementById('lvlPlanoVisual').value = lvl.planoVisual.toFixed(3);
    syncLevelingToStorage(activeLevelingCalc);
    renderLevelingTable();
  };

  document.getElementById('lvlPuntoFijo').addEventListener('input', updateFromPfOrAtras);
  document.getElementById('lvlLecturaAtras').addEventListener('input', updateFromPfOrAtras);

  document.getElementById('lvlPlanoVisual').addEventListener('input', () => {
    if (!activeLevelingCalc) return;
    const lvl = ensureLevelingData(activeLevelingCalc);
    const pv = parseFloat(document.getElementById('lvlPlanoVisual').value);
    if (!isNaN(pv)) {
      lvl.planoVisual = pv;
      lvl.lecturaAtras = pv - lvl.puntoFijo;
      document.getElementById('lvlLecturaAtras').value = lvl.lecturaAtras.toFixed(3);
      syncLevelingToStorage(activeLevelingCalc);
      renderLevelingTable();
    }
  });

  document.getElementById('btnPrintLevelingPdf').addEventListener('click', generateLevelingPdf);

  document.getElementById('btnLoadRecordIntoCalc').addEventListener('click', () => {
    if (!state.modalRecord) return;
    const rec = state.modalRecord;
    closeRecordModal();
    if (rec.taskType === 'Cámaras y Caños') {
      navigateTo('pipe-line', state.activeFolderId);
      plState.id = rec.id;
      document.getElementById('plLabel').value = rec.label || '';
      document.getElementById('plPipeDiamMm').value = String(rec.diamMm || 1200);
      document.getElementById('plPipeWallMm').value = rec.wallMm !== undefined ? rec.wallMm : 100;
      document.getElementById('plBeddingCm').value = rec.beddingCm !== undefined ? rec.beddingCm : 15;
      document.getElementById('plPkgCm').value = rec.pkgCm !== undefined ? rec.pkgCm : 71;
      document.getElementById('plInitTapadaCm').value = rec.initTapadaCm !== undefined ? rec.initTapadaCm : 60;
      document.getElementById('plTapadaRef').value = rec.tapadaRef || 'tn';
      document.getElementById('plFlowDir').value = rec.flowDir || 'down';
      document.getElementById('plMinTapadaCm').value = rec.minTapadaCm !== undefined ? rec.minTapadaCm : 60;
      if (rec.chambers && rec.chambers.length > 0) {
        plState.chambers = JSON.parse(JSON.stringify(rec.chambers));
      }
      renderPlChambersInputs();
      calculatePipeLine();
    } else if (rec.taskType === 'Taludes y Sobreanchos') {
      navigateTo('talud-ruta', state.activeFolderId);
      trState.id = rec.id;
      document.getElementById('trLabel').value = rec.label || '';
      document.getElementById('trCotaEje').value = rec.zEje;
      document.getElementById('trStakeStep').value = rec.stakeStep || 1;
      document.getElementById('trApplyPkg').checked = rec.applyPkg !== false;
      if (rec.left) {
        document.getElementById('trCalzIzq').value = rec.left.calzW;
        document.getElementById('trBombIzq').value = rec.left.bombPct;
        document.getElementById('trBanqIzq').value = rec.left.banqW;
        document.getElementById('trPendBanqIzq').value = rec.left.pendBanqPct;
        document.getElementById('trSobreExtraIzq').value = rec.left.sobreExtra;
        document.getElementById('trTaludHIzq').value = rec.left.taludH;
        document.getElementById('trTnIzq').value = rec.left.zTnRef;
        document.getElementById('trTnSlopeIzq').value = rec.left.tnSlopePct || 0;
      }
      if (rec.right) {
        document.getElementById('trCalzDer').value = rec.right.calzW;
        document.getElementById('trBombDer').value = rec.right.bombPct;
        document.getElementById('trBanqDer').value = rec.right.banqW;
        document.getElementById('trPendBanqDer').value = rec.right.pendBanqPct;
        document.getElementById('trSobreExtraDer').value = rec.right.sobreExtra;
        document.getElementById('trTaludHDer').value = rec.right.taludH;
        document.getElementById('trTnDer').value = rec.right.zTnRef;
        document.getElementById('trTnSlopeDer').value = rec.right.tnSlopePct || 0;
      }
      calculateTaludRuta();
    } else if (rec.taskType === 'Puntos .TXT (Paquete)') {
      navigateTo('txt-points', state.activeFolderId);
      txtState.id = rec.id;
      document.getElementById('txtBaseFileName').value = rec.baseName || 'Replanteo_Obra';
      if (rec.refMode) document.getElementById('txtPkgRefMode').value = rec.refMode;
      if (rec.points) txtState.points = JSON.parse(JSON.stringify(rec.points));
      if (rec.layers) txtState.layers = JSON.parse(JSON.stringify(rec.layers));
      renderTxtLayersInputs();
      refreshTxtAll();
    } else if (rec.taskType === 'Perfil Longitudinal') {
      navigateTo('long-profile', state.activeFolderId);
      lpState.id = rec.id;
      document.getElementById('lpLabel').value = rec.label || '';
      document.getElementById('lpPkgCm').value = rec.pkgCm !== undefined ? rec.pkgCm : 71;
      document.getElementById('lpPipeDiamMm').value = String(rec.pipeDiamMm || 450);
      if (rec.stations && rec.stations.length > 0) {
        lpState.stations = JSON.parse(JSON.stringify(rec.stations));
      }
      renderLpStationsInputs();
      calculateLongProfile();
    } else if (rec.taskType === 'Cota a cierta Distancia') {
      navigateTo('interp-cota', state.activeFolderId);
      document.getElementById('icLabel').value = rec.label || '';
      document.getElementById('icZ1').value = rec.z1;
      document.getElementById('icZ2').value = rec.z2;
      document.getElementById('icDhTotal').value = rec.dh;
      document.getElementById('icTargetDist').value =
        rec.targetDistInput !== undefined ? rec.targetDistInput : rec.distFromZ1;
      document.getElementById('icFromSide').value = rec.fromSide || 'fromZ1';
      document.getElementById('icTnAtPoint').value =
        rec.cotaTn !== null && rec.cotaTn !== undefined ? rec.cotaTn : '';
      icQueriedPoints = JSON.parse(JSON.stringify(rec.queriedPoints || []));
      lastInterpCotaCalculation = JSON.parse(JSON.stringify(rec));
      updateInterpCotaUI(lastInterpCotaCalculation);
    } else if (rec.taskType === 'Perfil Transversal') {
      navigateTo('cross-section', state.activeFolderId);
      csState.id = rec.id;
      document.getElementById('csLabel').value = rec.label || '';
      document.getElementById('csApplyPkg').checked = rec.applyPkg !== false;
      csState.applyPkg = rec.applyPkg !== false;
      if (rec.points && rec.points.length > 0) {
        csState.points = JSON.parse(JSON.stringify(rec.points));
      }
      if (rec.layers && rec.layers.length > 0) {
        csState.layers = JSON.parse(JSON.stringify(rec.layers));
      }
      renderCsPointsInputs();
      renderCsLayersInputs();
      calculateCrossSection();
    } else if (rec.taskType === 'Paquete Estructural y Cotas') {
      navigateTo('structural-pkg', state.activeFolderId);
      document.getElementById('spLabel').value = rec.label || '';
      document.getElementById('spCalcMode').value = rec.mode || 'cotas';
      document.getElementById('spRefLevel').value = rec.refLevel || 'top';
      updateSpModeFields();
      document.getElementById('spZ1').value = rec.z1Input !== undefined ? rec.z1Input : rec.z1;
      document.getElementById('spZ2').value = rec.z2Input !== undefined ? rec.z2Input : rec.z2;
      document.getElementById('spSlopePct').value = rec.pendientePct;
      document.getElementById('spDh').value = rec.dh;
      document.getElementById('spIntervalo').value = rec.intervalo || 10;
      if (rec.layers && rec.layers.length > 0) {
        spLayers = JSON.parse(JSON.stringify(rec.layers));
      }
      renderSpLayersInputs();
      lastStructuralCalculation = JSON.parse(JSON.stringify(rec));
      updateStructuralPkgUI(lastStructuralCalculation);
    } else if (rec.taskType === 'Inverso de Coordenadas (N, E)') {
      navigateTo('inverse-coord', state.activeFolderId);
      document.getElementById('invLabel').value = rec.label || '';
      document.getElementById('invP1Name').value = rec.p1Name || 'P1';
      document.getElementById('invP2Name').value = rec.p2Name || 'P2';
      document.getElementById('invN1').value = rec.n1;
      document.getElementById('invE1').value = rec.e1;
      document.getElementById('invN2').value = rec.n2;
      document.getElementById('invE2').value = rec.e2;
      document.getElementById('invZ1').value = rec.hasCotas ? rec.z1 : '';
      document.getElementById('invZ2').value = rec.hasCotas ? rec.z2 : '';
      document.getElementById('invIntervalo').value = rec.intervalo || 10;
      lastInverseCalculation = JSON.parse(JSON.stringify(rec));
      updateInverseCoordUI(lastInverseCalculation);
    } else if (rec.taskType === 'Nivelación Geométrica (Libreta)') {
      navigateTo('geo-leveling', state.activeFolderId);
      glState.id = rec.id;
      glState.rawPoints = JSON.parse(JSON.stringify(rec.rawPoints || []));
      document.getElementById('glLabel').value = rec.label || '';
      document.getElementById('glPfName').value = rec.pfName || 'PF-1';
      document.getElementById('glPfCota').value = rec.z1;
      document.getElementById('glPfLectAtras').value = rec.pfLectAtras !== undefined ? rec.pfLectAtras : 1.5;
      document.getElementById('glCotaCierreEsperada').value =
        rec.cotaCierreEsperada !== null && rec.cotaCierreEsperada !== undefined ? rec.cotaCierreEsperada : '';
      recalculateGeoLeveling();
    } else if (rec.taskType === 'Cota Final por Pendiente (%)') {
      navigateTo('final-cota', state.activeFolderId);
      document.getElementById('fcPointLabel').value = rec.label || '';
      document.getElementById('fcCotaInicial').value = rec.z1;
      document.getElementById('fcSentidoPendiente').value = rec.pendientePct < 0 ? 'down' : 'up';
      document.getElementById('fcPendientePct').value = Math.abs(rec.pendientePct);
      document.getElementById('fcDistanciaHorizontal').value = rec.dh;
      document.getElementById('fcIntervaloEstacas').value = rec.intervalo || 10;
      lastFinalCotaCalculation = JSON.parse(JSON.stringify(rec));
      updateFinalCotaUI(lastFinalCotaCalculation);
    } else {
      navigateTo('slope', state.activeFolderId);
      document.getElementById('pointLabel').value = rec.label || '';
      document.getElementById('cotaInicial').value = rec.z1;
      document.getElementById('cotaFinal').value = rec.z2;
      document.getElementById('distanciaHorizontal').value = rec.dh;
      document.getElementById('intervaloEstacas').value = rec.intervalo || 10;
      state.lastCalculation = JSON.parse(JSON.stringify(rec));
      updateSlopeUI(state.lastCalculation);
    }
  });
});
