// E-COMMERCE PRODUCTS DATABASE
const products = [
  {
    id: 1,
    name: "Heavyweight Boxy Hoodie",
    category: "hoodies",
    sparrowPrice: 2499,
    retailPrice: 5500,
    rating: "★★★★★ (148)",
    tag: "50% OFF",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop",
    description: "Our signature heavyweight hoodie. Crafted from 450GSM organic French Terry cotton. Designed with a custom boxy fit, dropped shoulders, and double-lined hood for the ultimate structural drape."
  },
  {
    id: 2,
    name: "Essential Organic Tee",
    category: "tops",
    sparrowPrice: 999,
    retailPrice: 2200,
    rating: "★★★★☆ (284)",
    tag: "Best Seller",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop",
    description: "An everyday wardrobe essential. Made from 100% pre-shrunk organic combed cotton. Light, breathable, and tailored to maintain its premium fit and soft texture wash after wash."
  },
  {
    id: 3,
    name: "Tactical Cargo Joggers",
    category: "pants",
    sparrowPrice: 1999,
    retailPrice: 4500,
    rating: "★★★★★ (92)",
    tag: "Trending",
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=600&auto=format&fit=crop",
    description: "Function meets style. Constructed from durable water-resistant ripstop nylon, featuring 6 pocket placements, adjustable ankle cuffs, and a flexible elastic waistband."
  },
  {
    id: 4,
    name: "Sherpa Fleece Utility Jacket",
    category: "outerwear",
    sparrowPrice: 3499,
    retailPrice: 7500,
    rating: "★★★★★ (73)",
    tag: "Premium Pack",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=600&auto=format&fit=crop",
    description: "Ultra-cozy thermal fleece outerwear. Lined with wind-blocking mesh fabric, featuring contrast nylon chest pockets, elastic bindings, and secure zip storage."
  },
  {
    id: 5,
    name: "Vintage Graphic Tee",
    category: "tops",
    sparrowPrice: 1299,
    retailPrice: 2800,
    rating: "★★★★☆ (110)",
    tag: "Sale",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600&auto=format&fit=crop",
    description: "Retro-inspired graphics custom-printed on high-density washed cotton. Features a relaxed neck rib, distressed edges, and a faded vintage grey wash."
  },
  {
    id: 6,
    name: "Minimalist Matte Windbreaker",
    category: "outerwear",
    sparrowPrice: 2999,
    retailPrice: 6000,
    rating: "★★★★☆ (64)",
    tag: "Waterproof",
    image: "https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=600&auto=format&fit=crop",
    description: "Sleek, featherlight protection against wind and rain. Made from matte water-repellent shell fabric, featuring a hidden hood adjustment and zippered hand pockets."
  },
  {
    id: 7,
    name: "Relaxed Fit Cotton Denim",
    category: "pants",
    sparrowPrice: 2199,
    retailPrice: 5000,
    rating: "★★★★★ (87)",
    tag: "Organic",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=600&auto=format&fit=crop",
    description: "Timeless mid-wash denim jeans. Crafted from sturdy 13oz organic raw indigo cotton. Features a comfortable straight leg cut and custom vintage metal hardware."
  },
  {
    id: 8,
    name: "Oversized Waffle Knit Sweater",
    category: "hoodies",
    sparrowPrice: 2499,
    retailPrice: 5500,
    rating: "★★★★☆ (103)",
    tag: "Cozy Pack",
    image: "https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?q=80&w=600&auto=format&fit=crop",
    description: "Premium waffle knit construction providing thick thermal warmth. Features detailed ribbed cuffs and collar, dropped shoulders, and a heavy drape."
  }
];

// E-COMMERCE STATE MANAGEMENT
let cart = [];
let activeCategory = 'all';
let searchQuery = '';
let activeSort = 'popular';
let selectedProduct = null;
let selectedSize = 'M';
let promoApplied = false;
const promoDiscountPct = 0.20; // 20% OFF

