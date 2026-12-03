# 04 — Матриця конкурентів

*Дата збору: 2026-12-03. Список кандидатів — з [03-competitors.md](./03-competitors.md), нового пошуку не було.*

## Кого взяли і чому

| Продукт | Група | Чому саме він |
|---|---|---|
| **Someday** (Sasquatch Studio Inc.) | хард | Найближча до нас механіка: власний список занять → 3 випадкові, а всередині заняття — варіанти з кнопкою Shuffle. |
| **FritterPop** (Parul Agarwal) | хард | Той самий біль словами з брифу: «inspiration is followed by indecision». Найпростіша версія «список → одне випадкове». |
| **Mapstr** (Hulab) | софт | Статуси «To try» / «Tried» — прямий аналог наших «хочу спробувати» / «перевірене». |
| **Daylio** (Relaxio s.r.o.) | софт | Приємні активності + настрій, але з серіями, цілями й статистикою. Контрольна точка для осі про тиск. Єдиний з пʼятьох з українським інтерфейсом. |
| **Letterboxd** (Letterboxd Ltd) | аспіраційний | Еталон поділу Watchlist / Diary і «виберіть за мене» через сортування Shuffle. |

Із хард-групи не взяли Imbored. (останнє оновлення у 2015 році), Dopamenu4you і Dopamine-планер (майже немає публічного матеріалу). Із софт-групи не взяли Notion, Instagram і Sequel. Аспіраційну групу представляє один Letterboxd, бо в ньому найповніше видно наш поділ «перевірене / хочу спробувати».

**Тека `research/screens/own/`** не існує, тож перевірку власних скринів пропущено.

### Як читати матрицю
- **Що бачили наживо:** лише публічні сторінки — App Store, Google Play, сайти, вебсторінки Letterboxd без входу. Застосунки не встановлювались, у кабінети не заходили.
- **«Перший екран» і флоу** взяті з маркетингових скриншотів App Store. Це те, що компанія сама показує як головний екран, а не запис реального запуску.
- **«Доступ обмежений»** означає, що без логіну екран не видно.
- **Джерело** стоїть у квадратних дужках у кожній клітинці, розшифровка — під таблицею.

---

## Матриця

Осі — під задачу HobbyBoard. Вісь 3 названа словами брифу: *«Частина з них тривожна і погано реагує на **тиск трекерів, серій і нагадувань**»*.

| Вісь (під HobbyBoard) | Someday · хард | FritterPop · хард | Mapstr · софт | Daylio · софт | Letterboxd · аспіраційний |
|---|---|---|---|---|---|
| **1. Перший екран: що видно** | «Featured This Week»: 3 великі кольорові картки занять з ілюстраціями («Travel Somewhere», «Read a Book», «Start a New Game»), під кожною — «2 years ago». Темний фон. [SD-1] | «What Should I Do?»: поле «New item» з «+» і простий список рядків. Знизу ручка, яку тягнуть вгору. Посилання «Edit» і «Completed». [FP-1] | Мапа з кольоровими пінами, перемикач Map / List, велика жовта «+» з підказкою «Add any place to your own map with one tap». [MP-1] | Календар емодзі настрою за місяць (маркетинговий скрин 1); ключовий екран — «How are you?» з 5 емодзі. [DY-1] | Застосунок — **доступ обмежений**: потрібен вхід або реєстрація [LB-2]. Сайт без логіну: «Track films you've watched. Save those you want to see. Tell your friends what's good.» і популярні фільми. [LB-3] |
| **2. Ключова задача: «швидко вибрати щось із того, що мені вже точно подобається»** | Застосунок сам вибирає 3 картки тижня → тап по заняттю → «here are some ideas»: варіанти (San Diego, Northern B.C.) і кнопка **Shuffle**. Улюблене можна «roll the dice». **Найближче до нашого флоу дія → варіанти.** [SD-1][SD-2] | Потягнути ручку вгору → одне випадкове заняття з конфеті → «Completed» або «Return». Через теки (v2.0) можна вибирати серед фільмів чи ресторанів. Поділу на «перевірене» немає. [FP-1][FP-2] | Задачі вибору як окремого кроку немає: людина переглядає мапу чи список, фільтрує за тегами й статусом. «Smart Search: AI suggestions by mood» лише в платному Plus. [MP-1][MP-2] | Вибору немає: застосунок фіксує вже зроблене (настрій + активності). Статистика кореляцій **опосередковано** підказує, які активності допомагають. [DY-1][DY-2] | Watchlist = «хочу подивитися». У публічних списках є сортування **Shuffle** (`/by/shuffle/`), тобто «вибери за мене» з уже відібраного. Чи є Shuffle для власного Watchlist у застосунку — доступ обмежений. [LB-1][LB-4] |
| **3. Тиск трекерів, серій і нагадувань: чи видно одразу** | **Так, одразу.** На картках першого екрана — «2 years ago», тобто «ти давно не…». Щотижневий пуш у середу о 10:00 («gentle nudge»). Повтори «About Monthly» і графік за місяцями. При цьому опис обіцяє «without pressure or guilt». [SD-1][SD-2] | **Майже ні.** В описі прямо: «No pressure, no deadlines». Нагадувань не згадано. Але є екран «Completed Tasks» з галочками, логіка to-do. [FP-1][FP-2] | **Серій немає.** Є сповіщення, коли людина поруч з обраним місцем (сайт). Головний тиск, за відгуками, — пейвол: «cannot access list without paying». [MP-3][MP-4] | **Так, одразу й найсильніше.** У скриншотах — графіки, «Mood Count», «Year in Pixels». В описі — цілі, звички, «collect achievements», нагадування. У відгуках — «1064 days in a row». [DY-1][DY-2][DY-3] | **Серій немає, тиск інший:** соціальна стрічка друзів, рейтинги й лайки, статистика в Pro. За відгуками — реклама («They distress me deeply»). [LB-1][LB-5] |
| **4. Як задача завершується** | Тап по великій галочці → у заняття записується історія виконань, на картці оновлюється «… ago». [SD-1][SD-4] | «Completed» → пункт іде в «Completed Tasks» з галочкою. «Return» повертає його в список. [FP-1] | Позначка «Tried» + нотатка, рейтинг, фото («to track memories»). [MP-2] | Збереження запису → він потрапляє в календар, статистику й «Year in Pixels». [DY-1][DY-2] | Запис у Diary: дата, рейтинг, рецензія, теги. Окремо — відмітки watched / like. [LB-1][LB-2] |
| **5. Мова інтерфейсу** | EN, FR, DE, JA, KO, PT, ZH, ES. **Української немає.** [SD-3] | Лише EN. [FP-3] | 11 мов (DA, NL, EN, FI, FR, DE, IT, JA, PT, ES, SV). **Української немає.** Сайт відкрився французькою. [MP-5][MP-3] | 46 мов, **українська є** (UK). [DY-4] | Лише EN. Опис у Google Play українською — це переклад стору, а не інтерфейс. [LB-6][LB-7] |

