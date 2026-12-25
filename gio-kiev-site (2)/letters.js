// Staggered editorial display lettering preserving the upward rise animation
// using Cormorant Garamond so Cyrillic titles remain razor-sharp and graceful.
function lettering(title) {
  const safe = String(title ?? '')
  let idx = 0
  const words = safe.split(' ').map((word) => {
    const chars = Array.from(word, (ch) => {
      const span = document.createElement('span')
      span.textContent = ch
      return `<span class="glyph" style="--i:${idx++}">${span.innerHTML}</span>`
    }).join('')
    return `<span class="word">${chars}</span>`
  })
  return `<span class="lettering" aria-hidden="true">${words.join(' ')}</span><span class="sr">${safe}</span>`
}