// Grab Store DOM Elements
const productsContainer = document.getElementById('products-container');
const filtersContainer = document.getElementById('filters-container');
const sortSelect = document.getElementById('sort-select');
const searchInput = document.getElementById('search-input');

const cartDrawer = document.getElementById('cart-drawer');
const cartToggleBtn = document.getElementById('cart-toggle-btn');
const cartCloseBtn = document.getElementById('cart-close-btn');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartBadgeCount = document.getElementById('cart-badge-count');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartDiscount = document.getElementById('cart-discount');
const cartTotal = document.getElementById('cart-total');
const cartCheckoutBtn = document.getElementById('cart-checkout-btn');

const productModal = document.getElementById('product-modal');
const productModalClose = document.getElementById('product-modal-close');
const productModalDetail = document.getElementById('product-modal-detail');

const checkoutModal = document.getElementById('checkout-modal');
const checkoutModalClose = document.getElementById('checkout-modal-close');
const checkoutForm = document.getElementById('checkout-form');
const checkoutTotalAmt = document.getElementById('checkout-total-amt');

const successModal = document.getElementById('success-modal');
const successCloseBtn = document.getElementById('success-close-btn');
const successResetBtn = document.getElementById('success-reset-btn');
const successOrderId = document.getElementById('success-order-id');

const promoCodeInput = document.getElementById('promo-code-input');
const promoApplyBtn = document.getElementById('promo-apply-btn');
const promoMsgNotice = document.getElementById('promo-msg-notice');
const cartPromoRow = document.getElementById('cart-promo-row');
const cartPromoAmt = document.getElementById('cart-promo-amt');


