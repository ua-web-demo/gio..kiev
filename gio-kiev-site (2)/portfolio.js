const main = document.querySelector('main')
const viewer = document.querySelector('dialog')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const total = projects.length
const num = (n) => String(n).padStart(2, '0')

let current = 0
let page = 'work'
let transition
let quoteIdx = 0
let currentGalleryFilter = 'all'
let currentReviewFilter = 'all'
let activeCareId = 'revival'
let viewerList = []
let viewerPos = 0

function work() {
  return `<section class="gallery" aria-label="Напрямки GIO Beauty Bar" aria-roledescription="carousel">
    <a class="slide"></a>
    <div class="controls">
      <div class="left-controls">
        <a class="index-link" href="#index">${gridIcon} Усі послуги</a>
        <button type="button" data-more>Дивитись нижче ↓</button>
      </div>
      <div class="film">
        <button type="button" aria-label="Попередній напрямок" data-dir="-1">${arr}</button>
        ${projects
          .map(
            (p, i) => `
            <button type="button" class="thumb" aria-label="${p.shortTitle}" data-pos="${i}">
              <img src="${p.image}" alt="" />
            </button>`,
          )
          .join('')}
        <button type="button" aria-label="Наступний напрямок" data-dir="1">${arr}</button>
      </div>
      <div class="count"><span></span><i></i>${num(total)}</div>
    </div>
    <span class="sr" role="status"></span>
  </section>${homeSpreads()}`
}

function select(pos, dir = 1) {
  current = (pos + total) % total
  const p = projects[current]
  const slide = main.querySelector('.slide')
  if (!slide) return

  history.replaceState({ ...history.state, current }, '')
  const previous = slide.querySelector('.cover')

  slide.href = '#case/' + p.id
  slide.classList.toggle('reverse', dir < 0)
  slide.innerHTML = `
    <div class="frame">
      <img class="cover" src="${p.image}" alt="${p.coverAlt}" fetchpriority="high" />
      <div class="frame-scrim" aria-hidden="true"></div>
    </div>
    <h1>${lettering(p.title)}</h1>
    <div class="meta">
      <span>${p.subtitle}<br />${p.duration}</span>
      <span class="action">Відкрити розділ ${jump}</span>
    </div>`

  if (previous && !reduced.matches) {
    previous.removeAttribute('class')
    previous.alt = ''
    const frame = slide.querySelector('.frame')
    frame.prepend(previous)
    frame.classList.add('changing')
    frame
      .querySelector('.cover')
      .addEventListener('animationend', () => previous.remove(), { once: true })
  }

  main.querySelectorAll('.thumb').forEach((el, i) => {
    el.setAttribute('aria-pressed', String(i === current))
  })
  const countEl = main.querySelector('.count span')
  const barEl = main.querySelector('.count i')
  if (countEl) countEl.textContent = num(current + 1)
  if (barEl) barEl.style.setProperty('--fill', (current + 1) / total)
  const srEl = main.querySelector('.gallery [role=status]')
  if (srEl) srEl.textContent = p.title + ' — ' + (current + 1) + ' із ' + total

  // Softly tint the hero canvas to harmonize with each direction
  if (page === 'work') {
    setPageColors(p)
  }
}

function indexPage() {
  return `<section class="archive">
    <div class="index-top">
      <h1>Усі напрямки (${num(total)})</h1>
      <a href="#work">На головну ${arr}</a>
    </div>
    ${projects
      .map(
        (p, i) => `
        <a href="#case/${p.id}" style="--i:${i}" class="row">
          <span>${num(i + 1)}</span>
          <img src="${p.image}" alt="${p.shortTitle}" />
          <h2>${p.title}</h2>
          <span class="role">${p.subtitle}</span>
          <span>${p.duration}</span>
          ${jump}
        </a>`,
      )
      .join('')}
  </section>${footer}`
}

