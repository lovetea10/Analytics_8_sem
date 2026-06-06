# USD Tracker — Курс Доллара США

Next.js 15 приложение для отслеживания курса USD/RUB с базой данных SQLite и графиком истории.

## Требования

- **Node.js 22+** (встроенный `node:sqlite`, никакой компиляции)
- npm

> Если у тебя Node 25 — всё работает. Если Node < 22 — обновить через `nvm install 22 && nvm use 22`.

## Быстрый старт

```bash
npm install
npm run dev
# Открой http://localhost:3000
```

## Стек

- **Next.js 15** (App Router) — фреймворк
- **node:sqlite** — встроенный SQLite, без нативной компиляции
- **TypeScript** — типизация
- **Chart.js** + **react-chartjs-2** — график
- **iconv-lite** — декодирование win1251 ответа ЦБ РФ

## Функции

| Кнопка | Действие |
|---|---|
| **Обновить курс** | Запрашивает текущий курс с сайта ЦБ РФ, сохраняет в БД |
| **Загрузить 30 дней** | Загружает историю за последние 30 дней из ЦБ РФ |
| **Загрузить 90 дней** | Загружает историю за последние 90 дней из ЦБ РФ |

## API Routes

| Маршрут | Описание |
|---|---|
| `GET /api/fetch-usd` | Получить сегодняшний курс с ЦБ РФ, сохранить в БД |
| `GET /api/usd-history` | Вернуть всю историю из БД + тренд 7 дней |
| `GET /api/fetch-history?days=30` | Загрузить историю за N дней с ЦБ РФ в БД |

## Структура проекта

```
usd-tracker/
├── app/
│   ├── api/
│   │   ├── fetch-usd/route.ts       # Сегодняшний курс ЦБ РФ → БД
│   │   ├── usd-history/route.ts     # История из БД + тренд
│   │   └── fetch-history/route.ts   # Исторические данные ЦБ РФ → БД
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                     # Главная страница ('use client')
├── lib/
│   └── db.ts                        # node:sqlite, создаёт usd_rates.db
├── package.json
└── README.md
```

## База данных

SQLite-файл `usd_rates.db` создаётся автоматически при первом запуске.

```sql
CREATE TABLE usd_rates (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  rate       REAL    NOT NULL,
  date       TEXT    NOT NULL UNIQUE,
  created_at TEXT    DEFAULT CURRENT_TIMESTAMP
)
```