### Джерела

Скриншоти лежать у `research/screens/`. Посилання ведуть з цієї теки.

**Someday**
- [SD-1] App Store, маркетингові скриншоти 1–5 · сторінка: [04-someday-appstore.png](../screens/04-someday-appstore.png) · https://apps.apple.com/ua/app/id1554413260
- [SD-2] App Store, опис («Featured», «roll the dice», «3 fun prompts every week», «gentle nudge… without pressure or guilt»), там само
- [SD-3] iTunes Lookup API, поле `languageCodesISO2A`, id1554413260
- [SD-4] Відгук в App Store (US, 5★): «If it has been a long time since the last recurrence, it's a good reminder…» · відгук (GB, 3★) про історію виконань
- Сайт розробника не працює: домен виставлено на продаж · [04-someday-site.png](../screens/04-someday-site.png)
- Google Play: застосунку немає (лише iOS)

**FritterPop**
- [FP-1] App Store, маркетингові скриншоти 1–5 · [04-fritterpop-appstore.png](../screens/04-fritterpop-appstore.png) · https://apps.apple.com/ua/app/id6523413539
- [FP-2] App Store, опис («No pressure, no deadlines», теки у v2.0, «;» для кількох пунктів)
- [FP-3] iTunes Lookup API, `languageCodesISO2A`, id6523413539
- Сайт: [04-fritterpop-site.png](../screens/04-fritterpop-site.png) · https://www.parulagarwal.com/fritterpop
- Google Play: застосунку немає (лише iOS)

**Mapstr**
- [MP-1] App Store, маркетингові скриншоти 1–6 · [04-mapstr-appstore.png](../screens/04-mapstr-appstore.png) · https://apps.apple.com/ua/app/id917288465
- [MP-2] App Store, опис («mark places "To try" or "Tried" to track memories», «Smart Search… by mood» у Plus)
- [MP-3] Сайт mapstr.com (сповіщення поруч з місцем) · [04-mapstr-site.png](../screens/04-mapstr-site.png)
- [MP-4] Відгуки в App Store (GB): «Cannot access list without paying», «Loved it but no longer can use it»
- [MP-5] iTunes Lookup API, `languageCodesISO2A`, id917288465
- Google Play: [04-mapstr-googleplay.png](../screens/04-mapstr-googleplay.png)
- Чи обовʼязковий акаунт на старті — доступ обмежений. У відгуках є «deleted my account», тож акаунти існують.

