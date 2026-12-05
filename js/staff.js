const STAFF_API = "/api/v1";
const staffLogin = document.getElementById("staff-login");
const staffPortal = document.getElementById("staff-portal");
const content = document.getElementById("section-content");
const title = document.getElementById("section-title");
const description = document.getElementById("section-description");
const toastElement = document.getElementById("staff-toast");
const sidebar = document.getElementById("staff-sidebar");
const backdrop = document.getElementById("staff-backdrop");

const sectionInfo = {
  dashboard: ["Dashboard", "Сводка работы пекарни"],
  orders: ["Заказы", "Онлайн-заказы, поступившие с сайта"],
  production: ["Производство", "Производственные задачи и план выпечки"],
  inventory: ["Склад", "Ингредиенты, остатки и готовая продукция"],
  products: ["Товары", "Каталог и доступность продукции"],
  categories: ["Категории", "Разделы каталога пекарни"],
  employees: ["Сотрудники", "Учётные записи и роли команды"],
  shifts: ["Смены", "Расписание и рабочие смены"],
  sales: ["Продажи", "Онлайн- и офлайн-продажи"],
  analytics: ["Аналитика", "Продажи и показатели пекарни"],
  notifications: ["Уведомления", "Важные события пекарни"],
  settings: ["Настройки", "Настройки системы"],
  audit: ["Журнал действий", "История операций сотрудников"],
  profile: ["Мой профиль", "Данные текущей учётной записи"]
};

const roleLabels = {
  owner: "Владелец",
  admin: "Администратор",
  manager: "Менеджер",
  baker: "Пекарь",
  cashier: "Кассир",
  seller: "Продавец"
};

const roleSections = {
  owner: Object.keys(sectionInfo),
  admin: Object.keys(sectionInfo),
  manager: Object.keys(sectionInfo).filter((key) => key !== "profile"),
  baker: ["dashboard", "production", "inventory", "notifications", "profile"],
  cashier: ["dashboard", "orders", "sales", "notifications", "profile"],
  seller: ["dashboard", "orders", "notifications", "profile"]
};

const statusLabels = {
  new: "Новый",
  confirmed: "Подтверждён",
  in_production: "В производстве",
  ready: "Готов к выдаче",
  issued: "Выдан",
  cancelled: "Отменён"
};

const allowedTransitions = {
  new: ["confirmed", "cancelled"],
  confirmed: ["in_production", "cancelled"],
  in_production: ["ready", "cancelled"],
  ready: ["issued", "cancelled"],
  issued: [],
  cancelled: []
};

let employee = null;
let currentSection = "dashboard";
let orderFilters = { status: "all", source: "all", search: "", offset: 0, limit: 20, total: 0 };
let searchTimer;
let toastTimer;

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function currency(amount) {
  return `${new Intl.NumberFormat("ru-KZ", { maximumFractionDigits: 0 }).format(amount)} ₸`;
}

function orderUnit(unit) {
  return ({ piece: "шт.", kg: "кг", pack: "уп.", set: "сет", jar: "банка" })[unit] || unit;
}

