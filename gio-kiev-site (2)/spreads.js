// Editorial spreads for GIO Beauty Bar — Kyiv (Ukrainian)
const jump = '<span class="up" aria-hidden="true"></span>'
const arr =
  '<svg class="arr" viewBox="0 0 42 27" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M0 13.5H39M27 2l12 11.5L27 25"/></svg>'
const gridIcon =
  '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect width="6.5" height="6.5" rx="1.2"/><rect x="9.5" width="6.5" height="6.5" rx="1.2"/><rect y="9.5" width="6.5" height="6.5" rx="1.2"/><rect x="9.5" y="9.5" width="6.5" height="6.5" rx="1.2"/></svg>'
const playIcon =
  '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5L8 5.5z"/></svg>'

const footer = `<footer class="site-footer">
  <div class="footer-left">
    <a href="#index">${gridIcon} Усі напрямки</a>
    <a href="${GIO_LINKS.maps}" target="_blank" rel="noopener noreferrer">${GIO_INFO.address}, Київ ${jump}</a>
  </div>
  <div class="footer-right">
    <a href="${GIO_LINKS.instagram}" target="_blank" rel="noopener noreferrer">@gio.kiev ${jump}</a>
    <a href="${GIO_LINKS.booking}" target="_blank" rel="noopener noreferrer">Запис онлайн ${jump}</a>
  </div>
</footer>`

function starsText(rating) {
  return '★'.repeat(rating) + '☆'.repeat(Math.max(0, 5 - rating))
}

function renderGalleryGrid(filter = 'all') {
  const list = filter === 'all' ? galleryPhotos : galleryPhotos.filter((item) => item.cat === filter)
  const catName = (id) => galleryCategories.find((c) => c.id === id)?.label || ''
  return list
    .map(
      (item, i) => `
      <figure class="work-tile" style="--i:${i}">
        <button
          type="button"
          class="zoom"
          data-photo-name="${item.title} — ${catName(item.cat)}"
          data-photo-src="${item.src}"
          aria-label="Відкрити фото: ${item.title}"
        >
          <img src="${item.src}" alt="${item.title}: ${item.note}" loading="lazy" />
          <span class="zoom-plus" aria-hidden="true">+</span>
        </button>
        <figcaption class="work-tile-meta">
          <span class="work-tile-title">${item.title}</span>
          <span class="work-tile-cat">${catName(item.cat)} · ${item.note}</span>
        </figcaption>
      </figure>`,
    )
    .join('')
}

function renderCareDetail(product) {
  return `
    <div class="care-spotlight-main">
      <div class="care-spot-head">
        <span class="kicker">${product.brand} · ${product.volume} · ${product.tag}</span>
        <h3>${product.name}</h3>
      </div>
      <p class="copy">${product.summary}</p>
      <dl class="care-specs">
        <div><dt>Для кого</dt><dd>${product.hairType}</dd></div>
        <div><dt>Ключові компоненти</dt><dd>${product.ingredients}</dd></div>
        <div><dt>Ритуал застосування</dt><dd>${product.ritual}</dd></div>
      </dl>
    </div>
    <div class="care-spot-photo">
      <button
        type="button"
        class="zoom"
        data-photo-name="${product.brand} ${product.name}"
        data-photo-src="${product.image}"
        aria-label="Відкрити фото ${product.brand} ${product.name}"
      >
        <img src="${product.image}" alt="${product.brand} ${product.name}" loading="lazy" />
        <span class="zoom-plus" aria-hidden="true">+</span>
      </button>
    </div>`
}

function renderReviewCards(filter = 'all') {
  const list = filter === 'all' ? reviews : reviews.filter((r) => r.category === filter)
  const catLabels = {
    coloring: 'Фарбування',
    haircuts: 'Стрижки та догляд',
    beauty: 'Макіяж і манікюр',
    atmosphere: 'Атмосфера',
  }
  return list
    .map(
      (r) => `
      <article class="review-card">
        <header class="review-head">
          <div>
            <h3>${r.author}</h3>
            <p class="review-meta">${r.meta} · ${r.date}</p>
          </div>
          <span class="review-rating" aria-label="Оцінка ${r.rating} із 5">${starsText(r.rating)}</span>
        </header>
        <p class="review-body">${r.text}</p>
        <span class="review-cat">${catLabels[r.category] || 'Відгук гостя'}</span>
        ${
          r.reply
            ? `<div class="review-reply"><strong>Відповідь салону GIO</strong><p>${r.reply}</p></div>`
            : ''
        }
      </article>`,
    )
    .join('')
}

