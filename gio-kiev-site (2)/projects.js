const GIO_LINKS = {
  booking: 'https://beautyprosoftware.com/b/658283',
  maps: 'https://maps.app.goo.gl/MvHE3FEWAXuZqbnc7',
  instagram: 'https://www.instagram.com/gio.kiev',
  reel: 'https://www.instagram.com/reel/Dg9--jDgFzK/?utm_source=ig_web_copy_link&knvt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
  highlights: {
    makeup: 'https://www.instagram.com/stories/highlights/17988817468060460/?hl=ru',
    haircuts: 'https://www.instagram.com/stories/highlights/17954110906070416/?hl=ru',
    men: 'https://www.instagram.com/stories/highlights/17915624980195145/?hl=ru',
    coloring: 'https://www.instagram.com/stories/highlights/17902323769253034/?hl=ru',
  },
}

const GIO_INFO = {
  name: 'GIO Beauty Bar',
  tagline: 'art of the beauty',
  city: 'Київ',
  address: 'вул. Степана Рудницького 3/7',
  district: 'ЖК «Ліко-Град» · Голосіївський р-н · 03189',
  followers: '14,1 тис. підписників',
  posts: '232 публікації',
}

// All 32 real uploaded screenshots & photos sorted accurately by category
const REAL_PHOTOS = {
  logo: 'assets/aistudio/________________2026-12-25___09.13.46_132474fc.png',
  igProfile: 'assets/aistudio/________________2026-12-25___09.14.13_4b2301d6.png',

  // Салон / інтер'єр / фасад
  neon: 'assets/aistudio/________________2026-12-25___09.32.25_ebde4cb5.png',
  interiorMain: 'assets/aistudio/________________2026-12-25___09.14.46_0ccca411.png',
  interiorStations: 'assets/aistudio/________________2026-12-25___09.16.15_c53804df.png',
  interiorEvening: 'assets/aistudio/________________2026-12-25___09.15.46_88089975.png',
  facade: 'assets/aistudio/________________2026-12-25___09.16.39_fdea21b4.png',

  // Фарбування та стрижки
  colorHoney: 'assets/aistudio/________________2026-12-25___09.16.32_112a6ebf.png',
  colorBlondeWaves: 'assets/aistudio/________________2026-12-25___09.17.26_12052c78.png',
  colorCaramelBraid: 'assets/aistudio/________________2026-12-25___09.15.12_b7300bd4.png',

  // Зачіски та укладки
  hairUpdoFur: 'assets/aistudio/________________2026-12-25___09.15.26_46a5c8d2.png',
  hairUpdoBraid: 'assets/aistudio/________________2026-12-25___09.14.54_048f1e7b.png',
  hairBridalMirror: 'assets/aistudio/________________2026-12-25___09.15.56_96327f8d.png',
  hairPearlPin: 'assets/aistudio/________________2026-12-25___09.15.19_89ba5a3f.png',

  // Макіяж
  makeupBridal: 'assets/aistudio/________________2026-12-25___09.17.11_005f70ce.png',
  makeupGolden: 'assets/aistudio/________________2026-12-25___09.21.00_4d28b508.png',
  makeupRosy: 'assets/aistudio/________________2026-12-25___09.22.31_8902ca45.png',
  makeupEvening: 'assets/aistudio/________________2026-12-25___09.20.41_15b2d483.png',
  makeupRedLip: 'assets/aistudio/________________2026-12-25___09.21.44_de651696.png',
  makeupDay: 'assets/aistudio/________________2026-12-25___09.26.19_93d8921c.png',
  makeupEmerald: 'assets/aistudio/________________2026-12-25___09.20.24_508ea354.png',
  makeupCreative: 'assets/aistudio/________________2026-12-25___09.15.36_4d1ce99c.png',

  // Брови та вії (+ манікюр)
  lashesMacro: 'assets/aistudio/________________2026-12-25___09.27.17_a7278205.png',
  browsNatural: 'assets/aistudio/________________2026-12-25___09.26.07_48393cdf.png',
  browsPearlNails: 'assets/aistudio/________________2026-12-25___09.26.49_1ec53a13.png',

  // Чоловіча стрижка
  menCurlyFade: 'assets/aistudio/________________2026-12-25___09.24.18_abe3b4c0.png',

  // Догляд та реконструкція (реальні фото брендів)
  careJoico: 'assets/aistudio/________________2026-12-25___09.15.04_37e2b38a.png',
  careBraeRevival: 'assets/aistudio/________________2026-12-25___09.34.27_f54fec53.png',
  careBraeVolume: 'assets/aistudio/________________2026-12-25___09.34.33_418410f1.png',
  careBraeSoul: 'assets/aistudio/________________2026-12-25___09.34.20_f13566ad.png',
  careSorbieVolume: 'assets/aistudio/________________2026-12-25___09.33.04_484da1c4.png',
  careSorbieRepair: 'assets/aistudio/________________2026-12-25___09.33.10_30b30a92.png',
}

