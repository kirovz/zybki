### Zybki
Сервис для работы с коллекцией фильмов (сериалов, аниме и тд),
с возможностью сохранять и подбирать для просмотров лучшее.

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

### Frontend
Рендер контента

### Backend
- API для работы с фильмами
- DB для работы с фильмами (много разных)
- аворизация