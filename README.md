# Светолюкс — frontend

Интернет-магазин лампочек на React + Redux Toolkit. Ходит в микросервисы из `svetolux-server` (`:3001` — товары, `:3002` — заказы).

## Запуск

```bash
cp .env.example .env
npm install
npm run dev
```

Перед этим поднять бэкенд: `docker compose up --build` в `svetolux-server`.

## Стек

React 19, react-router-dom 7, Redux Toolkit, TypeScript, Vite.