// RENDER E-COMMERCE CATALOG
function renderProducts() {
  let filtered = products.filter(p => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (activeSort === 'price-low') {
    filtered.sort((a, b) => a.sparrowPrice - b.sparrowPrice);
  } else if (activeSort === 'price-high') {
    filtered.sort((a, b) => b.sparrowPrice - a.sparrowPrice);
  } else {
    filtered.sort((a, b) => a.id - b.id);
  }

  productsContainer.innerHTML = '';

  if (filtered.length === 0) {
    productsContainer.innerHTML = `<div class="empty-search">No items match your search. Try another query!</div>`;
    return;
  }

  filtered.forEach(p => {
    const savingsPct = Math.round(((p.retailPrice - p.sparrowPrice) / p.retailPrice) * 100);
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="card-image-wrap">
        <span class="card-tag">${p.tag}</span>
        <img src="${p.image}" alt="${p.name}">
      </div>
      <div class="card-info">
        <span class="card-category">${p.category}</span>
        <h4 class="card-name">${p.name}</h4>
        <div class="card-rating">${p.rating}</div>
        <div class="card-price-row">
          <span class="card-price">₹${p.sparrowPrice.toLocaleString('en-IN')}</span>
          <span class="card-price-retail">₹${p.retailPrice.toLocaleString('en-IN')}</span>
          <span class="card-discount-pct">${savingsPct}% OFF</span>
        </div>
      </div>
    `;
    card.addEventListener('click', () => openProductModal(p));
    productsContainer.appendChild(card);
  });
}

// PRODUCT DETAIL DIALOG
function openProductModal(product) {
  selectedProduct = product;
  selectedSize = 'M';

  const savingsPct = Math.round(((product.retailPrice - product.sparrowPrice) / product.retailPrice) * 100);
  
  productModalDetail.innerHTML = `
    <div class="modal-image-wrap">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="modal-info-wrap">
      <span class="card-category">${product.category}</span>
      <h2 class="modal-title">${product.name}</h2>
      <div class="card-rating">${product.rating}</div>
      <div class="modal-price-row">
        <span class="card-price">₹${product.sparrowPrice.toLocaleString('en-IN')}</span>
        <span class="modal-price-retail">₹${product.retailPrice.toLocaleString('en-IN')}</span>
        <span class="card-discount-pct">${savingsPct}% OFF</span>
      </div>
      <p class="modal-description">${product.description}</p>
      
      <div class="size-selector-wrap">
        <span class="size-selector-label">Select Size</span>
        <div class="size-options">
          <button class="size-btn ${selectedSize === 'S' ? 'active' : ''}" data-size="S">S</button>
          <button class="size-btn ${selectedSize === 'M' ? 'active' : ''}" data-size="M">M</button>
          <button class="size-btn ${selectedSize === 'L' ? 'active' : ''}" data-size="L">L</button>
          <button class="size-btn ${selectedSize === 'XL' ? 'active' : ''}" data-size="XL">XL</button>
        </div>
      </div>

      <button class="modal-add-to-cart-btn" id="modal-add-btn">Add to Cart</button>
    </div>
  `;

  const sizeBtns = productModalDetail.querySelectorAll('.size-btn');
  sizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sizeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSize = btn.getAttribute('data-size');
    });
  });

  productModalDetail.querySelector('#modal-add-btn').addEventListener('click', () => {
    addToCart(selectedProduct, selectedSize);
    closeModal(productModal);
    openCartDrawer();
  });

  openModal(productModal);
}

// CART HANDLERS
function addToCart(product, size) {
  const existing = cart.find(item => item.product.id === product.id && item.size === size);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ product, size, quantity: 1 });
  }
  updateCartUI();
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartBadgeCount.textContent = totalCount;

  cartItemsContainer.innerHTML = '';

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<div class="empty-cart-message">Your shopping cart is empty.</div>`;
    cartSubtotal.textContent = "₹0";
    cartDiscount.textContent = "-₹0";
    cartTotal.textContent = "₹0";
    return;
  }

  let subtotalAmt = 0;
  let retailTotal = 0;

  cart.forEach((item, index) => {
    const itemTotal = item.product.sparrowPrice * item.quantity;
    subtotalAmt += itemTotal;
    retailTotal += item.product.retailPrice * item.quantity;

    const itemCard = document.createElement('div');
    itemCard.className = 'cart-item';
    itemCard.innerHTML = `
      <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-img">
      <div class="cart-item-details">
        <h5 class="cart-item-title">${item.product.name}</h5>
        <span class="cart-item-size">Size: ${item.size}</span>
        <span class="cart-item-price">₹${(item.product.sparrowPrice * item.quantity).toLocaleString('en-IN')}</span>
      </div>
      <div class="cart-item-controls">
        <div class="qty-control">
          <button class="qty-btn dec-qty" data-index="${index}">-</button>
          <span class="qty-val">${item.quantity}</span>
          <button class="qty-btn inc-qty" data-index="${index}">+</button>
        </div>
        <button class="remove-item-btn" data-index="${index}">Remove</button>
      </div>
    `;

    itemCard.querySelector('.inc-qty').addEventListener('click', () => {
      item.quantity++;
      updateCartUI();
    });

    itemCard.querySelector('.dec-qty').addEventListener('click', () => {
      if (item.quantity > 1) {
        item.quantity--;
      } else {
        cart.splice(index, 1);
      }
      updateCartUI();
    });

    itemCard.querySelector('.remove-item-btn').addEventListener('click', () => {
      cart.splice(index, 1);
      updateCartUI();
    });

    cartItemsContainer.appendChild(itemCard);
  });

  const discountAmt = retailTotal - subtotalAmt;
  let finalTotal = subtotalAmt;
  let extraDiscount = 0;

  if (promoApplied) {
    extraDiscount = Math.round(subtotalAmt * promoDiscountPct);
    finalTotal = subtotalAmt - extraDiscount;
    cartPromoRow.style.display = 'flex';
    cartPromoAmt.textContent = `-₹${extraDiscount.toLocaleString('en-IN')}`;
  } else {
    cartPromoRow.style.display = 'none';
  }

  cartSubtotal.textContent = `₹${retailTotal.toLocaleString('en-IN')}`;
  cartDiscount.textContent = `-₹${discountAmt.toLocaleString('en-IN')}`;
  cartTotal.textContent = `₹${finalTotal.toLocaleString('en-IN')}`;
}

// Side drawers & modals toggles
function openCartDrawer() { cartDrawer.classList.add('active'); }
function closeCartDrawer() { cartDrawer.classList.remove('active'); }
function openModal(modal) { modal.classList.add('active'); }
function closeModal(modal) { modal.classList.remove('active'); }

// Bind Store Event Listeners
cartToggleBtn.addEventListener('click', openCartDrawer);
cartCloseBtn.addEventListener('click', closeCartDrawer);
document.getElementById('cart-drawer-overlay').addEventListener('click', closeCartDrawer);

productModalClose.addEventListener('click', () => closeModal(productModal));
productModal.addEventListener('click', (e) => { if (e.target === productModal) closeModal(productModal); });
checkoutModalClose.addEventListener('click', () => closeModal(checkoutModal));
checkoutModal.addEventListener('click', (e) => { if (e.target === checkoutModal) closeModal(checkoutModal); });

successCloseBtn.addEventListener('click', () => {
  closeModal(successModal);
  cart = [];
  promoApplied = false;
  if (promoCodeInput) promoCodeInput.value = '';
  if (promoMsgNotice) promoMsgNotice.textContent = '';
  updateCartUI();
});

// Promo code verification listener
if (promoApplyBtn) {
  promoApplyBtn.addEventListener('click', () => {
    const code = promoCodeInput.value.trim().toUpperCase();
    if (code === 'FIRST20') {
      if (promoApplied) {
        promoMsgNotice.textContent = "Coupon code already applied!";
        promoMsgNotice.className = "promo-message success";
        return;
      }
      promoApplied = true;
      promoMsgNotice.textContent = "Success! Extra 20% OFF your first order.";
      promoMsgNotice.className = "promo-message success";
      updateCartUI();
    } else {
      promoMsgNotice.textContent = "Invalid code. Try using 'FIRST20'.";
      promoMsgNotice.className = "promo-message error";
    }
  });
}

filtersContainer.addEventListener('click', (e) => {
  if (e.target.classList.contains('filter-tab')) {
    const tabs = filtersContainer.querySelectorAll('.filter-tab');
    tabs.forEach(t => t.classList.remove('active'));
    e.target.classList.add('active');
    activeCategory = e.target.getAttribute('data-category');
    renderProducts();
  }
});

sortSelect.addEventListener('change', (e) => {
  activeSort = e.target.value;
  renderProducts();
});

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

cartCheckoutBtn.addEventListener('click', () => {
  if (cart.length === 0) return;
  closeCartDrawer();
  let totalVal = cart.reduce((sum, item) => sum + item.product.sparrowPrice * item.quantity, 0);
  if (promoApplied) {
    totalVal = totalVal - Math.round(totalVal * promoDiscountPct);
  }
  checkoutTotalAmt.textContent = `₹${totalVal.toLocaleString('en-IN')}`;
  openModal(checkoutModal);
});

checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();
  closeModal(checkoutModal);
  const orderId = `#SPW-${Math.floor(100000 + Math.random() * 900000)}`;
  successOrderId.textContent = orderId;
  openModal(successModal);
  checkoutForm.reset();
});