**Daylio**
- [DY-1] App Store, маркетингові скриншоти 1–6 · [04-daylio-appstore.png](../screens/04-daylio-appstore.png) · https://apps.apple.com/ua/app/id1194023242
- [DY-2] App Store, опис і сайт daylio.net (цілі, «Build habits and collect achievements», нагадування, статистика) · [04-daylio-site.png](../screens/04-daylio-site.png)
- [DY-3] Відгук в App Store (US, 5★): «…1064 days in a row…»
- [DY-4] iTunes Lookup API, `languageCodesISO2A`, id1194023242 · Google Play: [04-daylio-googleplay.png](../screens/04-daylio-googleplay.png)

**Letterboxd**
- [LB-1] App Store, маркетингові скриншоти 1–6 · [04-letterboxd-appstore.png](../screens/04-letterboxd-appstore.png) · https://apps.apple.com/ua/app/id1054271011
- [LB-2] App Store, опис: «Sign in with your existing account (or create one for free)»; лог із датою, рейтингом, рецензією й тегами
- [LB-3] Сайт letterboxd.com без входу: текст сторінки з DOM (заголовок «Track films you've watched…») · https://letterboxd.com
- [LB-4] Публічний список із сортуванням Shuffle: текст і HTML сторінки («Sort by SHUFFLE», посилання `/by/shuffle/`) · https://letterboxd.com/official/list/letterboxds-top-500-films/by/shuffle/
- ⚠️ **Скриншоти сайту Letterboxd — доступ обмежений.** Для автоматичного браузера Cloudflare накриває сторінку перевіркою «Security check» ([04-letterboxd-site.png](../screens/04-letterboxd-site.png), [04-letterboxd-film.png](../screens/04-letterboxd-film.png), [04-letterboxd-list-shuffle.png](../screens/04-letterboxd-list-shuffle.png)). Обходити її не стали. Текст сторінок завантажився до перевірки, тому [LB-3] і [LB-4] спираються на нього. Чисті скриншоти можна зняти вручну у звичайному браузері.
- [LB-5] Відгуки в App Store (US/GB): «Too many ads», «They distress me deeply»
- [LB-6] iTunes Lookup API, `languageCodesISO2A`, id1054271011
- [LB-7] Google Play · [04-letterboxd-googleplay.png](../screens/04-letterboxd-googleplay.png)

---

## Три спільні патерни ринку

1. **Випадковий вибір замість рекомендації.** Someday («roll the dice», Shuffle), FritterPop (pull for a surprise) і Letterboxd (Shuffle) не підбирають варіант за алгоритмом, а тасують те, що людина відібрала сама. Наш підхід «3 випадкові з перевіреного» з цим збігається.
2. **Поділ «хочу» / «вже було».** To try / Tried у Mapstr, Watchlist / Diary у Letterboxd, список / Completed у FritterPop. Ментальна модель знайома, але скрізь вона подана як **статус виконання**, а не як «це мені вже точно подобається».
3. **Завершення = запис в історію.** Усі пʼятеро завершують задачу записом: галочка, «Tried», запис у Diary, запис настрою. Далі історія майже завжди стає таймером («2 years ago»), статистикою або серією.

## Три відмінності

1. **Хто ініціює вибір.** Someday сам надсилає 3 заняття щосереди о 10:00, Daylio нагадує записати день. FritterPop і Letterboxd чекають, поки людина прийде сама. HobbyBoard — у другій групі («полиця, а не тренер»).
2. **Чи є варіанти всередині заняття.** Лише Someday має дворівневу модель «заняття → варіанти + Shuffle», як у нас. У FritterPop і Daylio все плоске. У Mapstr і Letterboxd усе — це вже варіанти (місця, фільми), а дій над ними немає.
3. **Мова й ринок.** Українська є лише в Daylio, тобто в найбільш «трекерному» з пʼятьох. Жоден продукт з мʼякою механікою вибору не має українського інтерфейсу.

## Три відкриті питання до PM

1. **Як показувати «давно не вибирали» без тиску?** Бриф забороняє «ти давно не…», а Someday показує «2 years ago» прямо на картці. Наш зважений випадковий вибір уже пріоритизує давнє. Чи показуємо це людині хоч якось, чи давність лишається тільки всередині алгоритму?
2. **«Вдалося?» — це перехід статусу чи завершення задачі?** У конкурентів відповідь «так» завжди закриває пункт: Completed, Tried, Diary. У нас «так» переводить варіант у «перевірене», і він має лишатись на полиці для повторення. Як назвати цю дію, щоб її не прочитали як «виконано, прибрати»? Це варто додати в юзабіліті-тест поряд із розумінням «перевірене / хочу спробувати».
3. **Чи потрібне «вибери за мене» на рівні дій?** Someday і FritterPop тасують самі заняття, а наш головний екран — сітка дій без випадковості. Коли людина «втомилась і не може вирішити», чи вистачить сітки, чи потрібна кнопка «просто дай мені щось» уже на головному? Зараз це поза MVP разом із рандомайзером з фільтрами.
