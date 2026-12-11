/* ===================================================== */
/* KickStyle Store - Main Script                         */
/* EDIT: WhatsApp number + products/prices below         */
/* ===================================================== */
const WHATSAPP_NUMBER = '201507077787'; // 01507077787
const FREE_SHIPPING_THRESHOLD = 2000;
const SHIPPING_COST = 60;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt = n => Math.round(n).toLocaleString('en-US');

/* ---------- PRODUCTS (EDIT HERE) ---------- */
const SHOE_SIZES = ['40', '41', '42', '43', '44', '45'];
const CLOTHES_SIZES = ['S', 'M', 'L', 'XL', '2XL'];
const FREE_SIZE = ['Free Size'];

const PRODUCTS = [
  { id: 1, name: 'نايك إير ماكس ريد', category: 'shoes', price: 2899, oldPrice: 4200, rating: 4.9, reviews: 214, badge: 'الأكثر مبيعاً', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=80&auto=format&fit=crop', desc: 'حذاء جري أيقوني بنعل هوائي مريح، خامه شبكية تسمح بالتهوية وتصميم جريء يناسب كل إطلالاتك اليومية والرياضية.', sizes: SHOE_SIZES, colors: [{ name: 'أحمر', hex: '#dc2626' }, { name: 'أسود', hex: '#111827' }, { name: 'أبيض', hex: '#f8fafc' }] },
  { id: 2, name: 'أديداس ألترا بوست أبيض', category: 'shoes', price: 2450, oldPrice: 3200, rating: 4.8, reviews: 168, badge: 'جديد', img: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=900&q=80&auto=format&fit=crop', desc: 'راحة فائقة بنعل UltraBoost المرن، مثالي للجري والمشاوير الطويلة والاستخدام اليومي.', sizes: SHOE_SIZES, colors: [{ name: 'أبيض', hex: '#f8fafc' }, { name: 'رمادي', hex: '#9ca3af' }, { name: 'أسود', hex: '#111827' }] },
  { id: 3, name: 'إير جوردن ريترو هاي', category: 'shoes', price: 3950, oldPrice: 5200, rating: 5.0, reviews: 302, badge: 'إصدار محدود', img: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=900&q=80&auto=format&fit=crop', desc: 'أسطورة كرة السلة بحضور طاغي. جلد فاخر وبنية قوية تجعله قطعة أساسية في أي كولكشن.', sizes: SHOE_SIZES, colors: [{ name: 'برتقالي', hex: '#ea580c' }, { name: 'أحمر', hex: '#dc2626' }, { name: 'أسود', hex: '#111827' }] },
  { id: 4, name: 'كونفرس تشاك كلاسيك', category: 'shoes', price: 1450, oldPrice: 2100, rating: 4.6, reviews: 98, badge: '', img: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=900&q=80&auto=format&fit=crop', desc: 'الكلاسيك الذي لا يموت. قماش متين ونعل مطاطي، يليق على كل شيء من الجينز للشورت.', sizes: SHOE_SIZES, colors: [{ name: 'أحمر', hex: '#dc2626' }, { name: 'أبيض', hex: '#f8fafc' }, { name: 'كحلي', hex: '#1e3a8a' }] },
  { id: 5, name: 'حذاء جري برو أسود', category: 'shoes', price: 1999, oldPrice: 2600, rating: 4.7, reviews: 143, badge: '', img: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=900&q=80&auto=format&fit=crop', desc: 'مصمم للسرعة: نعل خفيف ممتص للصدمات وخامة علوية مرنة تحتضن القدم أثناء الجري.', sizes: SHOE_SIZES, colors: [{ name: 'أسود', hex: '#111827' }, { name: 'أزرق', hex: '#2563eb' }] },
  { id: 6, name: 'هودي أوفرسايز بيج', category: 'clothes', price: 749, oldPrice: 1100, rating: 4.8, reviews: 186, badge: 'جديد', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900&q=80&auto=format&fit=crop', desc: 'هودي قطني سميك بقصّة أوفرسايز عصرية وجيب كانغرو. دفء وراحة بأسلوب شوارع عصري.', sizes: CLOTHES_SIZES, colors: [{ name: 'بيج', hex: '#d6c3a3' }, { name: 'أسود', hex: '#111827' }, { name: 'أبيض', hex: '#f8fafc' }] },
  { id: 7, name: 'تيشيرت قطن أساسي أبيض', category: 'clothes', price: 349, oldPrice: 499, rating: 4.5, reviews: 421, badge: 'الأكثر مبيعاً', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=80&auto=format&fit=crop', desc: 'تيشيرت قطن 100% برقبة دائرية وقصّة مريحة. القطعة الأساسية في أي دولاب.', sizes: CLOTHES_SIZES, colors: [{ name: 'أبيض', hex: '#f8fafc' }, { name: 'أسود', hex: '#111827' }, { name: 'زيتي', hex: '#4d5b3a' }] },
  { id: 8, name: 'جاكيت جلد طبيعي', category: 'clothes', price: 2890, oldPrice: 3800, rating: 4.9, reviews: 87, badge: 'فاخر', img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=900&q=80&auto=format&fit=crop', desc: 'جاكيت جلد طبيعي فاخر ببطانة مبطنة وسحّابات معدنية. قطعة استثمارية تدوم سنوات.', sizes: CLOTHES_SIZES, colors: [{ name: 'بني', hex: '#92400e' }, { name: 'أسود', hex: '#111827' }] },
  { id: 9, name: 'طقم تيشيرتات قطن ×3', category: 'clothes', price: 899, oldPrice: 1299, rating: 4.6, reviews: 132, badge: '', img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=900&q=80&auto=format&fit=crop', desc: 'ثلاثة تيشيرتات قطنية بألوان أساسية (أبيض، أسود، رمادي) — قيمة ممتازة مقابل السعر.', sizes: CLOTHES_SIZES, colors: [{ name: 'متعدد', hex: '#374151' }] },
  { id: 10, name: 'كاب ستايل عصري', category: 'accessories', price: 279, oldPrice: 399, rating: 4.4, reviews: 76, badge: '', img: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=900&q=80&auto=format&fit=crop', desc: 'كاب بخامة متينة وقابلة للتعديل، لمسة أخيرة جريئة لأي إطلالة.', sizes: FREE_SIZE, colors: [{ name: 'أسود', hex: '#111827' }, { name: 'بيج', hex: '#d6c3a3' }, { name: 'أخضر', hex: '#166534' }] },
  { id: 11, name: 'نظارة شمسية UV400', category: 'accessories', price: 429, oldPrice: 650, rating: 4.7, reviews: 154, badge: '', img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=900&q=80&auto=format&fit=crop', desc: 'عدسات بحماية كاملة من الأشعة فوق البنفسجية UV400 وإطار خفيف متين.', sizes: FREE_SIZE, colors: [{ name: 'أسود', hex: '#111827' }, { name: 'بني', hex: '#92400e' }] },
  { id: 12, name: 'شنطة ظهر عصرية', category: 'accessories', price: 899, oldPrice: 1250, rating: 4.8, reviews: 203, badge: 'الأكثر مبيعاً', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&q=80&auto=format&fit=crop', desc: 'شنطة ظهر بجيب مبطن للابتوب وخامة مقاومة للماء — رفيقك المثالي للجامعة والشغل والسفر.', sizes: FREE_SIZE, colors: [{ name: 'بني', hex: '#92400e' }, { name: 'أسود', hex: '#111827' }, { name: 'زيتي', hex: '#4d5b3a' }] },
];

const CATEGORY_NAMES = { shoes: 'كوتشيات', clothes: 'ملابس', accessories: 'إكسسوارات' };

/* ---------- State + storage ---------- */
let cart = loadData('kickstyle_cart', []);
let favorites = new Set(loadData('kickstyle_favs', []));
const filters = { cat: 'all', query: '', sort: 'featured' };

function loadData(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch (e) { return fallback; }
}
function saveData(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage unavailable */ }
}

document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Toast ---------- */
function toast(msg, type = 'success') {
  const box = document.getElementById('toasts');
  const el = document.createElement('div');
  el.className = 'toast' + (type === 'error' ? ' error' : '');
  el.innerHTML = `<i class="fa-solid ${type === 'error' ? 'fa-circle-exclamation' : 'fa-circle-check'}"></i><span>${msg}</span>`;
  box.appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 380); }, 2900);
}

/* ---------- Stars helper ---------- */
function starsHTML(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    html += `<i class="fa-solid fa-star" style="opacity:${i <= Math.round(rating) ? 1 : 0.25}"></i>`;
  }
  return html;
}

/* ---------- Render products ---------- */
const productsGrid = document.getElementById('productsGrid');
const emptyState = document.getElementById('emptyState');
const resultsCount = document.getElementById('resultsCount');

function getFilteredProducts() {
  let list = [...PRODUCTS];

  if (filters.cat === 'fav') {
    list = list.filter(p => favorites.has(p.id));
  } else if (filters.cat !== 'all') {
    list = list.filter(p => p.category === filters.cat);
  }

  if (filters.query) {
    const q = filters.query.trim().toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q) || CATEGORY_NAMES[p.category].includes(q));
  }

  if (filters.sort === 'low') list.sort((a, b) => a.price - b.price);
  else if (filters.sort === 'high') list.sort((a, b) => b.price - a.price);
  else if (filters.sort === 'rating') list.sort((a, b) => b.rating - a.rating);

  return list;
}

function renderProducts() {
  const list = getFilteredProducts();

  resultsCount.textContent = list.length
    ? `عرض ${list.length} منتج ${filters.query ? ' لنتائج البحث عن "' + filters.query + '"' : ''}`
    : 'كل المنتجات';

  emptyState.hidden = list.length > 0;
  productsGrid.style.display = list.length ? '' : 'none';

  productsGrid.innerHTML = list.map(p => {
    const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    const isFav = favorites.has(p.id);
    return `
    <article class="product-card" data-id="${p.id}">
      <div class="product-media">
        ${discount ? `<span class="discount-badge">خصم ${discount}%</span>` : ''}
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <button class="fav-btn ${isFav ? 'active' : ''}" data-id="${p.id}" aria-label="المفضلة">
          <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
        </button>
        <img src="${p.img}" alt="${p.name}" loading="lazy" decoding="async">
      </div>
      <div class="product-body">
        <span class="product-cat">${CATEGORY_NAMES[p.category]}</span>
        <h3>${p.name}</h3>
        <div class="stars-row">${starsHTML(p.rating)}<span>${p.rating}</span><span class="reviews">(${p.reviews} تقييم)</span></div>
        <p class="product-sizes">المقاسات: ${p.sizes.join(' · ')}</p>
        <div class="price-row">
          <span class="price">${fmt(p.price)} ج.م</span>
          ${p.oldPrice ? `<del>${fmt(p.oldPrice)} ج.م</del>` : ''}
        </div>
        <button class="btn btn-dark add-btn" data-id="${p.id}"><i class="fa-solid fa-cart-plus"></i> اختر المقاس واطلب</button>
      </div>
    </article>`;
  }).join('');

  if (window.gsap && !prefersReducedMotion && list.length) {
    gsap.fromTo('.product-card',
      { opacity: 0, y: 34 },
      { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', stagger: 0.06, overwrite: true, clearProps: 'transform' });
  }
}

/* Grid interactions (delegate) */
productsGrid.addEventListener('click', e => {
  const favBtn = e.target.closest('.fav-btn');
  if (favBtn) {
    toggleFavorite(+favBtn.dataset.id, favBtn);
    return;
  }
  const card = e.target.closest('.product-card');
  if (card) openModal(+card.dataset.id);
});

/* ---------- Favorites ---------- */
function toggleFavorite(id, btnEl) {
  const product = PRODUCTS.find(p => p.id === id);
  if (favorites.has(id)) {
    favorites.delete(id);
    if (btnEl) { btnEl.classList.remove('active'); btnEl.innerHTML = '<i class="fa-regular fa-heart"></i>'; }
    toast('اتشال من المفضلة');
  } else {
    favorites.add(id);
    if (btnEl) { btnEl.classList.add('active'); btnEl.innerHTML = '<i class="fa-solid fa-heart"></i>'; }
    toast(`اتضاف للمفضلة: ${product ? product.name : ''}`);
  }
  saveData('kickstyle_favs', [...favorites]);
  updateBadges();
  if (filters.cat === 'fav') renderProducts();
}

/* ---------- Filters / search / sort ---------- */
const filterBtns = document.querySelectorAll('.filter-btn');
function setFilter(cat) {
  filters.cat = cat;
  filterBtns.forEach(b => b.classList.toggle('active', b.dataset.filter === cat));
  renderProducts();
}
filterBtns.forEach(btn => btn.addEventListener('click', () => setFilter(btn.dataset.filter)));

document.getElementById('searchInput').addEventListener('input', e => {
  filters.query = e.target.value;
  renderProducts();
});

document.getElementById('sortSelect').addEventListener('change', e => {
  filters.sort = e.target.value;
  renderProducts();
});

document.getElementById('resetFiltersBtn').addEventListener('click', () => {
  document.getElementById('searchInput').value = '';
  document.getElementById('sortSelect').value = 'featured';
  filters.query = '';
  filters.sort = 'featured';
  setFilter('all');
});

// Category tiles + header fav button
document.querySelectorAll('[data-cat-go]').forEach(el => {
  el.addEventListener('click', () => {
    setFilter(el.dataset.catGo);
    document.getElementById('shop').scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
});
document.getElementById('favBtn').addEventListener('click', () => {
  setFilter('fav');
  document.getElementById('shop').scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
});

/* ---------- Product modal ---------- */
const modal = document.getElementById('productModal');
let currentProduct = null;
let selectedSize = null;
let selectedColor = '';
let modalQty = 1;

const modalImg = document.getElementById('modalImg');
const modalBadge = document.getElementById('modalBadge');
const modalCat = document.getElementById('modalCat');
const modalName = document.getElementById('modalName');
const modalRating = document.getElementById('modalRating');
const modalDesc = document.getElementById('modalDesc');
const modalPrice = document.getElementById('modalPrice');
const modalOld = document.getElementById('modalOld');
const modalColors = document.getElementById('modalColors');
const modalColorName = document.getElementById('modalColorName');
const modalSizes = document.getElementById('modalSizes');
const qtyVal = document.getElementById('qtyVal');

function openModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;

  currentProduct = p;
  selectedSize = p.sizes.length === 1 ? p.sizes[0] : null;
  selectedColor = p.colors[0].name;
  modalQty = 1;
  qtyVal.textContent = modalQty;

  modalImg.src = p.img.replace('w=900', 'w=1100');
  modalImg.alt = p.name;

  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  modalBadge.hidden = !discount;
  modalBadge.textContent = discount ? `خصم ${discount}%` : '';

  modalCat.textContent = CATEGORY_NAMES[p.category];
  modalName.textContent = p.name;
  modalRating.innerHTML = `${starsHTML(p.rating)}<span>${p.rating} (${p.reviews} تقييم)</span>`;
  modalDesc.textContent = p.desc;
  modalPrice.textContent = `${fmt(p.price)} ج.م`;
  modalOld.textContent = p.oldPrice ? `${fmt(p.oldPrice)} ج.م` : '';
  modalColorName.textContent = selectedColor;

  modalColors.innerHTML = p.colors.map((c, i) =>
    `<button type="button" class="color-dot ${i === 0 ? 'active' : ''}" data-color="${c.name}" title="${c.name}" style="background:${c.hex}" aria-label="${c.name}"></button>`
  ).join('');

  modalSizes.innerHTML = p.sizes.map(s =>
    `<button type="button" class="size-pill ${s === selectedSize ? 'active' : ''}" data-size="${s}">${s}</button>`
  ).join('');

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.getElementById('modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

modalColors.addEventListener('click', e => {
  const dot = e.target.closest('.color-dot');
  if (!dot) return;
  modalColors.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
  dot.classList.add('active');
  selectedColor = dot.dataset.color;
  modalColorName.textContent = selectedColor;
});

modalSizes.addEventListener('click', e => {
  const pill = e.target.closest('.size-pill');
  if (!pill) return;
  modalSizes.querySelectorAll('.size-pill').forEach(p => p.classList.remove('active'));
  pill.classList.add('active');
  selectedSize = pill.dataset.size;
  modalSizes.classList.remove('error');
});

document.getElementById('qtyPlus').addEventListener('click', () => {
  modalQty = Math.min(10, modalQty + 1);
  qtyVal.textContent = modalQty;
});
document.getElementById('qtyMinus').addEventListener('click', () => {
  modalQty = Math.max(1, modalQty - 1);
  qtyVal.textContent = modalQty;
});

function ensureSizeSelected() {
  if (selectedSize) return true;
  modalSizes.classList.remove('error');
  void modalSizes.offsetWidth; // restart animation
  modalSizes.classList.add('error');
  toast('من فضلك اختر المقاس الأول', 'error');
  return false;
}

/* ---------- Cart ---------- */
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartItemsEl = document.getElementById('cartItems');
const cartEmptyEl = document.getElementById('cartEmpty');
const checkoutForm = document.getElementById('checkoutForm');

function openCart() {
  cartDrawer.classList.add('open');
  cartOverlay.classList.add('open');
  cartDrawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  cartDrawer.classList.remove('open');
  cartOverlay.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('closeCartBtn').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
document.getElementById('continueShoppingBtn').addEventListener('click', closeCart);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeCart(); closeModal(); }
});

function cartSubtotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}
function cartQtyTotal() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function addToCart(product, size, color, qty) {
  const key = `${product.id}|${size}|${color}`;
  const found = cart.find(i => i.key === key);

  if (found) found.qty = Math.min(20, found.qty + qty);
  else cart.push({
    key, id: product.id, name: product.name, img: product.img,
    price: product.price, size, color, qty
  });

  saveData('kickstyle_cart', cart);
  renderCart();
  updateBadges(true);
}

function renderCart() {
  const subtotal = cartSubtotal();
  const shipping = subtotal === 0 ? 0 : (subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST);
  const total = subtotal + shipping;

  cartEmptyEl.hidden = cart.length > 0;
  checkoutForm.style.display = cart.length ? '' : 'none';
  cartItemsEl.style.display = cart.length ? '' : 'none';

  document.getElementById('cartHeadCount').textContent = cartQtyTotal() ? `(${cartQtyTotal()})` : '';
  document.getElementById('subTotalEl').textContent = `${fmt(subtotal)} ج.م`;
  document.getElementById('shippingEl').textContent = subtotal === 0 ? '—' : (shipping === 0 ? 'مجاني' : `${fmt(shipping)} ج.م`);
  document.getElementById('totalEl').textContent = `${fmt(total)} ج.م`;

  // Free-shipping progress
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  document.getElementById('shipBar').style.width = pct + '%';
  document.getElementById('shipMsg').innerHTML = subtotal >= FREE_SHIPPING_THRESHOLD
    ? '<i class="fa-solid fa-circle-check" style="color:#16a34a"></i> مبروك! الشحن <b>مجاني</b> لطلبك'
    : `باقي <b>${fmt(FREE_SHIPPING_THRESHOLD - subtotal)} ج.م</b> وتاخد شحن مجاني`;

  cartItemsEl.innerHTML = cart.map((item, idx) => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}" loading="lazy">
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <small>المقاس: ${item.size} · اللون: ${item.color}</small>
        <div class="cart-item-row">
          <div class="mini-qty">
            <button type="button" data-action="dec" data-index="${idx}" aria-label="تقليل"><i class="fa-solid fa-minus"></i></button>
            <span>${item.qty}</span>
            <button type="button" data-action="inc" data-index="${idx}" aria-label="زيادة"><i class="fa-solid fa-plus"></i></button>
          </div>
          <span class="cart-item-price">${fmt(item.price * item.qty)} ج.م</span>
        </div>
      </div>
      <button type="button" class="remove-btn" data-action="remove" data-index="${idx}" aria-label="حذف"><i class="fa-solid fa-trash"></i></button>
    </div>`).join('');
}

cartItemsEl.addEventListener('click', e => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const idx = +btn.dataset.index;
  const action = btn.dataset.action;
  if (!cart[idx]) return;

  if (action === 'inc') cart[idx].qty = Math.min(20, cart[idx].qty + 1);
  else if (action === 'dec') cart[idx].qty = Math.max(1, cart[idx].qty - 1);
  else if (action === 'remove') {
    const removed = cart[idx].name;
    cart.splice(idx, 1);
    toast(`اتشال من السلة: ${removed}`);
  }

  saveData('kickstyle_cart', cart);
  renderCart();
  updateBadges();
});

/* Modal buttons */
document.getElementById('addToCartBtn').addEventListener('click', () => {
  if (!currentProduct || !ensureSizeSelected()) return;
  addToCart(currentProduct, selectedSize, selectedColor, modalQty);
  toast(`اتضاف للسلة: ${currentProduct.name} (${selectedSize})`);
  closeModal();
});

document.getElementById('buyNowBtn').addEventListener('click', () => {
  if (!currentProduct || !ensureSizeSelected()) return;
  addToCart(currentProduct, selectedSize, selectedColor, modalQty);
  closeModal();
  openCart();
});

/* ---------- Badges ---------- */
function updateBadges(animate = false) {
  const cartCount = document.getElementById('cartCount');
  const favCount = document.getElementById('favCount');
  const qty = cartQtyTotal();

  cartCount.hidden = qty === 0;
  cartCount.textContent = qty;
  favCount.hidden = favorites.size === 0;
  favCount.textContent = favorites.size;

  if (animate && window.gsap && !prefersReducedMotion && qty > 0) {
    gsap.fromTo('#cartBtn', { scale: 1.25 }, { scale: 1, duration: 0.45, ease: 'back.out(3)' });
  }
}

/* ---------- Checkout -> WhatsApp ---------- */
checkoutForm.addEventListener('submit', e => {
  e.preventDefault();

  if (!cart.length) { toast('السلة فاضية', 'error'); return; }

  const name = document.getElementById('cuName').value.trim();
  const phone = document.getElementById('cuPhone').value.trim();
  const city = document.getElementById('cuCity').value.trim();
  const address = document.getElementById('cuAddress').value.trim();
  const payment = document.getElementById('cuPayment').value;
  const notes = document.getElementById('cuNotes').value.trim();

  if (!name) { toast('من فضلك اكتب اسمك', 'error'); return; }
  if (!/^01[0125][0-9]{8}$/.test(phone.replace(/\s/g, ''))) {
    toast('من فضلك اكتب رقم موبايل مصري صحيح (11 رقم)', 'error');
    return;
  }

  const subtotal = cartSubtotal();
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;

  const lines = cart.map((item, i) =>
    `${i + 1}) ${item.name}\n   المقاس: ${item.size} · اللون: ${item.color} · الكمية: ${item.qty} = ${fmt(item.price * item.qty)} ج.م`
  ).join('\n');

  const text =
`طلب جديد من متجر KickStyle
--------------------------
${lines}
--------------------------
المجموع الفرعي: ${fmt(subtotal)} ج.م
الشحن: ${shipping === 0 ? 'مجاني' : fmt(shipping) + ' ج.م'}
الإجمالي: ${fmt(total)} ج.م

بيانات العميل:
الاسم: ${name}
الموبايل: ${phone}
المحافظة/المنطقة: ${city || '—'}
العنوان: ${address || '—'}
طريقة الدفع: ${payment}` + (notes ? `\nملاحظات: ${notes}` : '');

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');

  toast('تم إرسال طلبك على واتساب، هنأكد معاك قريباً');
  cart = [];
  saveData('kickstyle_cart', cart);
  renderCart();
  updateBadges();
  checkoutForm.reset();
  setTimeout(closeCart, 700);
});

/* ---------- Newsletter ---------- */
document.getElementById('newsletterForm').addEventListener('submit', e => {
  e.preventDefault();
  const phone = document.getElementById('newsletterPhone').value.trim();
  if (!/^01[0125][0-9]{8}$/.test(phone.replace(/\s/g, ''))) {
    toast('اكتب رقم واتساب صحيح الأول', 'error');
    return;
  }
  toast('تم الاشتراك! خصم الـ 10% في طريقه ليك على واتساب');
  e.target.reset();
});

/* ---------- Countdown to midnight ---------- */
function updateCountdown() {
  const now = new Date();
  const end = new Date();
  end.setHours(23, 59, 59, 999);

  let diff = Math.max(0, end - now);
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  const pad = n => String(n).padStart(2, '0');

  document.getElementById('cdH').textContent = pad(h);
  document.getElementById('cdM').textContent = pad(m);
  document.getElementById('cdS').textContent = pad(s);
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* ---------- Header shadow ---------- */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

/* ---------- GSAP animations ---------- */
if (window.gsap && window.ScrollTrigger && !prefersReducedMotion) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.set('.reveal', { opacity: 0, y: 42 });
  ScrollTrigger.batch('.reveal', {
    start: 'top 88%',
    once: true,
    onEnter: batch => gsap.to(batch, {
      opacity: 1, y: 0, duration: 0.85, ease: 'power3.out', stagger: 0.12, overwrite: true
    })
  });

  // Hero shoe reacts to mouse movement
  const hero = document.querySelector('.hero');
  if (hero && window.matchMedia('(pointer: fine)').matches) {
    hero.addEventListener('mousemove', e => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      gsap.to('#heroShoe', { x: x * 22, duration: 0.8, ease: 'power2.out' });
      gsap.to('.hero-word', { xPercent: -50 + x * 2, duration: 1, ease: 'power2.out' });
    });
  }
}

/* ---------- Boot ---------- */
renderProducts();
renderCart();
updateBadges();