// ----------------------------------------------------
// VERLET PHYSICS CLOTH SIMULATION (Page 1 Cover Sheet)
// ----------------------------------------------------

// Particle System for Paper crumbs
class PaperParticle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 5;
    this.vy = -Math.random() * 3 - 0.5;
    this.size = Math.random() * 3 + 1.5;
    this.color = Math.random() > 0.4 ? '#f5f2eb' : '#dfdacf';
    this.rotation = Math.random() * Math.PI * 2;
    this.vRotation = (Math.random() - 0.5) * 0.15;
    this.gravity = 0.18;
    this.drag = 0.98;
    this.alpha = 1.0;
    this.decay = Math.random() * 0.02 + 0.02;
  }

  update() {
    this.vx *= this.drag;
    this.vy += this.gravity;
    this.x += this.vx;
    this.y += this.vy;
    this.rotation += this.vRotation;
    this.alpha -= this.decay;
  }

  draw(cCtx) {
    cCtx.save();
    cCtx.globalAlpha = this.alpha;
    cCtx.translate(this.x, this.y);
    cCtx.rotate(this.rotation);
    cCtx.fillStyle = this.color;
    cCtx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
    cCtx.restore();
  }
}

let particles = [];

// Verlet Physics Cloth Engine Setup (Using exact working code framework)
const canvas = document.getElementById('cloth-canvas');
const ctx = canvas.getContext('2d');
const underlay = document.querySelector('.page-underlay');