function updateClock() {
  try {
    const time = new Date().toLocaleTimeString('uk-UA', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Europe/Kyiv',
    })
    document.querySelectorAll('[data-clock-inline]').forEach((el) => {
      el.textContent = time
    })
  } catch {
    // Fallback if browser timezone lookup fails
  }
}
updateClock()
const clockTimer = setInterval(updateClock, 15000)
window.addEventListener('pagehide', () => clearInterval(clockTimer))

const entrances = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue
      entrances.unobserve(target)
      if (reduced.matches) continue
      target.animate(
        [
          { opacity: 0.25, transform: 'translateY(28px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 720, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      )
    }
  },
  { threshold: 0.08 },
)

function openViewerAt(list, idx) {
  viewerList = list
  viewerPos = (idx + viewerList.length) % viewerList.length
  const item = viewerList[viewerPos]
  if (!item) return
  const imgEl = viewer.querySelector('img')
  imgEl.src = item.src
  imgEl.alt = item.name || ''
  viewer.querySelector('[role=status]').textContent = item.name || ''
  viewer.querySelector('.zoom-count').textContent = `${num(viewerPos + 1)} / ${num(viewerList.length)}`
  if (!viewer.open) viewer.showModal()
  else if (!reduced.matches) {
    imgEl.animate([{ opacity: 0.3 }, { opacity: 1 }], { duration: 220 })
  }
}

function collectVisibleZooms() {
  return [...main.querySelectorAll('.zoom')].map((btn) => ({
    btn,
    src: btn.dataset.photoSrc || btn.querySelector('img')?.src || '',
    name: btn.dataset.photoName || btn.querySelector('img')?.alt || '',
  }))
}

function moveTo(target) {
  if (!target) return
  target.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth', block: 'start' })
}

function setPageColors(project) {
  const root = document.documentElement
  const surface = project?.surface ?? '#f6efe6'
  const color = project?.color ?? '#2a201a'
  const accent = project?.accent ?? '#8f5e3c'
  root.style.setProperty('--surface', surface)
  root.style.setProperty('--color', color)
  root.style.setProperty('--accent', accent)
  const themeMeta = document.querySelector('meta[name="theme-color"]')
  if (themeMeta) themeMeta.content = surface
}

function updateActiveNav(activeKey) {
  document.querySelectorAll('header nav a').forEach((el) => {
    if (el.dataset.nav === activeKey) el.setAttribute('aria-current', 'page')
    else el.removeAttribute('aria-current')
  })
}

function render(initial = false, scrollTarget = null) {
  entrances.disconnect()
  viewer.close()

  const route = location.hash.slice(1) || 'work'
  const idx = projects.findIndex((p) => route === 'case/' + p.id)
  page = idx >= 0 ? 'case' : route
  if (idx >= 0) current = idx

  document.body.dataset.page = page
  quoteIdx = 0

  let titleName = 'GIO Beauty Bar'
  switch (page) {
    case 'work':
      setPageColors(projects[current])
      main.innerHTML = work()
      select(current)
      updateActiveNav(scrollTarget || 'work')
      titleName = 'GIO Beauty Bar — art of the beauty, Київ'
      break
    case 'index':
      setPageColors(null)
      main.innerHTML = indexPage()
      updateActiveNav('work')
      titleName = 'Усі напрямки — GIO Beauty Bar'
      break
    case 'case':
      setPageColors(projects[current])
      main.innerHTML = study(projects[current])
      updateActiveNav('work')
      titleName = `${projects[current].title} — GIO Beauty Bar`
      break
    case 'about':
      setPageColors(null)
      main.innerHTML = about()
      updateActiveNav('about')
      titleName = 'Про салон — GIO Beauty Bar'
      break
    case 'contact':
      setPageColors(null)
      main.innerHTML = contact()
      updateActiveNav('contact')
      titleName = 'Запис і контакти — GIO Beauty Bar'
      break
    default:
      setPageColors(null)
      main.innerHTML = `<div class="lost"><h1>Сторінку не знайдено</h1><a href="#work" class="action">Повернутися на головну →</a></div>`
      titleName = 'Сторінку не знайдено — GIO Beauty Bar'
  }

  document.title = titleName
  updateClock()

  if (scrollTarget) {
    setTimeout(() => moveTo(document.getElementById(scrollTarget)), 80)
  } else if (!initial) {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  main.querySelectorAll('[data-enter]').forEach((el) => entrances.observe(el))
}

let navSeq = 0
function changePage(scrollTarget = null) {
  const id = ++navSeq
  document.querySelector('#intro')?.remove()
  transition?.skipTransition()
  if (!reduced.matches && document.startViewTransition && !scrollTarget) {
    transition = document.startViewTransition(() => {
      if (id === navSeq) render(false, null)
    })
    transition.ready.catch((err) => {
      if (err.name !== 'AbortError') console.error(err)
    })
  } else {
    render(false, scrollTarget)
  }
}

window.addEventListener('hashchange', () => changePage())

function handleCareSelect(id) {
  activeCareId = id
  const product = careProducts.find((p) => p.id === id)
  if (!product) return

  const spot = document.getElementById('care-spotlight')
  if (spot) {
    spot.innerHTML = renderCareDetail(product)
    if (!reduced.matches) {
      spot.animate([{ opacity: 0.4, translate: '0 8px' }, { opacity: 1, translate: 'none' }], {
        duration: 280,
      })
    }
  }

  main.querySelectorAll('[data-care-focus]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.careFocus === activeCareId))
  })
}

