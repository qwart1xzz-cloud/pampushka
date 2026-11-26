/* ============================================================
   Сладкая жизнь — app.js  v2
   Полная SPA: логин → главная → меню → оформление → подтверждение
   ============================================================ */
(function () {
  'use strict';

  /* ─────────────────────────── DOM ─────────────────────────── */
  const pageLogin   = document.getElementById('pageLogin');
  const pageHome    = document.getElementById('pageHome');
  const pageMenu    = document.getElementById('pageMenu');
  const pageOrder   = document.getElementById('pageOrder');
  const pageDone    = document.getElementById('pageDone');

  const loginForm   = document.getElementById('loginForm');
  const loginName   = document.getElementById('loginName');
  const loginBranch = document.getElementById('loginBranch');

  const cartWrapper = document.getElementById('cartWrapper');
  const cartToggle  = document.getElementById('cartToggle');
  const cartPanel   = document.getElementById('cartPanel');
  const cartClose   = document.getElementById('cartClose');
  const cartItems   = document.getElementById('cartItems');
  const cartFooter  = document.getElementById('cartFooter');
  const cartTotal   = document.getElementById('cartTotal');
  const cartBadge   = document.getElementById('cartBadge');
  const cartSend    = document.getElementById('cartSend');
  const cartClear   = document.getElementById('cartClear');
  const cartFly     = document.getElementById('cartFly');

  const backBtn     = document.getElementById('backBtn');
  const subTabs     = document.getElementById('subcategoryTabs');
  const menuGrid    = document.getElementById('menuGrid');

  const orderBack   = document.getElementById('orderBack');
  const orderCustomerName = document.getElementById('orderCustomerName');
  const orderItemsList    = document.getElementById('orderItemsList');
  const orderTotalEl      = document.getElementById('orderTotal');
  const orderCafeSub      = document.getElementById('orderCafeSub');
  const orderSubmit       = document.getElementById('orderSubmit');

  const doneOrderId   = document.getElementById('doneOrderId');
  const doneOrderType = document.getElementById('doneOrderType');
  const doneBtn       = document.getElementById('doneBtn');

  /* ─────────────────────── Состояние ───────────────────────── */
  let customer        = null;   // { name, branch_id, branch_name }
  let cart            = [];     // [{ id, name, price, qty }]
  let currentCategory = null;
  let currentSubcategory = null;
  let selectedOrderType  = null; // 'delivery' | 'dine_in' | 'takeaway'

  const PLACEHOLDER_EMOJI = { dishes:'🍝', desserts:'🍰', drinks:'☕' };

  /* ══════════════════════════════════════════════════════════
     УТИЛИТЫ
  ══════════════════════════════════════════════════════════ */
  function formatPrice(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
  }

  function itemId(item) {
    return (item.name + '_' + item.price).replace(/\s+/g, '_');
  }

  /* ══════════════════════════════════════════════════════════
     НАВИГАЦИЯ
  ══════════════════════════════════════════════════════════ */
  function showPage(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    page.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  /* ══════════════════════════════════════════════════════════
     ЗАГРУЗКА ФИЛИАЛОВ
  ══════════════════════════════════════════════════════════ */
  async function loadBranches() {
    try {
      const res = await fetch('/api/branches');
      const branches = await res.json();
      loginBranch.innerHTML = branches.length
        ? branches.map(b => `<option value="${b.id}">${b.name} — ${b.address}</option>`).join('')
        : '<option value="">Нет доступных филиалов</option>';
    } catch {
      loginBranch.innerHTML = '<option value="1">Сладкая жизнь — Сарайшык, 8</option>';
    }
  }
  loadBranches();

  /* ══════════════════════════════════════════════════════════
     ЛОГИН
  ══════════════════════════════════════════════════════════ */
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name      = loginName.value.trim();
    const branch_id = parseInt(loginBranch.value);
    if (!name || !branch_id) return;

    const btn = loginForm.querySelector('.login-btn');
    btn.textContent = 'Вход...';
    btn.disabled = true;

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, branch_id }),
      });
      const data = await res.json();
      if (data.ok) {
        customer = data.customer;
        cartWrapper.style.display = 'block';
        showPage(pageHome);
      } else {
        alert('Ошибка входа. Попробуйте снова.');
      }
    } catch {
      // Оффлайн-режим: работаем без сервера
      customer = { name, branch_id, branch_name: loginBranch.options[loginBranch.selectedIndex].text };
      cartWrapper.style.display = 'block';
      showPage(pageHome);
    } finally {
      btn.textContent = 'Войти';
      btn.disabled = false;
    }
  });

  /* ══════════════════════════════════════════════════════════
     КАТЕГОРИИ
  ══════════════════════════════════════════════════════════ */
  function openCategory(key) {
    const data = MENU_DATA[key];
    if (!data) return;
    currentCategory = key;
    const subKeys = Object.keys(data.subcategories);
    currentSubcategory = subKeys[0];

    // Выделить активную категорию в top-bar
    document.querySelectorAll('.top-cat').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.category === key);
    });

    renderSubTabs(data, subKeys);
    renderItems(data.subcategories[currentSubcategory]);
    showPage(pageMenu);
  }

  // Главная → меню
  document.querySelectorAll('.category-card').forEach(btn => {
    btn.addEventListener('click', () => openCategory(btn.dataset.category));
  });

  // Top-bar на странице меню
  document.querySelectorAll('.top-cat').forEach(btn => {
    btn.addEventListener('click', () => openCategory(btn.dataset.category));
  });

  // Назад в главную
  backBtn.addEventListener('click', () => showPage(pageHome));

  /* ══════════════════════════════════════════════════════════
     ПОДКАТЕГОРИИ
  ══════════════════════════════════════════════════════════ */
  function renderSubTabs(data, subKeys) {
    subTabs.innerHTML = '';
    subKeys.forEach(sk => {
      const btn = document.createElement('button');
      btn.className = 'sub-tab' + (sk === currentSubcategory ? ' active' : '');
      btn.textContent = data.subcategories[sk].label;
      btn.addEventListener('click', () => {
        currentSubcategory = sk;
        document.querySelectorAll('.sub-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderItems(data.subcategories[sk]);
      });
      subTabs.appendChild(btn);
    });
  }

  /* ══════════════════════════════════════════════════════════
     КАРТОЧКИ МЕНЮ
  ══════════════════════════════════════════════════════════ */
  function renderItems(sub) {
    menuGrid.innerHTML = '';
    const emoji = PLACEHOLDER_EMOJI[currentCategory] || '🍽';

    sub.items.forEach((item, i) => {
      const id     = itemId(item);
      const inCart = cart.some(c => c.id === id);
      const qty    = inCart ? cart.find(c => c.id === id).qty : 0;

      const card = document.createElement('div');
      card.className = 'menu-card' + (inCart ? ' in-cart' : '');
      card.style.animationDelay = `${Math.min(i * 0.04, 0.5)}s`;
      card.dataset.id = id;

      const priceDisplay = item.priceNote
        ? `${item.priceNote} тг`
        : `${formatPrice(item.price)} тг`;

      card.innerHTML = `
        <div class="menu-card__img-wrap" data-emoji="${emoji}">
          <img class="menu-card__img" src="${item.img}" alt="${item.name}"
               onerror="this.style.display='none';" loading="lazy">
        </div>
        <div class="menu-card__body">
          <h4 class="menu-card__name">${item.name}</h4>
          ${item.desc ? `<p class="menu-card__desc">${item.desc}</p>` : ''}
          <div class="menu-card__bottom">
            <p class="menu-card__price">${priceDisplay}</p>
            <button class="menu-card__add-btn" data-id="${id}"
                    aria-label="Добавить ${item.name}">
              ${inCart ? `✓ ${qty}` : '+ Добавить'}
            </button>
          </div>
        </div>
      `;

      // Клик по кнопке «Добавить»
      card.querySelector('.menu-card__add-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        addToCart(item, card, e.currentTarget);
      });

      // Клик по самой карточке тоже добавляет
      card.addEventListener('click', () => addToCart(item, card, card.querySelector('.menu-card__add-btn')));

      menuGrid.appendChild(card);
    });
  }

  /* ══════════════════════════════════════════════════════════
     КОРЗИНА
  ══════════════════════════════════════════════════════════ */
  function addToCart(item, cardEl, btnEl) {
    const id  = itemId(item);
    const idx = cart.findIndex(c => c.id === id);

    if (idx === -1) {
      cart.push({ id, name: item.name, price: item.price, qty: 1 });
    } else {
      cart[idx].qty++;
    }

    cardEl.classList.add('in-cart');
    if (btnEl) {
      const qty = cart.find(c => c.id === id).qty;
      btnEl.textContent = `✓ ${qty}`;
    }

    // Пульс карточки
    cardEl.classList.remove('pulse');
    void cardEl.offsetWidth; // reflow
    cardEl.classList.add('pulse');
    cardEl.addEventListener('animationend', () => cardEl.classList.remove('pulse'), { once: true });

    // Летящая анимация к иконке корзины
    flyAnimation(cardEl);

    updateCartUI();
  }

  /* Летящий "+1" от карточки к корзине */
  function flyAnimation(fromEl) {
    const fromRect  = fromEl.getBoundingClientRect();
    const toRect    = cartToggle.getBoundingClientRect();

    const startX = fromRect.left + fromRect.width  / 2 - 18;
    const startY = fromRect.top  + fromRect.height / 2 - 18;
    const endX   = toRect.left   + toRect.width    / 2 - 18;
    const endY   = toRect.top    + toRect.height   / 2 - 18;

    cartFly.style.cssText = `
      left:${startX}px; top:${startY}px;
      opacity:1; transform:scale(1);
      transition:none;
    `;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        cartFly.style.cssText = `
          left:${endX}px; top:${endY}px;
          opacity:0; transform:scale(0.3);
          transition: left 0.55s cubic-bezier(0.4,0,0.2,1),
                      top  0.55s cubic-bezier(0.4,0,0.2,1),
                      opacity 0.55s ease,
                      transform 0.55s ease;
        `;
        // Бейдж-анимация
        setTimeout(() => {
          cartBadge.classList.remove('bounce');
          void cartBadge.offsetWidth;
          cartBadge.classList.add('bounce');
          cartBadge.addEventListener('animationend',
            () => cartBadge.classList.remove('bounce'), { once: true });
        }, 450);
      });
    });
  }

  function changeQty(id, delta) {
    const idx = cart.findIndex(c => c.id === id);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
      refreshMenuCardStates();
    }
    updateCartUI();
  }

  function refreshMenuCardStates() {
    document.querySelectorAll('.menu-card').forEach(card => {
      const id     = card.dataset.id;
      const entry  = cart.find(c => c.id === id);
      const inCart = !!entry;
      card.classList.toggle('in-cart', inCart);
      const btn = card.querySelector('.menu-card__add-btn');
      if (btn) btn.textContent = inCart ? `✓ ${entry.qty}` : '+ Добавить';
    });
  }

  function updateCartUI() {
    const count = cart.reduce((s, c) => s + c.qty, 0);
    const total = cart.reduce((s, c) => s + c.price * c.qty, 0);

    cartBadge.textContent = count;
    cartBadge.classList.toggle('visible', count > 0);

    if (cart.length === 0) {
      cartItems.innerHTML = '<p class="cart-empty">Корзина пуста</p>';
      cartFooter.style.display = 'none';
    } else {
      cartFooter.style.display = 'block';
      cartTotal.textContent = formatPrice(total) + ' тг';

      cartItems.innerHTML = cart.map(c => `
        <div class="cart-item">
          <div class="cart-item__info">
            <div class="cart-item__name">${c.name}</div>
            <div class="cart-item__price">${formatPrice(c.price)} тг × ${c.qty}</div>
          </div>
          <div class="cart-item__qty">
            <button class="cart-qty-btn" data-id="${c.id}" data-delta="-1">−</button>
            <span>${c.qty}</span>
            <button class="cart-qty-btn" data-id="${c.id}" data-delta="1">+</button>
          </div>
        </div>
      `).join('');

      cartItems.querySelectorAll('.cart-qty-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          changeQty(btn.dataset.id, parseInt(btn.dataset.delta));
        });
      });
    }
  }

  /* Корзина открыть/закрыть */
  cartToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    cartPanel.classList.toggle('open');
  });
  cartClose.addEventListener('click', () => cartPanel.classList.remove('open'));
  document.addEventListener('click', (e) => {
    if (!cartPanel.contains(e.target) && !cartToggle.contains(e.target)) {
      cartPanel.classList.remove('open');
    }
  });

  cartClear.addEventListener('click', () => {
    cart = [];
    updateCartUI();
    refreshMenuCardStates();
  });

  /* ══════════════════════════════════════════════════════════
     КНОПКА «ОТПРАВИТЬ ЗАКАЗ» → страница оформления
  ══════════════════════════════════════════════════════════ */
  cartSend.addEventListener('click', () => {
    if (cart.length === 0) return;
    cartPanel.classList.remove('open');
    openOrderPage();
  });

  function openOrderPage() {
    // Имя клиента
    orderCustomerName.textContent = customer
      ? `${customer.name} · ${customer.branch_name || ''}`
      : '';

    // Список позиций
    orderItemsList.innerHTML = cart.map(c => `
      <div class="order-item">
        <div class="order-item__left">
          <div class="order-item__name">${c.name}</div>
          <div class="order-item__meta">${formatPrice(c.price)} тг × ${c.qty}</div>
        </div>
        <div class="order-item__price">${formatPrice(c.price * c.qty)} тг</div>
      </div>
    `).join('');

    const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
    orderTotalEl.textContent = formatPrice(total) + ' тг';

    // Сбросить выбор типа
    selectedOrderType = null;
    orderSubmit.disabled = true;
    orderCafeSub.style.display = 'none';
    document.querySelectorAll('.order-type-btn').forEach(b => b.classList.remove('selected'));
    document.querySelectorAll('[data-subtype]').forEach(b => b.classList.remove('selected'));

    showPage(pageOrder);
  }

  /* ══════════════════════════════════════════════════════════
     ОФОРМЛЕНИЕ ЗАКАЗА — выбор типа
  ══════════════════════════════════════════════════════════ */
  orderBack.addEventListener('click', () => showPage(pageMenu));

  document.querySelectorAll('[data-type]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-type]').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');

      if (btn.dataset.type === 'in_cafe') {
        orderCafeSub.style.display = 'block';
        selectedOrderType = null;           // ждём уточнения
        orderSubmit.disabled = true;
        // Сбросить sub-выбор
        document.querySelectorAll('[data-subtype]').forEach(b => b.classList.remove('selected'));
      } else {
        orderCafeSub.style.display = 'none';
        selectedOrderType = btn.dataset.type; // 'delivery'
        orderSubmit.disabled = false;
      }
    });
  });

  document.querySelectorAll('[data-subtype]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-subtype]').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedOrderType = btn.dataset.subtype; // 'dine_in' | 'takeaway'
      orderSubmit.disabled = false;
    });
  });

  /* ══════════════════════════════════════════════════════════
     КНОПКА «ЗАКАЗАТЬ»
  ══════════════════════════════════════════════════════════ */
  orderSubmit.addEventListener('click', async () => {
    if (!selectedOrderType || cart.length === 0) return;
    orderSubmit.disabled = true;
    orderSubmit.textContent = 'Оформляем...';

    const payload = {
      items:         cart.map(c => ({ name: c.name, price: c.price, qty: c.qty })),
      order_type:    selectedOrderType,
      customer_name: customer?.name || 'Гость',
      branch_id:     customer?.branch_id || 1,
    };

    let orderId = '—';
    try {
      const res  = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.ok) orderId = '#' + data.order_id;
    } catch {
      orderId = '—'; // оффлайн — показываем подтверждение без номера
    }

    // Показать страницу успеха
    doneOrderId.textContent   = orderId;
    doneOrderType.textContent = orderTypeLabel(selectedOrderType);
    showPage(pageDone);

    // Очистить корзину
    cart = [];
    updateCartUI();
    refreshMenuCardStates();

    orderSubmit.textContent = 'Заказать';
    orderSubmit.disabled    = false;
  });

  function orderTypeLabel(type) {
    return { delivery: '🚗 Доставка курьером', dine_in: '🍽 На месте в кафе', takeaway: '📦 С собой' }[type] || type;
  }

  /* ══════════════════════════════════════════════════════════
     СТРАНИЦА ПОДТВЕРЖДЕНИЯ
  ══════════════════════════════════════════════════════════ */
  doneBtn.addEventListener('click', () => showPage(pageHome));

  /* ══════════════════════════════════════════════════════════
     HERO — скрыть сломанное изображение
  ══════════════════════════════════════════════════════════ */
  const heroImg = document.getElementById('heroImg');
  if (heroImg) heroImg.addEventListener('error', () => { heroImg.style.display = 'none'; });

})();