let W, H;
let points = [];
let constraints = [];
let textureCanvas = null;

// Optimized grid parameters (Chrome 120 FPS tuned)
const cols = 22; 
const rows = 30;
const physicsIterations = 4; 
const friction = 0.98;

let currentGravity = 0; 
let tearThreshold = 1.30; // 1.30 matches last working responsiveness exactly

let draggedPoint = null;
let isMouseDown = false;
let mouseX = 0, mouseY = 0;
let pmouseX = 0, pmouseY = 0;

let spacingX = 0;
let spacingY = 0;

let maxLenHSq = 0;
let maxLenVSq = 0;
let maxLenDSq = 0;

let animationId = null;
let isTransitionComplete = false;

// Create Sparrow branded cover texture canvas
function createCoverTexture() {
  textureCanvas = document.createElement('canvas');
  textureCanvas.width = W;
  textureCanvas.height = H;
  const tCtx = textureCanvas.getContext('2d');

  // Background cream paper
  tCtx.fillStyle = '#f5f2eb';
  tCtx.fillRect(0, 0, W, H);

  // Subtle paper grain
  tCtx.fillStyle = 'rgba(0, 0, 0, 0.01)';
  for (let i = 0; i < 6000; i++) {
    const rx = Math.random() * W;
    const ry = Math.random() * H;
    const rs = Math.random() * 1.5 + 0.5;
    tCtx.fillRect(rx, ry, rs, rs);
  }

  // Golden borders
  tCtx.strokeStyle = 'rgba(163, 140, 109, 0.35)';
  tCtx.lineWidth = 1;
  tCtx.strokeRect(20, 20, W - 40, H - 40);
  tCtx.strokeRect(26, 26, W - 52, H - 52);

  // Emblem
  tCtx.fillStyle = '#a38c6d';
  tCtx.font = '28px serif';
  tCtx.textAlign = 'center';
  tCtx.fillText('❖', W / 2, H / 2 - 120);

  // Branded Title
  const titleSize = Math.max(38, Math.min(W * 0.07, 72));
  tCtx.fillStyle = '#1c1a17';
  tCtx.font = `400 ${titleSize}px "Playfair Display", Georgia, serif`;
  tCtx.fillText('SPARROW CLOTHES', W / 2, H / 2 - 30);

  // Subtitle
  tCtx.fillStyle = '#a38c6d';
  tCtx.font = '400 12px "Outfit", sans-serif';
  tCtx.letterSpacing = '5px';
  tCtx.fillText('AFFORDABLE LUXURY', W / 2, H / 2 + 25);

  // Instructions
  tCtx.fillStyle = '#1c1a17';
  tCtx.font = 'italic 16px "Playfair Display", Georgia, serif';
  tCtx.fillText('Slash or drag to rip the fabric and enter', W / 2, H / 2 + 140);
}

