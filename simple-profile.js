// Tarea 12: Perfil Transversal Simple (Completo o Medio Perfil Izq / Der)
(function () {
  let lastSimpleProfile = null;

  function parseNum(raw, fallback) {
    if (raw === undefined || raw === null) return fallback;
    const norm = String(raw).trim().replace(',', '.');
    if (norm === '' || norm === '-' || norm === '.') return fallback;
    const v = parseFloat(norm);
    return isNaN(v) ? fallback : v;
  }

  function updateModeVisibility() {
    const mode = document.getElementById('spSimMode') ? document.getElementById('spSimMode').value : 'full';
    const grpTotal = document.getElementById('groupSpSimTotalWidth');
    const boxLeft = document.getElementById('boxSpSimLeft');
    const boxRight = document.getElementById('boxSpSimRight');

    if (grpTotal) grpTotal.classList.toggle('hidden', mode !== 'full');
    if (boxLeft) boxLeft.classList.toggle('hidden', mode === 'half-right');
    if (boxRight) boxRight.classList.toggle('hidden', mode === 'half-left');
  }

  function openSimpleProfileView() {
    const folder = typeof getActiveFolder === 'function' ? getActiveFolder() : null;
    if (!folder) {
      if (typeof navigateTo === 'function') navigateTo('home');
      return;
    }
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const view = document.getElementById('view-simple-profile');
    if (view) view.classList.add('active');
    const badge = document.getElementById('simpleProfFolderBadge');
    if (badge) badge.textContent = folder.name;

    const bc = document.getElementById('breadcrumb');
    if (bc) {
      bc.innerHTML = `
        <span class="crumb-link" id="bcSpHome">Inicio</span>
        <span>/</span>
        <span class="crumb-link" id="bcSpFolder">${escapeHtml(folder.name)}</span>
        <span>/</span>
        <span class="crumb-current">Perfil Transversal Simple</span>
      `;
      const h = document.getElementById('bcSpHome');
      const f = document.getElementById('bcSpFolder');
      if (h) h.addEventListener('click', () => navigateTo('home'));
      if (f) f.addEventListener('click', () => navigateTo('folder', folder.id));
    }

    updateModeVisibility();
    calculateSimpleProfile();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function loadFullProfileDefaults() {
    document.getElementById('spSimMode').value = 'full';
    document.getElementById('spSimLabel').value = 'Perfil Transversal';
    document.getElementById('spSimTotalWidth').value = '13.5484';
    document.getElementById('spSimLeftHalfW').value = '6.7742';
    document.getElementById('spSimLeftStartZ').value = '273.062';
    document.getElementById('spSimLeftTaludD').value = '1.14';
    document.getElementById('spSimLeftPieZ').value = '272.786';
    document.getElementById('spSimEjeZ').value = '273.284';
    document.getElementById('spSimEjeTnZ').value = '';
    document.getElementById('spSimRightHalfW').value = '6.7742';
    document.getElementById('spSimRightStartZ').value = '273.242';
    document.getElementById('spSimRightTaludD').value = '1.15';
    document.getElementById('spSimRightPieZ').value = '273.190';
    updateModeVisibility();
    calculateSimpleProfile();
  }

  function loadHalfProfileDefaults() {
    document.getElementById('spSimMode').value = 'half-left';
    document.getElementById('spSimLabel').value = 'Medio Perfil Transversal';
    document.getElementById('spSimLeftHalfW').value = '5.10';
    document.getElementById('spSimLeftStartZ').value = '275.868';
    document.getElementById('spSimLeftTaludD').value = '1.00';
    document.getElementById('spSimLeftPieZ').value = '275.589';
    document.getElementById('spSimEjeZ').value = '276.079';
    document.getElementById('spSimEjeTnZ').value = '';
    updateModeVisibility();
    calculateSimpleProfile();
  }

  function interpBaseZ(x, xL, zL, xEje, zEjeTn, xR, zR) {
    if (zEjeTn === null) {
      const t = (x - xL) / Math.max(xR - xL, 0.0001);
      return zL + t * (zR - zL);
    }
    if (x <= xEje) {
      const t = (x - xL) / Math.max(xEje - xL, 0.0001);
      return zL + t * (zEjeTn - zL);
    }
    const t = (x - xEje) / Math.max(xR - xEje, 0.0001);
    return zEjeTn + t * (zR - zEjeTn);
  }

  function calculateSimpleProfile() {
    const mode = document.getElementById('spSimMode') ? document.getElementById('spSimMode').value : 'full';
    const label = (document.getElementById('spSimLabel').value || '').trim() || 'Perfil Transversal';
    const leftHalfW = Math.max(0.1, parseNum(document.getElementById('spSimLeftHalfW').value, 5.1));
    const rightHalfW = Math.max(0.1, parseNum(document.getElementById('spSimRightHalfW').value, 5.1));
    const leftTaludD = Math.max(0.05, parseNum(document.getElementById('spSimLeftTaludD').value, 1.0));
    const rightTaludD = Math.max(0.05, parseNum(document.getElementById('spSimRightTaludD').value, 1.0));

    const leftStartZ = parseNum(document.getElementById('spSimLeftStartZ').value, 275.868);
    const leftPieZ = parseNum(document.getElementById('spSimLeftPieZ').value, 275.589);
    const ejeZ = parseNum(document.getElementById('spSimEjeZ').value, 276.079);
    const rightStartZ = parseNum(document.getElementById('spSimRightStartZ').value, 275.868);
    const rightPieZ = parseNum(document.getElementById('spSimRightPieZ').value, 275.589);

    const rawTnEje = (document.getElementById('spSimEjeTnZ').value || '').trim();
    const ejeTnZ = rawTnEje === '' ? null : parseNum(rawTnEje, null);

    let points = [];
    let anchoCoron = 0;
    let anchoTotal = 0;
    let bombIzqPct = 0;
    let bombDerPct = 0;

    if (mode === 'half-left') {
      const xPieL = -(leftHalfW + leftTaludD);
      const xIniL = -leftHalfW;
      const zBaseEje = ejeTnZ !== null ? ejeTnZ : leftPieZ;
      anchoCoron = leftHalfW;
      anchoTotal = leftHalfW + leftTaludD;
      bombIzqPct = ((leftStartZ - ejeZ) / leftHalfW) * 100;

      const rawPts = [
        { id: 'Pie de Talud', x: xPieL, z: leftPieZ, color: '#38bdf8', isPie: true },
        { id: 'Inicio Relleno', x: xIniL, z: leftStartZ, color: '#38bdf8', isPie: false },
        { id: 'Eje / Borde', x: 0, z: ejeZ, color: '#f59e0b', isPie: false },
      ];
      points = rawPts.map((p) => {
        const t = (p.x - xPieL) / Math.max(0 - xPieL, 0.0001);
        const zBase = leftPieZ + t * (zBaseEje - leftPieZ);
        return { ...p, zBase, fillH: p.z - zBase };
      });
    } else if (mode === 'half-right') {
      const xIniR = rightHalfW;
      const xPieR = rightHalfW + rightTaludD;
      const zBaseEje = ejeTnZ !== null ? ejeTnZ : rightPieZ;
      anchoCoron = rightHalfW;
      anchoTotal = rightHalfW + rightTaludD;
      bombDerPct = ((rightStartZ - ejeZ) / rightHalfW) * 100;

      const rawPts = [
        { id: 'Eje / Borde', x: 0, z: ejeZ, color: '#f59e0b', isPie: false },
        { id: 'Inicio Relleno', x: xIniR, z: rightStartZ, color: '#34d399', isPie: false },
        { id: 'Pie de Talud', x: xPieR, z: rightPieZ, color: '#34d399', isPie: true },
      ];
      points = rawPts.map((p) => {
        const t = (p.x - 0) / Math.max(xPieR - 0, 0.0001);
        const zBase = zBaseEje + t * (rightPieZ - zBaseEje);
        return { ...p, zBase, fillH: p.z - zBase };
      });
    } else {
      const xPieL = -(leftHalfW + leftTaludD);
      const xIniL = -leftHalfW;
      const xIniR = rightHalfW;
      const xPieR = rightHalfW + rightTaludD;
      anchoCoron = leftHalfW + rightHalfW;
      anchoTotal = leftTaludD + anchoCoron + rightTaludD;
      bombIzqPct = ((leftStartZ - ejeZ) / leftHalfW) * 100;
      bombDerPct = ((rightStartZ - ejeZ) / rightHalfW) * 100;

      const rawPts = [
        { id: 'Pie Talud Izq.', x: xPieL, z: leftPieZ, color: '#38bdf8', isPie: true },
        { id: 'Inicio Relleno Izq.', x: xIniL, z: leftStartZ, color: '#38bdf8', isPie: false },
        { id: 'Eje Central', x: 0, z: ejeZ, color: '#f59e0b', isPie: false },
        { id: 'Inicio Relleno Der.', x: xIniR, z: rightStartZ, color: '#34d399', isPie: false },
        { id: 'Pie Talud Der.', x: xPieR, z: rightPieZ, color: '#34d399', isPie: true },
      ];
      points = rawPts.map((p) => {
        const zBase = interpBaseZ(p.x, xPieL, leftPieZ, 0, ejeTnZ, xPieR, rightPieZ);
        return { ...p, zBase, fillH: p.z - zBase };
      });
    }

    lastSimpleProfile = {
      mode,
      label,
      anchoCoron,
      anchoTotal,
      leftHalfW,
      rightHalfW,
      leftTaludD,
      rightTaludD,
      ejeTnZ,
      bombIzqPct,
      bombDerPct,
      points,
    };

    drawSimpleProfileSvg(lastSimpleProfile, document.getElementById('spSimpleSvg'));
    renderSimpleProfileTable(lastSimpleProfile);
  }

  function drawSimpleProfileSvg(calc, svg) {
    if (!svg || !calc) return;
    const pts = calc.points;
    const minX = pts[0].x;
    const maxX = pts[pts.length - 1].x;
    const spanX = Math.max(maxX - minX, 1);

    const allZ = pts.flatMap((p) => [p.z, p.zBase]);
    const rawMinZ = Math.min(...allZ);
    const rawMaxZ = Math.max(...allZ);
    const spanRawZ = Math.max(rawMaxZ - rawMinZ, 0.25);
    const minZ = rawMinZ - spanRawZ * 0.28;
    const maxZ = rawMaxZ + spanRawZ * 0.42;
    const spanZ = maxZ - minZ;

    const padL = 78;
    const padR = 930;
    const topY = 36;
    const botY = 270;

    const mapX = (x) => padL + ((x - minX) / spanX) * (padR - padL);
    const mapY = (z) => botY - ((z - minZ) / spanZ) * (botY - topY);

    let html = `
      <text x="${padL}" y="20" fill="#f8fafc" font-size="12.5" font-weight="bold">
        ${escapeHtml(calc.label)}
      </text>
    `;

    // Grilla horizontal de cotas
    for (let g = 0; g <= 4; g++) {
      const zVal = minZ + (spanZ * g) / 4;
      const yG = mapY(zVal);
      html += `
        <line x1="${padL}" y1="${yG.toFixed(1)}" x2="${padR}" y2="${yG.toFixed(1)}" stroke="#334155" stroke-width="1" stroke-dasharray="3,4" />
        <text x="${padL - 8}" y="${(yG + 3.5).toFixed(1)}" text-anchor="end" fill="#cbd5e1" font-size="9.5" font-weight="bold">${zVal.toFixed(2)}</text>
      `;
    }
    html += `<rect x="${padL}" y="${topY}" width="${padR - padL}" height="${botY - topY}" fill="none" stroke="#475569" stroke-width="1.2" />`;

    // Línea vertical del Eje (0.00 m)
    const xEjePx = mapX(0);
    html += `<line x1="${xEjePx.toFixed(1)}" y1="${topY}" x2="${xEjePx.toFixed(1)}" y2="${botY}" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="5,4" />`;

    // Polígono de relleno
    const topPoly = pts.map((p) => `${mapX(p.x).toFixed(1)},${mapY(p.z).toFixed(1)}`);
    const botPoly = [...pts].reverse().map((p) => `${mapX(p.x).toFixed(1)},${mapY(p.zBase).toFixed(1)}`);
    html += `
      <polygon points="${[...topPoly, ...botPoly].join(' ')}" fill="#f59e0b" fill-opacity="0.22" />
      <polyline fill="none" stroke="#10b981" stroke-width="2.2" stroke-dasharray="6,4" points="${pts.map((p) => `${mapX(p.x).toFixed(1)},${mapY(p.zBase).toFixed(1)}`).join(' ')}" />
      <polyline fill="none" stroke="#f59e0b" stroke-width="3.2" points="${topPoly.join(' ')}" />
    `;

    // Puntos clave + etiquetas de cota sin solapamiento
    pts.forEach((p, idx) => {
      const px = mapX(p.x);
      const py = mapY(p.z);
      const isFirst = idx === 0;
      const isLast = idx === pts.length - 1;
      const anchor = isFirst ? 'start' : isLast ? 'end' : 'middle';
      const yLbl = p.isPie ? py + 16 : py - 14;
      const yName = p.isPie ? py + 28 : py - 26;
      const dxOff = isFirst ? 6 : isLast ? -6 : 0;

      html += `
        <line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${px.toFixed(1)}" y2="${botY}" stroke="${p.color}" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="2,3" />
        <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.5" fill="${p.color}" stroke="#0f172a" stroke-width="1.5" />
        <text x="${(px + dxOff).toFixed(1)}" y="${yName.toFixed(1)}" text-anchor="${anchor}" fill="#cbd5e1" font-size="9.5" font-weight="bold">${escapeHtml(p.id)}</text>
        <text x="${(px + dxOff).toFixed(1)}" y="${yLbl.toFixed(1)}" text-anchor="${anchor}" fill="#f8fafc" font-size="10.5" font-weight="bold">${p.z.toFixed(3)} m</text>
      `;
    });

    // Cotas horizontales debajo del gráfico
    const yDim1 = 298;
    const yDim2 = 332;
    const yDim3 = 366;

    // Nivel 1: segmentos entre puntos consecutivos
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1];
      const b = pts[i];
      const dist = Math.abs(b.x - a.x);
      const xa = mapX(a.x);
      const xb = mapX(b.x);
      const xm = (xa + xb) / 2;
      const col = a.isPie || b.isPie ? '#38bdf8' : '#f59e0b';
      html += `
        <line x1="${xa.toFixed(1)}" y1="${yDim1}" x2="${xb.toFixed(1)}" y2="${yDim1}" stroke="${col}" stroke-width="1.6" />
        <line x1="${xa.toFixed(1)}" y1="${yDim1 - 5}" x2="${xa.toFixed(1)}" y2="${yDim1 + 5}" stroke="${col}" stroke-width="1.4" />
        <line x1="${xb.toFixed(1)}" y1="${yDim1 - 5}" x2="${xb.toFixed(1)}" y2="${yDim1 + 5}" stroke="${col}" stroke-width="1.4" />
        <text x="${xm.toFixed(1)}" y="${yDim1 - 6}" text-anchor="middle" fill="${col}" font-size="10" font-weight="bold">${dist.toFixed(2)} m</text>
      `;
    }

    if (calc.mode === 'full') {
      const xIL = mapX(pts[1].x);
      const xIR = mapX(pts[3].x);
      html += `
        <line x1="${xIL.toFixed(1)}" y1="${yDim2}" x2="${xIR.toFixed(1)}" y2="${yDim2}" stroke="#fbbf24" stroke-width="1.8" />
        <line x1="${xIL.toFixed(1)}" y1="${yDim2 - 5}" x2="${xIL.toFixed(1)}" y2="${yDim2 + 5}" stroke="#fbbf24" stroke-width="1.6" />
        <line x1="${xIR.toFixed(1)}" y1="${yDim2 - 5}" x2="${xIR.toFixed(1)}" y2="${yDim2 + 5}" stroke="#fbbf24" stroke-width="1.6" />
        <text x="${((xIL + xIR) / 2).toFixed(1)}" y="${yDim2 - 6}" text-anchor="middle" fill="#fbbf24" font-size="10.2" font-weight="bold">Ancho Relleno (Inicio a Inicio): ${calc.anchoCoron.toFixed(4)} m</text>
      `;

      const xPL = mapX(pts[0].x);
      const xPR = mapX(pts[4].x);
      html += `
        <line x1="${xPL.toFixed(1)}" y1="${yDim3}" x2="${xPR.toFixed(1)}" y2="${yDim3}" stroke="#34d399" stroke-width="1.8" />
        <line x1="${xPL.toFixed(1)}" y1="${yDim3 - 5}" x2="${xPL.toFixed(1)}" y2="${yDim3 + 5}" stroke="#34d399" stroke-width="1.6" />
        <line x1="${xPR.toFixed(1)}" y1="${yDim3 - 5}" x2="${xPR.toFixed(1)}" y2="${yDim3 + 5}" stroke="#34d399" stroke-width="1.6" />
        <text x="${((xPL + xPR) / 2).toFixed(1)}" y="${yDim3 - 6}" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="bold">Ancho Total (Pie de Talud a Pie de Talud): ${calc.anchoTotal.toFixed(4)} m</text>
      `;
    } else {
      const xStart = mapX(pts[0].x);
      const xEnd = mapX(pts[pts.length - 1].x);
      html += `
        <line x1="${xStart.toFixed(1)}" y1="${yDim2 + 8}" x2="${xEnd.toFixed(1)}" y2="${yDim2 + 8}" stroke="#34d399" stroke-width="1.8" />
        <line x1="${xStart.toFixed(1)}" y1="${yDim2 + 3}" x2="${xStart.toFixed(1)}" y2="${yDim2 + 13}" stroke="#34d399" stroke-width="1.6" />
        <line x1="${xEnd.toFixed(1)}" y1="${yDim2 + 3}" x2="${xEnd.toFixed(1)}" y2="${yDim2 + 13}" stroke="#34d399" stroke-width="1.6" />
        <text x="${((xStart + xEnd) / 2).toFixed(1)}" y="${yDim2 + 2}" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="bold">Ancho Total Medio Perfil (Pie → Eje): ${calc.anchoTotal.toFixed(2)} m</text>
      `;
    }

    svg.innerHTML = html;
  }

  function renderSimpleProfileTable(calc) {
    const box = document.getElementById('spSimpleTableContainer');
    if (!box || !calc) return;
    box.innerHTML = `
      <table class="records-table" style="font-size:0.86rem;">
        <thead>
          <tr>
            <th>Punto del Perfil</th>
            <th>Dist. al Eje [m]</th>
            <th>Cota Relleno [m]</th>
            <th>Cota Base TN [m]</th>
          </tr>
        </thead>
        <tbody>
          ${calc.points
            .map((p) => {
              const signX = p.x > 0 ? '+' : '';
              return `
                <tr>
                  <td><strong>${escapeHtml(p.id)}</strong></td>
                  <td>${signX}${p.x.toFixed(4)} m</td>
                  <td><strong style="color:var(--primary);">${p.z.toFixed(3)} m</strong></td>
                  <td>${p.zBase.toFixed(3)} m</td>
                </tr>
              `;
            })
            .join('')}
        </tbody>
      </table>
    `;
  }

  function exportSimpleProfilePdf() {
    if (!lastSimpleProfile) return;
    const calc = lastSimpleProfile;
    const folder = typeof getActiveFolder === 'function' ? getActiveFolder() : null;
    const folderName = folder ? folder.name : 'Trabajo General';
    const rawSvg = document.getElementById('spSimpleSvg').outerHTML;
    const lightSvg =
      typeof adaptSvgForLightPdf === 'function'
        ? adaptSvgForLightPdf(rawSvg)
        : rawSvg.replace(/#f8fafc/gi, '#0f172a').replace(/#cbd5e1/gi, '#334155').replace(/#fde68a/gi, '#92400e');

    const rowsHtml = calc.points
      .map(
        (p) => `
          <tr>
            <td><strong>${escapeHtml(p.id)}</strong></td>
            <td>${p.x > 0 ? '+' : ''}${p.x.toFixed(4)} m</td>
            <td><strong>${p.z.toFixed(3)} m</strong></td>
            <td>${p.zBase.toFixed(3)} m</td>
          </tr>
        `
      )
      .join('');

    const w = window.open('', '_blank', 'width=1050,height=850');
    if (!w) {
      alert('Permití las ventanas emergentes en tu navegador para generar el PDF.');
      return;
    }
    w.document.write(`
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8" />
        <title>${escapeHtml(calc.label)}</title>
        <style>
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; background: #ffffff; padding: 18px; font-size: 11px; }
          .header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2.5px solid #0f172a; padding-bottom: 8px; margin-bottom: 12px; }
          .header h1 { font-size: 16px; color: #0f172a; }
          .svg-wrap { border: 1px solid #cbd5e1; border-radius: 6px; padding: 6px; margin-bottom: 12px; background: #ffffff; }
          .svg-wrap svg { width: 100%; height: auto; }
          table { width: 100%; border-collapse: collapse; }
          th, td { border: 1px solid #64748b; padding: 6px; text-align: center; }
          th { background: #e2e8f0; color: #0f172a; font-weight: 700; }
          td:first-child, th:first-child { text-align: left; }
          .no-print { text-align: right; margin-bottom: 8px; }
          .no-print button { background: #0f172a; color: #fff; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer; font-weight: 700; }
          @media print { .no-print { display: none; } body { padding: 6px; } }
        </style>
      </head>
      <body>
        <div class="no-print"><button onclick="window.print()">🖨️ Imprimir / Guardar PDF</button></div>
        <div class="header">
          <div>
            <h1>${escapeHtml(calc.label)}</h1>
            <p><strong>Carpeta:</strong> ${escapeHtml(folderName)}</p>
          </div>
          <div style="text-align:right;">
            <p><strong>Fecha:</strong> ${new Date().toLocaleDateString('es-AR')}</p>
          </div>
        </div>
        <div class="svg-wrap">${lightSvg}</div>
        <table>
          <thead>
            <tr>
              <th>Punto del Perfil</th>
              <th>Dist. al Eje [m]</th>
              <th>Cota Relleno [m]</th>
              <th>Cota Base TN [m]</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </body>
      </html>
    `);
    w.document.close();
  }

  function exportSimpleProfileCsv() {
    if (!lastSimpleProfile) return;
    const calc = lastSimpleProfile;
    const lines = [
      `PERFIL TRANSVERSAL;${calc.label}`,
      '',
      'Punto;Dist. al Eje [m];Cota Relleno [m];Cota Base TN [m]',
      ...calc.points.map((p) =>
        [p.id, p.x.toFixed(4), p.z.toFixed(3), p.zBase.toFixed(3)].join(';')
      ),
    ];
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `TOPITO_Perfil_Simple.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function saveSimpleProfileToFolder() {
    if (!lastSimpleProfile || typeof getActiveFolder !== 'function') return;
    const folder = getActiveFolder();
    if (!folder) return;
    folder.records = folder.records || [];
    const rec = {
      id: 'calc_' + Date.now(),
      taskType: 'Perfil Transversal Simple',
      label: lastSimpleProfile.label,
      z1: lastSimpleProfile.points[0].z,
      z2: lastSimpleProfile.points[lastSimpleProfile.points.length - 1].z,
      dh: lastSimpleProfile.anchoTotal,
      pendientePct: lastSimpleProfile.bombIzqPct || lastSimpleProfile.bombDerPct || 0,
      summary: `${lastSimpleProfile.mode === 'full' ? 'Completo' : 'Medio Perfil'} | Ancho total ${lastSimpleProfile.anchoTotal.toFixed(2)}m`,
      simpleProfileData: lastSimpleProfile,
      timestamp: new Date().toLocaleString('es-AR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    folder.records.unshift(rec);
    if (typeof saveFolders === 'function') saveFolders();
    const btn = document.getElementById('btnSimpleProfSave');
    if (btn) {
      btn.textContent = '✓ Guardado en la carpeta';
      setTimeout(() => {
        btn.textContent = '💾 Guardar en Carpeta';
      }, 2000);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const card = document.getElementById('taskSimpleProfile');
    if (card) card.addEventListener('click', openSimpleProfileView);

    const btnBack = document.getElementById('btnBackToFolderFromSimpleProf');
    if (btnBack) {
      btnBack.addEventListener('click', () => {
        if (typeof navigateTo === 'function' && typeof state !== 'undefined') {
          navigateTo('folder', state.activeFolderId);
        }
      });
    }

    const modeSel = document.getElementById('spSimMode');
    if (modeSel) {
      modeSel.addEventListener('change', () => {
        updateModeVisibility();
        calculateSimpleProfile();
      });
    }

    const btnHalf = document.getElementById('btnSimpleProfLoadHalf');
    if (btnHalf) btnHalf.addEventListener('click', loadHalfProfileDefaults);

    const btnReset = document.getElementById('btnSimpleProfReset');
    if (btnReset) btnReset.addEventListener('click', loadFullProfileDefaults);

    const btnPdf = document.getElementById('btnSimpleProfPdf');
    if (btnPdf) btnPdf.addEventListener('click', exportSimpleProfilePdf);

    const btnCsv = document.getElementById('btnSimpleProfCsv');
    if (btnCsv) btnCsv.addEventListener('click', exportSimpleProfileCsv);

    const btnSave = document.getElementById('btnSimpleProfSave');
    if (btnSave) btnSave.addEventListener('click', saveSimpleProfileToFolder);

    const totalW = document.getElementById('spSimTotalWidth');
    const leftW = document.getElementById('spSimLeftHalfW');
    const rightW = document.getElementById('spSimRightHalfW');

    if (totalW) {
      totalW.addEventListener('input', () => {
        const w = parseNum(totalW.value, NaN);
        if (!isNaN(w) && w > 0.2) {
          const half = (w / 2).toFixed(4);
          if (leftW) leftW.value = half;
          if (rightW) rightW.value = half;
        }
        calculateSimpleProfile();
      });
    }

    const syncTotalFromSides = () => {
      const l = parseNum(leftW && leftW.value, 0);
      const r = parseNum(rightW && rightW.value, 0);
      if (totalW && l > 0 && r > 0) totalW.value = (l + r).toFixed(4);
      calculateSimpleProfile();
    };
    if (leftW) leftW.addEventListener('input', syncTotalFromSides);
    if (rightW) rightW.addEventListener('input', syncTotalFromSides);

    [
      'spSimLabel',
      'spSimLeftStartZ',
      'spSimLeftTaludD',
      'spSimLeftPieZ',
      'spSimEjeZ',
      'spSimEjeTnZ',
      'spSimRightStartZ',
      'spSimRightTaludD',
      'spSimRightPieZ',
    ].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', calculateSimpleProfile);
    });
  });
})();