const HERO_IMAGES = {
  color: 'src/assets/images/gio_hero_color_1798184357983.jpg',
  haircut: 'src/assets/images/gio_hero_haircut_1798184358905.jpg',
  makeup: 'src/assets/images/gio_hero_makeup_1798184358966.jpg',
  men: 'src/assets/images/gio_hero_men_1798184359231.jpg',
  spa: 'src/assets/images/gio_hero_spa_1798184358308.jpg',
  reel: 'src/assets/images/gio_reel_cover_1798184360525.jpg',
}

// 6 accurately separated service directions matching every screenshot category
const projects = [
  {
    id: 'coloring',
    title: 'Фарбування та стрижки',
    shortTitle: 'Фарбування',
    subtitle: 'AirTouch · Стрижки · Вихід із чорного',
    duration: '1,5 – 5 годин',
    role: 'Колористика та форма',
    surface: '#efe2d4',
    color: '#2c1f17',
    accent: '#8f5e3c',
    image: REAL_PHOTOS.colorBlondeWaves,
    coverAlt: 'Складне світле фарбування з м’якими хвилями біля білої цегляної стіни в GIO Beauty Bar.',
    highlightUrl: GIO_LINKS.highlights.coloring,
    highlightLabel: 'Історії про фарбування',
    lead: 'Чисті переходи, м’які розтяжки кольору та стрижки, що тримають форму місяцями.',
    brief:
      'Майстри GIO спеціалізуються на складних фарбуваннях AirTouch, контурингу пасм, делікатному виході з чорного та точних жіночих стрижках із повною повагою до вашої довжини.',
    heading: 'Дбайливий колір і легкість волосся',
    story:
      'Перед кожним фарбуванням проводимо діагностику волосся й підбираємо догляд із професійних ліній JOICO K-PAK, Dr. Sorbie та BRAÉ. За відгуками гостей, тут дбайливо відновлюють волосся навіть після невдалих експериментів.',
    gallery: [
      { src: REAL_PHOTOS.colorBlondeWaves, caption: 'Світлий блонд із м’якою хвилею' },
      { src: REAL_PHOTOS.colorHoney, caption: 'Багатошарова стрижка та медовий відблиск' },
      { src: REAL_PHOTOS.colorCaramelBraid, caption: 'Теплий карамельний колір і плетіння' },
    ],
    services: [
      ['AirTouch і складні розтяжки', 'від 2,5 год', 'Плавний перехід без різкої межі відростання'],
      ['Вихід із чорного та корекція кольору', 'від 4 год', 'Поетапне освітлення із захисними формулами'],
      ['Жіноча стрижка з укладкою', '1 – 1,5 год', 'Точний зріз рівно на бажану довжину'],
      ['Фарбування коренів і тонування', '1,5 – 2 год', 'Рівний тон і глибокий дзеркальний блиск'],
    ],
  },
  {
    id: 'hairstyles',
    title: 'Зачіски та укладки',
    shortTitle: 'Зачіски',
    subtitle: 'Весільні пучки · Плетіння · Локони',
    duration: '1 – 2 години',
    role: 'Стайлінг і образи',
    surface: '#ebe2d7',
    color: '#2d2219',
    accent: '#8a6246',
    image: REAL_PHOTOS.hairUpdoBraid,
    coverAlt: 'Романтична об’ємна зачіска з плетінням і м’яким пучком у GIO Beauty Bar.',
    highlightUrl: GIO_LINKS.highlights.haircuts,
    highlightLabel: 'Історії про стрижки та укладки',
    lead: 'Повітряні весільні пучки, ніжні плетіння та живі голлівудські хвилі.',
    brief:
      'Створюємо зібрані та напівзібрані образи, які тримаються весь день і вечір, залишаючись м’якими, рухливими та природними на фото.',
    heading: 'Текстура, що тримає вечір',
    story:
      'Ми продумуємо зачіску цілісно — під виріз сукні, прикраси, перлинні шпильки та стиль події. Можна зібрати повний образ у салоні одночасно з макіяжем.',
    gallery: [
      { src: REAL_PHOTOS.hairUpdoBraid, caption: 'Об’ємний пучок із повітряним плетінням' },
      { src: REAL_PHOTOS.hairBridalMirror, caption: 'Весільна зібрана зачіска' },
      { src: REAL_PHOTOS.hairUpdoFur, caption: 'Вечірній текстурний пучок на блонд' },
      { src: REAL_PHOTOS.hairPearlPin, caption: 'Гладка напівзібрана укладка з перлами' },
    ],
    services: [
      ['Весільна зібрана зачіска', '1,5 – 2 год', 'Повітряні форми та надійна фіксація'],
      ['Вечірній пучок або текстурний хвіст', '1 – 1,5 год', 'Індивідуальний підбір під вбрання'],
      ['Напівзібрана укладка з плетінням', '1 год', 'Делікатні пасма й акценти'],
      ['Локони та голлівудська хвиля', '1 год', 'М’який об’єм і стійкий блиск'],
    ],
  },
  {
    id: 'makeup',
    title: 'Макіяж',
    shortTitle: 'Макіяж',
    subtitle: 'Денний · Вечірній · Весільний візаж',
    duration: '1 – 1,5 години',
    role: 'Візаж і сяйво шкіри',
    surface: '#f1ddd9',
    color: '#341f1e',
    accent: '#915b56',
    image: REAL_PHOTOS.makeupGolden,
    coverAlt: 'Вечірній сяючий макіяж із м’якою стрілкою та голлівудськими хвилями в GIO Beauty Bar.',
    highlightUrl: GIO_LINKS.highlights.makeup,
    highlightLabel: 'Історії про макіяж',
    lead: 'Від ніжного денного сяйва та весільної класики до яскравого вечірнього акценту.',
    brief:
      'У портфоліо візажистів GIO — десятки реальних образів: класична червона помада, м’які сяючі стрілки, природний нюд і сміливі кольорові акценти.',
    heading: 'Ваш характер — у м’якому світлі',
    story:
      'Ми ретельно готуємо шкіру, щоб тон лягав як друга шкіра й не відчувався маскою. Працюємо дбайливо, з любов’ю до деталей — і часто збираємо гостей одразу разом із подружками.',
    gallery: [
      { src: REAL_PHOTOS.makeupGolden, caption: 'Вечірній макіяж і голлівудські хвилі' },
      { src: REAL_PHOTOS.makeupBridal, caption: 'Ніжний весільний макіяж — GIO Beauty Bar' },
      { src: REAL_PHOTOS.makeupEvening, caption: 'Графічна стрілка та сяюча шкіра' },
      { src: REAL_PHOTOS.makeupRedLip, caption: 'Класична червона помада' },
      { src: REAL_PHOTOS.makeupRosy, caption: 'Рожевий вечірній акцент і локони' },
      { src: REAL_PHOTOS.makeupDay, caption: 'Денний нюдовий макіяж' },
      { src: REAL_PHOTOS.makeupEmerald, caption: 'Смарагдове сяйво та голлівудські хвилі' },
      { src: REAL_PHOTOS.makeupCreative, caption: 'Креативний коралово-рожевий образ' },
    ],
    services: [
      ['Денний і нюдовий макіяж', '1 год', 'Легке сяйво та природні акценти'],
      ['Вечірній і ліфтинг-макіяж', '1,5 год', 'Виразний погляд і стійкість до ранку'],
      ['Весільний образ', '1,5 – 2 год', 'Тонка проробка шкіри та ніжні відтінки'],
      ['Креативний макіяж для зйомок', '1,5 год', 'Кольорові акценти й трендові фактури'],
    ],
  },
  {
    id: 'brows',
    title: 'Брови, вії та нігті',
    shortTitle: 'Брови та вії',
    subtitle: 'Ламінування · Оформлення · Манікюр',
    duration: '45 – 90 хвилин',
    role: 'Погляд і деталі',
    surface: '#e6e2dc',
    color: '#25211e',
    accent: '#6e5c52',
    image: REAL_PHOTOS.browsNatural,
    coverAlt: 'Укладка та ламінування брів із природним напрямком волосків у GIO Beauty Bar.',
    highlightUrl: GIO_LINKS.instagram,
    highlightLabel: 'Дивитись у @gio.kiev',
    lead: 'Виразний погляд без зайвої косметики та охайний французький манікюр.',
    brief:
      'Тонка проробка деталей, що економить ранок: м’яке ламінування й гарний вигин вій, природні пухнасті брови та доглянуті нігті.',
    heading: 'Делікатний акцент на природності',
    story:
      'Ми не перемальовуємо обличчя — ми м’яко підкреслюємо форму брів, піднімаємо та живимо вії, щоб погляд виглядав свіжим одразу після пробудження.',
    gallery: [
      { src: REAL_PHOTOS.lashesMacro, caption: 'Ламінування та вигин вій' },
      { src: REAL_PHOTOS.browsNatural, caption: 'Оформлення та укладка брів' },
      { src: REAL_PHOTOS.browsPearlNails, caption: 'Дизайн брів, макіяж і френч-манікюр' },
    ],
    services: [
      ['Ламінування та фарбування вій', '1 год', 'Природний вигин, довжина та живлення'],
      ['Корекція та фарбування брів', '45 хв', 'Індивідуальна архітектура й м’який відтінок'],
      ['Довготривала укладка брів', '1 год', 'Повітряний напрямок волосків на 4–6 тижнів'],
      ['Манікюр і охайне покриття', '1 – 1,5 год', 'Чиста обробка та стійкий френч або нюд'],
    ],
  },
  {
    id: 'men',
    title: 'Для чоловіків',
    shortTitle: 'Чоловікам',
    subtitle: 'Стрижки · Фейд · Догляд за кучерями',
    duration: '45 – 60 хвилин',
    role: 'Чоловічий зал',
    surface: '#2a221d',
    color: '#f5ece1',
    accent: '#d6b492',
    image: REAL_PHOTOS.menCurlyFade,
    coverAlt: 'Охайна чоловіча стрижка з чистим фейдом і текстурними кучерями в GIO Beauty Bar.',
    highlightUrl: GIO_LINKS.highlights.men,
    highlightLabel: 'Історії для чоловіків',
    lead: 'Чисті лінії, робота з текстурою та кучерявим волоссям у спокійній атмосфері.',
    brief:
      'У GIO чоловічий зал — це уважна робота без поспіху. Майстри чудово відчувають як класичну форму, так і текстурні кучері з плавним переходом.',
    heading: 'Точна форма та легка укладка',
    story:
      'Після стрижки зачіска природно лягає сама й не потребує довгого стайлінгу зранку. Плюс — завжди теплий прийом, кава та чесна рекомендація щодо догляду.',
    gallery: [
      { src: REAL_PHOTOS.menCurlyFade, caption: 'Чоловіча стрижка на кучері з плавним фейдом' },
      { src: HERO_IMAGES.men, caption: 'Атмосфера чоловічого залу GIO' },
    ],
    services: [
      ['Чоловіча стрижка та миття голови', '45 – 60 хв', 'Класика, фейд або текстура на кучері'],
      ['Оформлення бороди та контурів', '30 хв', 'Охайна геометрія та пом’якшення'],
      ['Комплекс «Стрижка + борода»', '1 год 15 хв', 'Повне оновлення образу'],
      ['Догляд і укладка текстури', '30 хв', 'Підбір легкого стайлінгу для дому'],
    ],
  },
  {
    id: 'reconstruction',
    title: 'Догляд і реконструкція',
    shortTitle: 'Догляд',
    subtitle: 'JOICO K-PAK · Dr. Sorbie · BRAÉ',
    duration: '1 – 1,5 години',
    role: 'Спа для волосся',
    surface: '#e3e6dd',
    color: '#21271f',
    accent: '#546652',
    image: REAL_PHOTOS.careJoico,
    coverAlt: 'Професійна лінія реконструкції волосся JOICO K-PAK у мийці салону GIO Beauty Bar.',
    highlightUrl: GIO_LINKS.instagram,
    highlightLabel: 'Догляд у @gio.kiev',
    lead: 'Салонна реконструкція JOICO K-PAK і підбір домашньої косметики BRAÉ та Dr. Sorbie.',
    brief:
      'Ми працюємо лише з перевіреними професійними формулами, які справді відновлюють структуру волосся після освітлення, термоукладок і міського повітря.',
    heading: 'Професійні бренди в самому салоні',
    story:
      'Кожен догляд можна протестувати прямо під час візиту та забрати відповідну серію додому. Перегляньте всі формули нижче — у реальних фото та описах засобів.',
    gallery: [
      { src: REAL_PHOTOS.careJoico, caption: 'Реконструкція JOICO K-PAK у салоні' },
      { src: REAL_PHOTOS.careBraeRevival, caption: 'BRAÉ Revival Conditioner — 250 мл' },
      { src: REAL_PHOTOS.careBraeVolume, caption: 'BRAÉ Gorgeous Volume — 250 мл' },
      { src: REAL_PHOTOS.careBraeSoul, caption: 'BRAÉ Soul Color Conditioner — 250 мл' },
      { src: REAL_PHOTOS.careSorbieVolume, caption: 'Dr. Sorbie VOLUME Therapy' },
      { src: REAL_PHOTOS.careSorbieRepair, caption: 'Dr. Sorbie REPAIR Shampoo' },
    ],
    services: [
      ['Реконструкція JOICO K-PAK', '1 – 1,5 год', 'Глибоке відновлення дисульфідних зв’язків'],
      ['Фіто-догляд Dr. Sorbie', '1 год', 'Індивідуальний підбір шампуню та маски'],
      ['Живлення та блиск BRAÉ', '45 – 60 хв', 'Серії Revival, Soul Color і Gorgeous Volume'],
      ['Консультація з домашнього догляду', '20 хв', 'Особиста схема очищення та термозахисту'],
    ],
  },
]

