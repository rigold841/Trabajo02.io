// ── Catálogo de productos ──
const productos = [
  { id: 1, nombre: 'Mouse Inalámbrico', precio: 85000, emoji: '🖱', categoria: 'Periféricos' },
  { id: 2, nombre: 'Teclado Mecánico', precio: 250000, emoji: '⌨', categoria: 'Periféricos' },
  { id: 3, nombre: 'Monitor 24"', precio: 1200000, emoji: '🖥', categoria: 'Monitores' },
  { id: 4, nombre: 'Auriculares Gaming', precio: 320000, emoji: '🎧', categoria: 'Audio' },
  { id: 5, nombre: 'Webcam HD', precio: 180000, emoji: '📷', categoria: 'Periféricos' },
  { id: 6, nombre: 'SSD 500GB', precio: 350000, emoji: '💾', categoria: 'Almacenamiento' },
  { id: 7, nombre: 'Hub USB-C', precio: 120000, emoji: '🔌', categoria: 'Conectividad' },
  { id: 8, nombre: 'Mousepad XXL', precio: 65000, emoji: '🟦', categoria: 'Accesorios' },
  { id: 9, nombre: 'Lámpara LED USB', precio: 48000, emoji: '💡', categoria: 'Accesorios' },
  { id: 10, nombre: 'Soporte Notebook', precio: 95000, emoji: '📐', categoria: 'Accesorios' },
  { id: 11, nombre: 'Micrófono USB', precio: 290000, emoji: '🎙', categoria: 'Audio' },
  { id: 12, nombre: 'Router WiFi 6', precio: 480000, emoji: '📡', categoria: 'Conectividad' },
];

// ── Carrito: cargar desde localStorage ──
let carrito = JSON.parse(localStorage.getItem('carrito') || '[]');

// ── Render de productos ──
function renderProductos(lista = productos) {
  const grid = document.getElementById('productosGrid');
  grid.innerHTML = '';

  if (lista.length === 0) {
    grid.innerHTML = '<p style="color:#888;grid-column:1/-1;text-align:center">No se encontraron productos.</p>';
    return;
  }

  lista.forEach(p => {
    const card = document.createElement('div');
    card.className = 'producto-card';
    card.innerHTML = `
      <div class="prod-emoji">${p.emoji}</div>
      <div class="prod-nombre">${p.nombre}</div>
      <span class="prod-categoria">${p.categoria}</span>
      <div class="prod-precio">${formatGs(p.precio)}</div>
      <button class="btn-agregar-cart" onclick="agregarCarrito(${p.id})">+ Agregar al carrito</button>
    `;
    grid.appendChild(card);
  });
}

function filtrarProductos() {
  const q = document.getElementById('buscador').value.toLowerCase();
  const filtrados = productos.filter(p =>
    p.nombre.toLowerCase().includes(q) || p.categoria.toLowerCase().includes(q)
  );
  renderProductos(filtrados);
}

// ── Lógica del carrito ──
function agregarCarrito(id) {
  const producto = productos.find(p => p.id === id);
  if (!producto) return;

  const existente = carrito.find(item => item.id === id);
  if (existente) {
    existente.cantidad++;
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }

  guardarCarrito();
  renderCarrito();
  animarCartBtn();
}

function cambiarCantidad(id, delta) {
  const item = carrito.find(i => i.id === id);
  if (!item) return;
  item.cantidad += delta;
  if (item.cantidad <= 0) {
    carrito = carrito.filter(i => i.id !== id);
  }
  guardarCarrito();
  renderCarrito();
}

function eliminarDelCarrito(id) {
  carrito = carrito.filter(i => i.id !== id);
  guardarCarrito();
  renderCarrito();
}

function vaciarCarrito() {
  if (carrito.length === 0) return;
  if (!confirm('¿Vaciar el carrito?')) return;
  carrito = [];
  guardarCarrito();
  renderCarrito();
}

function guardarCarrito() {
  localStorage.setItem('carrito', JSON.stringify(carrito));
}

function renderCarrito(filtro = '') {
  const lista = document.getElementById('carritoLista');
  const emptyEl = document.getElementById('carritoEmpty');
  lista.innerHTML = '';

  const filtrado = carrito.filter(i =>
    i.nombre.toLowerCase().includes(filtro.toLowerCase())
  );

  if (filtrado.length === 0) {
    lista.appendChild(emptyEl);
    emptyEl.style.display = 'block';
  } else {
    emptyEl.style.display = 'none';
    filtrado.forEach(item => {
      const div = document.createElement('div');
      div.className = 'item-carrito';
      const sub = item.precio * item.cantidad;
      div.innerHTML = `
        <div class="item-emoji">${item.emoji}</div>
        <div class="item-info">
          <div class="item-nombre">${item.nombre}</div>
          <div class="item-sub">${formatGs(sub)}</div>
        </div>
        <div class="item-qty">
          <button class="qty-btn" onclick="cambiarCantidad(${item.id}, -1)">−</button>
          <span class="qty-val">${item.cantidad}</span>
          <button class="qty-btn" onclick="cambiarCantidad(${item.id}, +1)">+</button>
        </div>
        <button class="btn-del-item" onclick="eliminarDelCarrito(${item.id})" title="Eliminar">✕</button>
      `;
      lista.appendChild(div);
    });
  }

  // Actualizar contador y totales
  const totalItems = carrito.reduce((s, i) => s + i.cantidad, 0);
  document.getElementById('cartCount').textContent = totalItems;

  const subtotal = carrito.reduce((s, i) => s + i.precio * i.cantidad, 0);
  document.getElementById('totalSub').textContent = formatGs(subtotal);
  document.getElementById('totalFinal').textContent = formatGs(subtotal);
}

function filtrarCarrito() {
  const q = document.getElementById('buscadorCarrito').value;
  renderCarrito(q);
}

function toggleCarrito() {
  document.getElementById('carritoAside').classList.toggle('open');
}

function animarCartBtn() {
  const btn = document.querySelector('.cart-btn');
  btn.style.transform = 'scale(1.1)';
  setTimeout(() => btn.style.transform = '', 200);
}

// ── Comprobante PDF ──
function generarComprobante() {
  if (carrito.length === 0) { alert('El carrito está vacío.'); return; }

  const tbody = document.getElementById('comprobanteCuerpo');
  tbody.innerHTML = '';

  carrito.forEach(item => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.emoji} ${item.nombre}</td>
      <td style="text-align:center">${item.cantidad}</td>
      <td>${formatGs(item.precio)}</td>
      <td>${formatGs(item.precio * item.cantidad)}</td>
    `;
    tbody.appendChild(tr);
  });

  const subtotal = carrito.reduce((s, i) => s + i.precio * i.cantidad, 0);
  document.getElementById('compSub').textContent = formatGs(subtotal);
  document.getElementById('compTotal').textContent = formatGs(subtotal);

  const ahora = new Date();
  document.getElementById('compFecha').textContent = ahora.toLocaleString('es-PY');
  document.getElementById('compNum').textContent = 'COMP-' + Date.now();

  window.print();
}

// ── Utilidades ──
function formatGs(val) {
  return '₲ ' + Math.round(val).toLocaleString('es-PY');
}

// ── Iniciar ──
renderProductos();
renderCarrito();
