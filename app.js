/* =====================================================================
   PRIMEGAIN — Interactive Menu, Macro Calculator, Plans & WhatsApp Cart
   ===================================================================== */

const MEALS = [
  {
    id: 'ribeye-eggs',
    title: 'Seared Ribeye & Jammy Eggs',
    kicker: 'Grass-Fed Beef',
    badge: 'Best Seller',
    categories: ['muscle', 'beef', 'eggs'],
    image: 'assets/dish-ribeye.jpg',
    price: 2850,
    protein: 62,
    carbs: 4,
    fat: 42,
    calories: 680,
    shortDesc: '220g cast-iron seared ribeye, two soft-boiled golden jammy eggs, garlic herb butter, and charred asparagus.',
    ingredients: [
      '220g Grass-fed Ribeye Steak',
      '2 Free-range Jammy Eggs',
      'Roasted Baby Asparagus',
      'Cultured Garlic Herb Butter',
      'Flaky Sea Salt & Black Pepper',
      'Fresh Rosemary Drizzle'
    ]
  },
  {
    id: 'chicken-avocado',
    title: 'Herb-Grilled Chicken & Avocado',
    kicker: 'Lean Poultry',
    badge: 'Lean Cut',
    categories: ['lean', 'muscle'],
    image: 'assets/dish-chicken.jpg',
    price: 1650,
    protein: 54,
    carbs: 6,
    fat: 28,
    calories: 510,
    shortDesc: '240g flame-grilled herb chicken breast, fanned Hass avocado, halved soft egg, seared green beans, and cherry tomatoes.',
    ingredients: [
      '240g Herb-marinated Chicken Breast',
      'Half Ripe Hass Avocado',
      '1 Free-range Soft-boiled Egg',
      'Seared French Green Beans',
      'Blistered Cherry Tomatoes',
      'Extra-Virgin Olive Oil & Thyme'
    ]
  },
  {
    id: 'egg-beef-skillet',
    title: 'Power Egg & Smoked Beef Skillet',
    kicker: 'All-Day Eggs',
    badge: 'Zero Carb',
    categories: ['eggs', 'beef', 'lean'],
    image: 'assets/dish-egg-skillet.jpg',
    price: 1450,
    protein: 46,
    carbs: 3,
    fat: 31,
    calories: 490,
    shortDesc: 'Three sunny-side free-range eggs over smoky lean beef strips, wilted baby spinach, blistered tomatoes, and chives.',
    ingredients: [
      '3 Free-range Golden Eggs',
      '150g Smoked Lean Beef Strips',
      'Sautéed Baby Spinach',
      'Blistered Cherry Tomatoes',
      'Cracked Black Pepper',
      'Fresh Snipped Chives'
    ]
  },
  {
    id: 'garlic-salmon',
    title: 'Garlic Butter Salmon & Asparagus',
    kicker: 'Omega-3 Rich',
    badge: 'Chef Pick',
    categories: ['lean', 'muscle'],
    image: 'assets/dish-salmon.jpg',
    price: 2650,
    protein: 48,
    carbs: 5,
    fat: 37,
    calories: 560,
    shortDesc: 'Crispy-skinned Atlantic salmon fillet glazed in lemon garlic butter, paired with asparagus, capers, and soft-boiled egg.',
    ingredients: [
      '200g Atlantic Salmon Fillet',
      'Lemon Garlic Herb Butter',
      'Charred Asparagus Spears',
      'Soft-boiled Egg Half',
      'Brined Capers & Microgreens',
      'Cold-pressed Olive Oil'
    ]
  },
  {
    id: 'pepper-lamb',
    title: 'Pepper Lamb Chops & Greens',
    kicker: 'Prime Lamb',
    badge: 'High Iron',
    categories: ['muscle', 'beef'],
    image: 'assets/dish-lamb.jpg',
    price: 2550,
    protein: 52,
    carbs: 4,
    fat: 39,
    calories: 590,
    shortDesc: 'Two rosemary cracked-pepper seared lamb chops served with charred broccolini, roasted garlic, and bright chimichurri.',
    ingredients: [
      '2 Prime Seared Lamb Chops',
      'House Herb Chimichurri Oil',
      'Charred Broccolini Florets',
      'Confit Roasted Garlic Cloves',
      'Halved Cherry Tomatoes',
      'Crushed Rosemary & Sea Salt'
    ]
  },
  {
    id: 'double-meat-platter',
    title: "Athlete's Double-Meat Platter",
    kicker: 'Steak + Chicken',
    badge: 'Max Protein',
    categories: ['muscle', 'beef', 'eggs'],
    image: 'assets/dish-combo-platter.jpg',
    price: 3150,
    protein: 74,
    carbs: 5,
    fat: 44,
    calories: 760,
    shortDesc: 'Our flagship gains plate: sliced grass-fed ribeye, herb-grilled chicken breast, two soft jammy eggs, avocado, and charred broccolini.',
    ingredients: [
      '140g Seared Ribeye Steak',
      '160g Herb-grilled Chicken Breast',
      '2 Free-range Jammy Eggs',
      'Sliced Ripe Hass Avocado',
      'Charred Broccolini Florets',
      'Rosemary & Flaky Sea Salt'
    ]
  }
];

