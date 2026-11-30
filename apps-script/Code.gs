/**
 * Registro de aperturas del Calendario de Adviento.
 * Pegar este archivo completo en Apps Script (ver README, paso 3).
 * Los datos se guardan en una hoja "registro" de la planilla de Google.
 */

// ====== CONFIGURAR ======
const CLAVE = 'CAMBIA-ESTA-CLAVE';     // tu clave privada para el panel y el modo prueba
const EMAIL_AVISO = '';                // opcional: tu mail para recibir un aviso cuando abra un día nuevo
const ZONA = 'America/Argentina/Buenos_Aires';
const ANIO = 2026;
// ========================

const HOJA = 'registro';
const EVENTOS = ['visita', 'abrio', 'reabrio'];

function ahora_() {
  return Utilities.formatDate(new Date(), ZONA, 'yyyy-MM-dd HH:mm:ss');
}

function hoja_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(HOJA);
  if (!sh) {
    sh = ss.insertSheet(HOJA);
    sh.getRange('A:A').setNumberFormat('@'); // guardar fecha como texto
    sh.appendRow(['fecha_hora', 'evento', 'dia', 'dispositivo']);
    sh.setFrozenRows(1);
  }
  return sh;
}

function salida_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function filas_() {
  const v = hoja_().getDataRange().getValues();
  return v.slice(1).map(r => ({ fecha: String(r[0]), evento: String(r[1]), dia: Number(r[2]), dispositivo: String(r[3]) }));
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  switch (p.action) {
    case 'now': {
      const a = ahora_();
      return salida_({ hoy: a.slice(0, 10), ahora: a });
    }
    case 'check':
      return salida_({ ok: p.key === CLAVE, v: 2 });

    case 'opened': { // solo días abiertos (sin datos sensibles)
      const abiertos = {};
      filas_().forEach(f => {
        if (f.dispositivo !== 'tester' && f.evento === 'abrio' && !abiertos[f.dia]) abiertos[f.dia] = f.fecha;
      });
      return salida_({ abiertos: abiertos });
    }
    case 'track': {
      const evento = String(p.evento || '');
      const dia = parseInt(p.dia, 10) || 0;
      if (EVENTOS.indexOf(evento) === -1 || dia < 0 || dia > 25) return salida_({ ok: false });
      const esTester = p.tester === '1';
      if (esTester && p.key !== CLAVE) return salida_({ ok: false });
      const lock = LockService.getScriptLock();
      lock.waitLock(10000);
      try {
        const yaAbierto = evento === 'abrio' && filas_().some(f => f.dispositivo !== 'tester' && f.evento === 'abrio' && f.dia === dia);
        const disp = esTester ? 'tester' : ((p.ua === 'móvil' || p.ua === 'computadora') ? p.ua : 'otro');
        hoja_().appendRow([ahora_(), evento, dia, disp]);
        if (!esTester && evento === 'abrio' && !yaAbierto && EMAIL_AVISO) {
          MailApp.sendEmail(EMAIL_AVISO, 'Calendario de Adviento: abrió el día ' + dia,
            'Abrió el día ' + dia + ' el ' + ahora_() + '.');
        }
      } finally {
        lock.releaseLock();
      }
      return salida_({ ok: true });
    }
    case 'log': { // panel privado
      if (p.key !== CLAVE) return salida_({ error: 'clave incorrecta' });
      return salida_({ anio: ANIO, hoy: ahora_(), filas: filas_() });
    }
  }
  return salida_({ ok: true, mensaje: 'Calendario de Adviento activo' });
}