function invitationSpread() {
  return `<section class="invite spread" id="visit">
    <div class="edge invite-top">
      <span>${GIO_INFO.name} · ${GIO_INFO.city}</span>
      <span>${GIO_INFO.address} · ${GIO_INFO.district}</span>
    </div>
    <a class="invite-title" href="${GIO_LINKS.booking}" target="_blank" rel="noopener noreferrer" aria-label="Записатися онлайн у GIO Beauty Bar">
      ${lettering('Записатися онлайн')}
    </a>
    <div class="invite-grid">
      <div class="invite-info">
        <p class="copy">Онлайн-запис працює цілодобово через BeautyPro — оберіть послугу, зручний день і майстра за кілька кліків.</p>
        <div class="invite-actions">
          <a class="cta-primary" href="${GIO_LINKS.booking}" target="_blank" rel="noopener noreferrer">Відкрити запис BeautyPro ${jump}</a>
          <a class="action" href="${GIO_LINKS.maps}" target="_blank" rel="noopener noreferrer">Маршрут на мапі ${jump}</a>
          <a class="action" href="${GIO_LINKS.instagram}" target="_blank" rel="noopener noreferrer">Instagram @gio.kiev ${jump}</a>
        </div>
        <p class="invite-note">Ми знаходимося в ЖК «Ліко-Град», серед затишних будинків. На дверях орієнтир — логотип GIO та перелік послуг; якщо під час першого візиту знадобиться підказка, адміністратор завжди допоможе телефоном.</p>
      </div>
      <figure class="invite-facade">
        <button type="button" class="zoom" data-photo-name="Вхід у GIO Beauty Bar — вул. Степана Рудницького 3/7" data-photo-src="${REAL_PHOTOS.facade}">
          <img src="${REAL_PHOTOS.facade}" alt="Вхід у салон GIO Beauty Bar на вул. Степана Рудницького 3/7" loading="lazy" />
          <span class="zoom-plus" aria-hidden="true">+</span>
        </button>
        <figcaption>Вхід у GIO Beauty Bar · вул. Степана Рудницького 3/7</figcaption>
      </figure>
    </div>
    <div class="edge invite-bottom">
      <span class="kyiv-live">Київ · <time data-clock-inline></time></span>
      <button type="button" data-top>Нагору ↑</button>
    </div>
  </section>`
}

