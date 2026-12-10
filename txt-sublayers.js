// Subdivisión de cualquier capa del Paquete Estructural en Subcapas / Tongadas de Trabajo
// (Ej: Sub-rasante 30 cm -> 1ª capa 10 cm + 2ª capa 20 cm) en Tarea 9: Procesador de Puntos .TXT
(function () {
  function slugifyLayer(str) {
    return String(str || 'Capa')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9]+/g, '_')
      .replace(/^_|_$/g, '');
  }

  function parseSplits(raw) {
    if (!raw) return [];
    return String(raw)
      .split(/[,+;\/\s]+/)
      .map((s) => parseFloat(s.replace(',', '.')))
      .filter((v) => !isNaN(v) && v > 0);
  }

  function populateSubLayerTargetSelect() {
    const sel = document.getElementById('txtSubLayerTarget');
    if (!sel || typeof txtState === 'undefined' || !Array.isArray(txtState.layers)) return;

    const prevVal = sel.value;
    const layers = txtState.layers;
    if (layers.length === 0) {
      sel.innerHTML = '<option value="">(Sin capas)</option>';
      return;
    }

    sel.innerHTML = layers
      .map((lyr, idx) => {
        const cm = parseFloat(lyr.thicknessCm) || 0;
        return `<option value="${idx}">${escapeHtml(lyr.name)} (${cm.toFixed(1)} cm)</option>`;
      })
      .join('');

    // Mantener selección previa si existe; si no, elegir Sub-rasante por defecto (o última capa)
    if (prevVal !== '' && layers[parseInt(prevVal, 10)]) {
      sel.value = prevVal;
    } else {
      const subIdx = layers.findIndex((l) => /sub[\s-]*rasante/i.test(l.name || ''));
      sel.value = String(subIdx >= 0 ? subIdx : layers.length - 1);
    }
  }

  function computeSubLayerInterfaces() {
    if (typeof txtState === 'undefined' || !Array.isArray(txtState.layers) || txtState.layers.length === 0) {
      return null;
    }
    const sel = document.getElementById('txtSubLayerTarget');
    const orderEl = document.getElementById('txtSubLayerOrder');
    const splitsEl = document.getElementById('txtSubLayerSplits');
    if (!sel || !orderEl || !splitsEl) return null;

    const layerIdx = parseInt(sel.value, 10);
    const layer = txtState.layers[layerIdx];
    if (!layer) return null;

    const refMode = document.getElementById('txtPkgRefMode') ? document.getElementById('txtPkgRefMode').value : 'top';
    const order = orderEl.value || 'bottom-up';
    const splits = parseSplits(splitsEl.value);
    const layerCm = parseFloat(layer.thicknessCm) || 0;
    const slug = slugifyLayer(layer.name);

    // Calcular profundidad desde el nivel de referencia del .TXT hasta el TECHO y FONDO de la capa elegida
    // topDeltaCm = desplazamiento en cm del TECHO de la capa respecto al .TXT
    // botDeltaCm = desplazamiento en cm del FONDO de la capa respecto al .TXT
    let topDeltaCm = 0;
    let botDeltaCm = 0;

    if (refMode === 'top') {
      let aboveCm = 0;
      for (let i = 0; i < layerIdx; i++) {
        aboveCm += parseFloat(txtState.layers[i].thicknessCm) || 0;
      }
      topDeltaCm = -aboveCm;
      botDeltaCm = -(aboveCm + layerCm);
    } else {
      let belowCm = 0;
      for (let i = txtState.layers.length - 1; i > layerIdx; i--) {
        belowCm += parseFloat(txtState.layers[i].thicknessCm) || 0;
      }
      botDeltaCm = belowCm;
      topDeltaCm = belowCm + layerCm;
    }

    const interfaces = [];
    const sumSplits = splits.reduce((a, b) => a + b, 0);

    if (order === 'bottom-up') {
      // Construcción de abajo hacia arriba: Fondo -> +sub1 -> +sub2 -> ... -> Techo
      interfaces.push({
        kind: 'base',
        title: `Fondo / Arranque ${layer.name} (${botDeltaCm >= 0 ? '+' : ''}${botDeltaCm.toFixed(1)} cm)`,
        shortLabel: `Fondo ${layer.name}`,
        stepCm: 0,
        shortCode: `${slug.slice(0, 6).toUpperCase()}_FONDO`,
        fileSuffix: `Subcapa_00_Fondo_${slug}_${botDeltaCm >= 0 ? '+' : ''}${botDeltaCm.toFixed(0)}cm`,
        deltaCm: botDeltaCm,
        deltaM: botDeltaCm / 100,
      });

      let curCm = botDeltaCm;
      splits.forEach((sp, i) => {
        curCm += sp;
        const isLast = i === splits.length - 1 && Math.abs(sumSplits - layerCm) < 0.05;
        const suffixTag = isLast ? ' (Techo)' : '';
        interfaces.push({
          kind: 'sub',
          stepIdx: i + 1,
          stepCm: sp,
          title: `${i + 1}ª Subcapa ${layer.name} (+${sp.toFixed(1)} cm → ${curCm >= 0 ? '+' : ''}${curCm.toFixed(1)} cm)${suffixTag}`,
          shortLabel: `${i + 1}ª Capa (+${sp.toFixed(0)} cm)`,
          shortCode: `${slug.slice(0, 5).toUpperCase()}_C${i + 1}_${sp.toFixed(0)}`,
          fileSuffix: `Subcapa_${String(i + 1).padStart(2, '0')}_${slug}_+${sp.toFixed(0)}cm_Niv${curCm >= 0 ? '+' : ''}${curCm.toFixed(0)}cm`,
          deltaCm: curCm,
          deltaM: curCm / 100,
        });
      });
    } else {
      // Excavación de arriba hacia abajo: Techo -> -sub1 -> -sub2 -> ... -> Fondo
      interfaces.push({
        kind: 'base',
        title: `Techo ${layer.name} (${topDeltaCm >= 0 ? '+' : ''}${topDeltaCm.toFixed(1)} cm)`,
        shortLabel: `Techo ${layer.name}`,
        stepCm: 0,
        shortCode: `${slug.slice(0, 6).toUpperCase()}_TECHO`,
        fileSuffix: `Subcapa_00_Techo_${slug}_${topDeltaCm >= 0 ? '+' : ''}${topDeltaCm.toFixed(0)}cm`,
        deltaCm: topDeltaCm,
        deltaM: topDeltaCm / 100,
      });

      let curCm = topDeltaCm;
      splits.forEach((sp, i) => {
        curCm -= sp;
        const isLast = i === splits.length - 1 && Math.abs(sumSplits - layerCm) < 0.05;
        const suffixTag = isLast ? ' (Fondo)' : '';
        interfaces.push({
          kind: 'sub',
          stepIdx: i + 1,
          stepCm: sp,
          title: `${i + 1}ª Subcapa ${layer.name} (−${sp.toFixed(1)} cm → ${curCm >= 0 ? '+' : ''}${curCm.toFixed(1)} cm)${suffixTag}`,
          shortLabel: `${i + 1}ª Capa (−${sp.toFixed(0)} cm)`,
          shortCode: `${slug.slice(0, 5).toUpperCase()}_C${i + 1}_${sp.toFixed(0)}`,
          fileSuffix: `Subcapa_${String(i + 1).padStart(2, '0')}_${slug}_-${sp.toFixed(0)}cm_Niv${curCm >= 0 ? '+' : ''}${curCm.toFixed(0)}cm`,
          deltaCm: curCm,
          deltaM: curCm / 100,
        });
      });
    }

    return {
      layer,
      layerIdx,
      layerCm,
      topDeltaCm,
      botDeltaCm,
      order,
      splits,
      sumSplits,
      interfaces,
    };
  }

  function drawSubLayerSvg(data) {
    const svg = document.getElementById('txtSubLayerSvg');
    if (!svg || !data) return;

    const samplePt =
      typeof txtState !== 'undefined' && txtState.points && txtState.points.length > 0
        ? txtState.points[0]
        : null;

    const totalDrawCm = Math.max(data.layerCm, data.sumSplits, 1);
    const boxX = 115;
    const boxW = 205;
    const topY = 26;
    const botY = 142;
    const boxH = botY - topY;

    const palette = ['#10b981', '#0ea5e9', '#f59e0b', '#a855f7', '#ec4899'];
    let html = `
      <text x="14" y="16" fill="#f8fafc" font-size="11" font-weight="bold">
        Corte de ${escapeHtml(data.layer.name)} (${data.layerCm.toFixed(1)} cm) — ${data.order === 'bottom-up' ? '▲ Construcción (de abajo hacia arriba)' : '▼ Excavación (de arriba hacia abajo)'}
      </text>
    `;

    // Dibujar bandas de cada subcapa
    if (data.splits.length > 0) {
      let acc = 0;
      data.splits.forEach((sp, i) => {
        const hPx = (sp / totalDrawCm) * boxH;
        const yRect =
          data.order === 'bottom-up'
            ? botY - ((acc + sp) / totalDrawCm) * boxH
            : topY + (acc / totalDrawCm) * boxH;
        const fill = palette[i % palette.length];
        html += `
          <rect x="${boxX}" y="${yRect.toFixed(1)}" width="${boxW}" height="${Math.max(hPx, 10).toFixed(1)}"
            fill="${fill}" fill-opacity="0.28" stroke="${fill}" stroke-width="1.6" />
          <text x="${(boxX + boxW / 2).toFixed(1)}" y="${(yRect + hPx / 2 + 4).toFixed(1)}"
            text-anchor="middle" fill="#f8fafc" font-size="10.5" font-weight="bold">
            ${i + 1}ª Subcapa: ${sp.toFixed(1)} cm
          </text>
        `;
        acc += sp;
      });
    } else {
      html += `
        <rect x="${boxX}" y="${topY}" width="${boxW}" height="${boxH}" fill="#334155" fill-opacity="0.35" stroke="#64748b" stroke-width="1.5" />
        <text x="${boxX + boxW / 2}" y="${topY + boxH / 2 + 4}" text-anchor="middle" fill="#cbd5e1" font-size="10.5">
          Ingresá espesores (ej: 10, 20)
        </text>
      `;
    }

    // Etiquetas de niveles a la derecha e izquierda
    data.interfaces.forEach((ifc, idx) => {
      const distFromTopCm = data.topDeltaCm - ifc.deltaCm;
      const frac = Math.max(0, Math.min(1, distFromTopCm / totalDrawCm));
      const yLine = topY + frac * boxH;
      const zSample = samplePt ? ` → Z=${(samplePt.z + ifc.deltaM).toFixed(3)}` : '';
      const sign = ifc.deltaCm >= 0 ? '+' : '';
      const color = idx === 0 ? '#94a3b8' : '#34d399';
      html += `
        <line x1="${boxX - 10}" y1="${yLine.toFixed(1)}" x2="${boxX + boxW + 14}" y2="${yLine.toFixed(1)}"
          stroke="${color}" stroke-width="1.3" stroke-dasharray="3,2" />
        <text x="${boxX - 14}" y="${(yLine + 3.5).toFixed(1)}" text-anchor="end" fill="#cbd5e1" font-size="9.5" font-weight="bold">
          ${sign}${ifc.deltaCm.toFixed(1)} cm
        </text>
        <text x="${boxX + boxW + 18}" y="${(yLine + 3.5).toFixed(1)}" text-anchor="start" fill="#f8fafc" font-size="9.5" font-weight="bold">
          ${escapeHtml(ifc.shortLabel)}${zSample}
        </text>
      `;
    });

    svg.innerHTML = html;
  }

  function renderTxtSubLayers() {
    populateSubLayerTargetSelect();
    const data = computeSubLayerInterfaces();
    const badge = document.getElementById('txtSubLayerStatusBadge');
    const box = document.getElementById('txtSubLayerDownloadsContainer');
    const btnAll = document.getElementById('btnTxtDownloadAllSubLayers');
    const btnCsv = document.getElementById('btnTxtExportSubLayersCsv');
    if (!box) return;

    if (!data) {
      box.innerHTML = '<div class="muted" style="font-size:0.84rem;">Agregá al menos una capa al paquete estructural para subdividirla.</div>';
      if (btnAll) btnAll.disabled = true;
      if (btnCsv) btnCsv.disabled = true;
      return;
    }

    const hasPts = typeof txtState !== 'undefined' && Array.isArray(txtState.points) && txtState.points.length > 0;
    const samplePt = hasPts ? txtState.points[0] : null;
    const diffCm = data.sumSplits - data.layerCm;

    if (badge) {
      const expr = data.splits.length > 0 ? data.splits.map((v) => v.toFixed(0)).join(' + ') : '0';
      if (Math.abs(diffCm) < 0.05) {
        badge.textContent = `${data.layer.name}: ${expr} = ${data.sumSplits.toFixed(1)} cm ✓`;
        badge.style.background = 'rgba(16, 185, 129, 0.2)';
        badge.style.color = '#34d399';
      } else {
        badge.textContent = `Suma ${data.sumSplits.toFixed(1)} cm ≠ ${data.layer.name} (${data.layerCm.toFixed(1)} cm)`;
        badge.style.background = 'rgba(245, 158, 11, 0.22)';
        badge.style.color = '#fbbf24';
      }
    }

    drawSubLayerSvg(data);

    if (btnAll) btnAll.disabled = !hasPts || data.interfaces.length === 0;
    if (btnCsv) btnCsv.disabled = !hasPts || data.interfaces.length === 0;

    box.innerHTML = data.interfaces
      .map((ifc, idx) => {
        const zInfo = samplePt
          ? `Ej. Pt ${escapeHtml(samplePt.name)}: <strong style="color:#34d399;">${(samplePt.z + ifc.deltaM).toFixed(3)} m</strong>`
          : 'Cargá tu archivo .TXT para ver la cota Z y descargar';
        return `
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.6rem; flex-wrap:wrap; background:var(--bg-input); border:1px solid var(--border); padding:0.5rem 0.7rem; border-radius:8px;">
            <div>
              <div style="font-weight:700; font-size:0.86rem; color:#f8fafc;">${escapeHtml(ifc.title)}</div>
              <div class="muted" style="font-size:0.78rem;">${zInfo}</div>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" data-sub-dl-idx="${idx}" ${hasPts ? '' : 'disabled'}>
              📥 Descargar .TXT
            </button>
          </div>
        `;
      })
      .join('');

    box.querySelectorAll('[data-sub-dl-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-sub-dl-idx'), 10);
        const ifc = data.interfaces[idx];
        if (!ifc || !hasPts) return;
        const baseName = (document.getElementById('txtBaseFileName') && document.getElementById('txtBaseFileName').value.trim()) || 'Replanteo_Obra';
        const content = buildTxtFileContentForLayer(ifc);
        downloadTextFile(`${baseName}_${ifc.fileSuffix}.txt`, content);
      });
    });
  }

  function downloadAllSubLayersTxt() {
    const data = computeSubLayerInterfaces();
    if (!data || !txtState.points || txtState.points.length === 0) return;
    const baseName = (document.getElementById('txtBaseFileName') && document.getElementById('txtBaseFileName').value.trim()) || 'Replanteo_Obra';
    data.interfaces.forEach((ifc, idx) => {
      setTimeout(() => {
        const content = buildTxtFileContentForLayer(ifc);
        downloadTextFile(`${baseName}_${ifc.fileSuffix}.txt`, content);
      }, idx * 240);
    });
  }

  function exportSubLayersCsv() {
    const data = computeSubLayerInterfaces();
    if (!data || !txtState.points || txtState.points.length === 0) return;
    const baseName = (document.getElementById('txtBaseFileName') && document.getElementById('txtBaseFileName').value.trim()) || 'Replanteo_Obra';
    const dec = parseInt(document.getElementById('txtOutDecimals') ? document.getElementById('txtOutDecimals').value : '3', 10) || 3;

    const header = [
      'Punto',
      'Norte',
      'Este',
      'Z_Original',
      ...data.interfaces.map((ifc) => `${ifc.shortLabel} (${ifc.deltaCm >= 0 ? '+' : ''}${ifc.deltaCm.toFixed(1)}cm)`),
      'Descripcion',
    ];
    const lines = [header.join(';')];
    txtState.points.forEach((pt) => {
      lines.push(
        [
          pt.name,
          pt.n.toFixed(dec),
          pt.e.toFixed(dec),
          pt.z.toFixed(dec),
          ...data.interfaces.map((ifc) => (pt.z + ifc.deltaM).toFixed(dec)),
          pt.desc || '',
        ].join(';')
      );
    });

    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${baseName}_Subcapas_${slugifyLayer(data.layer.name)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const sel = document.getElementById('txtSubLayerTarget');
    const orderEl = document.getElementById('txtSubLayerOrder');
    const splitsEl = document.getElementById('txtSubLayerSplits');
    const btnAll = document.getElementById('btnTxtDownloadAllSubLayers');
    const btnCsv = document.getElementById('btnTxtExportSubLayersCsv');

    if (sel) sel.addEventListener('change', renderTxtSubLayers);
    if (orderEl) orderEl.addEventListener('change', renderTxtSubLayers);
    if (splitsEl) splitsEl.addEventListener('input', renderTxtSubLayers);
    if (btnAll) btnAll.addEventListener('click', downloadAllSubLayersTxt);
    if (btnCsv) btnCsv.addEventListener('click', exportSubLayersCsv);

    document.querySelectorAll('[data-sub-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (splitsEl) {
          splitsEl.value = btn.getAttribute('data-sub-preset') || '10, 20';
          renderTxtSubLayers();
        }
      });
    });

    // Sincronizar automáticamente cada vez que cambian los puntos o las capas en app.js
    const dlContainer = document.getElementById('txtLayerDownloadsContainer');
    if (dlContainer && typeof MutationObserver !== 'undefined') {
      const obs = new MutationObserver(() => renderTxtSubLayers());
      obs.observe(dlContainer, { childList: true, subtree: false });
    }
    const layersList = document.getElementById('txtLayersList');
    if (layersList && typeof MutationObserver !== 'undefined') {
      const obsL = new MutationObserver(() => renderTxtSubLayers());
      obsL.observe(layersList, { childList: true, subtree: false });
    }

    renderTxtSubLayers();
  });
})();
