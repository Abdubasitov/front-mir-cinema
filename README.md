# КиноМИР — React Frontend

Переписанный фронтенд кинотеатра «Мир» на **React + TypeScript + Vite**.
Django и admin полностью удалены. Чистая верстка.

## Стек

- **React 18** + **TypeScript**
- **React Router v6** (многостраничность)
- **Vite 5**
- Оригинальный CSS из Django-проекта (без изменений)

## Запуск

```bash
npm install
npm run dev
```

Открой http://localhost:5173

## Сборка

```bash
npm run build
# → папка dist/
```

## Страницы

| URL | Страница |
|-----|----------|
| `/` | Главная (карусель + сеансы сегодня + афиша + акции + контакты) |
| `/afisha` | Афиша (фильтры: все / в прокате / скоро / жанр) |
| `/schedule` | Расписание (табы по датам) |
| `/promo` | Акции и скидки |
| `/contacts` | Контакты (hero + карточки + часы) |
| `/film/:slug` | Страница фильма (инфо + сеансы) |
| `/seats?screening=N` | Интерактивный выбор мест + покупка |

## Структура

```
src/
├── components/
│   └── Layout.tsx        # Navbar + Footer (из base.html)
├── pages/
│   ├── HomePage.tsx      # Главная (из index.html)
│   ├── AfishaPage.tsx    # Афиша (из afisha.html)
│   ├── SchedulePage.tsx  # Расписание (из schedule.html)
│   ├── PromoPage.tsx     # Акции (из promo.html)
│   ├── ContactsPage.tsx  # Контакты (из contacts.html)
│   ├── FilmPage.tsx      # Страница фильма (из film.html)
│   └── SeatsPage.tsx     # Выбор мест (из seats.html)
├── data/
│   └── index.ts          # Данные (фильмы, залы, сеансы, акции, конфиг)
├── App.tsx               # React Router
├── main.tsx
└── style.css             # Оригинальный CSS
```