// Initialize Verlet grid
function initCloth() {
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = W;
  canvas.height = H;

  createCoverTexture();

  spacingX = W / (cols - 1);
  spacingY = H / (rows - 1);
  
  const maxLenH = spacingX * 1.35;
  const maxLenV = spacingY * 1.35;
  const maxLenD = Math.sqrt(spacingX*spacingX + spacingY*spacingY) * 1.35;

  maxLenHSq = maxLenH * maxLenH;
  maxLenVSq = maxLenV * maxLenV;
  maxLenDSq = maxLenD * maxLenD;

  points = [];
  constraints = [];
  particles = [];
  draggedPoint = null;
  isTransitionComplete = false;
  currentGravity = 0; 
  
  canvas.classList.remove('hidden');
  underlay.classList.remove('active');

  // Create points
  for (let r = 0; r < rows; r++) {
    points[r] = [];
    for (let c = 0; c < cols; c++) {
      const x = c * spacingX;
      const y = r * spacingY;
      const isPinned = (r === 0);
      
      points[r][c] = {
        x: x,
        y: y,
        px: x,
        py: y,
        pinned: isPinned,
        u: x,
        v: y
      };
    }
  }

  // Create springs
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (c < cols - 1) {
        constraints.push({
          p1: points[r][c],
          p2: points[r][c + 1],
          length: spacingX,
          broken: false
        });
      }
      if (r < rows - 1) {
        constraints.push({
          p1: points[r][c],
          p2: points[r + 1][c],
          length: spacingY,
          broken: false
        });
      }
    }
  }
}

// Line intersection algorithm
function lineIntersect(x1, y1, x2, y2, x3, y3, x4, y4) {
  const det = (x2 - x1) * (y4 - y3) - (y2 - y1) * (x4 - x3);
  if (det === 0) return false;

  const lambda = ((y4 - y3) * (x4 - x1) + (x3 - x4) * (y4 - y1)) / det;
  const gamma = ((y1 - y2) * (x4 - x1) + (x1 - x2) * (y4 - y1)) / det;

  return (0 < lambda && lambda < 1) && (0 < gamma && gamma < 1);
}

// BFS connectivity checks
function checkConnectivity() {
  const visited = new Set();
  const queue = [];

  for (let c = 0; c < cols; c++) {
    const pt = points[0][c];
    if (pt.pinned) {
      visited.add(pt);
      queue.push(pt);
    }
  }

  while (queue.length > 0) {
    const u = queue.shift();
    constraints.forEach(c => {
      if (c.broken) return;
      if (c.p1 === u && !visited.has(c.p2)) {
        visited.add(c.p2);
        queue.push(c.p2);
      } else if (c.p2 === u && !visited.has(c.p1)) {
        visited.add(c.p1);
        queue.push(c.p1);
      }
    });
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const pt = points[r][c];
      if (!visited.has(pt)) {
        pt.pinned = false;
      }
    }
  }
}

// Optimized squared distance function
function getDistanceSq(p1, p2) {
  const dx = p1.x - p2.x;
  const dy = p1.y - p2.y;
  return dx * dx + dy * dy;
}

// Physics engine tick
function updatePhysics() {
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const p = points[r][c];
      if (!p.pinned && p !== draggedPoint) {
        const vx = (p.x - p.px) * friction;
        const vy = (p.y - p.py) * friction;

        p.px = p.x;
        p.py = p.y;

        p.x += vx;
        p.y += vy + currentGravity;
      }
    }
  }

  for (let step = 0; step < physicsIterations; step++) {
    constraints.forEach(c => {
      if (c.broken) return;

      const dx = c.p2.x - c.p1.x;
      const dy = c.p2.y - c.p1.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > c.length * tearThreshold) {
        c.broken = true;
        const mx = (c.p1.x + c.p2.x) / 2;
        const my = (c.p1.y + c.p2.y) / 2;
        for (let i = 0; i < 3; i++) {
          particles.push(new PaperParticle(mx, my));
        }
        return;
      }

      const diff = (c.length - dist) / dist;
      const offsetX = dx * diff * 0.5;
      const offsetY = dy * diff * 0.5;

      if (!c.p1.pinned && c.p1 !== draggedPoint) {
        c.p1.x -= offsetX;
        c.p1.y -= offsetY;
      }
      if (!c.p2.pinned && c.p2 !== draggedPoint) {
        c.p2.x += offsetX;
        c.p2.y += offsetY;
      }
    });
  }

  if (isMouseDown && (pmouseX !== mouseX || pmouseY !== mouseY)) {
    constraints.forEach(c => {
      if (c.broken) return;

      const intersect = lineIntersect(pmouseX, pmouseY, mouseX, mouseY, c.p1.x, c.p1.y, c.p2.x, c.p2.y);
      if (intersect) {
        c.broken = true;
        const mx = (c.p1.x + c.p2.x) / 2;
        const my = (c.p1.y + c.p2.y) / 2;
        for (let i = 0; i < 4; i++) {
          particles.push(new PaperParticle(mx, my));
        }
      }
    });
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.update();
    if (p.alpha <= 0 || p.y > H) {
      particles.splice(i, 1);
    }
  }
}

