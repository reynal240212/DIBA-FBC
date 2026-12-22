/**
 * Catálogo Digital + Carrito + Pedido directo a WhatsApp
 * 100% ligero, sin backend requerido, editable en vivo para demos comerciales.
 */

const PRESETS = {
  comida: {
    config: {
      name: 'La Brasita Express',
      logo: '🍔',
      heroIcon: '🔥',
      city: 'Barranquilla • Entrega 25–35 min',
      whatsapp: '573246656083',
      deliveryFee: 4000,
      nequi: '324 665 6083',
      slogan: '¡Arma tu pedido y recíbelo calientico en casa!'
    },
    products: [
      { id: 'c1', name: 'Hamburguesa Doble Brasa', category: 'Hamburguesas', price: 22000, emoji: '🍔', badge: '🔥 Más vendida', desc: 'Doble carne artesanal 150g, queso cheddar, tocineta crocante y salsa de la casa + papas.' },
      { id: 'c2', name: 'Hamburguesa Clásica BBQ', category: 'Hamburguesas', price: 17000, emoji: '🍔', badge: '', desc: 'Carne a la parrilla, queso americano, cebolla caramelizada, lechuga y salsa BBQ.' },
      { id: 'c3', name: 'Salchipapa Costeña XL', category: 'Salchipapas', price: 26000, emoji: '🍟', badge: '⭐ Para 2', desc: 'Papa francesa, salchicha ranchera, pollo desmechado, queso costeño rallado y tártara.' },
      { id: 'c4', name: 'Perro Suizo Gratinado', category: 'Perros', price: 16000, emoji: '🌭', badge: '', desc: 'Salchicha suiza, pan brioche, tocineta, ripio de papa y queso mozzarella fundido.' },
      { id: 'c5', name: 'Combo Familiar x4', category: 'Combos', price: 68000, emoji: '🎉', badge: '💥 Ahorra $12k', desc: '4 hamburguesas clásicas + 4 papas medianas + gaseosa 1.5L.' },
      { id: 'c6', name: 'Limonada de Coco 400ml', category: 'Bebidas', price: 8500, emoji: '🥥', badge: '', desc: 'Cremosa, fría y recién preparada con coco natural.' }
    ]
  },
  tienda: {
    config: {
      name: 'Urban Style Store',
      logo: '👟',
      heroIcon: '⚡',
      city: 'Barranquilla • Envíos a todo el país',
      whatsapp: '573246656083',
      deliveryFee: 8000,
      nequi: '324 665 6083',
      slogan: 'Moda urbana al mejor precio. Pide directo por WhatsApp.'
    },
    products: [
      { id: 't1', name: 'Tenis Runner Air Pro', category: 'Calzado', price: 145000, emoji: '👟', badge: '🔥 Nuevo', desc: 'Tallas 37 a 43. Suela ultraligera, plantilla confort y garantía de 60 días.' },
      { id: 't2', name: 'Camiseta Oversize Premium', category: 'Camisetas', price: 55000, emoji: '👕', badge: '⭐ Top', desc: 'Algodón 240g alto gramaje. Colores: Negro, Blanco, Beige y Verde Oliva.' },
      { id: 't3', name: 'Gorra Classic Bordada', category: 'Accesorios', price: 38000, emoji: '🧢', badge: '', desc: 'Ajuste regulable, visera curva y bordado 3D de alta definición.' },
      { id: 't4', name: 'Sudadera Jogger Cargo', category: 'Pantalones', price: 85000, emoji: '👖', badge: '', desc: 'Tela antifluido liviana con bolsillos laterales. Tallas S, M, L y XL.' },
      { id: 't5', name: 'Combo Outfit Completo', category: 'Combos', price: 125000, emoji: '🛍️', badge: '💥 Promo', desc: '1 Camiseta Oversize + 1 Jogger Cargo + envío con descuento.' },
      { id: 't6', name: 'Morral Antirrobo USB', category: 'Accesorios', price: 92000, emoji: '🎒', badge: '', desc: 'Impermeable, compartimento acolchado para portátil hasta 15.6".' }
    ]
  },
  cafe: {
    config: {
      name: 'Dulce Mañana Café',
      logo: '🧁',
      heroIcon: '☕',
      city: 'Barranquilla • Entregas el mismo día',
      whatsapp: '573246656083',
      deliveryFee: 5000,
      nequi: '324 665 6083',
      slogan: 'Repostería artesanal y café de origen directo a tu puerta.'
    },
    products: [
      { id: 'f1', name: 'Caja x6 Cupcakes Surtidos', category: 'Postres', price: 32000, emoji: '🧁', badge: '🔥 Regalo ideal', desc: 'Red velvet, chocolate belga, arequipe y frutos rojos con decoración artesanal.' },
      { id: 'f2', name: 'Cheesecake de Maracuyá', category: 'Tortas', price: 14000, emoji: '🍰', badge: '⭐ Favorito', desc: 'Porción generosa con base de galleta crocante y reducción natural de maracuyá.' },
      { id: 'f3', name: 'Frappé de Café & Caramelo', category: 'Bebidas', price: 12500, emoji: '🧋', badge: '', desc: 'Espresso colombiano, leche cremosa, hielo frappé y crema batida.' },
      { id: 'f4', name: 'Desayuno Sorpresa Clásico', category: 'Detalles', price: 65000, emoji: '🎁', badge: '💥 Más pedido', desc: 'Sándwich gourmet, jugo natural, muffin, frutas frescas y tarjeta personalizada.' }
    ]
  }
};