const PLANS = {
  'plan-shred': {
    id: 'plan-shred',
    title: 'Shred Pack (5 Meals/Wk)',
    image: 'assets/dish-chicken.jpg',
    weeklyPrice: 8250,
    monthlyPrice: 7010,
    meta: 'Lean Cut Subscription'
  },
  'plan-gainz': {
    id: 'plan-gainz',
    title: 'Gainz Pro (10 Meals/Wk)',
    image: 'assets/dish-ribeye.jpg',
    weeklyPrice: 19500,
    monthlyPrice: 16575,
    meta: 'Muscle Gain Subscription'
  },
  'plan-athlete': {
    id: 'plan-athlete',
    title: 'Athlete Bulk (14 Meals/Wk)',
    image: 'assets/dish-salmon.jpg',
    weeklyPrice: 26800,
    monthlyPrice: 22780,
    meta: 'Heavy Training Subscription'
  }
};

const FREE_DELIVERY_THRESHOLD = 5500;
const DELIVERY_FEE = 350;
// Update this with your real business WhatsApp number (country code + number, no + or spaces)
const WHATSAPP_NUMBER = '94770000000';

let cart = [];
let activeFilter = 'all';
let isMonthly = false;
let calcGoal = 'gain';
let currentRecommendedIds = [];
let activeModalMealId = null;

// Formatting helper
const formatRs = (amount) => `Rs. ${Number(amount).toLocaleString('en-LK')}`;

// Toast notification
function showToast(message) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 2400);
}

