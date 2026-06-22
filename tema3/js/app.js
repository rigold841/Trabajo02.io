// ── Valores por defecto ──
const hoy = new Date().toISOString().split('T')[0];
document.getElementById('inputFecha').value = hoy;
document.getElementById('inputInstitucion').value = 'Universidad Nacional';
document.getElementById('inputFirmante').value = 'Ing. Ángel Inchausti';

// Número de certificado único
const numCert = 'CERT-' + Date.now().toString(36).toUpperCase();
document.getElementById('certNum').textContent = `Nro. ${numCert}`;

// ── Actualizar vista del certificado en tiempo real ──
function actualizar() {
  const nombre = document.getElementById('inputNombre').value.trim();
  const curso = document.getElementById('inputCurso').value.trim();
  const institucion = document.getElementById('inputInstitucion').value.trim();
  const fecha = document.getElementById('inputFecha').value;
  const horas = document.getElementById('inputHoras').value;
  const firmante = document.getElementById('inputFirmante').value.trim();

  document.getElementById('certNombre').textContent =
    nombre || '— Nombre del Participante —';

  document.getElementById('certCurso').textContent =
    curso || '— Nombre del Curso —';

  document.getElementById('certInstitucion').textContent =
    institucion || 'Institución Educativa';

  document.getElementById('certFirmante').textContent =
    firmante || 'Director Académico';

  // Fecha formateada
  if (fecha) {
    const [y, m, d] = fecha.split('-');
    const meses = ['enero','febrero','marzo','abril','mayo','junio',
                   'julio','agosto','septiembre','octubre','noviembre','diciembre'];
    document.getElementById('certFecha').textContent =
      `Asunción, ${parseInt(d)} de ${meses[parseInt(m)-1]} de ${y}`;
  } else {
    document.getElementById('certFecha').textContent = '—';
  }

  // Horas
  const horasEl = document.getElementById('certHoras');
  if (horas && parseInt(horas) > 0) {
    horasEl.textContent = `con una duración de ${horas} horas académicas`;
    horasEl.style.display = 'block';
  } else {
    horasEl.textContent = '';
    horasEl.style.display = 'none';
  }
}

// ── Validar e imprimir ──
function imprimirCertificado() {
  const nombre = document.getElementById('inputNombre');
  const curso = document.getElementById('inputCurso');
  const fecha = document.getElementById('inputFecha');
  const errorPanel = document.getElementById('errorPanel');

  [nombre, curso, fecha].forEach(el => el.classList.remove('error'));
  errorPanel.textContent = '';

  let valido = true;
  if (!nombre.value.trim()) { nombre.classList.add('error'); valido = false; }
  if (!curso.value.trim()) { curso.classList.add('error'); valido = false; }
  if (!fecha.value) { fecha.classList.add('error'); valido = false; }

  if (!valido) {
    errorPanel.textContent = '⚠ Completá los campos obligatorios.';
    return;
  }

  window.print();
}

// ── Iniciar con vista por defecto ──
actualizar();
