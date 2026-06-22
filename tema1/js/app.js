// ── Número de factura automático ──
const numeroFactura = generarNumeroFactura();
document.getElementById('vista-numero').textContent = numeroFactura;

// Fecha por defecto: hoy
const hoy = new Date().toISOString().split('T')[0];
document.getElementById('clienteFecha').value = hoy;
document.getElementById('vista-fecha').textContent = formatearFecha(hoy);

// ── Iniciar con 1 fila ──
agregarFila();

// ─────────────────────────────────────────
function generarNumeroFactura() {
  const num = (parseInt(localStorage.getItem('facturaCounter') || '0') + 1);
  localStorage.setItem('facturaCounter', num);
  return `001-001-${String(num).padStart(7, '0')}`;
}

function formatearFecha(iso) {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

function formatearGuaranies(val) {
  return '₲ ' + Math.round(val).toLocaleString('es-PY');
}

// ── Agregar fila a la tabla editor ──
function agregarFila() {
  const tbody = document.getElementById('tablaProductos');
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td><input type="text" class="desc" placeholder="Descripción del producto" oninput="calcularFila(this)" /></td>
    <td><input type="number" class="cant" placeholder="1" min="1" value="1" oninput="calcularFila(this)" style="width:70px" /></td>
    <td><input type="number" class="precio" placeholder="0" min="0" step="100" oninput="calcularFila(this)" style="width:120px" /></td>
    <td class="subtotal-cell" data-val="0">₲ 0</td>
    <td><button class="btn-eliminar" onclick="eliminarFila(this)" title="Eliminar">✕</button></td>
  `;
  tbody.appendChild(tr);
  actualizarVista();
}

// ── Eliminar fila ──
function eliminarFila(btn) {
  const tr = btn.closest('tr');
  const tbody = document.getElementById('tablaProductos');
  if (tbody.rows.length === 1) {
    alert('Debe haber al menos un producto.');
    return;
  }
  tr.remove();
  actualizarVista();
}

// ── Calcular subtotal de cada fila ──
function calcularFila(input) {
  const tr = input.closest('tr');
  const cant = parseFloat(tr.querySelector('.cant').value) || 0;
  const precio = parseFloat(tr.querySelector('.precio').value) || 0;
  const sub = cant * precio;
  const cell = tr.querySelector('.subtotal-cell');
  cell.dataset.val = sub;
  cell.textContent = formatearGuaranies(sub);
  actualizarVista();
}

// ── Calcular totales ──
function calcularTotales() {
  const cells = document.querySelectorAll('.subtotal-cell');
  let subtotal = 0;
  cells.forEach(c => subtotal += parseFloat(c.dataset.val) || 0);
  const iva = subtotal * 0.10;
  const total = subtotal + iva;
  return { subtotal, iva, total };
}

// ── Actualizar la vista de la factura imprimible ──
function actualizarVista() {
  // Datos cliente
  document.getElementById('vista-nombre').textContent =
    document.getElementById('clienteNombre').value || '—';
  document.getElementById('vista-ruc').textContent =
    document.getElementById('clienteRuc').value || '—';
  document.getElementById('vista-dir').textContent =
    document.getElementById('clienteDireccion').value || '—';

  const fecha = document.getElementById('clienteFecha').value;
  document.getElementById('vista-fecha').textContent = formatearFecha(fecha);

  // Productos en vista factura
  const filas = document.querySelectorAll('#tablaProductos tr');
  const vistaTbody = document.getElementById('vistaProductos');
  vistaTbody.innerHTML = '';

  filas.forEach((tr, i) => {
    const desc = tr.querySelector('.desc').value || '—';
    const cant = parseFloat(tr.querySelector('.cant').value) || 0;
    const precio = parseFloat(tr.querySelector('.precio').value) || 0;
    const sub = cant * precio;

    const vtr = document.createElement('tr');
    vtr.innerHTML = `
      <td>${i + 1}</td>
      <td>${desc}</td>
      <td style="text-align:center">${cant}</td>
      <td class="monto">${formatearGuaranies(precio)}</td>
      <td class="monto">${formatearGuaranies(sub)}</td>
    `;
    vistaTbody.appendChild(vtr);
  });

  // Totales
  const { subtotal, iva, total } = calcularTotales();
  document.getElementById('vistaSubtotal').textContent = formatearGuaranies(subtotal);
  document.getElementById('vistaIva').textContent = formatearGuaranies(iva);
  document.getElementById('vistaTotal').textContent = formatearGuaranies(total);
}

// ── Validación antes de imprimir ──
function imprimirFactura() {
  let valido = true;

  const nombre = document.getElementById('clienteNombre');
  const ruc = document.getElementById('clienteRuc');
  const fecha = document.getElementById('clienteFecha');

  [nombre, ruc, fecha].forEach(el => el.classList.remove('error'));

  if (!nombre.value.trim()) { nombre.classList.add('error'); valido = false; }
  if (!ruc.value.trim()) { ruc.classList.add('error'); valido = false; }
  if (!fecha.value) { fecha.classList.add('error'); valido = false; }

  const filas = document.querySelectorAll('#tablaProductos tr');
  let hayProducto = false;
  filas.forEach(tr => {
    const desc = tr.querySelector('.desc').value.trim();
    const precio = parseFloat(tr.querySelector('.precio').value);
    if (desc && precio > 0) hayProducto = true;
  });

  if (!hayProducto) {
    alert('Debe ingresar al menos un producto con descripción y precio.');
    valido = false;
  }

  if (!valido) {
    alert('Complete todos los campos obligatorios (marcados en rojo).');
    return;
  }

  window.print();
}