// Render Menu Grid
function renderMenu(filter = 'all') {
  const grid = document.getElementById('menuGrid');
  const items = filter === 'all' ? MEALS : MEALS.filter((m) => m.categories.includes(filter));

  grid.innerHTML = items.map((meal) => {
    const totalMacroG = meal.protein + meal.fat + meal.carbs;
    const pPct = Math.round((meal.protein / totalMacroG) * 100);
    const fPct = Math.round((meal.fat / totalMacroG) * 100);
    const cPct = Math.max(4, 100 - pPct - fPct);

    return `
      <article class="dish-card">
        <div class="dish-media" data-open-modal="${meal.id}">
          <img src="${meal.image}" alt="${meal.title}" decoding="sync" />
          <span class="dish-tag-badge">${meal.badge}</span>
          <span class="dish-protein-pill">${meal.protein}g Protein</span>
        </div>
        <div class="dish-body">
          <div class="dish-meta-row">
            <span class="dish-kicker">${meal.kicker}</span>
            <span class="dish-kcal">${meal.calories} kcal</span>
          </div>
          <h3 class="dish-title" data-open-modal="${meal.id}">${meal.title}</h3>
          <p class="dish-desc">${meal.shortDesc}</p>
          <div class="macro-strip">
            <div class="macro-cell"><strong>${meal.protein}g</strong><span>Protein</span></div>
            <div class="macro-cell"><strong>${meal.carbs}g</strong><span>Carbs</span></div>
            <div class="macro-cell"><strong>${meal.fat}g</strong><span>Fats</span></div>
          </div>
          <div class="macro-bar" title="Protein / Fat / Carb gram ratio">
            <span class="seg-p" style="width:${pPct}%"></span>
            <span class="seg-f" style="width:${fPct}%"></span>
            <span class="seg-c" style="width:${cPct}%"></span>
          </div>
          <div class="dish-footer">
            <span class="dish-price">${formatRs(meal.price)}</span>
            <button type="button" class="btn btn-add" data-add-meal="${meal.id}">+ Add Box</button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  // Wire card listeners
  grid.querySelectorAll('[data-open-modal]').forEach((el) => {
    el.addEventListener('click', () => openDishModal(el.dataset.openModal));
  });
  grid.querySelectorAll('[data-add-meal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const meal = MEALS.find((m) => m.id === btn.dataset.addMeal);
      addToCart({
        id: meal.id,
        title: meal.title,
        price: meal.price,
        image: meal.image,
        meta: `${meal.protein}g Protein • ${meal.calories} kcal`
      });
    });
  });
}

// Dish Detail Modal
function openDishModal(mealId) {
  const meal = MEALS.find((m) => m.id === mealId);
  if (!meal) return;
  activeModalMealId = meal.id;

  document.getElementById('modalImg').src = meal.image;
  document.getElementById('modalImg').alt = meal.title;
  document.getElementById('modalBadge').textContent = meal.badge;
  document.getElementById('modalCategory').textContent = meal.kicker;
  document.getElementById('modalTitle').textContent = meal.title;
  document.getElementById('modalDesc').textContent = meal.shortDesc;
  document.getElementById('modalPrice').textContent = formatRs(meal.price);

  document.getElementById('modalMacros').innerHTML = `
    <div class="modal-macro-box"><strong>${meal.protein}g</strong><span>Protein</span></div>
    <div class="modal-macro-box"><strong>${meal.carbs}g</strong><span>Net Carbs</span></div>
    <div class="modal-macro-box"><strong>${meal.fat}g</strong><span>Healthy Fat</span></div>
    <div class="modal-macro-box"><strong>${meal.calories}</strong><span>Calories</span></div>
  `;

  document.getElementById('modalIngredients').innerHTML = meal.ingredients
    .map((ing) => `<li>${ing}</li>`)
    .join('');

  document.getElementById('dishModal').hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeDishModal() {
  document.getElementById('dishModal').hidden = true;
  document.body.style.overflow = '';
}

// Cart Management
function addToCart(item) {
  const existing = cart.find((c) => c.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  updateCartUI();
  showToast(`Added "${item.title}" to bag`);
}

function changeQty(itemId, delta) {
  const idx = cart.findIndex((c) => c.id === itemId);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  updateCartUI();
}

function updateCartUI() {
  const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const freeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee = totalCount === 0 ? 0 : (freeDelivery ? 0 : DELIVERY_FEE);
  const grandTotal = subtotal + deliveryFee;

  document.getElementById('cartCount').textContent = totalCount;
  document.getElementById('drawerItemCount').textContent = `${totalCount} ${totalCount === 1 ? 'item' : 'items'} selected`;
  document.getElementById('cartSubtotal').textContent = formatRs(subtotal);
  document.getElementById('cartDeliveryFee').textContent = totalCount === 0 ? 'Rs. 0' : (freeDelivery ? 'FREE' : formatRs(deliveryFee));
  document.getElementById('cartTotal').textContent = formatRs(grandTotal);

  const pct = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));
  document.getElementById('deliveryProgress').style.width = `${pct}%`;
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  document.getElementById('deliveryMsg').innerHTML = freeDelivery
    ? '<strong>Awesome!</strong> You unlocked FREE chilled delivery.'
    : `Add <strong>${formatRs(remaining)}</strong> more for FREE chilled delivery`;

  const itemsContainer = document.getElementById('cartItems');
  if (cart.length === 0) {
    itemsContainer.innerHTML = `
      <div class="empty-cart">
        <p>Your bag is empty.</p>
        <span>Pick a steak, chicken, salmon, or egg box to start hitting your macros.</span>
      </div>
    `;
    return;
  }

  itemsContainer.innerHTML = cart.map((item) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.title}" />
      <div>
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-meta">${item.meta} &bull; ${formatRs(item.price)}</div>
      </div>
      <div class="qty-control">
        <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="-1" aria-label="Decrease quantity">&minus;</button>
        <span class="qty-val">${item.qty}</span>
        <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="1" aria-label="Increase quantity">+</button>
      </div>
    </div>
  `).join('');

  itemsContainer.querySelectorAll('.qty-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      changeQty(btn.dataset.qtyId, Number(btn.dataset.delta));
    });
  });
}

