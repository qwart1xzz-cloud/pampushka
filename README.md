# Pampushka — сайт и кабинет сотрудников

MVP пекарни: клиентский сайт на HTML/CSS/JavaScript, API на FastAPI, PostgreSQL и отдельная панель сотрудников.

## Быстрый запуск

1. Создайте локальную конфигурацию и замените все значения `change-me` / `replace-...`:

   ```sh
   cp .env.example .env
   python3 -c 'import secrets; print(secrets.token_urlsafe(48))'
   ```

   Скопируйте сгенерированный секрет в `SESSION_SECRET`. Установите надёжный `POSTGRES_PASSWORD`, тот же пароль укажите в `DATABASE_URL`, а для локального входа задайте собственный `SEED_STAFF_PASSWORD`. `.env` исключён из Git.

2. Запустите PostgreSQL через Docker Compose:

   ```sh
   docker compose up -d db
   ```

3. Создайте окружение, установите зависимости и запустите API:

   ```sh
   python3 -m venv .venv
   .venv/bin/python -m pip install -r requirements.txt
   .venv/bin/python -m uvicorn backend.main:app --reload
   ```

   При первом запуске API автоматически создаст таблицы, добавит каталог и филиал-заглушку. При `SEED_DEMO_DATA=true` появятся демонстрационные заказы. Откройте:

   - Клиентский сайт: <http://localhost:8000/>
   - Кабинет сотрудников: <http://localhost:8000/staff>
   - OpenAPI: <http://localhost:8000/docs>

   Для локального входа используйте email и пароль из `SEED_STAFF_EMAIL` / `SEED_STAFF_PASSWORD` в `.env`. Учётная запись создаётся при первом запуске; её пароль не сбрасывается автоматически при последующих запусках.

## Каталог

Полный каталог (192 позиции, 8 разделов) хранится в `js/menu-data.js`. Этот же JSON-блок читает `backend/seed_data.py`, поэтому названия, цены, единицы, подразделы, описания и фотографии задаются в одном месте. При запуске API каталог синхронизируется с БД; товары, удалённые из каталога, помечаются недоступными, а история прежних заказов сохраняется. В каждой позиции можно изменить `image`, `description`, `name_ru`, `name_kz`, `name_en`, `price`, `unit` и `size`. Пустые переводы пока отображаются на русском. Для фото используется общая заглушка `images/menu-placeholder.svg`; положите свои файлы в `images/` и замените путь у нужных товаров.

## Что входит в MVP

- Клиентский каталог загружается из API; корзина остаётся в `localStorage`.
- Для заказа нужны имя, телефон, время, а для доставки — адрес, для самовывоза — филиал.
- Сумму заказа рассчитывает сервер по актуальным ценам из PostgreSQL, а не по данным браузера.
- Кабинет защищён входом с хешированием паролей и подписанной HttpOnly-сессией. Роли проверяются на сервере и определяют видимые разделы; для рабочих изменяющих запросов требуется CSRF-заголовок.
- Заказы имеют фильтрацию, поиск, постраничную выдачу, историю статусов и разрешённые переходы.
- Статусы низких остатков и производственных задач показаны как нулевые до реализации этих модулей. Остальные разделы панели — навигационный каркас.
- Kaspi/Jusan не подключены к платёжным шлюзам: заказ сохраняется со статусом оплаты `simulated`.
- Для production задайте случайный `SESSION_SECRET`, `COOKIE_SECURE=true`, `SEED_DEMO_DATA=false` и используйте HTTPS. Не используйте демонстрационные учётные данные.

## API MVP

- `GET /api/v1/menu`, `GET /api/v1/branches`
- `POST /api/v1/orders`
- `POST /api/v1/auth/login`, `GET /api/v1/auth/me`, `POST /api/v1/auth/logout`
- `GET /api/v1/dashboard/summary`
- `GET /api/v1/staff/orders` — поиск, фильтры, `offset` / `limit`
- `GET /api/v1/staff/orders/{id}`, `PATCH /api/v1/staff/orders/{id}/status`

## Проверки

```sh
.venv/bin/python -m pip install -r requirements-dev.txt
.venv/bin/python -m pytest -q backend/tests
```
