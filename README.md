# HobbyBoard

*Робоча назва*

**Репо:** https://github.com/liliananiahu/hobbyboard · **Сайт (GitHub Pages):** https://liliananiahu.github.io/hobbyboard/

Особистий каталог того, що допомагає швидко вибрати, як приємно провести вільний час, з того, що ти вже перевірила на собі.

Ти збираєш **дії** (фільм, акварель, прогулянка, зустріч з подругою) і **варіанти** в них (конкретні фільми, місця, книги), розділені на «перевірене» і «хочу спробувати». Коли є вільний час і немає сил вирішувати, тапаєш дію й отримуєш 3 варіанти з перевіреного.

**Принцип — «полиця, а не тренер»:** без нагадувань, серій, статистики й тиску.

## Коротко
- **Платформа:** мобільна PWA під iPhone, працює офлайн
- **Дані:** лише на пристрої (IndexedDB), без реєстрації, з експортом резервної копії
- **Стек:** чисті HTML, CSS і JS, власна дизайн-система на токенах, хостинг на Vercel
- **Мова:** українська (рядки винесені окремо, щоб пізніше додати англійську)
- **Статус:** MVP у розробці, кейс для портфоліо

Повний бриф лежить у [CLAUDE.md](./CLAUDE.md).

## Індекс артефактів
| Артефакт | Що це |
|---|---|
| [CLAUDE.md](./CLAUDE.md) | повний бриф продукту, правила навігатора й імен |
| [index.html](./index.html) | стартова сторінка репо з навігатором |
| [files.html](./files.html) · [на сайті](https://liliananiahu.github.io/hobbyboard/files.html) | усі файли репо з посиланнями |
| [research/](./research/) | дослідження |
| [research/research.md](./research/research.md) | **зведення дослідження:** конкуренти, бенчмарк, патерн, гіпотези |
| [research/research.html](./research/research.html) · [на сайті](https://liliananiahu.github.io/hobbyboard/research/research.html) | те саме зведення сторінкою зі скрінами |
| [research/notes/03-competitors.md](./research/notes/03-competitors.md) | конкуренти: хард, софт, аспіраційні |
| [research/notes/04-matrix.md](./research/notes/04-matrix.md) | матриця 5 конкурентів за осями під HobbyBoard |
| [research/notes/05-benchmark.md](./research/notes/05-benchmark.md) | бенчмарк виміру «тиск трекерів, серій і нагадувань» |
| [research/notes/06-patterns.md](./research/notes/06-patterns.md) | 5 UX-патернів для ключової задачі і вибір під наш контекст |
| [research/screens/](./research/screens/) | скриншоти публічних сторінок конкурентів (`04-*.png`) |
| [_nav/tree.js](./_nav/tree.js) | дерево сторінок, з якого будується навігатор |
