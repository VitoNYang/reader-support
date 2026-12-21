// Navigation, policy text and FAQ disclosures also work without scripts.
const root = document.documentElement
const systemTheme = matchMedia('(prefers-color-scheme: dark)')
const toggle = document.querySelector('header button')
function applyTheme() {
  let choice
  try { choice = localStorage.getItem('yejian-appearance') } catch {}
  const dark = choice ? choice === 'dark' : systemTheme.matches
  root.dataset.theme = dark ? 'dark' : 'light'
  toggle.setAttribute('aria-pressed', String(dark))
}
applyTheme()
toggle.hidden = false
toggle.addEventListener('click', () => {
  const dark = root.dataset.theme !== 'dark'
  root.dataset.theme = dark ? 'dark' : 'light'
  toggle.setAttribute('aria-pressed', String(dark))
  try { localStorage.setItem('yejian-appearance', root.dataset.theme) } catch {}
})
systemTheme.addEventListener('change', applyTheme)
window.addEventListener('pageshow', applyTheme)

const menu = document.querySelector('.languages')
document.addEventListener('click', e => {
  if (!menu.contains(e.target) || e.target.closest('a')) menu.open = false
})
document.addEventListener('keydown', e => {
  if (menu.open && e.key === 'Escape') {
    menu.open = false
    menu.querySelector('summary').focus()
  }
})
menu.addEventListener('focusout', e => {
  if (e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false
})

const search = document.querySelector('input[type=search]')
if (search) {
  const empty = document.querySelector('#empty')
  const groups = document.querySelectorAll('article section:not(#feedback)')
  search.parentElement.hidden = false
  function filter() {
    const words = search.value.trim().toLowerCase().split(/\s+/)
    let count = 0
    for (const group of groups) {
      const title = group.querySelector('h2').textContent
      let found = false
      for (const entry of group.querySelectorAll('details')) {
        const text = (title + ' ' + entry.textContent).toLowerCase()
        entry.hidden = !words.every(word => text.includes(word))
        if (!entry.hidden) {
          found = true
          count++
        }
      }
      group.hidden = !found
    }
    empty.hidden = count !== 0
  }
  search.addEventListener('input', filter)
  window.addEventListener('pageshow', filter)
  for (const link of document.querySelectorAll('aside a')) {
    link.addEventListener('click', () => {
      search.value = ''
      filter()
    })
  }
}