function homeSpreads() {
  return `
  <!-- 1. Editorial Philosophy Intro -->
  <section class="start spread">
    <div class="start-copy" data-enter>
      <span class="kicker">${GIO_INFO.name} · ${GIO_INFO.tagline}</span>
      <h2 class="big">Тепле місце в Києві, де дбають про колір, форму та ваш спокій.</h2>
      <p class="copy">Ми зібрали команду закоханих у свою справу майстрів: фарбування AirTouch, стрижки з повагою до вашої довжини, сяючий макіяж, оформлення брів і вій, чоловічий зал та професійну реконструкцію волосся. Кожен візит супроводжується усмішкою та запашним чаєм.</p>
      <div class="inline-meta">
        <span>${GIO_INFO.address}</span>
        <span aria-hidden="true">·</span>
        <span>${GIO_INFO.followers}</span>
        <span aria-hidden="true">·</span>
        <span>${GIO_INFO.posts}</span>
      </div>
      <div class="start-links">
        <a class="cta-primary" href="${GIO_LINKS.booking}" target="_blank" rel="noopener noreferrer">Записатися онлайн ${jump}</a>
        <a href="#about" class="action">Про салон та адресу ${jump}</a>
      </div>
    </div>
    <div class="snapshot-wrap" data-enter>
      <a href="#about" class="snapshot" aria-label="Познайомитися з GIO Beauty Bar">
        <img src="${REAL_PHOTOS.interiorMain}" alt="Затишний зал GIO Beauty Bar із дзеркалом для візажу та привітною майстринею" loading="lazy" />
      </a>
      <img class="seal-logo" src="${REAL_PHOTOS.logo}" alt="Логотип GIO art of the beauty" loading="lazy" />
    </div>
  </section>

  <!-- 2. Six Service Directions (Case cards) -->
  <section class="shelf spread" id="services">
    <div class="section-head">
      <span class="kicker">Напрямки салону</span>
      <h2 class="wide-title" data-enter>Послуги GIO</h2>
    </div>
    <div class="edge section-sub">
      <span>Шість напрямків краси та догляду</span>
      <a href="#index">${gridIcon} Повний каталог послуг</a>
    </div>
    <div class="prints">
      ${projects
        .map(
          (p, i) => `
          <a href="#case/${p.id}" data-enter class="print">
            <div class="print-frame">
              <img src="${p.image}" alt="${p.coverAlt}" loading="lazy" />
            </div>
            <div class="edge print-meta">
              <span class="print-title">${num(i + 1)} / ${p.title}</span>
              <span class="print-sub">${p.subtitle} ${jump}</span>
            </div>
          </a>`,
        )
        .join('')}
    </div>
  </section>

  <!-- 3. Properly Separated Real Photo Portfolio Gallery -->
  <section class="works-gallery spread" id="gallery-works">
    <div class="section-head">
      <span class="kicker">Реальні роботи та атмосфера</span>
      <h2 class="big" data-enter>Галерея за напрямками</h2>
      <p class="copy">Усі фотографії розділені за категоріями — оберіть потрібний розділ, щоб спокійно розглянути фарбування, зачіски, макіяж, брови та вії, чоловічі стрижки або сам салон.</p>
    </div>

    <div class="filter-bar" role="tablist" aria-label="Категорії фотографій">
      ${galleryCategories
        .map(
          (cat, i) => `
          <button
            type="button"
            role="tab"
            class="filter-tab"
            data-gallery-filter="${cat.id}"
            aria-selected="${i === 0}"
          >${cat.label}</button>`,
        )
        .join('')}
    </div>

    <div class="works-grid" id="works-grid">
      ${renderGalleryGrid('all')}
    </div>
  </section>

  <!-- 4. Care Products Section (Real Photos & Detailed Cards — no 3D) -->
  <section class="care-section spread" id="care">
    <div class="section-head">
      <span class="kicker">Професійний догляд у салоні</span>
      <h2 class="big" data-enter>Засоби для волосся</h2>
      <p class="copy">Професійні формули, з якими працюють майстри GIO — BRAÉ, JOICO K-PAK та Dr. Sorbie. Оберіть засіб нижче, щоб прочитати склад, дію та ритуал застосування.</p>
    </div>

    <!-- Active selected product detail info -->
    <div class="care-spotlight" id="care-spotlight" aria-live="polite">
      ${renderCareDetail(careProducts[0])}
    </div>

    <!-- Full catalog row with real product cards -->
    <div class="care-catalog">
      <div class="edge care-catalog-head">
        <span>Усі засоби в наявності та в роботі салону</span>
        <span>Натисніть на картку, щоб переглянути деталі</span>
      </div>
      <div class="care-cards-grid">
        ${careProducts
          .map(
            (p) => `
            <button type="button" class="care-card" data-care-focus="${p.id}" aria-pressed="${p.id === 'revival'}">
              <div class="care-card-img">
                <img src="${p.image}" alt="${p.brand} ${p.name}" loading="lazy" />
              </div>
              <div class="care-card-body">
                <span class="care-card-kicker">${p.index} · ${p.brand} · ${p.tag}</span>
                <h4>${p.name}</h4>
                <p>${p.hairType}</p>
              </div>
            </button>`,
          )
          .join('')}
      </div>
    </div>
  </section>

  <!-- 5. Instagram Reel + 4 Story Highlights + Real Profile Card -->
  <section class="ig-section spread" id="instagram">
    <div class="section-head edge ig-head">
      <div>
        <span class="kicker">Instagram · @gio.kiev</span>
        <h2 class="big" data-enter>Відео та актуальні історії</h2>
      </div>
      <a class="action" href="${GIO_LINKS.instagram}" target="_blank" rel="noopener noreferrer">Відкрити @gio.kiev ${jump}</a>
    </div>

    <div class="ig-layout">
      <!-- Featured Reel Card -->
      <a class="ig-reel-card" href="${GIO_LINKS.reel}" target="_blank" rel="noopener noreferrer">
        <img src="${HERO_IMAGES.reel}" alt="Відео Reels із салону краси GIO Kyiv" loading="lazy" />
        <div class="ig-reel-scrim">
          <span class="ig-play-btn">${playIcon}</span>
          <div class="ig-reel-text">
            <span class="kicker-light">Instagram Reels · @gio.kiev</span>
            <h3>Атмосфера та робота майстрів GIO</h3>
            <span class="ig-link-line">Дивитись відео в Instagram ${jump}</span>
          </div>
        </div>
      </a>

      <div class="ig-right">
        <!-- 4 Real Story Highlights -->
        <div class="ig-highlights">
          ${highlightsList
            .map(
              (h) => `
              <a class="highlight-card" href="${h.url}" target="_blank" rel="noopener noreferrer">
                <div class="highlight-ring">
                  <img src="${h.image}" alt="Історія Instagram: ${h.title}" loading="lazy" />
                </div>
                <div class="highlight-info">
                  <strong>${h.title}</strong>
                  <span>${h.subtitle}</span>
                </div>
                ${jump}
              </a>`,
            )
            .join('')}
        </div>

        <!-- Real Instagram profile screenshot + booking link -->
        <div class="ig-profile-preview">
          <button
            type="button"
            class="zoom"
            data-photo-name="Профіль Instagram @gio.kiev"
            data-photo-src="${REAL_PHOTOS.igProfile}"
          >
            <img src="${REAL_PHOTOS.igProfile}" alt="Скриншот профілю Instagram gio.kiev з адресою та посиланням запису" loading="lazy" />
            <span class="zoom-plus" aria-hidden="true">+</span>
          </button>
          <div class="ig-profile-meta">
            <span>${GIO_INFO.followers} · ${GIO_INFO.posts}</span>
            <a href="${GIO_LINKS.booking}" target="_blank" rel="noopener noreferrer" class="action">beautyprosoftware.com/b/658283 ${jump}</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 6. All 15 Real Google Maps Reviews -->
  <section class="reviews-section spread" id="reviews">
    <div class="voices-top">
      <div class="edge">
        <div>
          <span class="kicker">Google Maps · Реальні відгуки гостей</span>
          <h2 class="big">Що говорять про GIO</h2>
        </div>
        <a href="${GIO_LINKS.maps}" target="_blank" rel="noopener noreferrer" class="action">Усі відгуки на мапі ${jump}</a>
      </div>
    </div>

    <!-- Interactive Featured Quote Carousel -->
    <div class="quote-carousel" aria-live="polite">
      <blockquote>«${featuredReviews[0].text}»</blockquote>
      <div class="edge quote-footer">
        <span class="source">${featuredReviews[0].author} · ${featuredReviews[0].meta}</span>
        <div class="turns">
          <button type="button" data-quote="-1" aria-label="Попередній відгук">${arr}</button>
          <span class="quote-counter">01 / ${num(featuredReviews.length)}</span>
          <button type="button" data-quote="1" aria-label="Наступний відгук">${arr}</button>
        </div>
      </div>
    </div>

    <!-- Filterable Grid of ALL 15 Reviews -->
    <div class="reviews-filter-bar" role="tablist" aria-label="Фільтр відгуків">
      ${reviewCategories
        .map(
          (cat, i) => `
          <button
            type="button"
            role="tab"
            class="filter-tab"
            data-review-filter="${cat.id}"
            aria-selected="${i === 0}"
          >${cat.label}${cat.id === 'all' ? ' (15)' : ''}</button>`,
        )
        .join('')}
    </div>

    <div class="reviews-grid" id="reviews-grid">
      ${renderReviewCards('all')}
    </div>
  </section>

  ${invitationSpread()}`
}