// Triangle texture mapper (Seam sealing)
function drawTriangleTexture(x1, y1, x2, y2, x3, y3, u1, v1, u2, v2, u3, v3) {
  const denom = u1 * (v2 - v3) + u2 * (v3 - v1) + u3 * (v1 - v2);
  if (Math.abs(denom) < 0.1) return;

  const cx = (x1 + x2 + x3) / 3;
  const cy = (y1 + y2 + y3) / 3;
  const expand = 0.8;

  const dx1 = x1 - cx, dy1 = y1 - cy;
  const l1 = Math.sqrt(dx1*dx1 + dy1*dy1) || 1;
  const px1 = x1 + (dx1 / l1) * expand;
  const py1 = y1 + (dy1 / l1) * expand;

  const dx2 = x2 - cx, dy2 = y2 - cy;
  const l2 = Math.sqrt(dx2*dx2 + dy2*dy2) || 1;
  const px2 = x2 + (dx2 / l2) * expand;
  const py2 = y2 + (dy2 / l2) * expand;

  const dx3 = x3 - cx, dy3 = y3 - cy;
  const l3 = Math.sqrt(dx3*dx3 + dy3*dy3) || 1;
  const px3 = x3 + (dx3 / l3) * expand;
  const py3 = y3 + (dy3 / l3) * expand;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(px1, py1);
  ctx.lineTo(px2, py2);
  ctx.lineTo(px3, py3);
  ctx.closePath();
  ctx.clip();

  const a = (px1 * (v2 - v3) + px2 * (v3 - v1) + px3 * (v1 - v2)) / denom;
  const b = (py1 * (v2 - v3) + py2 * (v3 - v1) + py3 * (v1 - v2)) / denom;
  const c = (px1 * (u3 - u2) + px2 * (u1 - u3) + px3 * (u2 - u1)) / denom;
  const d = (py1 * (u3 - u2) + py2 * (u1 - u3) + py3 * (u2 - u1)) / denom;
  const e = (px1 * (u2*v3 - u3*v2) + px2 * (u3*v1 - u1*v3) + px3 * (u1*v2 - u2*v1)) / denom;
  const f = (py1 * (u2*v3 - u3*v2) + py2 * (u3*v1 - u1*v3) + py3 * (u1*v2 - u2*v1)) / denom;

  ctx.transform(a, b, c, d, e, f);
  ctx.drawImage(textureCanvas, 0, 0);
  ctx.restore();
}

