# Server

### Tasks:
- [ ] подключить тг бота
- [ ] страница авторизации + сервер + база данных
- [ ] рендерить карточки из API themoviedb
- [ ] структура таблиц

`<script async src="https://telegram.org/js/telegram-widget.js?7"
        data-telegram-login="YourBotUsername"
        data-size="large"
        data-userpic="false"
        data-auth-url="/auth/telegram/callback"
        data-request-access="write">
</script>`
---
### Бекенд: обработка данных

Когда массив фильмов небольшой, бекенд может:
- Отдавать список фильмов через API (GET /movies).
- Принимать новые фильмы (POST /movies).
- Изменять рейтинг (PATCH /movies/:id/rating).
- Фильтровать по жанру, году или рейтингу (GET /movies?genre=...&rating=...).
- **Авторизация через телеграм (+ стартовая страница)**

Это даст тебе навык работы с сервером: маршруты, запросы, JSON, CRUD (Create, Read, Update, Delete).

Добавление нового фильма → POST /movies
Изменение рейтинга → PATCH /movies/:id/rating
Фильтрация → GET /movies?genre=fantasy&rating=8
---

### БД (база данных)
### Task DB:
- [x] таблица пользователей `\d users`
- [x] таблица фильмов `\d movies`
- [ ] таблица лайков `\d like`
- [ ] таблица запланированых фильмов `\d planned`
- [ ] таблица поросмотренных фильмов  `\d watched`
- [ ] таблица личного рейтинга фильмов `\d userRating`
---
**Структура пользователя:**
- id - инкрементал интеджер (твой собственный от 1 до бесконеч)
- userName - логин (псевдоним)
- telegramId - tg id
- avatar - путь к картинке (на локальном сервере)
- join_date - когда зарегался (когда первый раз зашел)
- auth_date - последняя авторизация



### Join запрос (чо эта)

### Открывание БД в терминаль
`psql -U zybki -d zybki`
