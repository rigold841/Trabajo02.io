// ── Datos iniciales de ejemplo ──
let alumnos = [
  { nombre: 'Ana García', nota: 9.5 },
  { nombre: 'Carlos López', nota: 6.2 },
  { nombre: 'María Torres', nota: 8.0 },
  { nombre: 'Pedro Díaz', nota: 4.5 },
  { nombre: 'Lucía Martínez', nota: 7.8 },
  { nombre: 'Sofía Romero', nota: 5.0 },
];

// ── Agregar alumno ──
function agregarAlumno() {
  const inputNombre = document.getElementById('inputNombre');
  const inputNota = document.getElementById('inputNota');
  const errorMsg = document.getElementById('errorMsg');
  errorMsg.textContent = '';

  const nombre = inputNombre.value.trim();
  const nota = parseFloat(inputNota.value);

  if (!nombre) { errorMsg.textContent = '⚠ Ingresá el nombre del alumno.'; return; }
  if (isNaN(nota) || nota < 0 || nota > 10) {
    errorMsg.textContent = '⚠ La nota debe ser un número entre 0 y 10.';
    return;
  }

  alumnos.push({ nombre, nota });
  inputNombre.value = '';
  inputNota.value = '';
  renderizar();
}

// ── Eliminar alumno ──
function eliminarAlumno(i) {
  alumnos = alumnos.filter((_, idx) => idx !== i);
  renderizar();
}

// ── Procesamiento de datos ──
function calcularEstadisticas() {
  if (alumnos.length === 0) return null;

  const promedio = alumnos.reduce((acc, a) => acc + a.nota, 0) / alumnos.length;

  const mejor = alumnos.reduce((prev, curr) => curr.nota > prev.nota ? curr : prev);
  const peor  = alumnos.reduce((prev, curr) => curr.nota < prev.nota ? curr : prev);

  return { promedio, mejor, peor };
}

// ── Renderizar todo ──
function renderizar() {
  renderEstadisticas();
  renderTabla();
  renderGrafico();
}

function renderEstadisticas() {
  const stats = calcularEstadisticas();
  const emptyMsg = document.getElementById('emptyMsg');

  if (!stats) {
    document.getElementById('statPromedio').textContent = '—';
    document.getElementById('statMejor').textContent = '—';
    document.getElementById('statMejorNota').textContent = '';
    document.getElementById('statPeor').textContent = '—';
    document.getElementById('statPeorNota').textContent = '';
    document.getElementById('statTotal').textContent = '0';
    emptyMsg.style.display = 'block';
    return;
  }

  emptyMsg.style.display = 'none';
  document.getElementById('statPromedio').textContent = stats.promedio.toFixed(2);
  document.getElementById('statMejor').textContent = stats.mejor.nombre;
  document.getElementById('statMejorNota').textContent = `Nota: ${stats.mejor.nota}`;
  document.getElementById('statPeor').textContent = stats.peor.nombre;
  document.getElementById('statPeorNota').textContent = `Nota: ${stats.peor.nota}`;
  document.getElementById('statTotal').textContent = alumnos.length;
}

function renderTabla() {
  const tbody = document.getElementById('tablaAlumnos');
  tbody.innerHTML = '';

  alumnos.forEach((a, i) => {
    const aprobado = a.nota >= 6;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${a.nombre}</td>
      <td><strong style="font-family:'Space Mono',monospace">${a.nota}</strong></td>
      <td><span class="badge ${aprobado ? 'aprobado' : 'reprobado'}">${aprobado ? '✔ Aprobado' : '✖ Reprobado'}</span></td>
      <td class="no-print"><button class="btn-del" onclick="eliminarAlumno(${i})">Eliminar</button></td>
    `;
    tbody.appendChild(tr);
  });
}

function renderGrafico() {
  const grafico = document.getElementById('grafico');
  grafico.innerHTML = '';

  if (alumnos.length === 0) return;

  alumnos.forEach(a => {
    const pct = (a.nota / 10) * 100;
    const wrap = document.createElement('div');
    wrap.className = 'barra-wrap';

    const notaEl = document.createElement('div');
    notaEl.className = 'barra-nota';
    notaEl.textContent = a.nota;

    const bar = document.createElement('div');
    bar.className = 'barra';
    bar.style.height = '0px'; // inicia en 0 para animar

    const nomEl = document.createElement('div');
    nomEl.className = 'barra-nombre';
    nomEl.textContent = a.nombre.split(' ')[0];
    nomEl.title = a.nombre;

    wrap.appendChild(notaEl);
    wrap.appendChild(bar);
    wrap.appendChild(nomEl);
    grafico.appendChild(wrap);

    // Animar barra
    setTimeout(() => {
      bar.style.height = `${pct * 2}px`; // max 200px para nota 10
    }, 50);
  });
}

function exportarPDF() {
  window.print();
}

// ── Iniciar ──
renderizar();
