# Server

### Tasks:
- [ ] подключить тг бота
- [ ] страница авторизации + сервер + база данных
- [x] рендерить карточки из API `themoviedb` (интересно)
- [x] структура таблиц
- [ ] читать базу данных на сервере и отправить данные на фронт

- метод запроса фильма по ид через апи `themoviedb`

### Tg widget
<pre><code>&lt;script async src="https://telegram.org/js/telegram-widget.js?7"
data-telegram-login="YourBotUsername"
data-size="large"
data-userpic="false"
data-auth-url="/auth/telegram/callback"
data-request-access="write"&gt;
&lt;/script&gt;
</code></pre>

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

# DB БД (база данных)
### Tasks db:
- [ ] Knex Migrations "миграции" (потом)
- [ ] sequelize (CRUD for REST API), "ORM", заменяет миграции?
- сделать конфиг под базу данных
- Доменная модель (Domain Model)
- [x] описать остальные модели (возможно не правильно описал)
- [ ] создать под каждую модель репозиторий (CRUD)

### Task DB:
- [x] таблица пользователей `\d users`
- [x] таблица фильмов `\d movies`
- [x] таблица лайков `\d like`
- [x] таблица запланированых фильмов `\d planned`
- [x] таблица поросмотренных фильмов  `\d watched`
- [x] таблица личного рейтинга фильмов `\d userRating`
---
### **Структура пользователя:**
- id - инкрементал интеджер (твой собственный от 1 до бесконеч)
- userName - логин (псевдоним)
- telegramId - tg id
- avatar - путь к картинке (на локальном сервере)
- join_date - когда зарегался (когда первый раз зашел)
- auth_date - последняя авторизация

### Object movies
<pre><code>[{
id: number,
title: string,
year: number,
genre: string[],
rating: number,
image: string,
description: string
},
{
like: false,
userRating: number,
bookMark: false,
watched: false,
planned: false
}]</code></pre>

### Object user
<pre><code>{
id: number,
userName: string,
tgId: bigInt,
avatar: string,
join_date: string,
auth_date: string
}</code></pre>
---

### Про БД
### Структура обертки над БД
<pre>
- Модель (models) = структура (object model)
- Репозиторий = доступ (get/post)
- Сервис (service) = смысл (rule)
</pre>
---

### Join запрос (чо эта)

## Команды для БД

### Запуск PG
`sudo systemctl start postgresql`

`sudo systemctl enable postgresql  # автозагрузка при старте системы`

### Открывание БД в терминаль
`psql -U zybki -d zybki`
### Показ порта в терминале с хоста
`psql -h localhost -U postgres`