function study(p) {
  const next = projects[(current + 1) % total]
  const back = history.state?.origin === 'index' ? 'index' : 'work'
  return `<article class="study ${p.id}">
    <div class="case-top">
      <a href="#${back}" class="back">${arr} Повернутися</a>
      <span>${p.role} · ${p.duration}</span>
    </div>
    <h1>${lettering(p.title)}</h1>
    <figure class="outcome">
      <button type="button" class="zoom" data-photo-name="${p.title}" data-photo-src="${p.image}">
        <img src="${p.image}" alt="${p.coverAlt}" />
        <span class="zoom-plus" aria-hidden="true">+</span>
      </button>
      <figcaption>${p.lead}</figcaption>
    </figure>

    <div class="study-body">
      <div class="study-intro">
        <h2>${p.heading}</h2>
        <p class="copy">${p.brief}</p>
        <p class="copy">${p.story}</p>
        <div class="study-actions">
          <a class="cta-primary" href="${GIO_LINKS.booking}" target="_blank" rel="noopener noreferrer">Записатися на послугу ${jump}</a>
          <a class="action" href="${p.highlightUrl}" target="_blank" rel="noopener noreferrer">${p.highlightLabel} ${jump}</a>
        </div>
      </div>

      <div class="study-services">
        <h3>Процедури напрямку</h3>
        <div class="service-list">
          ${p.services
            .map(
              ([name, time, desc]) => `
              <div class="service-row">
                <div>
                  <strong>${name}</strong>
                  <p>${desc}</p>
                </div>
                <span class="service-time">${time}</span>
              </div>`,
            )
            .join('')}
        </div>
      </div>
    </div>

    <div class="study-gallery">
      <div class="edge study-gallery-head">
        <h3>Фотографії робіт</h3>
        <span>${p.gallery.length} фото</span>
      </div>
      <div class="works-grid">
        ${p.gallery
          .map(
            (g) => `
            <figure class="work-tile">
              <button type="button" class="zoom" data-photo-name="${g.caption}" data-photo-src="${g.src}">
                <img src="${g.src}" alt="${g.caption}" loading="lazy" />
                <span class="zoom-plus" aria-hidden="true">+</span>
              </button>
              <figcaption class="work-tile-meta">
                <span class="work-tile-title">${g.caption}</span>
              </figcaption>
            </figure>`,
          )
          .join('')}
      </div>
    </div>

    <a class="next" href="#case/${next.id}">
      <span>Далі ${arr}</span>
      ${lettering(next.title)}
    </a>
  </article>${footer}`
}