function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartDrawer').setAttribute('aria-hidden', 'false');
  document.getElementById('cartBackdrop').hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartDrawer').setAttribute('aria-hidden', 'true');
  document.getElementById('cartBackdrop').hidden = true;
  document.body.style.overflow = '';
}

// Interactive Macro Calculator
function updateCalculator() {
  const weight = Number(document.getElementById('weightRange').value);
  const meals = Number(document.getElementById('mealsRange').value);

  document.getElementById('weightValue').textContent = weight;
  document.getElementById('mealsValue').textContent = meals;

  const multipliers = {
    cut: { p: 2.0, kcal: 24, carbCap: '< 20g / day' },
    gain: { p: 2.2, kcal: 34, carbCap: '< 25g / day' },
    maintain: { p: 1.8, kcal: 29, carbCap: '< 30g / day' }
  };

  const m = multipliers[calcGoal];
  const dailyProtein = Math.round(weight * m.p);
  const targetCalories = Math.round((weight * m.kcal) / 50) * 50;
  const perMealTarget = Math.round(dailyProtein / Math.max(2, meals));

  document.getElementById('resProtein').textContent = dailyProtein;
  document.getElementById('resCalories').textContent = `${targetCalories.toLocaleString('en-LK')} kcal`;
  document.getElementById('resCarbs').textContent = m.carbCap;
  document.getElementById('resPerMeal').textContent = `${Math.min(74, Math.max(46, perMealTarget))}g`;

  const pool = calcGoal === 'cut'
    ? ['chicken-avocado', 'egg-beef-skillet', 'garlic-salmon', 'pepper-lamb']
    : calcGoal === 'gain'
      ? ['double-meat-platter', 'ribeye-eggs', 'pepper-lamb', 'garlic-salmon']
      : ['chicken-avocado', 'garlic-salmon', 'egg-beef-skillet', 'ribeye-eggs'];

  currentRecommendedIds = pool.slice(0, meals);
  const comboEl = document.getElementById('recommendedCombo');
  comboEl.innerHTML = currentRecommendedIds.map((id) => {
    const meal = MEALS.find((x) => x.id === id);
    return `
      <div class="combo-item">
        <span>${meal.title}</span>
        <span>${meal.protein}g P &bull; ${formatRs(meal.price)}</span>
      </div>
    `;
  }).join('');
}

// Weekly / Monthly Toggle
function updateBillingPrices() {
  document.getElementById('billingSwitch').setAttribute('aria-checked', String(isMonthly));
  document.getElementById('labelWeekly').classList.toggle('active', !isMonthly);
  document.getElementById('labelMonthly').classList.toggle('active', isMonthly);

  document.querySelectorAll('.plan-price .amount').forEach((el) => {
    el.textContent = isMonthly ? el.dataset.monthly : el.dataset.weekly;
  });
  document.querySelectorAll('.plan-per').forEach((el) => {
    el.innerHTML = isMonthly ? el.dataset.monthlySub : el.dataset.weeklySub;
  });
}

