# Structure project
<pre><code>
zybki
├── app
│   ├── models                # Структура данных (ORM-уровень)
│   │   ├── index.js           # Регистрация моделей и ассоциаций
│   │   ├── user.model.js
│   │   ├── movie.model.js
│   │   ├── like.model.js
│   │   ├── watched.model.js
│   │   ├── planned.model.js
│   │   └── userRating.model.js
│   │
│   ├── repositories          # Доступ к данным (query-логика)
│   │   ├── user.repository.js
│   │   ├── movie.repository.js
│   │   ├── like.repository.js
│   │   ├── watched.repository.js
│   │   ├── planned.repository.js
│   │   └── userRating.repository.js
│   │
│   ├── services              # Бизнес-логика (опционально, но желательно)
│   │   ├── user.service.js
│   │   ├── movie.service.js
│   │   └── rating.service.js
│   │
│   └── controllers           # HTTP-уровень (если есть API)
│       ├── user.controller.js
│       └── movie.controller.js
│
├── db
│   ├── sequelize.js           # Инициализация Sequelize
│   ├── migrations             # SQL / Sequelize migrations
│   ├── seeders                # Начальные данные
│   └── loaders
│       └── movies.loader.js
│
├── config
│   ├── database.js            # env-конфигурация
│   └── app.js
│
├── index.js                   # Точка входа
└── package.json
</code></pre>

### Текущая структура
<pre><code>
zybki
├── backend
│   ├── app
│   │   ├── controller
│   │   ├── models
│   │   │   ├── index.js
│   │   │   ├── like.model.js
│   │   │   ├── movie.model.js
│   │   │   ├── planned.model.js
│   │   │   ├── user.model.js
│   │   │   ├── userRating.model.js
│   │   │   └── watched.model.js
│   │   ├── repositories
│   │   │   ├── like.rep.js
│   │   │   ├── movie.rep.js
│   │   │   ├── planned.rep.js
│   │   │   ├── userRating.rep.js
│   │   │   ├── user.rep.js
│   │   │   └── watched.rep.js
│   │   └── services
│   ├── db
│   │   ├── sequelize.js
│   │   ├── db.js
│   │   └── moviesLoader.js
│   ├── movies.json
│   ├── navigation.doc.md
│   ├── package.json
│   ├── package-lock.json
│   ├── README.md
│   ├── routes
│   │   └── movies.js
│   └── server.js
├── frontend
│   ├── public
│   │   ├── auth.html
│   │   ├── index.html
│   │   └── script.js
│   ├── README.md
│   └── src
│       ├── components
│       ├── data
│       │   └── data.json
│       ├── img
│       │   └── Harry-Potter-and-the-Philosopher's-Stone.jpg
│       ├── script.js.bak
│       └── styles
│           └── styles.css
├── index.js
├── package.json
├── package-lock.json
└── README.md

16 directories, 35 files
</code></pre>


### Архитектура слоев
HTTP → Controllers → Services → Repositories → Models → Database