// Complete separated portfolio gallery with category filter tabs (all real uploaded photos!)
const galleryCategories = [
  { id: 'all', label: 'Усі роботи' },
  { id: 'coloring', label: 'Фарбування' },
  { id: 'hairstyles', label: 'Зачіски' },
  { id: 'makeup', label: 'Макіяж' },
  { id: 'brows', label: 'Брови та вії' },
  { id: 'men', label: 'Чоловікам' },
  { id: 'salon', label: 'Інтер’єр і вхід' },
]

const galleryPhotos = [
  // Фарбування та стрижки
  { src: REAL_PHOTOS.colorBlondeWaves, cat: 'coloring', title: 'Блонд і хвилі', note: 'Фарбування та укладка' },
  { src: REAL_PHOTOS.colorHoney, cat: 'coloring', title: 'Медовий контуринг', note: 'Стрижка та фарбування' },
  { src: REAL_PHOTOS.colorCaramelBraid, cat: 'coloring', title: 'Карамельний відтінок', note: 'Розтяжка кольору та плетіння' },

  // Зачіски
  { src: REAL_PHOTOS.hairUpdoBraid, cat: 'hairstyles', title: 'Об’ємний пучок', note: 'Вечірня зачіска з плетінням' },
  { src: REAL_PHOTOS.hairBridalMirror, cat: 'hairstyles', title: 'Весільний образ', note: 'Зібрана зачіска' },
  { src: REAL_PHOTOS.hairUpdoFur, cat: 'hairstyles', title: 'Текстурний пучок', note: 'Святкова укладка' },
  { src: REAL_PHOTOS.hairPearlPin, cat: 'hairstyles', title: 'Перлинний акцент', note: 'Напівзібрана укладка' },

  // Макіяж
  { src: REAL_PHOTOS.makeupGolden, cat: 'makeup', title: 'Голлівудський образ', note: 'Макіяж і великі хвилі' },
  { src: REAL_PHOTOS.makeupBridal, cat: 'makeup', title: 'Наречена GIO', note: 'Весільний візаж' },
  { src: REAL_PHOTOS.makeupEvening, cat: 'makeup', title: 'Вечірні стрілки', note: 'ЖК «Ліко-Град» · Візаж' },
  { src: REAL_PHOTOS.makeupRedLip, cat: 'makeup', title: 'Червона класика', note: 'Вечірній макіяж' },
  { src: REAL_PHOTOS.makeupRosy, cat: 'makeup', title: 'Рожевий нюанс', note: 'Макіяж і укладка' },
  { src: REAL_PHOTOS.makeupDay, cat: 'makeup', title: 'Денний нюд', note: 'Легкий макіяж і брови' },
  { src: REAL_PHOTOS.makeupEmerald, cat: 'makeup', title: 'Смарагдовий акцент', note: 'Вечірній макіяж і хвилі' },
  { src: REAL_PHOTOS.makeupCreative, cat: 'makeup', title: 'Яскравий акцент', note: 'Креативний макіяж' },

  // Брови, вії, нігті
  { src: REAL_PHOTOS.lashesMacro, cat: 'brows', title: 'Ламінування вій', note: 'Натуральний вигин і догляд' },
  { src: REAL_PHOTOS.browsNatural, cat: 'brows', title: 'Архітектура брів', note: 'Укладка та фарбування' },
  { src: REAL_PHOTOS.browsPearlNails, cat: 'brows', title: 'Брови та френч-манікюр', note: 'Деталі образу' },

  // Чоловікам
  { src: REAL_PHOTOS.menCurlyFade, cat: 'men', title: 'Кучері та плавний фейд', note: 'Чоловіча стрижка' },

  // Інтер'єр і вхід (допомагає легко знайти салон!)
  { src: REAL_PHOTOS.neon, cat: 'salon', title: 'Вивіска G|O Beauty Bar', note: 'вул. Степана Рудницького 3/7' },
  { src: REAL_PHOTOS.facade, cat: 'salon', title: 'Вхід у салон GIO', note: 'Орієнтир — скляні двері з переліком послуг' },
  { src: REAL_PHOTOS.interiorMain, cat: 'salon', title: 'Затишний зал GIO', note: 'Зона візажу та укладок' },
  { src: REAL_PHOTOS.interiorStations, cat: 'salon', title: 'Робочі місця', note: 'Дзеркала та мийка' },
  { src: REAL_PHOTOS.interiorEvening, cat: 'salon', title: 'Вечірня атмосфера', note: 'Стелаж із доглядом і манікюрний стіл' },
]