// Render loop
function draw() {
  ctx.clearRect(0, 0, W, H);

  updatePhysics();

  for (let r = 0; r < rows - 1; r++) {
    for (let c = 0; c < cols - 1; c++) {
      const pTL = points[r][c];
      const pTR = points[r][c + 1];
      const pBL = points[r + 1][c];
      const pBR = points[r + 1][c + 1];

      if (pTL.y > H && pTR.y > H && pBL.y > H && pBR.y > H) {
        continue;
      }

      const dHSq = getDistanceSq(pTL, pTR);
      const dVSq = getDistanceSq(pTL, pBL);
      const dDSq = getDistanceSq(pTR, pBL);

      if (dHSq < maxLenHSq && dVSq < maxLenVSq && dDSq < maxLenDSq) {
        drawTriangleTexture(
          pTL.x, pTL.y, pTR.x, pTR.y, pBL.x, pBL.y,
          pTL.u, pTL.v, pTR.u, pTR.v, pBL.u, pBL.v
        );
      }

      const dVSq2 = getDistanceSq(pTR, pBR);
      const dHSq2 = getDistanceSq(pBL, pBR);
      if (dVSq2 < maxLenVSq && dHSq2 < maxLenHSq && dDSq < maxLenDSq) {
        drawTriangleTexture(
          pTR.x, pTR.y, pBR.x, pBR.y, pBL.x, pBL.y,
          pTR.u, pTR.v, pBR.u, pBR.v, pBL.u, pBL.v
        );
      }
    }
  }

  particles.forEach(p => p.draw(ctx));

  let allFallen = true;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (points[r][c].y < H + 50) {
        allFallen = false;
        break;
      }
    }
    if (!allFallen) break;
  }

  if (allFallen && !isTransitionComplete) {
    isTransitionComplete = true;
    underlay.classList.add('active');
    canvas.classList.add('hidden'); 
  }

  animationId = requestAnimationFrame(draw);
}

// Mouse positioning
function getMousePos(e) {
  const rect = canvas.getBoundingClientRect();
  const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
  const clientY = e.clientY || (e.touches && e.touches[0].clientY) || 0;
  return {
    x: clientX - rect.left,
    y: clientY - rect.top
  };
}

function handleMouseDown(e) {
  if (isTransitionComplete) return;
  isMouseDown = true;

  const pos = getMousePos(e);
  mouseX = pos.x;
  mouseY = pos.y;
  pmouseX = mouseX;
  pmouseY = mouseY;

  let closestDist = 45;
  draggedPoint = null;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const pt = points[r][c];
      const dx = pt.x - mouseX;
      const dy = pt.y - mouseY;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < closestDist) {
        closestDist = d;
        draggedPoint = pt;
      }
    }
  }
}

function handleMouseMove(e) {
  if (!isMouseDown) return;

  const pos = getMousePos(e);
  pmouseX = mouseX;
  pmouseY = mouseY;
  mouseX = pos.x;
  mouseY = pos.y;

  if (draggedPoint) {
    const r = Math.round(draggedPoint.v / spacingY);
    if (r !== 0) {
      draggedPoint.x = mouseX;
      draggedPoint.y = mouseY;
      draggedPoint.px = mouseX;
      draggedPoint.py = mouseY;
    }
  }
}

function handleMouseUp() {
  if (!isMouseDown) return;
  isMouseDown = false;
  draggedPoint = null;

  currentGravity = 0.45; 
  checkConnectivity();   

  setTimeout(() => {
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        points[r][c].pinned = false;
      }
    }
    underlay.classList.add('active');
  }, 2000);
}

// Bind canvas events
canvas.addEventListener('mousedown', handleMouseDown);
window.addEventListener('mousemove', handleMouseMove);
window.addEventListener('mouseup', handleMouseUp);

canvas.addEventListener('touchstart', (e) => {
  handleMouseDown(e);
}, { passive: true });
window.addEventListener('touchmove', (e) => {
  if (isMouseDown) {
    handleMouseMove(e);
    if (e.cancelable) e.preventDefault();
  }
}, { passive: false });
window.addEventListener('touchend', handleMouseUp);

// Success modal button resets back to cover sheet
successResetBtn.addEventListener('click', () => {
  closeModal(successModal);
  cart = [];
  promoApplied = false;
  if (promoCodeInput) promoCodeInput.value = '';
  if (promoMsgNotice) promoMsgNotice.textContent = '';
  updateCartUI();
  initCloth();
});

window.addEventListener('resize', () => {
  if (!isTransitionComplete) {
    initCloth();
  }
});


// BOOTSTRAP APP
initCloth();
draw();
renderProducts();
updateCartUI();