function about() {
  return `<article class="about-page">
    <div class="case-top">
      <a href="#work" class="back">${arr} На головну</a>
      <span>${GIO_INFO.name} · ${GIO_INFO.city}</span>
    </div>
    <h1>${lettering('Про салон GIO')}</h1>

    <div class="about-hero">
      <figure class="about-portrait">
        <button type="button" class="zoom" data-photo-name="Неонова вивіска G|O Beauty Bar" data-photo-src="${REAL_PHOTOS.neon}">
          <img src="${REAL_PHOTOS.neon}" alt="Неонова вивіска G|O Beauty Bar на склі" />
          <span class="zoom-plus" aria-hidden="true">+</span>
        </button>
        <figcaption>GIO — art of the beauty</figcaption>
      </figure>
      <div class="about-bio">
        <h2>Камерний салон краси в ЖК «Ліко-Град».</h2>
        <p class="copy">Ми створили простір, куди хочеться повертатися не лише за бездоганним фарбуванням, стрижкою чи макіяжем, а й за відчуттям тепла та спокою. У нас працюють майстри, які щиро люблять свою справу, уважно слухають побажання й завжди зустрічають з усмішкою.</p>
        <p class="copy">Під час тривалих процедур на вас чекає запашний чай або кава, затишна музика та дбайлива турбота про кожну деталь — від чистоти інструментів до підбору домашнього догляду BRAÉ, Dr. Sorbie та JOICO.</p>
        <dl class="about-facts">
          <div><dt>Адреса</dt><dd>${GIO_INFO.address}, Київ (${GIO_INFO.district})</dd></div>
          <div><dt>Онлайн-запис</dt><dd><a href="${GIO_LINKS.booking}" target="_blank" rel="noopener noreferrer">beautyprosoftware.com/b/658283 ${jump}</a></dd></div>
          <div><dt>Instagram</dt><dd><a href="${GIO_LINKS.instagram}" target="_blank" rel="noopener noreferrer">@gio.kiev · ${GIO_INFO.followers} ${jump}</a></dd></div>
          <div><dt>Мапа</dt><dd><a href="${GIO_LINKS.maps}" target="_blank" rel="noopener noreferrer">Відкрити в Google Maps ${jump}</a></dd></div>
        </dl>
        <div class="start-links">
          <a class="cta-primary" href="${GIO_LINKS.booking}" target="_blank" rel="noopener noreferrer">Записатися онлайн ${jump}</a>
        </div>
      </div>
    </div>

    <section class="about-spaces">
      <div class="edge section-sub">
        <span>Інтер’єр і вхід у салон</span>
        <span>Степана Рудницького 3/7</span>
      </div>
      <div class="works-grid">
        ${[
          { src: REAL_PHOTOS.interiorMain, title: 'Основний зал', note: 'Дзеркало для візажу та привітна атмосфера' },
          { src: REAL_PHOTOS.interiorStations, title: 'Зона стрижок і фарбування', note: 'Професійне обладнання та мийка' },
          { src: REAL_PHOTOS.interiorEvening, title: 'Затишок увечері', note: 'Стелаж із косметикою та стіл для манікюру' },
          { src: REAL_PHOTOS.facade, title: 'Як нас знайти', note: 'Вхідні двері з логотипом GIO та QR-кодом' },
          { src: REAL_PHOTOS.careJoico, title: 'Зона догляду', note: 'Лінія реконструкції JOICO K-PAK' },
          { src: REAL_PHOTOS.igProfile, title: 'Профіль @gio.kiev', note: 'Актуальні історії та запис у шапці профілю' },
        ]
          .map(
            (item) => `
            <figure class="work-tile">
              <button type="button" class="zoom" data-photo-name="${item.title}" data-photo-src="${item.src}">
                <img src="${item.src}" alt="${item.title}: ${item.note}" loading="lazy" />
                <span class="zoom-plus" aria-hidden="true">+</span>
              </button>
              <figcaption class="work-tile-meta">
                <span class="work-tile-title">${item.title}</span>
                <span class="work-tile-cat">${item.note}</span>
              </figcaption>
            </figure>`,
          )
          .join('')}
      </div>
    </section>
  </article>${footer}`
}

