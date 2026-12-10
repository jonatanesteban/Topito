// Exportación exclusiva de Profundidades de Excavación por Tramo y Cotas de Cámaras (PDF / CSV)
function generatePlDepthsPdf() {
  const calc = plState && plState.computedRecord;
  if (!calc || !calc.rows || calc.rows.length < 2) return;

  const rows = calc.rows;
  const folder = typeof getActiveFolder === 'function' ? getActiveFolder() : null;
  const folderName = folder ? folder.name : 'Trabajo General';
  const diamExtM = (calc.diamMm + 2 * calc.wallMm) / 1000;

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

  const tramoRowsHtml = [];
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

    tramoRowsHtml.push(`
      <tr>
        <td><strong>Tramo ${i}: ${escapeHtml(a.name)} → ${escapeHtml(b.name)}</strong></td>
        <td>${len.toFixed(2)} m</td>
        <td><strong>${dIni.toFixed(2)} m</strong></td>
        <td><strong>${dFin.toFixed(2)} m</strong></td>
        <td style="color:#0369a1; font-weight:700;">${dProm.toFixed(2)} m</td>
        <td style="color:#b91c1c; font-weight:700;">${dMax.toFixed(2)} m</td>
        <td>${a.tapadaTn.toFixed(2)} m → ${b.tapadaTn.toFixed(2)} m</td>
        <td>−${(bajada * 100).toFixed(1)} cm</td>
      </tr>
    `);
  }

  const avgTotal = totalLen > 0 ? weightedSum / totalLen : 0;

  const camRowsHtml = rows
    .map(
      (r) => `
      <tr>
        <td><strong>${escapeHtml(r.name)}</strong></td>
        <td>${escapeHtml(r.prog || '')}</td>
        <td>${r.distAcum.toFixed(2)} m</td>
        <td>${r.tn.toFixed(3)}</td>
        <td style="color:#0369a1; font-weight:700;">${r.lomoEntrada.toFixed(3)}</td>
        <td><strong>${r.soleraSalida.toFixed(3)}</strong></td>
        <td>${r.baseExtSalida.toFixed(3)}</td>
        <td style="color:#b91c1c; font-weight:700;">${r.fondoZanja.toFixed(3)}</td>
        <td style="color:#047857; font-weight:700;">${r.tapadaTn.toFixed(2)} m</td>
        <td style="color:#b91c1c; font-weight:800;">${r.excavacion.toFixed(2)} m</td>
      </tr>
    `
    )
    .join('');

  const printWin = window.open('', '_blank', 'width=1050,height=850');
  if (!printWin) {
    alert('Permití las ventanas emergentes en tu navegador para generar el PDF.');
    return;
  }

  printWin.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <title>Profundidades y Cotas — ${escapeHtml(calc.label)}</title>
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; background: #ffffff; padding: 20px; font-size: 11px; }
        .header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2.5px solid #0f172a; padding-bottom: 10px; margin-bottom: 14px; }
        .header h1 { font-size: 16px; color: #0f172a; margin-bottom: 3px; }
        .header p { font-size: 10.5px; color: #334155; }
        .summary-bar { background: #f8fafc; border: 1.5px solid #0f172a; border-radius: 6px; padding: 9px 12px; margin-bottom: 14px; display: flex; flex-wrap: wrap; gap: 14px; font-size: 11px; }
        .summary-bar span strong { color: #0f172a; }
        h2 { font-size: 13px; color: #0f172a; margin: 14px 0 6px; border-left: 4px solid #0f172a; padding-left: 8px; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 12px; }
        th, td { border: 1px solid #64748b; padding: 5px 6px; text-align: center; }
        th { background: #e2e8f0; color: #0f172a; font-weight: 700; font-size: 10px; }
        td:first-child, th:first-child { text-align: left; }
        tr:nth-child(even) td { background: #f8fafc; }
        .footer-note { margin-top: 10px; font-size: 9.5px; color: #475569; border-top: 1px solid #cbd5e1; padding-top: 6px; }
        .no-print { text-align: right; margin-bottom: 10px; }
        .no-print button { background: #0f172a; color: #fff; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer; font-weight: 700; }
        @media print { .no-print { display: none; } body { padding: 8px; } }
      </style>
    </head>
    <body>
      <div class="no-print">
        <button onclick="window.print()">🖨️ Imprimir / Guardar PDF</button>
      </div>
      <div class="header">
        <div>
          <h1>PLANILLA DE PROFUNDIDADES DE EXCAVACIÓN Y COTAS</h1>
          <p><strong>Obra:</strong> ${escapeHtml(calc.label)} &nbsp;|&nbsp; <strong>Carpeta:</strong> ${escapeHtml(folderName)}</p>
        </div>
        <div style="text-align:right;">
          <p><strong>Caño:</strong> Ø int ${calc.diamMm} mm / Ø ext ${diamExtM.toFixed(2)} m (pared ${calc.wallMm} mm)</p>
          <p><strong>Cama asiento:</strong> ${calc.beddingCm} cm &nbsp;|&nbsp; <strong>Fecha:</strong> ${new Date().toLocaleDateString('es-AR')}</p>
        </div>
      </div>

      <div class="summary-bar">
        <span><strong>Longitud Total:</strong> ${totalLen.toFixed(2)} m</span>
        <span><strong>Excavación Mínima:</strong> ${minDepth.toFixed(2)} m (${escapeHtml(minWhere)})</span>
        <span><strong>Excavación Promedio:</strong> ${avgTotal.toFixed(2)} m</span>
        <span><strong>Excavación Máxima:</strong> ${maxDepth.toFixed(2)} m (${escapeHtml(maxWhere)})</span>
      </div>

      <h2>1. Profundidad de Excavación por Tramo entre Cámaras</h2>
      <table>
        <thead>
          <tr>
            <th>Tramo entre Cámaras</th>
            <th>Largo [m]</th>
            <th>Prof. Inicio (TN → Zanja)</th>
            <th>Prof. Final (TN → Zanja)</th>
            <th>Prof. Promedio</th>
            <th>Prof. Máxima</th>
            <th>Prof. al Lomo (Tapada TN)</th>
            <th>Bajada Caño (ΔZ)</th>
          </tr>
        </thead>
        <tbody>${tramoRowsHtml.join('')}</tbody>
      </table>

      <h2>2. Cotas del Caño y Profundidad de Excavación por Cámara [m]</h2>
      <table>
        <thead>
          <tr>
            <th>Cámara</th>
            <th>Progresiva</th>
            <th>Dist. Acum.</th>
            <th>Terreno Nat. (TN)</th>
            <th>Cota Lomo</th>
            <th>Cota Solera</th>
            <th>Cota Base Ext.</th>
            <th>Cota Fondo Zanja</th>
            <th>Tapada TN</th>
            <th>Excavación Total</th>
          </tr>
        </thead>
        <tbody>${camRowsHtml}</tbody>
      </table>

      <div class="footer-note">
        Generado con TOPITO — Profundidad de Excavación medida desde Terreno Natural (TN) hasta Fondo de Zanja (incluye pared del caño y cama de asiento de ${calc.beddingCm} cm).
      </div>
    </body>
    </html>
  `);
  printWin.document.close();
}

function exportPlDepthsCsv() {
  const calc = plState && plState.computedRecord;
  if (!calc || !calc.rows || calc.rows.length < 2) return;
  const rows = calc.rows;

  const lines = [];
  lines.push(`PROFUNDIDADES DE EXCAVACION Y COTAS;${calc.label}`);
  lines.push(`Cano Ø int [mm];${calc.diamMm};Pared [mm];${calc.wallMm};Ø ext [m];${((calc.diamMm + 2 * calc.wallMm) / 1000).toFixed(2)};Cama asiento [cm];${calc.beddingCm}`);
  lines.push('');
  lines.push('1. PROFUNDIDADES POR TRAMO ENTRE CAMARAS');
  lines.push('Tramo;Largo [m];Prof. Inicio [m];Prof. Final [m];Prof. Promedio [m];Prof. Maxima [m];Tapada Lomo Inicio [m];Tapada Lomo Final [m];Bajada Cano [cm]');

  for (let i = 1; i < rows.length; i++) {
    const a = rows[i - 1];
    const b = rows[i];
    const dProm = (a.excavacion + b.excavacion) / 2;
    const dMax = Math.max(a.excavacion, b.excavacion);
    const bajadaCm = Math.abs(a.soleraSalida - b.soleraEntrada) * 100;
    lines.push([
      `Tramo ${i}: ${a.name} -> ${b.name}`,
      b.distSeg.toFixed(2),
      a.excavacion.toFixed(2),
      b.excavacion.toFixed(2),
      dProm.toFixed(2),
      dMax.toFixed(2),
      a.tapadaTn.toFixed(2),
      b.tapadaTn.toFixed(2),
      (-bajadaCm).toFixed(1),
    ].join(';'));
  }

  lines.push('');
  lines.push('2. COTAS Y EXCAVACION POR CAMARA');
  lines.push('Camara;Progresiva;Dist. Acum. [m];Terreno Natural [m];Cota Lomo [m];Cota Solera [m];Cota Base Ext. [m];Cota Fondo Zanja [m];Tapada TN [m];Excavacion Total [m]');

  rows.forEach((r) => {
    lines.push([
      r.name,
      r.prog || '',
      r.distAcum.toFixed(2),
      r.tn.toFixed(3),
      r.lomoEntrada.toFixed(3),
      r.soleraSalida.toFixed(3),
      r.baseExtSalida.toFixed(3),
      r.fondoZanja.toFixed(3),
      r.tapadaTn.toFixed(2),
      r.excavacion.toFixed(2),
    ].join(';'));
  });

  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `TOPITO_Profundidades_y_Cotas.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

document.addEventListener('DOMContentLoaded', () => {
  const btnPdf = document.getElementById('btnExportPlDepthsPdf');
  const btnCsv = document.getElementById('btnExportPlDepthsCsv');
  if (btnPdf) btnPdf.addEventListener('click', generatePlDepthsPdf);
  if (btnCsv) btnCsv.addEventListener('click', exportPlDepthsCsv);

  // Asegurar que al restaurar el colector por defecto queden Cama = 0 cm y Tapada Inicial = 30 cm
  const btnReset = document.getElementById('btnPlResetDefault');
  if (btnReset) {
    btnReset.addEventListener('click', () => {
      const bed = document.getElementById('plBeddingCm');
      const tap = document.getElementById('plInitTapadaCm');
      const minTap = document.getElementById('plMinTapadaCm');
      if (bed) bed.value = '0';
      if (tap) tap.value = '30';
      if (minTap) minTap.value = '30';
      if (typeof calculatePipeLine === 'function') calculatePipeLine();
    });
  }
});
