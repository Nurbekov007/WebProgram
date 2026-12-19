# Palette Creative Studio

Статический сайт (HTML/CSS/JS) — работает на GitHub Pages.

## Как выложить на GitHub Pages
1. Создай репозиторий на GitHub.
2. Загрузи **содержимое** этой папки в корень репозитория (чтобы `index.html` лежал в корне, а не в подпапке).
3. Settings → Pages → Source: «Deploy from a branch» → Branch: `main`, папка `/ (root)` → Save.
4. Через 1–2 минуты сайт откроется на `https://ИМЯ.github.io/РЕПОЗИТОРИЙ/`.

## Формы
GitHub Pages не умеет PHP и MySQL, поэтому формы работают так:
- по умолчанию — демо-режим (данные сохраняются в localStorage браузера);
- чтобы получать данные по-настоящему, создай формы на formspree.io и вставь ссылки в начало `js/script.js`.

## Для экзамена
Папка `backend_php/` содержит исходный PHP + MySQL бэкенд (`register.php`, `feedback.php`, `db.php`, `database.sql`). Он запускается только локально (XAMPP), не на GitHub Pages.