const STORAGE_KEY = 'wa_catalog_state_v1';

let state = loadState();
let activeCategory = 'Todos';
let searchQuery = '';
let deliveryMode = 'domicilio';
let cart = {}; // { productId: quantity }

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  return {
    preset: 'comida',
    config: { ...PRESETS.comida.config },
    products: PRESETS.comida.products.map(p => ({ ...p }))
  };
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

function formatCOP(amount) {
  return '$' + Number(amount || 0).toLocaleString('es-CO');
}

function renderHeader() {
  const c = state.config;
  document.title = `${c.name} | Catálogo Digital`;
  document.getElementById('biz-logo').textContent = c.logo || '🛍️';
  document.getElementById('biz-name').textContent = c.name;
  document.getElementById('biz-meta').innerHTML = `<i class="fas fa-location-dot text-amber-400 mr-1"></i>${c.city}`;
  document.getElementById('biz-slogan').textContent = c.slogan;
  document.getElementById('biz-hero-icon').textContent = c.heroIcon || '✨';
  document.getElementById('biz-delivery-info').innerHTML =
    `Domicilio desde <strong class="text-amber-300">${formatCOP(c.deliveryFee)}</strong> • Pagos: Efectivo, Nequi y Daviplata`;

  document.querySelectorAll('.preset-btn').forEach(btn => {
    const isCurrent = btn.dataset.preset === state.preset;
    btn.className = isCurrent
      ? 'preset-btn px-3 py-1 rounded-full border border-amber-500/50 bg-amber-500/20 text-amber-300 font-bold shrink-0 transition'
      : 'preset-btn px-3 py-1 rounded-full border border-white/10 bg-white/5 text-slate-300 hover:text-white font-bold shrink-0 transition';
  });
}

function renderCategories() {
  const bar = document.getElementById('categories-bar');
  const cats = ['Todos', ...new Set(state.products.map(p => p.category))];
  if (!cats.includes(activeCategory)) activeCategory = 'Todos';

  bar.innerHTML = cats.map(cat => {
    const active = cat === activeCategory;
    return `
      <button type="button" data-cat="${cat}"
        class="cat-pill px-4 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition shrink-0 ${
          active
            ? 'bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20'
            : 'bg-slate-900 border border-white/10 text-slate-300 hover:text-white'
        }">
        ${cat}
      </button>
    `;
  }).join('');

  bar.querySelectorAll('.cat-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.cat;
      renderCategories();
      renderProducts();
    });
  });
}