function contact() {
  return `<article class="contact-page">
    <div class="case-top">
      <a href="#work" class="back">${arr} На головну</a>
      <span>Запис і контакти</span>
    </div>
    <h1>${lettering('Чекаємо в гості')}</h1>

    <div class="contact-grid">
      <div>
        <h2>Запишіться онлайн у зручний час</h2>
        <p class="copy">Для миттєвого запису без дзвінків скористайтеся офіційним віджетом салону GIO Beauty Bar у системі BeautyPro.</p>
        <div class="contact-links">
          <a class="cta-primary" href="${GIO_LINKS.booking}" target="_blank" rel="noopener noreferrer">Перейти до запису BeautyPro ${jump}</a>
          <a class="action" href="${GIO_LINKS.maps}" target="_blank" rel="noopener noreferrer">Прокласти маршрут у Google Maps ${jump}</a>
          <a class="action" href="${GIO_LINKS.instagram}" target="_blank" rel="noopener noreferrer">Написати в Instagram @gio.kiev ${jump}</a>
        </div>
        <dl class="about-facts">
          <div><dt>Адреса</dt><dd>${GIO_INFO.address}, Київ</dd></div>
          <div><dt>Район</dt><dd>${GIO_INFO.district}</dd></div>
          <div><dt>Орієнтир</dt><dd>Скляні двері з написом GIO Beauty Bar</dd></div>
        </dl>
      </div>
      <figure class="invite-facade">
        <button type="button" class="zoom" data-photo-name="Вхід у GIO Beauty Bar — вул. Степана Рудницького 3/7" data-photo-src="${REAL_PHOTOS.facade}">
          <img src="${REAL_PHOTOS.facade}" alt="Фасад салону GIO Beauty Bar" />
          <span class="zoom-plus" aria-hidden="true">+</span>
        </button>
        <figcaption>Вхід із двору · адміністратор завжди підкаже дорогу телефоном</figcaption>
      </figure>
    </div>
  </article>${footer}`
}