// Initialize Everything
document.addEventListener('DOMContentLoaded', () => {
  renderMenu(activeFilter);
  updateCalculator();
  updateCartUI();

  // Navbar scroll shadow
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });

  // Mobile menu
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  mobileBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      mobileBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Filter pills
  document.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach((p) => {
        p.classList.remove('active');
        p.setAttribute('aria-selected', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-selected', 'true');
      activeFilter = pill.dataset.filter;
      renderMenu(activeFilter);
    });
  });

  // Modal events
  document.getElementById('modalCloseBtn').addEventListener('click', closeDishModal);
  document.getElementById('dishModal').addEventListener('click', (e) => {
    if (e.target.id === 'dishModal') closeDishModal();
  });
  document.getElementById('modalAddBtn').addEventListener('click', () => {
    const meal = MEALS.find((m) => m.id === activeModalMealId);
    if (!meal) return;
    addToCart({
      id: meal.id,
      title: meal.title,
      price: meal.price,
      image: meal.image,
      meta: `${meal.protein}g Protein • ${meal.calories} kcal`
    });
    closeDishModal();
  });

  // Cart drawer events
  document.getElementById('cartToggleBtn').addEventListener('click', openCart);
  document.getElementById('cartCloseBtn').addEventListener('click', closeCart);
  document.getElementById('cartBackdrop').addEventListener('click', closeCart);

  // Escape key closes overlays
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDishModal();
      closeCart();
    }
  });

  // Calculator events
  document.querySelectorAll('#goalSelector .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#goalSelector .seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      calcGoal = btn.dataset.goal;
      updateCalculator();
    });
  });
  document.getElementById('weightRange').addEventListener('input', updateCalculator);
  document.getElementById('mealsRange').addEventListener('input', updateCalculator);
  document.getElementById('addComboBtn').addEventListener('click', () => {
    currentRecommendedIds.forEach((id) => {
      const meal = MEALS.find((m) => m.id === id);
      if (meal) {
        addToCart({
          id: meal.id,
          title: meal.title,
          price: meal.price,
          image: meal.image,
          meta: `${meal.protein}g Protein • ${meal.calories} kcal`
        });
      }
    });
    openCart();
  });

  // Billing toggle & Plan buttons
  document.getElementById('billingSwitch').addEventListener('click', () => {
    isMonthly = !isMonthly;
    updateBillingPrices();
  });
  document.querySelectorAll('.add-plan-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const plan = PLANS[btn.dataset.planId];
      const price = isMonthly ? plan.monthlyPrice : plan.weeklyPrice;
      const cycle = isMonthly ? 'Monthly (-15%)' : 'Weekly';
      addToCart({
        id: `${plan.id}-${isMonthly ? 'mo' : 'wk'}`,
        title: `${plan.title} [${cycle}]`,
        price,
        image: plan.image,
        meta: plan.meta
      });
      openCart();
    });
  });

  // WhatsApp Order Builder
  document.getElementById('whatsappOrderBtn').addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Add a protein box or plan first!');
      return;
    }
    const name = document.getElementById('customerName').value.trim() || 'Valued Customer';
    const area = document.getElementById('customerAddress').value.trim() || 'To be confirmed';
    const note = document.getElementById('kitchenNote').value.trim();

    const subtotal = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
    const delivery = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const total = subtotal + delivery;

    const lines = cart.map((i) => `• ${i.qty}x ${i.title} — ${formatRs(i.price * i.qty)}`).join('\n');
    const msg = [
      `Hi PRIMEGAIN! I'd like to place a high-protein order:`,
      ``,
      lines,
      ``,
      `Subtotal: ${formatRs(subtotal)}`,
      `Delivery: ${delivery === 0 ? 'FREE' : formatRs(delivery)}`,
      `*Total: ${formatRs(total)}*`,
      ``,
      `Name: ${name}`,
      `Delivery Area: ${area}`,
      note ? `Kitchen Note: ${note}` : ''
    ].filter(Boolean).join('\n');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    showToast('Opening WhatsApp order summary...');
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  // FAQ Accordion
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((i) => {
        i.classList.remove('open');
        i.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Newsletter Form
  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value.trim();
    if (!email) return;
    showToast(`Welcome! 10% off code sent to ${email}`);
    e.target.reset();
  });

  // Scroll Reveal Observer
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
});