function dateTime(value) {
  return new Intl.DateTimeFormat("ru-KZ", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

function showStaffToast(message) {
  window.clearTimeout(toastTimer);
  toastElement.textContent = message;
  toastElement.classList.add("is-visible");
  toastTimer = window.setTimeout(() => toastElement.classList.remove("is-visible"), 3600);
}

async function request(path, options = {}) {
  const headers = new Headers(options.headers || {});
  const method = (options.method || "GET").toUpperCase();
  if (options.body && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");
  if (["POST", "PATCH", "PUT", "DELETE"].includes(method)) {
    headers.set("X-Requested-With", "PampushkaStaff");
  }

  const response = await fetch(`${STAFF_API}${path}`, {
    ...options,
    method,
    headers,
    credentials: "same-origin"
  });
  if (response.status === 204) return null;

  const payload = await response.json();
  if (!response.ok) {
    const error = new Error(typeof payload.detail === "string" ? payload.detail : `Request failed (${response.status})`);
    error.status = response.status;
    if (response.status === 401 && employee) showLogin();
    throw error;
  }
  return payload;
}

function showLogin(message = "") {
  employee = null;
  staffLogin.hidden = false;
  staffPortal.hidden = true;
  document.getElementById("staff-user").hidden = true;
  const errorMessage = document.getElementById("login-error");
  errorMessage.textContent = message;
  errorMessage.hidden = !message;
}

function applyRoleNavigation() {
  const permitted = new Set(roleSections[employee.role] || ["dashboard", "profile"]);
  document.querySelectorAll("[data-section]").forEach((button) => {
    button.hidden = !permitted.has(button.dataset.section);
  });
  document.getElementById("staff-user-name").textContent = employee.full_name;
  document.getElementById("staff-user-role").textContent = roleLabels[employee.role] || employee.role;
  document.getElementById("staff-user").hidden = false;
}

function setPortalVisible() {
  staffLogin.hidden = true;
  staffPortal.hidden = false;
}

async function openPortal(employeeData) {
  employee = employeeData;
  applyRoleNavigation();
  setPortalVisible();
  currentSection = roleSections[employee.role]?.includes(currentSection) ? currentSection : "dashboard";
  await renderSection();
}

function renderStats(data) {
  const stats = [
    ["Новые заказы", data.new_orders],
    ["В обработке", data.processing_orders],
    ["Готовы к выдаче", data.ready_orders],
    ["Продажи за сегодня", currency(data.sales_today)],
    ["Низкий остаток", data.low_stock_items],
    ["Задачи производства", data.production_tasks]
  ];
  return `
    <div class="staff-stats">
      ${stats.map(([label, value]) => `
        <article class="staff-stat">
          <span class="staff-stat-label">${label}</span>
          <strong>${escapeHtml(value)}</strong>
        </article>`).join("")}
    </div>`;
}

function renderOrderItems(order) {
  return `
    <ul class="staff-order-items">
      ${order.items.map((item) => `
        <li><span>${escapeHtml(item.name)} × ${item.quantity} ${escapeHtml(orderUnit(item.unit || "piece"))}</span><strong>${currency(item.total)}</strong></li>
      `).join("")}
    </ul>`;
}

function orderTypeLabel(order) {
  return order.order_type === "delivery" ? "Доставка" : "На месте";
}

function paymentLabel(order) {
  const method = order.payment_method === "kaspi" ? "Kaspi" : "Jusan";
  return `${method} · демо-оплата`;
}

function renderOrderCard(order) {
  const transitions = allowedTransitions[order.status] || [];
  const statusControl = transitions.length
    ? `<select class="status-control" data-order-status="${order.id}" aria-label="Изменить статус заказа ${escapeHtml(order.number)}">
        <option value="" selected disabled>Изменить статус…</option>
        ${transitions.map((status) => `<option value="${status}">${statusLabels[status]}</option>`).join("")}
      </select>`
    : `<span class="staff-chip status-${escapeHtml(order.status)}">${escapeHtml(order.status_label)}</span>`;
  const branch = order.branch
    ? `${order.branch.name.ru}${order.branch.address ? ` · ${order.branch.address}` : ""}`
    : "";
  const fulfillmentDetails = order.order_type === "delivery"
    ? `<p><strong>Адрес доставки:</strong> ${escapeHtml(order.delivery_address || "—")}</p>`
    : `<p><strong>Филиал:</strong> ${escapeHtml(branch || "—")}</p>`;

  return `
    <article class="staff-order-card">
      <div class="staff-order-top">
        <div>
          <div class="staff-order-number">${escapeHtml(order.number)}</div>
          <div class="staff-order-customer">${escapeHtml(order.customer_name)}</div>
          <div class="staff-order-contact"><a href="tel:${escapeHtml(order.customer_phone)}">${escapeHtml(order.customer_phone)}</a></div>
        </div>
        ${statusControl}
      </div>
      <div class="staff-order-meta">
        <span class="staff-chip status-${escapeHtml(order.status)}">${escapeHtml(order.status_label)}</span>
        <span class="staff-chip">${escapeHtml(order.source === "online" ? "Онлайн" : "В пекарне")}</span>
        <span class="staff-chip">${orderTypeLabel(order)}</span>
        <span class="staff-chip">${dateTime(order.created_at)}</span>
      </div>
      ${renderOrderItems(order)}
      <div class="staff-order-total"><span>Итого</span><strong>${currency(order.subtotal)}</strong></div>
      <details class="staff-order-details">
        <summary>Подробности заказа</summary>
        <p><strong>Получение:</strong> ${orderTypeLabel(order)}${order.preferred_time ? ` · ${escapeHtml(order.preferred_time)}` : ""}</p>
        ${fulfillmentDetails}
        <p><strong>Оплата:</strong> ${paymentLabel(order)} · ${escapeHtml(order.payment_status)}</p>
        <p><strong>Комментарий:</strong> ${escapeHtml(order.comment || "—")}</p>
        <p><strong>История статусов:</strong></p>
        <ul>${order.status_history.map((entry) => `<li>${escapeHtml(entry.label)} · ${escapeHtml(dateTime(entry.created_at))}${entry.changed_by ? ` · ${escapeHtml(entry.changed_by)}` : ""}</li>`).join("")}</ul>
      </details>
    </article>`;
}

function renderOrderList(orders, total, showFilters = false) {
  const pages = Math.max(1, Math.ceil(total / orderFilters.limit));
  const currentPage = Math.floor(orderFilters.offset / orderFilters.limit) + 1;
  return `
    ${showFilters ? `
      <div class="orders-toolbar">
        <div class="order-filters" role="group" aria-label="Фильтр заказов по статусу">
          ${[
            ["all", "Все"],
            ["new", "Новые"],
            ["confirmed", "Подтверждены"],
            ["in_production", "В производстве"],
            ["ready", "Готовы"],
            ["issued", "Выданы"],
            ["cancelled", "Отменены"]
          ].map(([value, label]) => `
            <button type="button" class="order-filter${orderFilters.status === value ? " is-active" : ""}" data-status-filter="${value}">${label}</button>
          `).join("")}
        </div>
        <div class="orders-search">
          <input id="order-search" type="search" value="${escapeHtml(orderFilters.search)}" placeholder="Номер, имя или телефон">
          <select id="order-source" aria-label="Источник заказа">
            <option value="all"${orderFilters.source === "all" ? " selected" : ""}>Все источники</option>
            <option value="online"${orderFilters.source === "online" ? " selected" : ""}>Онлайн</option>
            <option value="offline"${orderFilters.source === "offline" ? " selected" : ""}>В пекарне</option>
          </select>
        </div>
      </div>` : ""}
    <div class="staff-order-list">
      ${orders.length
        ? orders.map(renderOrderCard).join("")
        : `<p class="staff-muted">Заказов по выбранным условиям пока нет.</p>`}
    </div>
    ${showFilters ? `
      <div class="orders-pagination">
        <button type="button" data-page-direction="-1" ${currentPage <= 1 ? "disabled" : ""}>← Назад</button>
        <span>Страница ${currentPage} из ${pages} · ${total} заказов</span>
        <button type="button" data-page-direction="1" ${currentPage >= pages ? "disabled" : ""}>Дальше →</button>
      </div>` : ""}`;
}

async function loadDashboard() {
  const data = await request("/dashboard/summary");
  content.innerHTML = `
    ${renderStats(data)}
    <section class="staff-panel">
      <div class="staff-panel-heading">
        <h2>Последние заказы</h2>
        <button class="order-filter" type="button" data-open-orders>Все заказы</button>
      </div>
      ${renderOrderList(data.recent_orders, data.recent_orders.length)}
    </section>
    <section class="staff-panel">
      <div class="staff-panel-heading"><h2>Рабочие процессы</h2></div>
      <p class="staff-muted">Производство, склад и управление сменами доступны в структуре панели. Для этих модулей потребуются отдельные API и бизнес-правила.</p>
    </section>`;
}

async function loadOrders() {
  const params = new URLSearchParams({
    status: orderFilters.status,
    source: orderFilters.source,
    offset: String(orderFilters.offset),
    limit: String(orderFilters.limit)
  });
  if (orderFilters.search) params.set("search", orderFilters.search);
  const result = await request(`/staff/orders?${params.toString()}`);
  orderFilters.total = result.total;
  content.innerHTML = `
    <section class="staff-panel">
      ${renderOrderList(result.items, result.total, true)}
    </section>`;
}

function renderPlaceholder(section) {
  const [sectionTitle, sectionDescription] = sectionInfo[section] || sectionInfo.dashboard;
  content.innerHTML = `
    <section class="staff-placeholder">
      <span class="staff-placeholder-mark" aria-hidden="true">✦</span>
      <h2>${escapeHtml(sectionTitle)}</h2>
      <p>${escapeHtml(sectionDescription)}. Раздел включён в структуру панели и будет подключён к API на следующем этапе.</p>
    </section>`;
}

async function renderSection() {
  const [sectionTitle, sectionDescription] = sectionInfo[currentSection] || sectionInfo.dashboard;
  title.textContent = sectionTitle;
  description.textContent = sectionDescription;
  document.querySelectorAll("[data-section]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.section === currentSection);
  });

  try {
    if (currentSection === "dashboard") await loadDashboard();
    else if (currentSection === "orders") await loadOrders();
    else renderPlaceholder(currentSection);
  } catch (error) {
    if (error.status !== 401) {
      console.error(`Unable to load staff section ${currentSection}.`, error);
      content.innerHTML = `<section class="staff-panel"><p class="staff-muted">Не удалось загрузить данные. ${escapeHtml(error.message)}</p><button class="button button-secondary" type="button" data-retry>Повторить</button></section>`;
    }
  }
}

async function changeOrderStatus(orderId, status) {
  if (!status) return;
  try {
    await request(`/staff/orders/${encodeURIComponent(orderId)}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status })
    });
    showStaffToast(`Статус заказа обновлён: ${statusLabels[status]}`);
    await renderSection();
  } catch (error) {
    console.error("Unable to update order status.", error);
    showStaffToast(`Не удалось изменить статус: ${error.message}`);
    await renderSection();
  }
}

async function signOut() {
  try {
    await request("/auth/logout", { method: "POST" });
  } catch (error) {
    console.error("Unable to close staff session cleanly.", error);
  }
  showLogin();
}

document.getElementById("staff-login-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const errorMessage = document.getElementById("login-error");
  errorMessage.hidden = true;

  try {
    const result = await request("/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: formData.get("email"),
        password: formData.get("password")
      })
    });
    form.reset();
    await openPortal(result.employee);
  } catch (error) {
    console.error("Staff sign-in failed.", error);
    errorMessage.textContent = error.status === 401
      ? "Неверная почта или пароль."
      : `Не удалось войти: ${error.message}`;
    errorMessage.hidden = false;
  }
});

document.getElementById("staff-nav").addEventListener("click", async (event) => {
  const button = event.target.closest("[data-section]");
  if (!button || button.hidden || !employee) return;
  currentSection = button.dataset.section;
  closeMobileMenu();
  await renderSection();
});

document.getElementById("refresh-section").addEventListener("click", renderSection);
document.getElementById("staff-logout").addEventListener("click", signOut);

content.addEventListener("click", async (event) => {
  if (event.target.closest("[data-open-orders]")) {
    currentSection = "orders";
    await renderSection();
    return;
  }
  if (event.target.closest("[data-retry]")) await renderSection();

  const filter = event.target.closest("[data-status-filter]");
  if (filter) {
    orderFilters.status = filter.dataset.statusFilter;
    orderFilters.offset = 0;
    await loadOrders();
    return;
  }

  const pageButton = event.target.closest("[data-page-direction]");
  if (pageButton && !pageButton.disabled) {
    orderFilters.offset = Math.max(0, orderFilters.offset + Number(pageButton.dataset.pageDirection) * orderFilters.limit);
    await loadOrders();
  }
});

content.addEventListener("change", async (event) => {
  const target = event.target;
  if (target.matches("[data-order-status]")) {
    await changeOrderStatus(target.dataset.orderStatus, target.value);
    return;
  }
  if (target.id === "order-source") {
    orderFilters.source = target.value;
    orderFilters.offset = 0;
    await loadOrders();
  }
});

content.addEventListener("input", (event) => {
  if (event.target.id !== "order-search") return;
  orderFilters.search = event.target.value.trim();
  orderFilters.offset = 0;
  window.clearTimeout(searchTimer);
  searchTimer = window.setTimeout(() => loadOrders().catch((error) => showStaffToast(error.message)), 280);
});

function closeMobileMenu() {
  sidebar.classList.remove("is-open");
  backdrop.classList.remove("is-open");
  backdrop.hidden = true;
  document.getElementById("staff-menu-toggle").setAttribute("aria-expanded", "false");
}

document.getElementById("staff-menu-toggle").addEventListener("click", () => {
  const open = !sidebar.classList.contains("is-open");
  sidebar.classList.toggle("is-open", open);
  backdrop.hidden = !open;
  backdrop.classList.toggle("is-open", open);
  document.getElementById("staff-menu-toggle").setAttribute("aria-expanded", String(open));
});

backdrop.addEventListener("click", closeMobileMenu);

async function restoreSession() {
  try {
    const result = await request("/auth/me");
    await openPortal(result.employee);
  } catch (error) {
    if (error.status === 401) {
      showLogin();
      return;
    }
    console.error("Unable to restore the staff session.", error);
    showLogin(`Не удалось подключиться к серверу: ${error.message}`);
  }
}

restoreSession();