function renderProducts() {
  const grid = document.getElementById('products-grid');
  const empty = document.getElementById('empty-search');
  const q = searchQuery.trim().toLowerCase();

  const filtered = state.products.filter(p => {
    const matchCat = activeCategory === 'Todos' || p.category === activeCategory;
    const matchQ = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  grid.innerHTML = filtered.map(p => {
    const qty = cart[p.id] || 0;
    return `
      <article class="bg-slate-900/85 border border-white/10 hover:border-amber-500/40 rounded-3xl p-4 flex flex-col justify-between gap-3 transition shadow-lg">
        <div class="flex items-start gap-3.5">
          <div class="w-16 h-16 rounded-2xl bg-slate-950 border border-white/10 flex items-center justify-center text-3xl shrink-0">
            ${p.emoji || '📦'}
          </div>
          <div class="min-w-0 flex-1">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400">${p.category}</span>
              ${p.badge ? `<span class="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 text-[10px] font-extrabold">${p.badge}</span>` : ''}
            </div>
            <h3 class="text-sm sm:text-base font-extrabold text-white leading-snug mt-0.5">${p.name}</h3>
            <p class="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">${p.desc}</p>
          </div>
        </div>

        <div class="pt-2.5 border-t border-white/5 flex items-center justify-between gap-3">
          <span class="text-lg font-black text-amber-400">${formatCOP(p.price)}</span>
          ${qty === 0 ? `
            <button type="button" data-add="${p.id}"
              class="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black flex items-center gap-1.5 transition active:scale-95">
              <i class="fas fa-plus"></i> Agregar
            </button>
          ` : `
            <div class="flex items-center gap-2 bg-slate-950 border border-amber-500/40 rounded-xl p-1">
              <button type="button" data-dec="${p.id}" class="w-7 h-7 rounded-lg bg-white/10 hover:bg-rose-500/30 text-white text-xs font-black flex items-center justify-center">-</button>
              <span class="w-6 text-center text-xs font-black text-amber-300">${qty}</span>
              <button type="button" data-inc="${p.id}" class="w-7 h-7 rounded-lg bg-amber-400 text-slate-950 text-xs font-black flex items-center justify-center">+</button>
            </div>
          `}
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-add],[data-inc]').forEach(btn => {
    btn.addEventListener('click', () => updateCart(btn.dataset.add || btn.dataset.inc, 1));
  });
  grid.querySelectorAll('[data-dec]').forEach(btn => {
    btn.addEventListener('click', () => updateCart(btn.dataset.dec, -1));
  });
}

function updateCart(productId, delta) {
  const next = (cart[productId] || 0) + delta;
  if (next <= 0) delete cart[productId];
  else cart[productId] = next;
  renderProducts();
  renderFloatingCart();
  if (!document.getElementById('cart-modal').classList.contains('hidden')) {
    renderCartModal();
  }
}

function getCartTotals() {
  let count = 0;
  let subtotal = 0;
  const items = [];
  for (const [id, qty] of Object.entries(cart)) {
    const prod = state.products.find(p => p.id === id);
    if (!prod) continue;
    count += qty;
    subtotal += prod.price * qty;
    items.push({ ...prod, qty });
  }
  const delivery = deliveryMode === 'domicilio' && count > 0 ? Number(state.config.deliveryFee || 0) : 0;
  return { count, subtotal, delivery, total: subtotal + delivery, items };
}

function renderFloatingCart() {
  const bar = document.getElementById('floating-cart-bar');
  const { count, total } = getCartTotals();
  if (count === 0) {
    bar.classList.add('hidden');
    return;
  }
  bar.classList.remove('hidden');
  document.getElementById('cart-count-pill').textContent = count;
  document.getElementById('cart-total-bar').textContent = formatCOP(total);
}

function renderCartModal() {
  const { items, subtotal, delivery, total } = getCartTotals();
  const list = document.getElementById('cart-items-list');

  if (items.length === 0) {
    document.getElementById('cart-modal').classList.add('hidden');
    return;
  }

  list.innerHTML = items.map(item => `
    <div class="flex items-center justify-between gap-3 bg-slate-950/70 border border-white/5 rounded-2xl p-3">
      <div class="flex items-center gap-3 min-w-0">
        <span class="text-2xl">${item.emoji || '📦'}</span>
        <div class="min-w-0">
          <div class="text-xs font-extrabold text-white truncate">${item.name}</div>
          <div class="text-[11px] font-bold text-amber-400">${formatCOP(item.price * item.qty)}</div>
        </div>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <button type="button" data-mdec="${item.id}" class="w-7 h-7 rounded-lg bg-white/10 text-white text-xs font-black">-</button>
        <span class="w-5 text-center text-xs font-black">${item.qty}</span>
        <button type="button" data-minc="${item.id}" class="w-7 h-7 rounded-lg bg-amber-400 text-slate-950 text-xs font-black">+</button>
      </div>
    </div>
  `).join('');

  list.querySelectorAll('[data-mdec]').forEach(b => b.addEventListener('click', () => updateCart(b.dataset.mdec, -1)));
  list.querySelectorAll('[data-minc]').forEach(b => b.addEventListener('click', () => updateCart(b.dataset.minc, 1)));

  document.getElementById('summary-subtotal').textContent = formatCOP(subtotal);
  document.getElementById('summary-delivery').textContent = delivery === 0 ? 'Gratis (Recoger)' : formatCOP(delivery);
  document.getElementById('summary-total').textContent = formatCOP(total);
  document.getElementById('summary-nequi').textContent = state.config.nequi
    ? `Nequi / Daviplata del comercio: ${state.config.nequi}`
    : '';
}

function sendWhatsAppOrder() {
  const { items, subtotal, delivery, total } = getCartTotals();
  if (items.length === 0) return;

  const name = document.getElementById('cust-name').value.trim();
  const address = document.getElementById('cust-address').value.trim();
  const payment = document.getElementById('cust-payment').value;
  const notes = document.getElementById('cust-notes').value.trim();

  if (!name) {
    alert('Por favor escribe tu nombre para enviar el pedido.');
    document.getElementById('cust-name').focus();
    return;
  }
  if (deliveryMode === 'domicilio' && !address) {
    alert('Por favor ingresa tu dirección y barrio para el domicilio.');
    document.getElementById('cust-address').focus();
    return;
  }

  const lines = [
    `🛍️ *NUEVO PEDIDO — ${state.config.name.toUpperCase()}*`,
    '',
    ...items.map(i => `• ${i.qty}x ${i.name} — ${formatCOP(i.price * i.qty)}`),
    '',
    `💵 *Subtotal:* ${formatCOP(subtotal)}`,
    `🛵 *Envío:* ${delivery === 0 ? 'Recoger en local ($0)' : formatCOP(delivery)}`,
    `✅ *TOTAL A PAGAR:* ${formatCOP(total)}`,
    '',
    `👤 *Cliente:* ${name}`,
    `📍 *Entrega:* ${deliveryMode === 'domicilio' ? address : 'Recoge en el local'}`,
    `💳 *Método de pago:* ${payment}`,
    notes ? `📝 *Nota:* ${notes}` : ''
  ].filter(Boolean);

  const phone = (state.config.whatsapp || '').replace(/\D/g, '');
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

function openAdminModal() {
  const c = state.config;
  document.getElementById('edit-logo').value = c.logo || '';
  document.getElementById('edit-name').value = c.name || '';
  document.getElementById('edit-whatsapp').value = c.whatsapp || '';
  document.getElementById('edit-delivery').value = c.deliveryFee || 0;
  document.getElementById('edit-city').value = c.city || '';
  document.getElementById('edit-nequi').value = c.nequi || '';
  document.getElementById('edit-slogan').value = c.slogan || '';
  document.getElementById('admin-modal').classList.remove('hidden');
}

// Event Listeners
document.getElementById('search-input').addEventListener('input', e => {
  searchQuery = e.target.value;
  renderProducts();
});

document.getElementById('btn-reset-search').addEventListener('click', () => {
  searchQuery = '';
  activeCategory = 'Todos';
  document.getElementById('search-input').value = '';
  renderCategories();
  renderProducts();
});

document.querySelectorAll('.preset-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.preset;
    const preset = PRESETS[key];
    if (!preset) return;
    state = {
      preset: key,
      config: { ...preset.config },
      products: preset.products.map(p => ({ ...p }))
    };
    cart = {};
    activeCategory = 'Todos';
    saveState();
    renderHeader();
    renderCategories();
    renderProducts();
    renderFloatingCart();
  });
});

document.getElementById('btn-open-cart').addEventListener('click', () => {
  renderCartModal();
  document.getElementById('cart-modal').classList.remove('hidden');
});
document.getElementById('btn-close-cart').addEventListener('click', () => {
  document.getElementById('cart-modal').classList.add('hidden');
});
document.getElementById('btn-clear-cart').addEventListener('click', () => {
  cart = {};
  renderProducts();
  renderFloatingCart();
  document.getElementById('cart-modal').classList.add('hidden');
});
document.getElementById('btn-send-whatsapp').addEventListener('click', sendWhatsAppOrder);

document.querySelectorAll('.delivery-opt').forEach(btn => {
  btn.addEventListener('click', () => {
    deliveryMode = btn.dataset.delivery;
    document.querySelectorAll('.delivery-opt').forEach(b => {
      const active = b.dataset.delivery === deliveryMode;
      b.className = active
        ? 'delivery-opt py-2.5 px-3 rounded-xl border-2 border-amber-400 bg-amber-500/15 text-amber-300 text-xs font-extrabold flex items-center justify-center gap-2'
        : 'delivery-opt py-2.5 px-3 rounded-xl border border-white/10 bg-white/5 text-slate-300 text-xs font-bold flex items-center justify-center gap-2';
    });
    document.getElementById('address-wrap').classList.toggle('hidden', deliveryMode !== 'domicilio');
    renderCartModal();
    renderFloatingCart();
  });
});

document.getElementById('btn-open-admin').addEventListener('click', openAdminModal);
document.getElementById('btn-close-admin').addEventListener('click', () => {
  document.getElementById('admin-modal').classList.add('hidden');
});

document.getElementById('btn-save-admin').addEventListener('click', () => {
  state.config.logo = document.getElementById('edit-logo').value.trim() || '🛍️';
  state.config.name = document.getElementById('edit-name').value.trim() || 'Mi Negocio';
  state.config.whatsapp = document.getElementById('edit-whatsapp').value.trim() || '573246656083';
  state.config.deliveryFee = Number(document.getElementById('edit-delivery').value || 0);
  state.config.city = document.getElementById('edit-city').value.trim() || 'Barranquilla';
  state.config.nequi = document.getElementById('edit-nequi').value.trim();
  state.config.slogan = document.getElementById('edit-slogan').value.trim() || 'Pide fácil por WhatsApp';
  saveState();
  renderHeader();
  renderFloatingCart();
  document.getElementById('admin-modal').classList.add('hidden');
});

document.getElementById('btn-add-product').addEventListener('click', () => {
  const name = document.getElementById('new-prod-name').value.trim();
  const price = Number(document.getElementById('new-prod-price').value || 0);
  const category = document.getElementById('new-prod-cat').value.trim() || 'Destacados';
  const emoji = document.getElementById('new-prod-emoji').value.trim() || '⭐';
  const desc = document.getElementById('new-prod-desc').value.trim() || 'Producto destacado del catálogo.';

  if (!name || price <= 0) {
    alert('Ingresa nombre y precio válido para agregar el producto.');
    return;
  }

  state.products.unshift({
    id: 'p_' + Date.now(),
    name,
    category,
    price,
    emoji,
    badge: '✨ Nuevo',
    desc
  });

  document.getElementById('new-prod-name').value = '';
  document.getElementById('new-prod-price').value = '';
  document.getElementById('new-prod-desc').value = '';

  saveState();
  renderCategories();
  renderProducts();
  alert(`¡"${name}" agregado al catálogo!`);
});

// Inicializar
renderHeader();
renderCategories();
renderProducts();
renderFloatingCart();