// Swipe support on hero slider
let touchStart
main.addEventListener(
  'touchstart',
  (e) => {
    touchStart = e.touches.length === 1 && e.target.closest('.slide') ? e.touches[0] : null
  },
  { passive: true },
)
main.addEventListener(
  'touchend',
  (e) => {
    if (!touchStart || page !== 'work') return
    const dx = touchStart.clientX - e.changedTouches[0].clientX
    const dy = touchStart.clientY - e.changedTouches[0].clientY
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      if (e.cancelable) e.preventDefault()
      select(current + Math.sign(dx), Math.sign(dx))
    }
    touchStart = null
  },
  { passive: false },
)

document.addEventListener('click', (e) => {
  if (e.target === viewer) {
    viewer.close()
    return
  }

  // Handle top nav section scroll links
  const scrollLink = e.target.closest('a[data-scroll]')
  if (scrollLink && !e.altKey && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
    e.preventDefault()
    const targetId = scrollLink.dataset.scroll
    updateActiveNav(targetId)
    if (page === 'work') {
      moveTo(document.getElementById(targetId))
    } else {
      history.pushState({}, '', '#work')
      changePage(targetId)
    }
    return
  }

  // Handle SPA hash links
  const link = e.target.closest('a[href^="#"]')
  if (link && !e.altKey && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
    e.preventDefault()
    if (link.hash === location.hash || (!location.hash && link.hash === '#work')) {
      moveTo(document.querySelector('header'))
      return
    }
    history.pushState({ origin: page === 'index' ? 'index' : 'work' }, '', link.hash)
    changePage()
    return
  }

  const b = e.target.closest('button')
  if (!b) return
  const d = b.dataset

  if (d.dir) select(current + Number(d.dir), Number(d.dir))
  if (d.pos !== undefined && Number(d.pos) !== current) select(Number(d.pos), Number(d.pos) - current)
  if ('more' in d) moveTo(main.querySelector('.start'))
  if ('top' in d) moveTo(document.querySelector('header'))
  if ('close' in d) viewer.close()

  // Lightbox zoom
  if (b.matches('.zoom')) {
    const list = collectVisibleZooms()
    const idx = list.findIndex((item) => item.btn === b)
    openViewerAt(list, idx >= 0 ? idx : 0)
  }
  if (d.photo) openViewerAt(viewerList, viewerPos + Number(d.photo))

  // Category filter for Real Works Gallery
  if (d.galleryFilter) {
    currentGalleryFilter = d.galleryFilter
    main.querySelectorAll('[data-gallery-filter]').forEach((tab) => {
      tab.setAttribute('aria-selected', String(tab.dataset.galleryFilter === currentGalleryFilter))
    })
    const grid = document.getElementById('works-grid')
    if (grid) {
      grid.innerHTML = renderGalleryGrid(currentGalleryFilter)
      if (!reduced.matches) {
        grid.animate([{ opacity: 0.35, translate: '0 10px' }, { opacity: 1, translate: 'none' }], {
          duration: 300,
        })
      }
    }
  }

  // Category filter for 15 Real Google Maps Reviews
  if (d.reviewFilter) {
    currentReviewFilter = d.reviewFilter
    main.querySelectorAll('[data-review-filter]').forEach((tab) => {
      tab.setAttribute('aria-selected', String(tab.dataset.reviewFilter === currentReviewFilter))
    })
    const grid = document.getElementById('reviews-grid')
    if (grid) {
      grid.innerHTML = renderReviewCards(currentReviewFilter)
      if (!reduced.matches) {
        grid.animate([{ opacity: 0.35, translate: '0 10px' }, { opacity: 1, translate: 'none' }], {
          duration: 280,
        })
      }
    }
  }

  // Quote carousel
  if (d.quote) {
    quoteIdx = (quoteIdx + Number(d.quote) + featuredReviews.length) % featuredReviews.length
    const r = featuredReviews[quoteIdx]
    const block = main.querySelector('.quote-carousel blockquote')
    const src = main.querySelector('.quote-carousel .source')
    const ctr = main.querySelector('.quote-counter')
    if (block) {
      block.textContent = `«${r.text}»`
      if (!reduced.matches) {
        block.animate(
          [{ opacity: 0.25, translate: '0 10px' }, { opacity: 1, translate: 'none' }],
          { duration: 280 },
        )
      }
    }
    if (src) src.textContent = `${r.author} · ${r.meta}`
    if (ctr) ctr.textContent = `${num(quoteIdx + 1)} / ${num(featuredReviews.length)}`
  }

  // Care Product Catalog Cards
  if (d.careFocus) {
    handleCareSelect(d.careFocus)
    const spot = document.getElementById('care-spotlight')
    if (spot) moveTo(spot)
  }
})

