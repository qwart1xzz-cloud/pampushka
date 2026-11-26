# 🍰 Сладкая жизнь — Веб-сайт кафе

## Быстрый старт

### 1. Установить Node.js
```bash
brew install node        # macOS с Homebrew
# или скачать с https://nodejs.org (LTS версия)
```

### 2. Установить PostgreSQL (опционально — сайт работает и без него)
```bash
brew install postgresql@15
brew services start postgresql@15
createdb sladkaya_zhizn
```

### 3. Запустить сервер
```bash
cd /Users/a123/Downloads/ATmyway
./start.sh
```

Или вручную:
```bash
npm install
node init-db.js    # создать таблицы и добавить филиал
node server.js     # запустить сервер
```

### 4. Открыть сайт
- **Сайт клиентов:** http://localhost:3000
- **Панель сотрудника:** http://localhost:3000/staff

---

## 🔐 Пароль сотрудника
```
admin123
```
Изменить можно в `init-db.js` (строка `bcrypt.hash('admin123', 10)`)

---

## 📁 Структура проекта

```
ATmyway/
├── index.html          — SPA сайт клиентов
├── staff.html          — Панель сотрудников  
├── server.js           — Express бэкенд
├── init-db.js          — Инициализация PostgreSQL
├── package.json        — npm зависимости
├── start.sh            — Скрипт запуска
├── .env                — Конфигурация (DATABASE_URL, PORT)
├── css/
│   └── style.css       — Стили (итальянский дизайн)
├── js/
│   ├── app.js          — Логика SPA
│   └── menu-data.js    — Данные меню
└── images/
    ├── hero.jpg         ← ЗАМЕНИТЕ на фото интерьера!
    ├── dishes/
    ├── desserts/
    └── drinks/
```

---

## 📸 Добавление фотографий

Положите фото в соответствующие папки. Имена файлов указаны в `js/menu-data.js`:
- `images/hero.jpg` — фото интерьера кафе для главной страницы
- `images/dishes/pasta-chicken.jpg` — фото пасты с курицей
- и т.д.

---

## 🌐 Оффлайн-режим

Сайт работает **без сервера** — достаточно открыть `index.html` в браузере.  
В оффлайн-режиме заказы не сохраняются в БД, но весь UI полностью функционален.

---

## API

| Метод | URL | Описание |
|-------|-----|----------|
| `GET` | `/api/branches` | Список филиалов |
| `POST` | `/api/login` | Вход клиента `{name, branch_id}` |
| `POST` | `/api/orders` | Создать заказ |
| `POST` | `/api/staff/login` | Вход сотрудника `{password, branch_id}` |
| `GET` | `/api/staff/orders?branch_id=1` | Заказы филиала |
| `PATCH` | `/api/staff/orders/:id/status` | Изменить статус |