// Exact 4 Story Highlights links from the user + real photos!
const highlightsList = [
  {
    title: 'Фарбування',
    subtitle: 'AirTouch · Контуринг',
    url: GIO_LINKS.highlights.coloring,
    image: REAL_PHOTOS.colorBlondeWaves,
  },
  {
    title: 'Стрижки',
    subtitle: 'Зачіски · Укладки',
    url: GIO_LINKS.highlights.haircuts,
    image: REAL_PHOTOS.hairUpdoBraid,
  },
  {
    title: 'Макіяж',
    subtitle: 'Денний · Вечірній',
    url: GIO_LINKS.highlights.makeup,
    image: REAL_PHOTOS.makeupGolden,
  },
  {
    title: 'Чоловікам',
    subtitle: 'Стрижки · Фейд',
    url: GIO_LINKS.highlights.men,
    image: REAL_PHOTOS.menCurlyFade,
  },
]

// Real hair care products sold & used in GIO Beauty Bar
const careProducts = [
  {
    id: 'revival',
    index: '01',
    brand: 'BRAÉ',
    name: 'Revival Conditioner',
    volume: '250 мл · 8.45 fl.oz',
    tag: 'Глибоке відновлення',
    hairType: 'Для глибоко пошкодженого та ослабленого волосся',
    summary:
      'Відновлює структуру волосся зсередини, допомагаючи повернути блиск і міцність. Підходить для всіх типів волосся, не обтяжуючи його — залишає легкість і повітряність.',
    ingredients: 'Амінокислотний комплекс, протеїни пшениці, живильні олії, м’яка безсульфатна база.',
    ritual: 'Нанесіть на вимите вологе волосся по довжині на 3–5 хвилин, потім ретельно змийте теплою водою.',
    image: REAL_PHOTOS.careBraeRevival,
    swatch: '#e8b69d',
  },
  {
    id: 'volume',
    index: '02',
    brand: 'BRAÉ',
    name: 'Gorgeous Volume',
    volume: '250 мл · 8.45 fl.oz',
    tag: 'Легкість та об’єм',
    hairType: 'Для тонкого та прямого волосся, схильного до жирності біля коренів',
    summary:
      'Ідеальний для тонкого та прямого волосся, якому бракує прикореневого об’єму та живлення без обтяження. Залишає відчуття свіжості та щільності.',
    ingredients: 'Біотин, екстракт бамбука, легкі рослинні протеїни та вітамінний комплекс.',
    ritual: 'Розподіліть по довжині від середини до кінчиків, витримайте 2–3 хвилини та промийте прохолодною водою.',
    image: REAL_PHOTOS.careBraeVolume,
    swatch: '#e8deda',
  },
  {
    id: 'soulcolor',
    index: '03',
    brand: 'BRAÉ',
    name: 'Soul Color',
    volume: '250 мл · 8.45 fl.oz',
    tag: 'Захист кольору',
    hairType: 'Для освітленого, знебарвленого та фарбованого волосся',
    summary:
      'Унікальна формула підтримує яскравість кольору, запобігає його вигоранню, живить і зволожує волосся, роблячи його легким, шовковистим і блискучим.',
    ingredients: 'Олія виноградної кісточки, УФ-фільтри, вітамін E та антиоксиданти для стійкості відтінку.',
    ritual: 'Використовуйте після кожного миття, щоб зберегти чистоту AirTouch, блонду чи глибокого тону.',
    image: REAL_PHOTOS.careBraeSoul,
    swatch: '#e6d3d6',
  },
  {
    id: 'kpak',
    index: '04',
    brand: 'JOICO',
    name: 'K-PAK Reconstructor',
    volume: '1000 мл · Салонна лінія',
    tag: 'Проф. реконструкція',
    hairType: 'Для ламкого, пористого та сильно освітленого волосся',
    summary:
      'Багатоступенева салонна система глибокої реконструкції з очисним шампунем, реконструктором і запаюванням кутикули. Проводиться майстрами прямо в GIO.',
    ingredients: 'Quadramine Complex, кератинові пептиди, олія примули вечірньої, аргінін.',
    ritual: 'Рекомендується курсом у салоні раз на 3–4 тижні для збереження гладкості та міцності пасм.',
    image: REAL_PHOTOS.careJoico,
    swatch: '#b89f69',
  },
  {
    id: 'sorbie',
    index: '05',
    brand: 'Dr. Sorbie',
    name: 'Phytobalance Therapy',
    volume: 'Шампунь і маска · Без парабенів',
    tag: 'Натуральний баланс',
    hairType: 'Лінії VOLUME (тонке волосся) та REPAIR (густе й сухе)',
    summary:
      'Ізраїльська фіто-косметика без парабенів із кератином, керамідами, омега-3 та вітамінами B5, C, E. М’яко доглядає за шкірою голови та довжиною.',
    ingredients: 'Кератин, фіто-екстракти, омега-3, кераміди, натуральні олії, вітаміни B5, C та E.',
    ritual: 'Майстри GIO допоможуть підібрати вашу пару — VOLUME для легкості або REPAIR для глибокого живлення.',
    image: REAL_PHOTOS.careSorbieVolume,
    swatch: '#574e47',
  },
]
