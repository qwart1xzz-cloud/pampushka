#!/bin/bash
# =====================================================
# Сладкая жизнь — Скрипт запуска сервера
# =====================================================

set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

echo "🍰 Сладкая жизнь — запуск сервера"
echo "======================================"

# --- 1. Проверка Node.js ---
if ! command -v node &>/dev/null; then
  echo "❌ Node.js не найден. Установите через:"
  echo "   brew install node"
  echo "   или https://nodejs.org"
  exit 1
fi

NODE_VER=$(node --version)
echo "✅ Node.js $NODE_VER"

# --- 2. Проверка npm ---
if ! command -v npm &>/dev/null; then
  echo "❌ npm не найден."
  exit 1
fi

# --- 3. Установка зависимостей ---
if [ ! -d "node_modules" ]; then
  echo "📦 Установка зависимостей..."
  npm install
fi
echo "✅ Зависимости установлены"

# --- 4. Инициализация БД ---
echo "🗄️  Инициализация базы данных..."
node init-db.js || echo "⚠️  БД недоступна — сервер запустится без БД (оффлайн-режим)"

# --- 5. Запуск сервера ---
echo "🚀 Запуск сервера..."
echo "   Сайт:    http://localhost:3000"
echo "   Панель:  http://localhost:3000/staff"
echo "   Пароль сотрудника: admin123"
echo "======================================"
node server.js