document.addEventListener('keydown', (e) => {
  if (e.altKey || e.metaKey || e.ctrlKey || e.target.matches('input,select,textarea')) return
  const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
  if (viewer.open) {
    if (dir) openViewerAt(viewerList, viewerPos + dir)
    return
  }
  if (dir && page === 'work' && scrollY < innerHeight * 0.75) {
    select(current + dir, dir)
  } else if (e.key === 'Escape' && page !== 'work') {
    location.hash = 'work'
  }
})

// Beautiful warm opening curtain animation with unfolding botanical rings & G|O monogram
function introduce() {
  const intro = document.querySelector('#intro')
  if (!intro || page !== 'work' || reduced.matches) {
    intro?.remove()
    return
  }
  intro.innerHTML = `
    <div class="loader">
      <div class="loader-aura" aria-hidden="true">
        <span class="aura-ring"></span>
        <span class="aura-ring r2"></span>
        <div class="loader-logo">G<span class="loader-bar"></span>O</div>
      </div>
      <div class="loader-sub">art of the beauty · Київ</div>
      <div class="loadbar"><i></i></div>
    </div>`
  intro.hidden = false

  const ready = [
    document.fonts.ready,
    main.querySelector('.cover')?.decode?.() ?? Promise.resolve(),
  ]
  let count = 0
  const advance = () => intro.style.setProperty('--loaded', ++count / ready.length)
  const done = Promise.all(ready.map((t) => Promise.resolve(t).then(advance, advance)))

  const finish = () => intro.remove()
  const exit = () => {
    if (!intro.isConnected) return
    intro.classList.add('leave')
    intro.addEventListener('animationend', (ev) => {
      if (ev.target === intro) finish()
    })
  }

  Promise.race([done, new Promise((resolve) => setTimeout(resolve, 1450))]).then(exit)
  setTimeout(finish, 2900)
  window.addEventListener('keydown', finish, { once: true })
  window.addEventListener('pointerdown', finish, { once: true })
}

render(true)
introduce()
